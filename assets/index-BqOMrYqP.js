var Fc=Object.defineProperty;var Bc=(s,t,e)=>t in s?Fc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var S=(s,t,e)=>Bc(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="170",Oc=0,ma=1,zc=2,Bl=1,kc=2,ci=3,Li=0,Se=1,he=2,fi=0,_n=1,Yt=2,ga=3,_a=4,Hc=5,Gi=100,Vc=101,Gc=102,Wc=103,Xc=104,qc=200,Yc=201,$c=202,jc=203,$r=204,jr=205,Kc=206,Zc=207,Jc=208,Qc=209,th=210,eh=211,ih=212,nh=213,sh=214,Kr=0,Zr=1,Jr=2,Mn=3,Qr=4,to=5,eo=6,io=7,Ol=0,rh=1,oh=2,Ci=0,zl=1,kl=2,Hl=3,Vl=4,ah=5,Gl=6,Wl=7,Xl=300,yn=301,Sn=302,no=303,so=304,nr=306,ro=1e3,Xi=1001,oo=1002,$e=1003,lh=1004,os=1005,ti=1006,ur=1007,qi=1008,gi=1009,ql=1010,Yl=1011,Kn=1012,Xo=1013,Yi=1014,ui=1015,pi=1016,qo=1017,Yo=1018,bn=1020,$l=35902,jl=1021,Kl=1022,Ye=1023,Zl=1024,Jl=1025,vn=1026,En=1027,Ql=1028,$o=1029,tc=1030,jo=1031,Ko=1033,Os=33776,zs=33777,ks=33778,Hs=33779,ao=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37808,go=37809,_o=37810,vo=37811,xo=37812,Mo=37813,yo=37814,So=37815,bo=37816,Eo=37817,wo=37818,To=37819,Ao=37820,Co=37821,Vs=36492,Ro=36494,Po=36495,ec=36283,Lo=36284,Io=36285,Do=36286,ch=3200,hh=3201,ic=0,uh=1,Ti="",Fe="srgb",Cn="srgb-linear",sr="linear",Qt="srgb",ji=7680,va=519,dh=512,fh=513,ph=514,nc=515,mh=516,gh=517,_h=518,vh=519,Uo=35044,xa="300 es",di=2e3,qs=2001;class Rn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}}const Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dr=Math.PI/180,No=180/Math.PI;function Ri(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Me[s&255]+Me[s>>8&255]+Me[s>>16&255]+Me[s>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[i&255]+Me[i>>8&255]+Me[i>>16&255]+Me[i>>24&255]).toLowerCase()}function Le(s,t,e){return Math.max(t,Math.min(e,s))}function xh(s,t){return(s%t+t)%t}function fr(s,t,e){return(1-e)*s+e*t}function Qe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function te(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,i,n,r,o,a,l,c){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=n[0],m=n[3],d=n[6],x=n[1],b=n[4],v=n[7],I=n[2],C=n[5],R=n[8];return r[0]=o*_+a*x+l*I,r[3]=o*m+a*b+l*C,r[6]=o*d+a*v+l*R,r[1]=c*_+h*x+u*I,r[4]=c*m+h*b+u*C,r[7]=c*d+h*v+u*R,r[2]=f*_+p*x+g*I,r[5]=f*m+p*b+g*C,r[8]=f*d+p*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+i*f+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(a*i-n*o)*_,t[3]=f*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pr.makeScale(t,e)),this}rotate(t){return this.premultiply(pr.makeRotation(-t)),this}translate(t,e){return this.premultiply(pr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pr=new Ut;function sc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ys(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mh(){const s=Ys("canvas");return s.style.display="block",s}const Ma={};function Yn(s){s in Ma||(Ma[s]=!0,console.warn(s))}function yh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Sh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Gt={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(s.r=xn(s.r),s.g=xn(s.g),s.b=xn(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?sr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ya=[.64,.33,.3,.6,.15,.06],Sa=[.2126,.7152,.0722],ba=[.3127,.329],Ea=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wa=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Gt.define({[Cn]:{primaries:ya,whitePoint:ba,transfer:sr,toXYZ:Ea,fromXYZ:wa,luminanceCoefficients:Sa,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:ya,whitePoint:ba,transfer:Qt,toXYZ:Ea,fromXYZ:wa,luminanceCoefficients:Sa,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});let Ki;class Eh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=Ys("canvas")),Ki.width=t.width,Ki.height=t.height;const i=Ki.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ys("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mi(e[i]/255)*255):e[i]=mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wh=0;class rc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(mr(n[o].image)):r.push(mr(n[o]))}else r=mr(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function mr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Th=0;class Te extends Rn{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,i=Xi,n=Xi,r=ti,o=qi,a=Ye,l=gi,c=Te.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=Ri(),this.name="",this.source=new rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ro:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ro:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=Xl;Te.DEFAULT_ANISOTROPY=1;class ee{constructor(t=0,e=0,i=0,n=1){ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,v=(p+1)/2,I=(d+1)/2,C=(h+f)/4,R=(u+_)/4,L=(g+m)/4;return b>v&&b>I?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=C/i,r=R/i):v>I?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=C/n,r=L/n):I<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(I),i=R/r,n=L/r),this.set(i,n,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ah extends Rn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Te(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new rc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class je extends Ah{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class oc extends Te{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ch extends Te{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-a;const d=l*f+c*p+h*g+u*_,x=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const I=Math.sqrt(b),C=Math.atan2(I,d*x);m=Math.sin(m*C)/I,a=Math.sin(a*C)/I}const v=a*x;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),p=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-n)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,i=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ta.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ta.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gr.copy(this).projectOnVector(t),this.sub(gr)}reflect(t){return this.sub(gr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gr=new T,Ta=new Qn;class ts{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,We):We.fromBufferAttribute(r,o),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),as.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),as.copy(i.boundingBox)),as.applyMatrix4(t.matrixWorld),this.union(as)}const n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fn),ls.subVectors(this.max,Fn),Zi.subVectors(t.a,Fn),Ji.subVectors(t.b,Fn),Qi.subVectors(t.c,Fn),xi.subVectors(Ji,Zi),Mi.subVectors(Qi,Ji),Ni.subVectors(Zi,Qi);let e=[0,-xi.z,xi.y,0,-Mi.z,Mi.y,0,-Ni.z,Ni.y,xi.z,0,-xi.x,Mi.z,0,-Mi.x,Ni.z,0,-Ni.x,-xi.y,xi.x,0,-Mi.y,Mi.x,0,-Ni.y,Ni.x,0];return!_r(e,Zi,Ji,Qi,ls)||(e=[1,0,0,0,1,0,0,0,1],!_r(e,Zi,Ji,Qi,ls))?!1:(cs.crossVectors(xi,Mi),e=[cs.x,cs.y,cs.z],_r(e,Zi,Ji,Qi,ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const si=[new T,new T,new T,new T,new T,new T,new T,new T],We=new T,as=new ts,Zi=new T,Ji=new T,Qi=new T,xi=new T,Mi=new T,Ni=new T,Fn=new T,ls=new T,cs=new T,Fi=new T;function _r(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Fi.fromArray(s,r);const a=n.x*Math.abs(Fi.x)+n.y*Math.abs(Fi.y)+n.z*Math.abs(Fi.z),l=t.dot(Fi),c=e.dot(Fi),h=i.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Rh=new ts,Bn=new T,vr=new T;class es{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Rh.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bn.subVectors(t,this.center);const e=Bn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Bn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bn.copy(t.center).add(vr)),this.expandByPoint(Bn.copy(t.center).sub(vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new T,xr=new T,hs=new T,yi=new T,Mr=new T,us=new T,yr=new T;class rr{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){xr.copy(t).add(e).multiplyScalar(.5),hs.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(xr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(hs),a=yi.dot(this.direction),l=-yi.dot(hs),c=yi.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(xr).addScaledVector(hs,f),p}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const i=ri.dot(this.direction),n=ri.dot(ri)-i*i,r=t.radius*t.radius;if(n>r)return null;const o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,i,n,r){Mr.subVectors(e,t),us.subVectors(i,t),yr.crossVectors(Mr,us);let o=this.direction.dot(yr),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);const l=a*this.direction.dot(us.crossVectors(yi,us));if(l<0)return null;const c=a*this.direction.dot(Mr.cross(yi));if(c<0||l+c>o)return null;const h=-a*yi.dot(yr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,i,n,r,o,a,l,c,h,u,f,p,g,_,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,f,p,g,_,m)}set(t,e,i,n,r,o,a,l,c,h,u,f,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=n,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/tn.setFromMatrixColumn(t,0).length(),r=1/tn.setFromMatrixColumn(t,1).length(),o=1/tn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ph,t,Lh)}lookAt(t,e,i){const n=this.elements;return Ue.subVectors(t,e),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),Si.crossVectors(i,Ue),Si.lengthSq()===0&&(Math.abs(i.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),Si.crossVectors(i,Ue)),Si.normalize(),ds.crossVectors(Ue,Si),n[0]=Si.x,n[4]=ds.x,n[8]=Ue.x,n[1]=Si.y,n[5]=ds.y,n[9]=Ue.y,n[2]=Si.z,n[6]=ds.z,n[10]=Ue.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],x=i[3],b=i[7],v=i[11],I=i[15],C=n[0],R=n[4],L=n[8],w=n[12],y=n[1],P=n[5],z=n[9],O=n[13],W=n[2],Y=n[6],V=n[10],q=n[14],G=n[3],nt=n[7],ut=n[11],xt=n[15];return r[0]=o*C+a*y+l*W+c*G,r[4]=o*R+a*P+l*Y+c*nt,r[8]=o*L+a*z+l*V+c*ut,r[12]=o*w+a*O+l*q+c*xt,r[1]=h*C+u*y+f*W+p*G,r[5]=h*R+u*P+f*Y+p*nt,r[9]=h*L+u*z+f*V+p*ut,r[13]=h*w+u*O+f*q+p*xt,r[2]=g*C+_*y+m*W+d*G,r[6]=g*R+_*P+m*Y+d*nt,r[10]=g*L+_*z+m*V+d*ut,r[14]=g*w+_*O+m*q+d*xt,r[3]=x*C+b*y+v*W+I*G,r[7]=x*R+b*P+v*Y+I*nt,r[11]=x*L+b*z+v*V+I*ut,r[15]=x*w+b*O+v*q+I*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-n*c*u-r*a*f+i*c*f+n*a*p-i*l*p)+_*(+e*l*p-e*c*f+r*o*f-n*o*p+n*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+d*(-n*a*h-e*l*u+e*a*f+n*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],x=u*m*c-_*f*c+_*l*p-a*m*p-u*l*d+a*f*d,b=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,v=h*_*c-g*u*c+g*a*p-o*_*p-h*a*d+o*u*d,I=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,C=e*x+i*b+n*v+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=x*R,t[1]=(_*f*r-u*m*r-_*n*p+i*m*p+u*n*d-i*f*d)*R,t[2]=(a*m*r-_*l*r+_*n*c-i*m*c-a*n*d+i*l*d)*R,t[3]=(u*l*r-a*f*r-u*n*c+i*f*c+a*n*p-i*l*p)*R,t[4]=b*R,t[5]=(h*m*r-g*f*r+g*n*p-e*m*p-h*n*d+e*f*d)*R,t[6]=(g*l*r-o*m*r-g*n*c+e*m*c+o*n*d-e*l*d)*R,t[7]=(o*f*r-h*l*r+h*n*c-e*f*c-o*n*p+e*l*p)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*d-e*u*d)*R,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*d+e*a*d)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*R,t[12]=I*R,t[13]=(h*_*n-g*u*n+g*i*f-e*_*f-h*i*m+e*u*m)*R,t[14]=(g*a*n-o*_*n-g*i*l+e*_*l+o*i*m-e*a*m)*R,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*f+e*a*f)*R,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,x=l*c,b=l*h,v=l*u,I=i.x,C=i.y,R=i.z;return n[0]=(1-(_+d))*I,n[1]=(p+v)*I,n[2]=(g-b)*I,n[3]=0,n[4]=(p-v)*C,n[5]=(1-(f+d))*C,n[6]=(m+x)*C,n[7]=0,n[8]=(g+b)*R,n[9]=(m-x)*R,n[10]=(1-(f+_))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=tn.set(n[0],n[1],n[2]).length();const o=tn.set(n[4],n[5],n[6]).length(),a=tn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Xe.copy(this);const c=1/r,h=1/o,u=1/a;return Xe.elements[0]*=c,Xe.elements[1]*=c,Xe.elements[2]*=c,Xe.elements[4]*=h,Xe.elements[5]*=h,Xe.elements[6]*=h,Xe.elements[8]*=u,Xe.elements[9]*=u,Xe.elements[10]*=u,e.setFromRotationMatrix(Xe),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=di){const l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let p,g;if(a===di)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===qs)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=di){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-r),f=(e+t)*c,p=(i+n)*h;let g,_;if(a===di)g=(o+r)*u,_=-2*u;else if(a===qs)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const tn=new T,Xe=new ie,Ph=new T(0,0,0),Lh=new T(1,1,1),Si=new T,ds=new T,Ue=new T,Aa=new ie,Ca=new Qn;class ei{constructor(t=0,e=0,i=0,n=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class Zo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ih=0;const Ra=new T,en=new Qn,oi=new ie,fs=new T,On=new T,Dh=new T,Uh=new Qn,Pa=new T(1,0,0),La=new T(0,1,0),Ia=new T(0,0,1),Da={type:"added"},Nh={type:"removed"},nn={type:"childadded",child:null},Sr={type:"childremoved",child:null};class fe extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new T,e=new ei,i=new Qn,n=new T(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ut}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return en.setFromAxisAngle(t,e),this.quaternion.multiply(en),this}rotateOnWorldAxis(t,e){return en.setFromAxisAngle(t,e),this.quaternion.premultiply(en),this}rotateX(t){return this.rotateOnAxis(Pa,t)}rotateY(t){return this.rotateOnAxis(La,t)}rotateZ(t){return this.rotateOnAxis(Ia,t)}translateOnAxis(t,e){return Ra.copy(t).applyQuaternion(this.quaternion),this.position.add(Ra.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pa,t)}translateY(t){return this.translateOnAxis(La,t)}translateZ(t){return this.translateOnAxis(Ia,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fs.copy(t):fs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),On.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(On,fs,this.up):oi.lookAt(fs,On,this.up),this.quaternion.setFromRotationMatrix(oi),n&&(oi.extractRotation(n.matrixWorld),en.setFromRotationMatrix(oi),this.quaternion.premultiply(en.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Da),nn.child=t,this.dispatchEvent(nn),nn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nh),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Da),nn.child=t,this.dispatchEvent(nn),nn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,t,Dh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,Uh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}fe.DEFAULT_UP=new T(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qe=new T,ai=new T,br=new T,li=new T,sn=new T,rn=new T,Ua=new T,Er=new T,wr=new T,Tr=new T,Ar=new ee,Cr=new ee,Rr=new ee;class He{constructor(t=new T,e=new T,i=new T){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),qe.subVectors(t,e),n.cross(qe);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){qe.subVectors(n,e),ai.subVectors(i,e),br.subVectors(t,e);const o=qe.dot(qe),a=qe.dot(ai),l=qe.dot(br),c=ai.dot(ai),h=ai.dot(br),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Ar.setScalar(0),Cr.setScalar(0),Rr.setScalar(0),Ar.fromBufferAttribute(t,e),Cr.fromBufferAttribute(t,i),Rr.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Ar,r.x),o.addScaledVector(Cr,r.y),o.addScaledVector(Rr,r.z),o}static isFrontFacing(t,e,i,n){return qe.subVectors(i,e),ai.subVectors(t,e),qe.cross(ai).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),qe.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return He.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return He.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return He.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return He.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return He.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let o,a;sn.subVectors(n,i),rn.subVectors(r,i),Er.subVectors(t,i);const l=sn.dot(Er),c=rn.dot(Er);if(l<=0&&c<=0)return e.copy(i);wr.subVectors(t,n);const h=sn.dot(wr),u=rn.dot(wr);if(h>=0&&u<=h)return e.copy(n);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(sn,o);Tr.subVectors(t,r);const p=sn.dot(Tr),g=rn.dot(Tr);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(rn,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ua.subVectors(r,n),a=(u-h)/(u-h+(p-g)),e.copy(n).addScaledVector(Ua,a);const d=1/(m+_+f);return o=_*d,a=f*d,e.copy(i).addScaledVector(sn,o).addScaledVector(rn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Pr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Lt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Gt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Gt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Gt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Gt.workingColorSpace){if(t=xh(t,1),e=Le(e,0,1),i=Le(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Pr(o,r,t+1/3),this.g=Pr(o,r,t),this.b=Pr(o,r,t-1/3)}return Gt.toWorkingColorSpace(this,n),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const i=ac[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Gt.fromWorkingColorSpace(ye.copy(this),t),Math.round(Le(ye.r*255,0,255))*65536+Math.round(Le(ye.g*255,0,255))*256+Math.round(Le(ye.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Gt.workingColorSpace){Gt.fromWorkingColorSpace(ye.copy(this),e);const i=ye.r,n=ye.g,r=ye.b,o=Math.max(i,n,r),a=Math.min(i,n,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=Fe){Gt.fromWorkingColorSpace(ye.copy(this),t);const e=ye.r,i=ye.g,n=ye.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(ps);const i=fr(bi.h,ps.h,e),n=fr(bi.s,ps.s,e),r=fr(bi.l,ps.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ye=new Lt;Lt.NAMES=ac;let Fh=0;class Di extends Rn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Ri(),this.name="",this.blending=_n,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=jr,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Mn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_n&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$r&&(i.blendSrc=this.blendSrc),this.blendDst!==jr&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==va&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tt extends Di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new T,ms=new St;class Ae{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Uo,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ms.fromBufferAttribute(this,e),ms.applyMatrix3(t),this.setXY(e,ms.x,ms.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qe(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qe(e,this.array)),e}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qe(e,this.array)),e}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qe(e,this.array)),e}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qe(e,this.array)),e}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),i=te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),i=te(i,this.array),n=te(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),i=te(i,this.array),n=te(n,this.array),r=te(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uo&&(t.usage=this.usage),t}}class lc extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class cc extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Zt extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Bh=0;const ke=new ie,Lr=new fe,on=new T,Ne=new ts,zn=new ts,ve=new T;class ue extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sc(t)?cc:lc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ut().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ke.makeRotationFromQuaternion(t),this.applyMatrix4(ke),this}rotateX(t){return ke.makeRotationX(t),this.applyMatrix4(ke),this}rotateY(t){return ke.makeRotationY(t),this.applyMatrix4(ke),this}rotateZ(t){return ke.makeRotationZ(t),this.applyMatrix4(ke),this}translate(t,e,i){return ke.makeTranslation(t,e,i),this.applyMatrix4(ke),this}scale(t,e,i){return ke.makeScale(t,e,i),this.applyMatrix4(ke),this}lookAt(t){return Lr.lookAt(t),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(on).negate(),this.translate(on.x,on.y,on.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{for(let i=0,n=e.count;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Ne.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const i=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];zn.setFromBufferAttribute(a),this.morphTargetsRelative?(ve.addVectors(Ne.min,zn.min),Ne.expandByPoint(ve),ve.addVectors(Ne.max,zn.max),Ne.expandByPoint(ve)):(Ne.expandByPoint(zn.min),Ne.expandByPoint(zn.max))}Ne.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)ve.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ve));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ve.fromBufferAttribute(a,c),l&&(on.fromBufferAttribute(t,c),ve.add(on)),n=Math.max(n,i.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new T,l[L]=new T;const c=new T,h=new T,u=new T,f=new St,p=new St,g=new St,_=new T,m=new T;function d(L,w,y){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(_),a[w].add(_),a[y].add(_),l[L].add(m),l[w].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,w=x.length;L<w;++L){const y=x[L],P=y.start,z=y.count;for(let O=P,W=P+z;O<W;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const b=new T,v=new T,I=new T,C=new T;function R(L){I.fromBufferAttribute(n,L),C.copy(I);const w=a[L];b.copy(w),b.sub(I.multiplyScalar(I.dot(w))).normalize(),v.crossVectors(C,w);const P=v.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,P)}for(let L=0,w=x.length;L<w;++L){const y=x[L],P=y.start,z=y.count;for(let O=P,W=P+z;O<W;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const n=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Ae(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Na=new ie,Bi=new rr,gs=new es,Fa=new T,_s=new T,vs=new T,xs=new T,Ir=new T,Ms=new T,Ba=new T,ys=new T;class it extends fe{constructor(t=new ue,e=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(r&&a){Ms.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ir.fromBufferAttribute(u,t),o?Ms.addScaledVector(Ir,h):Ms.addScaledVector(Ir.sub(e),h))}e.add(Ms)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gs.copy(i.boundingSphere),gs.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(gs.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(gs,Fa)===null||Bi.origin.distanceToSquared(Fa)>(t.far-t.near)**2))&&(Na.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Na),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,i){let n;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,I=b;v<I;v+=3){const C=a.getX(v),R=a.getX(v+1),L=a.getX(v+2);n=Ss(this,d,t,i,c,h,u,C,R,L),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);n=Ss(this,o,t,i,c,h,u,x,b,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,I=b;v<I;v+=3){const C=v,R=v+1,L=v+2;n=Ss(this,d,t,i,c,h,u,C,R,L),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=m,b=m+1,v=m+2;n=Ss(this,o,t,i,c,h,u,x,b,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Oh(s,t,e,i,n,r,o,a){let l;if(t.side===Se?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Li,a),l===null)return null;ys.copy(a),ys.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ys);return c<e.near||c>e.far?null:{distance:c,point:ys.clone(),object:s}}function Ss(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,_s),s.getVertexPosition(l,vs),s.getVertexPosition(c,xs);const h=Oh(s,t,e,i,_s,vs,xs,Ba);if(h){const u=new T;He.getBarycoord(Ba,_s,vs,xs,u),n&&(h.uv=He.getInterpolatedAttribute(n,a,l,c,u,new St)),r&&(h.uv1=He.getInterpolatedAttribute(r,a,l,c,u,new St)),o&&(h.normal=He.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new T,materialIndex:0};He.getNormal(_s,vs,xs,f.normal),h.face=f,h.barycoord=u}return h}class $t extends ue{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};const a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(_,m,d,x,b,v,I,C,R,L,w){const y=v/R,P=I/L,z=v/2,O=I/2,W=C/2,Y=R+1,V=L+1;let q=0,G=0;const nt=new T;for(let ut=0;ut<V;ut++){const xt=ut*P-O;for(let Nt=0;Nt<Y;Nt++){const Ft=Nt*y-z;nt[_]=Ft*x,nt[m]=xt*b,nt[d]=W,c.push(nt.x,nt.y,nt.z),nt[_]=0,nt[m]=0,nt[d]=C>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Nt/R),u.push(1-ut/L),q+=1}}for(let ut=0;ut<L;ut++)for(let xt=0;xt<R;xt++){const Nt=f+xt+Y*ut,Ft=f+xt+Y*(ut+1),$=f+(xt+1)+Y*(ut+1),Q=f+(xt+1)+Y*ut;l.push(Nt,Ft,Q),l.push(Ft,$,Q),G+=6}a.addGroup(p,G,w),p+=G,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $t(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ee(s){const t={};for(let e=0;e<s.length;e++){const i=wn(s[e]);for(const n in i)t[n]=i[n]}return t}function zh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function hc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gt.workingColorSpace}const Zn={clone:wn,merge:Ee};var kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends Di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wn(t.uniforms),this.uniformsGroups=zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class uc extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new T,Oa=new St,za=new St;class Be extends uc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Oa,za),e.subVectors(za,Oa)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(dr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const an=-90,ln=1;class Vh extends fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Be(an,ln,t,e);n.layers=this.layers,this.add(n);const r=new Be(an,ln,t,e);r.layers=this.layers,this.add(r);const o=new Be(an,ln,t,e);o.layers=this.layers,this.add(o);const a=new Be(an,ln,t,e);a.layers=this.layers,this.add(a);const l=new Be(an,ln,t,e);l.layers=this.layers,this.add(l);const c=new Be(an,ln,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class dc extends Te{constructor(t,e,i,n,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:yn,super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gh extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new dc(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new $t(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:wn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Se,blending:fi});r.uniforms.tEquirect.value=e;const o=new it(n,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=ti),new Vh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}}const Dr=new T,Wh=new T,Xh=new Ut;class Hi{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Dr.subVectors(i,e).cross(Wh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Dr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Xh.getNormalMatrix(t),n=this.coplanarPoint(Dr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new es,bs=new T;class Jo{constructor(t=new Hi,e=new Hi,i=new Hi,n=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di){const i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],f=n[7],p=n[8],g=n[9],_=n[10],m=n[11],d=n[12],x=n[13],b=n[14],v=n[15];if(i[0].setComponents(l-r,f-c,m-p,v-d).normalize(),i[1].setComponents(l+r,f+c,m+p,v+d).normalize(),i[2].setComponents(l+o,f+h,m+g,v+x).normalize(),i[3].setComponents(l-o,f-h,m-g,v-x).normalize(),i[4].setComponents(l-a,f-u,m-_,v-b).normalize(),e===di)i[5].setComponents(l+a,f+u,m+_,v+b).normalize();else if(e===qs)i[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(bs.x=n.normal.x>0?t.max.x:t.min.x,bs.y=n.normal.y>0?t.max.y:t.min.y,bs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fc(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function qh(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}class Pn extends ue{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const x=d*f-o;for(let b=0;b<c;b++){const v=b*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const b=x+c*d,v=x+c*(d+1),I=x+1+c*(d+1),C=x+1+c*d;p.push(b,v,C),p.push(v,I,C)}this.setIndex(p),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$h=`#ifdef USE_ALPHAHASH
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
#endif`,jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qh=`#ifdef USE_AOMAP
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
#endif`,tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eu=`#ifdef USE_BATCHING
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
#endif`,iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,su=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ou=`#ifdef USE_IRIDESCENCE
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
#endif`,au=`#ifdef USE_BUMPMAP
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,du=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gu=`#define PI 3.141592653589793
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
} // validated`,_u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vu=`vec3 transformedNormal = objectNormal;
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
#endif`,xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Su=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wu=`#ifdef USE_ENVMAP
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
#endif`,Tu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Au=`#ifdef USE_ENVMAP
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
#endif`,Cu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ru=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Du=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uu=`#ifdef USE_GRADIENTMAP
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
}`,Nu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ou=`uniform bool receiveShadow;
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
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,ku=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wu=`PhysicalMaterial material;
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
#endif`,Xu=`struct PhysicalMaterial {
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
}`,qu=`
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
#endif`,Yu=`#if defined( RE_IndirectDiffuse )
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
#endif`,$u=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ju=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ku=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,id=`#if defined( USE_POINTS_UV )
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
#endif`,nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,od=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ld=`#ifdef USE_MORPHTARGETS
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
#endif`,cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,md=`#ifdef USE_NORMALMAP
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
#endif`,gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Md=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ed=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Td=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ad=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ld=`float getShadowMask() {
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
}`,Id=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Ud=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Od=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kd=`#ifdef USE_TRANSMISSION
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
#endif`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yd=`uniform sampler2D t2D;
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
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`#include <common>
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
}`,Qd=`#if DEPTH_PACKING == 3200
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
}`,tf=`#define DISTANCE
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
}`,ef=`#define DISTANCE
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`uniform float scale;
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
}`,of=`uniform vec3 diffuse;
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
}`,af=`#include <common>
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#define LAMBERT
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
}`,hf=`#define LAMBERT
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
}`,uf=`#define MATCAP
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
}`,df=`#define MATCAP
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
}`,ff=`#define NORMAL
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
}`,pf=`#define NORMAL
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
}`,mf=`#define PHONG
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
}`,gf=`#define PHONG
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
}`,_f=`#define STANDARD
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
}`,vf=`#define STANDARD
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
}`,xf=`#define TOON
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
}`,Mf=`#define TOON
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
}`,yf=`uniform float size;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,bf=`#include <common>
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
}`,Ef=`uniform vec3 color;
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
}`,wf=`uniform float rotation;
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
}`,Tf=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Yh,alphahash_pars_fragment:$h,alphamap_fragment:jh,alphamap_pars_fragment:Kh,alphatest_fragment:Zh,alphatest_pars_fragment:Jh,aomap_fragment:Qh,aomap_pars_fragment:tu,batching_pars_vertex:eu,batching_vertex:iu,begin_vertex:nu,beginnormal_vertex:su,bsdfs:ru,iridescence_fragment:ou,bumpmap_pars_fragment:au,clipping_planes_fragment:lu,clipping_planes_pars_fragment:cu,clipping_planes_pars_vertex:hu,clipping_planes_vertex:uu,color_fragment:du,color_pars_fragment:fu,color_pars_vertex:pu,color_vertex:mu,common:gu,cube_uv_reflection_fragment:_u,defaultnormal_vertex:vu,displacementmap_pars_vertex:xu,displacementmap_vertex:Mu,emissivemap_fragment:yu,emissivemap_pars_fragment:Su,colorspace_fragment:bu,colorspace_pars_fragment:Eu,envmap_fragment:wu,envmap_common_pars_fragment:Tu,envmap_pars_fragment:Au,envmap_pars_vertex:Cu,envmap_physical_pars_fragment:zu,envmap_vertex:Ru,fog_vertex:Pu,fog_pars_vertex:Lu,fog_fragment:Iu,fog_pars_fragment:Du,gradientmap_pars_fragment:Uu,lightmap_pars_fragment:Nu,lights_lambert_fragment:Fu,lights_lambert_pars_fragment:Bu,lights_pars_begin:Ou,lights_toon_fragment:ku,lights_toon_pars_fragment:Hu,lights_phong_fragment:Vu,lights_phong_pars_fragment:Gu,lights_physical_fragment:Wu,lights_physical_pars_fragment:Xu,lights_fragment_begin:qu,lights_fragment_maps:Yu,lights_fragment_end:$u,logdepthbuf_fragment:ju,logdepthbuf_pars_fragment:Ku,logdepthbuf_pars_vertex:Zu,logdepthbuf_vertex:Ju,map_fragment:Qu,map_pars_fragment:td,map_particle_fragment:ed,map_particle_pars_fragment:id,metalnessmap_fragment:nd,metalnessmap_pars_fragment:sd,morphinstance_vertex:rd,morphcolor_vertex:od,morphnormal_vertex:ad,morphtarget_pars_vertex:ld,morphtarget_vertex:cd,normal_fragment_begin:hd,normal_fragment_maps:ud,normal_pars_fragment:dd,normal_pars_vertex:fd,normal_vertex:pd,normalmap_pars_fragment:md,clearcoat_normal_fragment_begin:gd,clearcoat_normal_fragment_maps:_d,clearcoat_pars_fragment:vd,iridescence_pars_fragment:xd,opaque_fragment:Md,packing:yd,premultiplied_alpha_fragment:Sd,project_vertex:bd,dithering_fragment:Ed,dithering_pars_fragment:wd,roughnessmap_fragment:Td,roughnessmap_pars_fragment:Ad,shadowmap_pars_fragment:Cd,shadowmap_pars_vertex:Rd,shadowmap_vertex:Pd,shadowmask_pars_fragment:Ld,skinbase_vertex:Id,skinning_pars_vertex:Dd,skinning_vertex:Ud,skinnormal_vertex:Nd,specularmap_fragment:Fd,specularmap_pars_fragment:Bd,tonemapping_fragment:Od,tonemapping_pars_fragment:zd,transmission_fragment:kd,transmission_pars_fragment:Hd,uv_pars_fragment:Vd,uv_pars_vertex:Gd,uv_vertex:Wd,worldpos_vertex:Xd,background_vert:qd,background_frag:Yd,backgroundCube_vert:$d,backgroundCube_frag:jd,cube_vert:Kd,cube_frag:Zd,depth_vert:Jd,depth_frag:Qd,distanceRGBA_vert:tf,distanceRGBA_frag:ef,equirect_vert:nf,equirect_frag:sf,linedashed_vert:rf,linedashed_frag:of,meshbasic_vert:af,meshbasic_frag:lf,meshlambert_vert:cf,meshlambert_frag:hf,meshmatcap_vert:uf,meshmatcap_frag:df,meshnormal_vert:ff,meshnormal_frag:pf,meshphong_vert:mf,meshphong_frag:gf,meshphysical_vert:_f,meshphysical_frag:vf,meshtoon_vert:xf,meshtoon_frag:Mf,points_vert:yf,points_frag:Sf,shadow_vert:bf,shadow_frag:Ef,sprite_vert:wf,sprite_frag:Tf},rt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Je={basic:{uniforms:Ee([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ee([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ee([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ee([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ee([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ee([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ee([rt.points,rt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ee([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ee([rt.common,rt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ee([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ee([rt.sprite,rt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Ee([rt.common,rt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Ee([rt.lights,rt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Je.physical={uniforms:Ee([Je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const Es={r:0,b:0,g:0},zi=new ei,Af=new ie;function Cf(s,t,e,i,n,r,o){const a=new Lt(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?e:t).get(b)),b}function _(x){let b=!1;const v=g(x);v===null?d(a,l):v&&v.isColor&&(d(v,1),b=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,b){const v=g(b);v&&(v.isCubeTexture||v.mapping===nr)?(h===void 0&&(h=new it(new $t(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:wn(Je.backgroundCube.uniforms),vertexShader:Je.backgroundCube.vertexShader,fragmentShader:Je.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),zi.copy(b.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Af.makeRotationFromEuler(zi)),h.material.toneMapped=Gt.getTransfer(v.colorSpace)!==Qt,(u!==v||f!==v.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new it(new Pn(2,2),new we({name:"BackgroundMaterial",uniforms:wn(Je.background.uniforms),vertexShader:Je.background.vertexShader,fragmentShader:Je.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(v.colorSpace)!==Qt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,b){x.getRGB(Es,hc(s)),i.buffers.color.setClear(Es.r,Es.g,Es.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:_,addToRenderList:m}}function Rf(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null);let r=n,o=!1;function a(y,P,z,O,W){let Y=!1;const V=u(O,z,P);r!==V&&(r=V,c(r.object)),Y=p(y,O,z,W),Y&&g(y,O,z,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(y,P,z,O),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,z){const O=z.wireframe===!0;let W=i[y.id];W===void 0&&(W={},i[y.id]=W);let Y=W[P.id];Y===void 0&&(Y={},W[P.id]=Y);let V=Y[O];return V===void 0&&(V=f(l()),Y[O]=V),V}function f(y){const P=[],z=[],O=[];for(let W=0;W<e;W++)P[W]=0,z[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,P,z,O){const W=r.attributes,Y=P.attributes;let V=0;const q=z.getAttributes();for(const G in q)if(q[G].location>=0){const ut=W[G];let xt=Y[G];if(xt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor)),ut===void 0||ut.attribute!==xt||xt&&ut.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(y,P,z,O){const W={},Y=P.attributes;let V=0;const q=z.getAttributes();for(const G in q)if(q[G].location>=0){let ut=Y[G];ut===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));const xt={};xt.attribute=ut,ut&&ut.data&&(xt.data=ut.data),W[G]=xt,V++}r.attributes=W,r.attributesNum=V,r.index=O}function _(){const y=r.newAttributes;for(let P=0,z=y.length;P<z;P++)y[P]=0}function m(y){d(y,0)}function d(y,P){const z=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;z[y]=1,O[y]===0&&(s.enableVertexAttribArray(y),O[y]=1),W[y]!==P&&(s.vertexAttribDivisor(y,P),W[y]=P)}function x(){const y=r.newAttributes,P=r.enabledAttributes;for(let z=0,O=P.length;z<O;z++)P[z]!==y[z]&&(s.disableVertexAttribArray(z),P[z]=0)}function b(y,P,z,O,W,Y,V){V===!0?s.vertexAttribIPointer(y,P,z,W,Y):s.vertexAttribPointer(y,P,z,O,W,Y)}function v(y,P,z,O){_();const W=O.attributes,Y=z.getAttributes(),V=P.defaultAttributeValues;for(const q in Y){const G=Y[q];if(G.location>=0){let nt=W[q];if(nt===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){const ut=nt.normalized,xt=nt.itemSize,Nt=t.get(nt);if(Nt===void 0)continue;const Ft=Nt.buffer,$=Nt.type,Q=Nt.bytesPerElement,mt=$===s.INT||$===s.UNSIGNED_INT||nt.gpuType===Xo;if(nt.isInterleavedBufferAttribute){const st=nt.data,Et=st.stride,Ct=nt.offset;if(st.isInstancedInterleavedBuffer){for(let zt=0;zt<G.locationSize;zt++)d(G.location+zt,st.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let zt=0;zt<G.locationSize;zt++)b(G.location+zt,xt/G.locationSize,$,ut,Et*Q,(Ct+xt/G.locationSize*zt)*Q,mt)}else{if(nt.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)d(G.location+st,nt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let st=0;st<G.locationSize;st++)m(G.location+st);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let st=0;st<G.locationSize;st++)b(G.location+st,xt/G.locationSize,$,ut,xt*Q,xt/G.locationSize*st*Q,mt)}}else if(V!==void 0){const ut=V[q];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(G.location,ut);break;case 3:s.vertexAttrib3fv(G.location,ut);break;case 4:s.vertexAttrib4fv(G.location,ut);break;default:s.vertexAttrib1fv(G.location,ut)}}}}x()}function I(){L();for(const y in i){const P=i[y];for(const z in P){const O=P[z];for(const W in O)h(O[W].object),delete O[W];delete P[z]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const z in P){const O=P[z];for(const W in O)h(O[W].object),delete O[W];delete P[z]}delete i[y.id]}function R(y){for(const P in i){const z=i[P];if(z[y.id]===void 0)continue;const O=z[y.id];for(const W in O)h(O[W].object),delete O[W];delete z[y.id]}}function L(){w(),o=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Pf(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lf(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==Ye&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==gi&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ui&&!L)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:I,maxSamples:C}}function If(s){const t=this;let e=null,i=0,n=!1,r=!1;const o=new Hi,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||n;return n=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:i,b=x*4;let v=d.clippingState||null;l.value=v,v=h(g,f,b,p);for(let I=0;I!==b;++I)v[I]=e[I];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const d=p+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,v=p;b!==_;++b,v+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Df(s){let t=new WeakMap;function e(o,a){return a===no?o.mapping=yn:a===so&&(o.mapping=Sn),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===no||a===so)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Gh(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const a=o.target;a.removeEventListener("dispose",n);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Qo extends uc{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const gn=4,ka=[.125,.215,.35,.446,.526,.582],Wi=20,Ur=new Qo,Ha=new Lt;let Nr=null,Fr=0,Br=0,Or=!1;const Vi=(1+Math.sqrt(5))/2,cn=1/Vi,Va=[new T(-Vi,cn,0),new T(Vi,cn,0),new T(-cn,0,Vi),new T(cn,0,Vi),new T(0,Vi,-cn),new T(0,Vi,cn),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Ga{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Nr=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Br=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr,Fr,Br),this._renderer.xr.enabled=Or,t.scissorTest=!1,ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yn||t.mapping===Sn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Br=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:pi,format:Ye,colorSpace:Cn,depthBuffer:!1},n=Wa(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wa(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uf(r)),this._blurMaterial=Nf(r,t,e)}return n}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,i,n){const a=new Be(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ha),h.toneMapping=Ci,h.autoClear=!1;const p=new Tt({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),g=new it(new $t,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Ha),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const b=this._cubeSize;ws(n,x*b,d>2?b:0,b,b),h.setRenderTarget(n),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===yn||t.mapping===Sn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xa());const r=n?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ws(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ur)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Va[(n-r-1)%Va.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new it(this._lodPlanes[n],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Wi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Wi;m>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);const d=[];let x=0;for(let R=0;R<Wi;++R){const L=R/_,w=Math.exp(-L*L/2);d.push(w),R===0?x+=w:R<m&&(x+=2*w)}for(let R=0;R<d.length;R++)d[R]=d[R]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const v=this._sizeLods[n],I=3*v*(n>b-gn?n-b+gn:0),C=4*(this._cubeSize-v);ws(e,I,C,3*v,2*v),l.setRenderTarget(e),l.render(u,Ur)}}function Uf(s){const t=[],e=[],i=[];let n=s;const r=s-gn+1+ka.length;for(let o=0;o<r;o++){const a=Math.pow(2,n);e.push(a);let l=1/a;o>s-gn?l=ka[o-s+gn-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,x=new Float32Array(_*g*p),b=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let C=0;C<p;C++){const R=C%3*2/3-1,L=C>2?0:-1,w=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];x.set(w,_*g*C),b.set(f,m*g*C);const y=[C,C,C,C,C,C];v.set(y,d*g*C)}const I=new ue;I.setAttribute("position",new Ae(x,_)),I.setAttribute("uv",new Ae(b,m)),I.setAttribute("faceIndex",new Ae(v,d)),t.push(I),n>gn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wa(s,t,e){const i=new je(s,t,e);return i.texture.mapping=nr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ws(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Nf(s,t,e){const i=new Float32Array(Wi),n=new T(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ta(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Xa(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ta(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function qa(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function ta(){return`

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
	`}function Ff(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===no||l===so,h=l===yn||l===Sn;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ga(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&n(p)?(e===null&&(e=new Ga(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Bf(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Yn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Of(s,t,e,i){const n={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete n[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],s.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],s.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let b=0,v=x.length;b<v;b+=3){const I=x[b+0],C=x[b+1],R=x[b+2];f.push(I,C,C,R,R,I)}}else if(g!==void 0){const x=g.array;_=g.version;for(let b=0,v=x.length/3-1;b<v;b+=3){const I=b+0,C=b+1,R=b+2;f.push(I,C,C,R,R,I)}}else return;const m=new(sc(f)?cc:lc)(f,1);m.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function zf(s,t,e){let i;function n(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(i,p,r,f*o),e.update(p,i,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(i,p,r,f*o,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=p[x]*_[x];e.update(d,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Hf(s,t,e){const i=new WeakMap,n=new ee;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let y=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let I=a.attributes.position.count*v,C=1;I>t.maxTextureSize&&(C=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const R=new Float32Array(I*C*4*u),L=new oc(R,I,C,u);L.type=ui,L.needsUpdate=!0;const w=v*4;for(let P=0;P<u;P++){const z=d[P],O=x[P],W=b[P],Y=I*C*4*P;for(let V=0;V<z.count;V++){const q=V*w;g===!0&&(n.fromBufferAttribute(z,V),R[Y+q+0]=n.x,R[Y+q+1]=n.y,R[Y+q+2]=n.z,R[Y+q+3]=0),_===!0&&(n.fromBufferAttribute(O,V),R[Y+q+4]=n.x,R[Y+q+5]=n.y,R[Y+q+6]=n.z,R[Y+q+7]=0),m===!0&&(n.fromBufferAttribute(W,V),R[Y+q+8]=n.x,R[Y+q+9]=n.y,R[Y+q+10]=n.z,R[Y+q+11]=W.itemSize===4?n.w:1)}}f={count:u,texture:L,size:new St(I,C)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Vf(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return u}function o(){n=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class pc extends Te{constructor(t,e,i,n,r,o,a,l,c,h=vn){if(h!==vn&&h!==En)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vn&&(i=Yi),i===void 0&&h===En&&(i=bn),super(null,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const mc=new Te,Ya=new pc(1,1),gc=new oc,_c=new Ch,vc=new dc,$a=[],ja=[],Ka=new Float32Array(16),Za=new Float32Array(9),Ja=new Float32Array(4);function Ln(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=$a[n];if(r===void 0&&(r=new Float32Array(n),$a[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ge(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function _e(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function or(s,t){let e=ja[t];e===void 0&&(e=new Int32Array(t),ja[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Gf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Wf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;s.uniform2fv(this.addr,t),_e(e,t)}}function Xf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;s.uniform3fv(this.addr,t),_e(e,t)}}function qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;s.uniform4fv(this.addr,t),_e(e,t)}}function Yf(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,i))return;Ja.set(i),s.uniformMatrix2fv(this.addr,!1,Ja),_e(e,i)}}function $f(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,i))return;Za.set(i),s.uniformMatrix3fv(this.addr,!1,Za),_e(e,i)}}function jf(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,i))return;Ka.set(i),s.uniformMatrix4fv(this.addr,!1,Ka),_e(e,i)}}function Kf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Zf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;s.uniform2iv(this.addr,t),_e(e,t)}}function Jf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;s.uniform3iv(this.addr,t),_e(e,t)}}function Qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;s.uniform4iv(this.addr,t),_e(e,t)}}function tp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;s.uniform2uiv(this.addr,t),_e(e,t)}}function ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;s.uniform3uiv(this.addr,t),_e(e,t)}}function np(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;s.uniform4uiv(this.addr,t),_e(e,t)}}function sp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Ya.compareFunction=nc,r=Ya):r=mc,e.setTexture2D(t||r,n)}function rp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||_c,n)}function op(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||vc,n)}function ap(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||gc,n)}function lp(s){switch(s){case 5126:return Gf;case 35664:return Wf;case 35665:return Xf;case 35666:return qf;case 35674:return Yf;case 35675:return $f;case 35676:return jf;case 5124:case 35670:return Kf;case 35667:case 35671:return Zf;case 35668:case 35672:return Jf;case 35669:case 35673:return Qf;case 5125:return tp;case 36294:return ep;case 36295:return ip;case 36296:return np;case 35678:case 36198:case 36298:case 36306:case 35682:return sp;case 35679:case 36299:case 36307:return rp;case 35680:case 36300:case 36308:case 36293:return op;case 36289:case 36303:case 36311:case 36292:return ap}}function cp(s,t){s.uniform1fv(this.addr,t)}function hp(s,t){const e=Ln(t,this.size,2);s.uniform2fv(this.addr,e)}function up(s,t){const e=Ln(t,this.size,3);s.uniform3fv(this.addr,e)}function dp(s,t){const e=Ln(t,this.size,4);s.uniform4fv(this.addr,e)}function fp(s,t){const e=Ln(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function pp(s,t){const e=Ln(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function mp(s,t){const e=Ln(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function gp(s,t){s.uniform1iv(this.addr,t)}function _p(s,t){s.uniform2iv(this.addr,t)}function vp(s,t){s.uniform3iv(this.addr,t)}function xp(s,t){s.uniform4iv(this.addr,t)}function Mp(s,t){s.uniform1uiv(this.addr,t)}function yp(s,t){s.uniform2uiv(this.addr,t)}function Sp(s,t){s.uniform3uiv(this.addr,t)}function bp(s,t){s.uniform4uiv(this.addr,t)}function Ep(s,t,e){const i=this.cache,n=t.length,r=or(e,n);ge(i,r)||(s.uniform1iv(this.addr,r),_e(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||mc,r[o])}function wp(s,t,e){const i=this.cache,n=t.length,r=or(e,n);ge(i,r)||(s.uniform1iv(this.addr,r),_e(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||_c,r[o])}function Tp(s,t,e){const i=this.cache,n=t.length,r=or(e,n);ge(i,r)||(s.uniform1iv(this.addr,r),_e(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||vc,r[o])}function Ap(s,t,e){const i=this.cache,n=t.length,r=or(e,n);ge(i,r)||(s.uniform1iv(this.addr,r),_e(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||gc,r[o])}function Cp(s){switch(s){case 5126:return cp;case 35664:return hp;case 35665:return up;case 35666:return dp;case 35674:return fp;case 35675:return pp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return _p;case 35668:case 35672:return vp;case 35669:case 35673:return xp;case 5125:return Mp;case 36294:return yp;case 36295:return Sp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ep;case 35679:case 36299:case 36307:return wp;case 35680:case 36300:case 36308:case 36293:return Tp;case 36289:case 36303:case 36311:case 36292:return Ap}}class Rp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=lp(e.type)}}class Pp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cp(e.type)}}class Lp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,o=n.length;r!==o;++r){const a=n[r];a.setValue(t,e[a.id],i)}}}const zr=/(\w+)(\])?(\[|\.)?/g;function Qa(s,t){s.seq.push(t),s.map[t.id]=t}function Ip(s,t,e){const i=s.name,n=i.length;for(zr.lastIndex=0;;){const r=zr.exec(i),o=zr.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Qa(e,c===void 0?new Rp(a,s,t):new Pp(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Lp(a),Qa(e,u)),e=u}}}class Gs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Ip(r,o,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function tl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Dp=37297;let Up=0;function Np(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const el=new Ut;function Fp(s){Gt._getMatrix(el,Gt.workingColorSpace,s);const t=`mat3( ${el.elements.map(e=>e.toFixed(4))} )`;switch(Gt.getTransfer(s)){case sr:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function il(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Np(s.getShaderSource(t),o)}else return n}function Bp(s,t){const e=Fp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Op(s,t){let e;switch(t){case zl:e="Linear";break;case kl:e="Reinhard";break;case Hl:e="Cineon";break;case Vl:e="ACESFilmic";break;case Gl:e="AgX";break;case Wl:e="Neutral";break;case ah:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ts=new T;function zp(){Gt.getLuminanceCoefficients(Ts);const s=Ts.x.toFixed(4),t=Ts.y.toFixed(4),e=Ts.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($n).join(`
`)}function Hp(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vp(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function $n(s){return s!==""}function nl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(s){return s.replace(Gp,Xp)}const Wp=new Map;function Xp(s,t){let e=Ot[t];if(e===void 0){const i=Wp.get(t);if(i!==void 0)e=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fo(e)}const qp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rl(s){return s.replace(qp,Yp)}function Yp(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ol(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $p(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function jp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case yn:case Sn:t="ENVMAP_TYPE_CUBE";break;case nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Sn:t="ENVMAP_MODE_REFRACTION";break}return t}function Zp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ol:t="ENVMAP_BLENDING_MULTIPLY";break;case rh:t="ENVMAP_BLENDING_MIX";break;case oh:t="ENVMAP_BLENDING_ADD";break}return t}function Jp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Qp(s,t,e,i){const n=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=$p(e),c=jp(e),h=Kp(e),u=Zp(e),f=Jp(e),p=kp(e),g=Hp(r),_=n.createProgram();let m,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($n).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($n).join(`
`),d.length>0&&(d+=`
`)):(m=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($n).join(`
`),d=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Ci?Op("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Bp("linearToOutputTexel",e.outputColorSpace),zp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($n).join(`
`)),o=Fo(o),o=nl(o,e),o=sl(o,e),a=Fo(a),a=nl(a,e),a=sl(a,e),o=rl(o),a=rl(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=x+m+o,v=x+d+a,I=tl(n,n.VERTEX_SHADER,b),C=tl(n,n.FRAGMENT_SHADER,v);n.attachShader(_,I),n.attachShader(_,C),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function R(P){if(s.debug.checkShaderErrors){const z=n.getProgramInfoLog(_).trim(),O=n.getShaderInfoLog(I).trim(),W=n.getShaderInfoLog(C).trim();let Y=!0,V=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,I,C);else{const q=il(n,I,"vertex"),G=il(n,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+q+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||W==="")&&(V=!1);V&&(P.diagnostics={runnable:Y,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:W,prefix:d}})}n.deleteShader(I),n.deleteShader(C),L=new Gs(n,_),w=Vp(n,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(_,Dp)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Up++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=C,this}let tm=0;class em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new im(t),e.set(t,i)),i}}class im{constructor(t){this.id=tm++,this.code=t,this.usedTimes=0}}function nm(s,t,e,i,n,r,o){const a=new Zo,l=new em,c=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,P,z,O){const W=z.fog,Y=O.geometry,V=w.isMeshStandardMaterial?z.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),G=q&&q.mapping===nr?q.image.height:null,nt=g[w.type];w.precision!==null&&(p=n.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xt=ut!==void 0?ut.length:0;let Nt=0;Y.morphAttributes.position!==void 0&&(Nt=1),Y.morphAttributes.normal!==void 0&&(Nt=2),Y.morphAttributes.color!==void 0&&(Nt=3);let Ft,$,Q,mt;if(nt){const Jt=Je[nt];Ft=Jt.vertexShader,$=Jt.fragmentShader}else Ft=w.vertexShader,$=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),mt=l.getFragmentShaderID(w);const st=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Ct=O.isInstancedMesh===!0,zt=O.isBatchedMesh===!0,ne=!!w.map,Wt=!!w.matcap,de=!!q,F=!!w.aoMap,Oe=!!w.lightMap,kt=!!w.bumpMap,Ht=!!w.normalMap,wt=!!w.displacementMap,oe=!!w.emissiveMap,bt=!!w.metalnessMap,A=!!w.roughnessMap,M=w.anisotropy>0,B=w.clearcoat>0,K=w.dispersion>0,J=w.iridescence>0,j=w.sheen>0,Mt=w.transmission>0,at=M&&!!w.anisotropyMap,dt=B&&!!w.clearcoatMap,Xt=B&&!!w.clearcoatNormalMap,tt=B&&!!w.clearcoatRoughnessMap,ft=J&&!!w.iridescenceMap,At=J&&!!w.iridescenceThicknessMap,Rt=j&&!!w.sheenColorMap,pt=j&&!!w.sheenRoughnessMap,Vt=!!w.specularMap,Bt=!!w.specularColorMap,se=!!w.specularIntensityMap,D=Mt&&!!w.transmissionMap,ot=Mt&&!!w.thicknessMap,X=!!w.gradientMap,Z=!!w.alphaMap,ht=w.alphaTest>0,lt=!!w.alphaHash,It=!!w.extensions;let ce=Ci;w.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ce=s.toneMapping);const xe={shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:Ft,fragmentShader:$,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:zt,batchingColor:zt&&O._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&O.instanceColor!==null,instancingMorph:Ct&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Cn,alphaToCoverage:!!w.alphaToCoverage,map:ne,matcap:Wt,envMap:de,envMapMode:de&&q.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:Oe,bumpMap:kt,normalMap:Ht,displacementMap:f&&wt,emissiveMap:oe,normalMapObjectSpace:Ht&&w.normalMapType===uh,normalMapTangentSpace:Ht&&w.normalMapType===ic,metalnessMap:bt,roughnessMap:A,anisotropy:M,anisotropyMap:at,clearcoat:B,clearcoatMap:dt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:tt,dispersion:K,iridescence:J,iridescenceMap:ft,iridescenceThicknessMap:At,sheen:j,sheenColorMap:Rt,sheenRoughnessMap:pt,specularMap:Vt,specularColorMap:Bt,specularIntensityMap:se,transmission:Mt,transmissionMap:D,thicknessMap:ot,gradientMap:X,opaque:w.transparent===!1&&w.blending===_n&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:ht,alphaHash:lt,combine:w.combine,mapUv:ne&&_(w.map.channel),aoMapUv:F&&_(w.aoMap.channel),lightMapUv:Oe&&_(w.lightMap.channel),bumpMapUv:kt&&_(w.bumpMap.channel),normalMapUv:Ht&&_(w.normalMap.channel),displacementMapUv:wt&&_(w.displacementMap.channel),emissiveMapUv:oe&&_(w.emissiveMap.channel),metalnessMapUv:bt&&_(w.metalnessMap.channel),roughnessMapUv:A&&_(w.roughnessMap.channel),anisotropyMapUv:at&&_(w.anisotropyMap.channel),clearcoatMapUv:dt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:At&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:pt&&_(w.sheenRoughnessMap.channel),specularMapUv:Vt&&_(w.specularMap.channel),specularColorMapUv:Bt&&_(w.specularColorMap.channel),specularIntensityMapUv:se&&_(w.specularIntensityMap.channel),transmissionMapUv:D&&_(w.transmissionMap.channel),thicknessMapUv:ot&&_(w.thicknessMap.channel),alphaMapUv:Z&&_(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ht||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(ne||Z),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Nt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:ne&&w.map.isVideoTexture===!0&&Gt.getTransfer(w.map.colorSpace)===Qt,decodeVideoTextureEmissive:oe&&w.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(w.emissiveMap.colorSpace)===Qt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===he,flipSided:w.side===Se,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function d(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(x(y,w),b(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function x(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const y=g[w.type];let P;if(y){const z=Je[y];P=Zn.clone(z.uniforms)}else P=w.uniforms;return P}function I(w,y){let P;for(let z=0,O=h.length;z<O;z++){const W=h[z];if(W.cacheKey===y){P=W,++P.usedTimes;break}}return P===void 0&&(P=new Qp(s,y,w,r),h.push(P)),P}function C(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:I,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:L}}function sm(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function rm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function al(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ll(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,p,g,_,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,g,_,m){const d=o(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?n.push(d):e.push(d)}function l(u,f,p,g,_,m){const d=o(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?n.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||rm),i.length>1&&i.sort(f||al),n.length>1&&n.sort(f||al)}function h(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function om(){let s=new WeakMap;function t(i,n){const r=s.get(i);let o;return r===void 0?(o=new ll,s.set(i,[o])):n>=r.length?(o=new ll,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function am(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Lt};break;case"SpotLight":e={position:new T,direction:new T,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new T,halfWidth:new T,halfHeight:new T};break}return s[t.id]=e,e}}}function lm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let cm=0;function hm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function um(s){const t=new am,e=lm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new T);const n=new T,r=new ie,o=new ie;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,x=0,b=0,v=0,I=0,C=0,R=0;c.sort(hm);for(let w=0,y=c.length;w<y;w++){const P=c[w],z=P.color,O=P.intensity,W=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*O,u+=z.g*O,f+=z.b*O;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],O);R++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,G=e.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=P.shadow.matrix,x++}i.directional[p]=V,p++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(z).multiplyScalar(O),V.distance=W,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[_]=V;const q=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,q.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[_]=q.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=Y,v++}_++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(z).multiplyScalar(O),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=V,m++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const q=P.shadow,G=e.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(O),V.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[d]=V,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==x||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==I||L.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=x,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=I,L.numLightProbes=R,i.version=cm++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const b=c[d];if(b.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),u++}else if(b.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function cl(s){const t=new um(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function dm(s){let t=new WeakMap;function e(n,r=0){const o=t.get(n);let a;return o===void 0?(a=new cl(s),t.set(n,[a])):r>=o.length?(a=new cl(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class fm extends Di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pm extends Di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const mm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gm=`uniform sampler2D shadow_pass;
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
}`;function _m(s,t,e){let i=new Jo;const n=new St,r=new St,o=new ee,a=new fm({depthPacking:hh}),l=new pm,c={},h=e.maxTextureSize,u={[Li]:Se,[Se]:Li,[he]:he},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:mm,fragmentShader:gm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new ue;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new it(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let d=this.type;this.render=function(C,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),z=s.state;z.setBlending(fi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=d!==ci&&this.type===ci,W=d===ci&&this.type!==ci;for(let Y=0,V=C.length;Y<V;Y++){const q=C[Y],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const nt=G.getFrameExtents();if(n.multiply(nt),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,G.mapSize.y=r.y)),G.map===null||O===!0||W===!0){const xt=this.type!==ci?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new je(n.x,n.y,xt),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ut=G.getViewportCount();for(let xt=0;xt<ut;xt++){const Nt=G.getViewport(xt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),z.viewport(o),G.updateMatrices(q,xt),i=G.getFrustum(),v(R,L,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===ci&&x(G,L),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(w,y,P)};function x(C,R){const L=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new je(n.x,n.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(R,null,L,f,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(R,null,L,p,_,null)}function b(C,R,L,w){let y=null;const P=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)y=P;else if(y=L.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const z=y.uuid,O=R.uuid;let W=c[z];W===void 0&&(W={},c[z]=W);let Y=W[O];Y===void 0&&(Y=y.clone(),W[O]=Y,R.addEventListener("dispose",I)),y=Y}if(y.visible=R.visible,y.wireframe=R.wireframe,w===ci?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=s.properties.get(y);z.light=L}return y}function v(C,R,L,w,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===ci)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const O=t.update(C),W=C.material;if(Array.isArray(W)){const Y=O.groups;for(let V=0,q=Y.length;V<q;V++){const G=Y[V],nt=W[G.materialIndex];if(nt&&nt.visible){const ut=b(C,nt,w,y);C.onBeforeShadow(s,C,R,L,O,ut,G),s.renderBufferDirect(L,null,O,ut,C,G),C.onAfterShadow(s,C,R,L,O,ut,G)}}}else if(W.visible){const Y=b(C,W,w,y);C.onBeforeShadow(s,C,R,L,O,Y,null),s.renderBufferDirect(L,null,O,Y,C,null),C.onAfterShadow(s,C,R,L,O,Y,null)}}const z=C.children;for(let O=0,W=z.length;O<W;O++)v(z[O],R,L,w,y)}function I(C){C.target.removeEventListener("dispose",I);for(const L in c){const w=c[L],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const vm={[Kr]:Zr,[Jr]:eo,[Qr]:io,[Mn]:to,[Zr]:Kr,[eo]:Jr,[io]:Qr,[to]:Mn};function xm(s,t){function e(){let D=!1;const ot=new ee;let X=null;const Z=new ee(0,0,0,0);return{setMask:function(ht){X!==ht&&!D&&(s.colorMask(ht,ht,ht,ht),X=ht)},setLocked:function(ht){D=ht},setClear:function(ht,lt,It,ce,xe){xe===!0&&(ht*=ce,lt*=ce,It*=ce),ot.set(ht,lt,It,ce),Z.equals(ot)===!1&&(s.clearColor(ht,lt,It,ce),Z.copy(ot))},reset:function(){D=!1,X=null,Z.set(-1,0,0,0)}}}function i(){let D=!1,ot=!1,X=null,Z=null,ht=null;return{setReversed:function(lt){if(ot!==lt){const It=t.get("EXT_clip_control");ot?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const ce=ht;ht=null,this.setClear(ce)}ot=lt},getReversed:function(){return ot},setTest:function(lt){lt?st(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(lt){X!==lt&&!D&&(s.depthMask(lt),X=lt)},setFunc:function(lt){if(ot&&(lt=vm[lt]),Z!==lt){switch(lt){case Kr:s.depthFunc(s.NEVER);break;case Zr:s.depthFunc(s.ALWAYS);break;case Jr:s.depthFunc(s.LESS);break;case Mn:s.depthFunc(s.LEQUAL);break;case Qr:s.depthFunc(s.EQUAL);break;case to:s.depthFunc(s.GEQUAL);break;case eo:s.depthFunc(s.GREATER);break;case io:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=lt}},setLocked:function(lt){D=lt},setClear:function(lt){ht!==lt&&(ot&&(lt=1-lt),s.clearDepth(lt),ht=lt)},reset:function(){D=!1,X=null,Z=null,ht=null,ot=!1}}}function n(){let D=!1,ot=null,X=null,Z=null,ht=null,lt=null,It=null,ce=null,xe=null;return{setTest:function(Jt){D||(Jt?st(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(Jt){ot!==Jt&&!D&&(s.stencilMask(Jt),ot=Jt)},setFunc:function(Jt,Ve,ii){(X!==Jt||Z!==Ve||ht!==ii)&&(s.stencilFunc(Jt,Ve,ii),X=Jt,Z=Ve,ht=ii)},setOp:function(Jt,Ve,ii){(lt!==Jt||It!==Ve||ce!==ii)&&(s.stencilOp(Jt,Ve,ii),lt=Jt,It=Ve,ce=ii)},setLocked:function(Jt){D=Jt},setClear:function(Jt){xe!==Jt&&(s.clearStencil(Jt),xe=Jt)},reset:function(){D=!1,ot=null,X=null,Z=null,ht=null,lt=null,It=null,ce=null,xe=null}}}const r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,b=null,v=null,I=null,C=null,R=new Lt(0,0,0),L=0,w=!1,y=null,P=null,z=null,O=null,W=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,q=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=q>=2);let nt=null,ut={};const xt=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),Ft=new ee().fromArray(xt),$=new ee().fromArray(Nt);function Q(D,ot,X,Z){const ht=new Uint8Array(4),lt=s.createTexture();s.bindTexture(D,lt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<X;It++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(ot+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return lt}const mt={};mt[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(s.DEPTH_TEST),o.setFunc(Mn),kt(!1),Ht(ma),st(s.CULL_FACE),F(fi);function st(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Et(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ct(D,ot){return u[D]!==ot?(s.bindFramebuffer(D,ot),u[D]=ot,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ot),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function zt(D,ot){let X=p,Z=!1;if(D){X=f.get(ot),X===void 0&&(X=[],f.set(ot,X));const ht=D.textures;if(X.length!==ht.length||X[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,It=ht.length;lt<It;lt++)X[lt]=s.COLOR_ATTACHMENT0+lt;X.length=ht.length,Z=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,Z=!0);Z&&s.drawBuffers(X)}function ne(D){return g!==D?(s.useProgram(D),g=D,!0):!1}const Wt={[Gi]:s.FUNC_ADD,[Vc]:s.FUNC_SUBTRACT,[Gc]:s.FUNC_REVERSE_SUBTRACT};Wt[Wc]=s.MIN,Wt[Xc]=s.MAX;const de={[qc]:s.ZERO,[Yc]:s.ONE,[$c]:s.SRC_COLOR,[$r]:s.SRC_ALPHA,[th]:s.SRC_ALPHA_SATURATE,[Jc]:s.DST_COLOR,[Kc]:s.DST_ALPHA,[jc]:s.ONE_MINUS_SRC_COLOR,[jr]:s.ONE_MINUS_SRC_ALPHA,[Qc]:s.ONE_MINUS_DST_COLOR,[Zc]:s.ONE_MINUS_DST_ALPHA,[eh]:s.CONSTANT_COLOR,[ih]:s.ONE_MINUS_CONSTANT_COLOR,[nh]:s.CONSTANT_ALPHA,[sh]:s.ONE_MINUS_CONSTANT_ALPHA};function F(D,ot,X,Z,ht,lt,It,ce,xe,Jt){if(D===fi){_===!0&&(Et(s.BLEND),_=!1);return}if(_===!1&&(st(s.BLEND),_=!0),D!==Hc){if(D!==m||Jt!==w){if((d!==Gi||v!==Gi)&&(s.blendEquation(s.FUNC_ADD),d=Gi,v=Gi),Jt)switch(D){case _n:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yt:s.blendFunc(s.ONE,s.ONE);break;case ga:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _a:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case _n:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ga:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _a:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,b=null,I=null,C=null,R.set(0,0,0),L=0,m=D,w=Jt}return}ht=ht||ot,lt=lt||X,It=It||Z,(ot!==d||ht!==v)&&(s.blendEquationSeparate(Wt[ot],Wt[ht]),d=ot,v=ht),(X!==x||Z!==b||lt!==I||It!==C)&&(s.blendFuncSeparate(de[X],de[Z],de[lt],de[It]),x=X,b=Z,I=lt,C=It),(ce.equals(R)===!1||xe!==L)&&(s.blendColor(ce.r,ce.g,ce.b,xe),R.copy(ce),L=xe),m=D,w=!1}function Oe(D,ot){D.side===he?Et(s.CULL_FACE):st(s.CULL_FACE);let X=D.side===Se;ot&&(X=!X),kt(X),D.blending===_n&&D.transparent===!1?F(fi):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const Z=D.stencilWrite;a.setTest(Z),Z&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function kt(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function Ht(D){D!==Oc?(st(s.CULL_FACE),D!==P&&(D===ma?s.cullFace(s.BACK):D===zc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),P=D}function wt(D){D!==z&&(V&&s.lineWidth(D),z=D)}function oe(D,ot,X){D?(st(s.POLYGON_OFFSET_FILL),(O!==ot||W!==X)&&(s.polygonOffset(ot,X),O=ot,W=X)):Et(s.POLYGON_OFFSET_FILL)}function bt(D){D?st(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+Y-1),nt!==D&&(s.activeTexture(D),nt=D)}function M(D,ot,X){X===void 0&&(nt===null?X=s.TEXTURE0+Y-1:X=nt);let Z=ut[X];Z===void 0&&(Z={type:void 0,texture:void 0},ut[X]=Z),(Z.type!==D||Z.texture!==ot)&&(nt!==X&&(s.activeTexture(X),nt=X),s.bindTexture(D,ot||mt[D]),Z.type=D,Z.texture=ot)}function B(){const D=ut[nt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(D){Ft.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ft.copy(D))}function pt(D){$.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function Vt(D,ot){let X=c.get(ot);X===void 0&&(X=new WeakMap,c.set(ot,X));let Z=X.get(D);Z===void 0&&(Z=s.getUniformBlockIndex(ot,D.name),X.set(D,Z))}function Bt(D,ot){const Z=c.get(ot).get(D);l.get(ot)!==Z&&(s.uniformBlockBinding(ot,Z,D.__bindingPointIndex),l.set(ot,Z))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ut={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,b=null,v=null,I=null,C=null,R=new Lt(0,0,0),L=0,w=!1,y=null,P=null,z=null,O=null,W=null,Ft.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Et,bindFramebuffer:Ct,drawBuffers:zt,useProgram:ne,setBlending:F,setMaterial:Oe,setFlipSided:kt,setCullFace:Ht,setLineWidth:wt,setPolygonOffset:oe,setScissorTest:bt,activeTexture:A,bindTexture:M,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:ft,texImage3D:At,updateUBOMapping:Vt,uniformBlockBinding:Bt,texStorage2D:Xt,texStorage3D:tt,texSubImage2D:j,texSubImage3D:Mt,compressedTexSubImage2D:at,compressedTexSubImage3D:dt,scissor:Rt,viewport:pt,reset:se}}function hl(s,t,e,i){const n=Mm(i);switch(e){case jl:return s*t;case Zl:return s*t;case Jl:return s*t*2;case Ql:return s*t/n.components*n.byteLength;case $o:return s*t/n.components*n.byteLength;case tc:return s*t*2/n.components*n.byteLength;case jo:return s*t*2/n.components*n.byteLength;case Kl:return s*t*3/n.components*n.byteLength;case Ye:return s*t*4/n.components*n.byteLength;case Ko:return s*t*4/n.components*n.byteLength;case Os:case zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ks:case Hs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lo:case ho:return Math.max(s,16)*Math.max(t,8)/4;case ao:case co:return Math.max(s,8)*Math.max(t,8)/2;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _o:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Vs:case Ro:case Po:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ec:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Io:case Do:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(s){switch(s){case gi:case ql:return{byteLength:1,components:1};case Kn:case Yl:case pi:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Yi:case Xo:case ui:return{byteLength:4,components:1};case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ym(s,t,e,i,n,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Ys("canvas")}function _(A,M,B){let K=1;const J=bt(A);if((J.width>B||J.height>B)&&(K=B/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(K*J.width),Mt=Math.floor(K*J.height);u===void 0&&(u=g(j,Mt));const at=M?g(j,Mt):u;return at.width=j,at.height=Mt,at.getContext("2d").drawImage(A,0,0,j,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+Mt+")."),at}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){s.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,M,B,K,J=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=M;if(M===s.RED&&(B===s.FLOAT&&(j=s.R32F),B===s.HALF_FLOAT&&(j=s.R16F),B===s.UNSIGNED_BYTE&&(j=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.R8UI),B===s.UNSIGNED_SHORT&&(j=s.R16UI),B===s.UNSIGNED_INT&&(j=s.R32UI),B===s.BYTE&&(j=s.R8I),B===s.SHORT&&(j=s.R16I),B===s.INT&&(j=s.R32I)),M===s.RG&&(B===s.FLOAT&&(j=s.RG32F),B===s.HALF_FLOAT&&(j=s.RG16F),B===s.UNSIGNED_BYTE&&(j=s.RG8)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RG8UI),B===s.UNSIGNED_SHORT&&(j=s.RG16UI),B===s.UNSIGNED_INT&&(j=s.RG32UI),B===s.BYTE&&(j=s.RG8I),B===s.SHORT&&(j=s.RG16I),B===s.INT&&(j=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGB8UI),B===s.UNSIGNED_SHORT&&(j=s.RGB16UI),B===s.UNSIGNED_INT&&(j=s.RGB32UI),B===s.BYTE&&(j=s.RGB8I),B===s.SHORT&&(j=s.RGB16I),B===s.INT&&(j=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),B===s.UNSIGNED_INT&&(j=s.RGBA32UI),B===s.BYTE&&(j=s.RGBA8I),B===s.SHORT&&(j=s.RGBA16I),B===s.INT&&(j=s.RGBA32I)),M===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),M===s.RGBA){const Mt=J?sr:Gt.getTransfer(K);B===s.FLOAT&&(j=s.RGBA32F),B===s.HALF_FLOAT&&(j=s.RGBA16F),B===s.UNSIGNED_BYTE&&(j=Mt===Qt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(A,M){let B;return A?M===null||M===Yi||M===bn?B=s.DEPTH24_STENCIL8:M===ui?B=s.DEPTH32F_STENCIL8:M===Kn&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yi||M===bn?B=s.DEPTH_COMPONENT24:M===ui?B=s.DEPTH_COMPONENT32F:M===Kn&&(B=s.DEPTH_COMPONENT16),B}function I(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==$e&&A.minFilter!==ti?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){const M=A.target;M.removeEventListener("dispose",C),L(M),M.isVideoTexture&&h.delete(M)}function R(A){const M=A.target;M.removeEventListener("dispose",R),y(M)}function L(A){const M=i.get(A);if(M.__webglInit===void 0)return;const B=A.source,K=f.get(B);if(K){const J=K[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(A),Object.keys(K).length===0&&f.delete(B)}i.remove(A)}function w(A){const M=i.get(A);s.deleteTexture(M.__webglTexture);const B=A.source,K=f.get(B);delete K[M.__cacheKey],o.memory.textures--}function y(A){const M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let J=0;J<M.__webglFramebuffer[K].length;J++)s.deleteFramebuffer(M.__webglFramebuffer[K][J]);else s.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)s.deleteFramebuffer(M.__webglFramebuffer[K]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=A.textures;for(let K=0,J=B.length;K<J;K++){const j=i.get(B[K]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(B[K])}i.remove(A)}let P=0;function z(){P=0}function O(){const A=P;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),P+=1,A}function W(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Y(A,M){const B=i.get(A);if(A.isVideoTexture&&wt(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,A,M);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function V(A,M){const B=i.get(A);if(A.version>0&&B.__version!==A.version){$(B,A,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function q(A,M){const B=i.get(A);if(A.version>0&&B.__version!==A.version){$(B,A,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function G(A,M){const B=i.get(A);if(A.version>0&&B.__version!==A.version){Q(B,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}const nt={[ro]:s.REPEAT,[Xi]:s.CLAMP_TO_EDGE,[oo]:s.MIRRORED_REPEAT},ut={[$e]:s.NEAREST,[lh]:s.NEAREST_MIPMAP_NEAREST,[os]:s.NEAREST_MIPMAP_LINEAR,[ti]:s.LINEAR,[ur]:s.LINEAR_MIPMAP_NEAREST,[qi]:s.LINEAR_MIPMAP_LINEAR},xt={[dh]:s.NEVER,[vh]:s.ALWAYS,[fh]:s.LESS,[nc]:s.LEQUAL,[ph]:s.EQUAL,[_h]:s.GEQUAL,[mh]:s.GREATER,[gh]:s.NOTEQUAL};function Nt(A,M){if(M.type===ui&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ti||M.magFilter===ur||M.magFilter===os||M.magFilter===qi||M.minFilter===ti||M.minFilter===ur||M.minFilter===os||M.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,nt[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,nt[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,nt[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ut[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ut[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,xt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$e||M.minFilter!==os&&M.minFilter!==qi||M.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ft(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",C));const K=M.source;let J=f.get(K);J===void 0&&(J={},f.set(K,J));const j=W(M);if(j!==A.__cacheKey){J[j]===void 0&&(J[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[j].usedTimes++;const Mt=J[A.__cacheKey];Mt!==void 0&&(J[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&w(M)),A.__cacheKey=j,A.__webglTexture=J[j].texture}return B}function $(A,M,B){let K=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=s.TEXTURE_3D);const J=Ft(A,M),j=M.source;e.bindTexture(K,A.__webglTexture,s.TEXTURE0+B);const Mt=i.get(j);if(j.version!==Mt.__version||J===!0){e.activeTexture(s.TEXTURE0+B);const at=Gt.getPrimaries(Gt.workingColorSpace),dt=M.colorSpace===Ti?null:Gt.getPrimaries(M.colorSpace),Xt=M.colorSpace===Ti||at===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let tt=_(M.image,!1,n.maxTextureSize);tt=oe(M,tt);const ft=r.convert(M.format,M.colorSpace),At=r.convert(M.type);let Rt=b(M.internalFormat,ft,At,M.colorSpace,M.isVideoTexture);Nt(K,M);let pt;const Vt=M.mipmaps,Bt=M.isVideoTexture!==!0,se=Mt.__version===void 0||J===!0,D=j.dataReady,ot=I(M,tt);if(M.isDepthTexture)Rt=v(M.format===En,M.type),se&&(Bt?e.texStorage2D(s.TEXTURE_2D,1,Rt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Rt,tt.width,tt.height,0,ft,At,null));else if(M.isDataTexture)if(Vt.length>0){Bt&&se&&e.texStorage2D(s.TEXTURE_2D,ot,Rt,Vt[0].width,Vt[0].height);for(let X=0,Z=Vt.length;X<Z;X++)pt=Vt[X],Bt?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,pt.width,pt.height,ft,At,pt.data):e.texImage2D(s.TEXTURE_2D,X,Rt,pt.width,pt.height,0,ft,At,pt.data);M.generateMipmaps=!1}else Bt?(se&&e.texStorage2D(s.TEXTURE_2D,ot,Rt,tt.width,tt.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,At,tt.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,tt.width,tt.height,0,ft,At,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Bt&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Rt,Vt[0].width,Vt[0].height,tt.depth);for(let X=0,Z=Vt.length;X<Z;X++)if(pt=Vt[X],M.format!==Ye)if(ft!==null)if(Bt){if(D)if(M.layerUpdates.size>0){const ht=hl(pt.width,pt.height,M.format,M.type);for(const lt of M.layerUpdates){const It=pt.data.subarray(lt*ht/pt.data.BYTES_PER_ELEMENT,(lt+1)*ht/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,lt,pt.width,pt.height,1,ft,It)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Rt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,pt.width,pt.height,tt.depth,ft,At,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,Rt,pt.width,pt.height,tt.depth,0,ft,At,pt.data)}else{Bt&&se&&e.texStorage2D(s.TEXTURE_2D,ot,Rt,Vt[0].width,Vt[0].height);for(let X=0,Z=Vt.length;X<Z;X++)pt=Vt[X],M.format!==Ye?ft!==null?Bt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,X,Rt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,pt.width,pt.height,ft,At,pt.data):e.texImage2D(s.TEXTURE_2D,X,Rt,pt.width,pt.height,0,ft,At,pt.data)}else if(M.isDataArrayTexture)if(Bt){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Rt,tt.width,tt.height,tt.depth),D)if(M.layerUpdates.size>0){const X=hl(tt.width,tt.height,M.format,M.type);for(const Z of M.layerUpdates){const ht=tt.data.subarray(Z*X/tt.data.BYTES_PER_ELEMENT,(Z+1)*X/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,tt.width,tt.height,1,ft,At,ht)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,At,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,tt.width,tt.height,tt.depth,0,ft,At,tt.data);else if(M.isData3DTexture)Bt?(se&&e.texStorage3D(s.TEXTURE_3D,ot,Rt,tt.width,tt.height,tt.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,At,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,tt.width,tt.height,tt.depth,0,ft,At,tt.data);else if(M.isFramebufferTexture){if(se)if(Bt)e.texStorage2D(s.TEXTURE_2D,ot,Rt,tt.width,tt.height);else{let X=tt.width,Z=tt.height;for(let ht=0;ht<ot;ht++)e.texImage2D(s.TEXTURE_2D,ht,Rt,X,Z,0,ft,At,null),X>>=1,Z>>=1}}else if(Vt.length>0){if(Bt&&se){const X=bt(Vt[0]);e.texStorage2D(s.TEXTURE_2D,ot,Rt,X.width,X.height)}for(let X=0,Z=Vt.length;X<Z;X++)pt=Vt[X],Bt?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,ft,At,pt):e.texImage2D(s.TEXTURE_2D,X,Rt,ft,At,pt);M.generateMipmaps=!1}else if(Bt){if(se){const X=bt(tt);e.texStorage2D(s.TEXTURE_2D,ot,Rt,X.width,X.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,At,tt)}else e.texImage2D(s.TEXTURE_2D,0,Rt,ft,At,tt);m(M)&&d(K),Mt.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Q(A,M,B){if(M.image.length!==6)return;const K=Ft(A,M),J=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);const j=i.get(J);if(J.version!==j.__version||K===!0){e.activeTexture(s.TEXTURE0+B);const Mt=Gt.getPrimaries(Gt.workingColorSpace),at=M.colorSpace===Ti?null:Gt.getPrimaries(M.colorSpace),dt=M.colorSpace===Ti||Mt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Xt=M.isCompressedTexture||M.image[0].isCompressedTexture,tt=M.image[0]&&M.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!Xt&&!tt?ft[Z]=_(M.image[Z],!0,n.maxCubemapSize):ft[Z]=tt?M.image[Z].image:M.image[Z],ft[Z]=oe(M,ft[Z]);const At=ft[0],Rt=r.convert(M.format,M.colorSpace),pt=r.convert(M.type),Vt=b(M.internalFormat,Rt,pt,M.colorSpace),Bt=M.isVideoTexture!==!0,se=j.__version===void 0||K===!0,D=J.dataReady;let ot=I(M,At);Nt(s.TEXTURE_CUBE_MAP,M);let X;if(Xt){Bt&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Vt,At.width,At.height);for(let Z=0;Z<6;Z++){X=ft[Z].mipmaps;for(let ht=0;ht<X.length;ht++){const lt=X[ht];M.format!==Ye?Rt!==null?Bt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,0,0,lt.width,lt.height,Rt,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,Vt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,0,0,lt.width,lt.height,Rt,pt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,Vt,lt.width,lt.height,0,Rt,pt,lt.data)}}}else{if(X=M.mipmaps,Bt&&se){X.length>0&&ot++;const Z=bt(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Vt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(tt){Bt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,Rt,pt,ft[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,ft[Z].width,ft[Z].height,0,Rt,pt,ft[Z].data);for(let ht=0;ht<X.length;ht++){const It=X[ht].image[Z].image;Bt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,0,0,It.width,It.height,Rt,pt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,Vt,It.width,It.height,0,Rt,pt,It.data)}}else{Bt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Rt,pt,ft[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,Rt,pt,ft[Z]);for(let ht=0;ht<X.length;ht++){const lt=X[ht];Bt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,0,0,Rt,pt,lt.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,Vt,Rt,pt,lt.image[Z])}}}m(M)&&d(s.TEXTURE_CUBE_MAP),j.__version=J.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function mt(A,M,B,K,J,j){const Mt=r.convert(B.format,B.colorSpace),at=r.convert(B.type),dt=b(B.internalFormat,Mt,at,B.colorSpace),Xt=i.get(M),tt=i.get(B);if(tt.__renderTarget=M,!Xt.__hasExternalTextures){const ft=Math.max(1,M.width>>j),At=Math.max(1,M.height>>j);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,j,dt,ft,At,M.depth,0,Mt,at,null):e.texImage2D(J,j,dt,ft,At,0,Mt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),Ht(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,J,tt.__webglTexture,0,kt(M)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,J,tt.__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(A,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){const K=M.depthTexture,J=K&&K.isDepthTexture?K.type:null,j=v(M.stencilBuffer,J),Mt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=kt(M);Ht(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,j,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,j,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,j,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,A)}else{const K=M.textures;for(let J=0;J<K.length;J++){const j=K[J],Mt=r.convert(j.format,j.colorSpace),at=r.convert(j.type),dt=b(j.internalFormat,Mt,at,j.colorSpace),Xt=kt(M);B&&Ht(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,dt,M.width,M.height):Ht(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,dt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,dt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);const J=K.__webglTexture,j=kt(M);if(M.depthTexture.format===vn)Ht(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(M.depthTexture.format===En)Ht(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ct(A){const M=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=K}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Et(M.__webglFramebuffer,A)}else if(B){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=s.createRenderbuffer(),st(M.__webglDepthbuffer[K],A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),st(M.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(A,M,B){const K=i.get(A);M!==void 0&&mt(K.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Ct(A)}function ne(A){const M=A.texture,B=i.get(A),K=i.get(M);A.addEventListener("dispose",R);const J=A.textures,j=A.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=M.version,o.memory.textures++),j){B.__webglFramebuffer=[];for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[at]=[];for(let dt=0;dt<M.mipmaps.length;dt++)B.__webglFramebuffer[at][dt]=s.createFramebuffer()}else B.__webglFramebuffer[at]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)B.__webglFramebuffer[at]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let at=0,dt=J.length;at<dt;at++){const Xt=i.get(J[at]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&Ht(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){const dt=J[at];B.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[at]);const Xt=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),ft=b(dt.internalFormat,Xt,tt,dt.colorSpace,A.isXRRenderTarget===!0),At=kt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,ft,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,B.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),st(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,M);for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)mt(B.__webglFramebuffer[at][dt],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else mt(B.__webglFramebuffer[at],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(M)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let at=0,dt=J.length;at<dt;at++){const Xt=J[at],tt=i.get(Xt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),Nt(s.TEXTURE_2D,Xt),mt(B.__webglFramebuffer,A,Xt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),m(Xt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(at=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),Nt(at,M),M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)mt(B.__webglFramebuffer[dt],A,M,s.COLOR_ATTACHMENT0,at,dt);else mt(B.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,at,0);m(M)&&d(at),e.unbindTexture()}A.depthBuffer&&Ct(A)}function Wt(A){const M=A.textures;for(let B=0,K=M.length;B<K;B++){const J=M[B];if(m(J)){const j=x(A),Mt=i.get(J).__webglTexture;e.bindTexture(j,Mt),d(j),e.unbindTexture()}}}const de=[],F=[];function Oe(A){if(A.samples>0){if(Ht(A)===!1){const M=A.textures,B=A.width,K=A.height;let J=s.COLOR_BUFFER_BIT;const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=i.get(A),at=M.length>1;if(at)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[dt]);const Xt=i.get(M[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,B,K,0,0,B,K,J,s.NEAREST),l===!0&&(de.length=0,F.length=0,de.push(s.COLOR_ATTACHMENT0+dt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(de.push(j),F.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[dt]);const Xt=i.get(M[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function kt(A){return Math.min(n.maxSamples,A.samples)}function Ht(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function wt(A){const M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function oe(A,M){const B=A.colorSpace,K=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Cn&&B!==Ti&&(Gt.getTransfer(B)===Qt?(K!==Ye||J!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=zt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Ht}function Sm(s,t){function e(i,n=Ti){let r;const o=Gt.getTransfer(n);if(i===gi)return s.UNSIGNED_BYTE;if(i===qo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Yo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===$l)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ql)return s.BYTE;if(i===Yl)return s.SHORT;if(i===Kn)return s.UNSIGNED_SHORT;if(i===Xo)return s.INT;if(i===Yi)return s.UNSIGNED_INT;if(i===ui)return s.FLOAT;if(i===pi)return s.HALF_FLOAT;if(i===jl)return s.ALPHA;if(i===Kl)return s.RGB;if(i===Ye)return s.RGBA;if(i===Zl)return s.LUMINANCE;if(i===Jl)return s.LUMINANCE_ALPHA;if(i===vn)return s.DEPTH_COMPONENT;if(i===En)return s.DEPTH_STENCIL;if(i===Ql)return s.RED;if(i===$o)return s.RED_INTEGER;if(i===tc)return s.RG;if(i===jo)return s.RG_INTEGER;if(i===Ko)return s.RGBA_INTEGER;if(i===Os||i===zs||i===ks||i===Hs)if(o===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Os)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Os)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ao||i===lo||i===co||i===ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uo||i===fo||i===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uo||i===fo)return o===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===po)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mo||i===go||i===_o||i===vo||i===xo||i===Mo||i===yo||i===So||i===bo||i===Eo||i===wo||i===To||i===Ao||i===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===go)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_o)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===So)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===To)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ao)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Co)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vs||i===Ro||i===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vs)return o===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ec||i===Lo||i===Io||i===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vs)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class bm extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class me extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Em={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tm=`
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

}`;class Am{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Te,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new we({vertexShader:wm,fragmentShader:Tm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cm extends Rn{constructor(t,e){super();const i=this;let n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const _=new Am,m=e.getContextAttributes();let d=null,x=null;const b=[],v=[],I=new St;let C=null;const R=new Be;R.viewport=new ee;const L=new Be;L.viewport=new ee;const w=[R,L],y=new bm;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=b[$];return Q===void 0&&(Q=new kr,b[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=b[$];return Q===void 0&&(Q=new kr,b[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=b[$];return Q===void 0&&(Q=new kr,b[$]=Q),Q.getHandSpace()};function O($){const Q=v.indexOf($.inputSource);if(Q===-1)return;const mt=b[Q];mt!==void 0&&(mt.update($.inputSource,$.frame,c||o),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",Y);for(let $=0;$<b.length;$++){const Q=v[$];Q!==null&&(v[$]=null,b[$].disconnect(Q))}P=null,z=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,n=null,x=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(d=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",W),n.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),n.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new je(p.framebufferWidth,p.framebufferHeight,{format:Ye,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,mt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?En:vn,mt=m.stencil?bn:Yi);const Et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(Et),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new je(f.textureWidth,f.textureHeight,{format:Ye,type:gi,depthTexture:new pc(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Ft.setContext(n),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y($){for(let Q=0;Q<$.removed.length;Q++){const mt=$.removed[Q],st=v.indexOf(mt);st>=0&&(v[st]=null,b[st].disconnect(mt))}for(let Q=0;Q<$.added.length;Q++){const mt=$.added[Q];let st=v.indexOf(mt);if(st===-1){for(let Ct=0;Ct<b.length;Ct++)if(Ct>=v.length){v.push(mt),st=Ct;break}else if(v[Ct]===null){v[Ct]=mt,st=Ct;break}if(st===-1)break}const Et=b[st];Et&&Et.connect(mt)}}const V=new T,q=new T;function G($,Q,mt){V.setFromMatrixPosition(Q.matrixWorld),q.setFromMatrixPosition(mt.matrixWorld);const st=V.distanceTo(q),Et=Q.projectionMatrix.elements,Ct=mt.projectionMatrix.elements,zt=Et[14]/(Et[10]-1),ne=Et[14]/(Et[10]+1),Wt=(Et[9]+1)/Et[5],de=(Et[9]-1)/Et[5],F=(Et[8]-1)/Et[0],Oe=(Ct[8]+1)/Ct[0],kt=zt*F,Ht=zt*Oe,wt=st/(-F+Oe),oe=wt*-F;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(oe),$.translateZ(wt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Et[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const bt=zt+wt,A=ne+wt,M=kt-oe,B=Ht+(st-oe),K=Wt*ne/A*bt,J=de*ne/A*bt;$.projectionMatrix.makePerspective(M,B,K,J,bt,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function nt($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let Q=$.near,mt=$.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),y.near=L.near=R.near=Q,y.far=L.far=R.far=mt,(P!==y.near||z!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,z=y.far),R.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,y.layers.mask=R.layers.mask|L.layers.mask;const st=$.parent,Et=y.cameras;nt(y,st);for(let Ct=0;Ct<Et.length;Ct++)nt(Et[Ct],st);Et.length===2?G(y,R,L):y.projectionMatrix.copy(R.projectionMatrix),ut($,y,st)};function ut($,Q,mt){mt===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=No*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let xt=null;function Nt($,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){const mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let st=!1;mt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Ct=0;Ct<mt.length;Ct++){const zt=mt[Ct];let ne=null;if(p!==null)ne=p.getViewport(zt);else{const de=u.getViewSubImage(f,zt);ne=de.viewport,Ct===0&&(t.setRenderTargetTextures(x,de.colorTexture,f.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(x))}let Wt=w[Ct];Wt===void 0&&(Wt=new Be,Wt.layers.enable(Ct),Wt.viewport=new ee,w[Ct]=Wt),Wt.matrix.fromArray(zt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(zt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ne.x,ne.y,ne.width,ne.height),Ct===0&&(y.matrix.copy(Wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Wt)}const Et=n.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const Ct=u.getDepthInformation(mt[0]);Ct&&Ct.isValid&&Ct.texture&&_.init(t,Ct,n.renderState)}}for(let mt=0;mt<b.length;mt++){const st=v[mt],Et=b[mt];st!==null&&Et!==void 0&&Et.update(st,Q,c||o)}xt&&xt($,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Ft=new fc;Ft.setAnimationLoop(Nt),this.setAnimationLoop=function($){xt=$},this.dispose=function(){}}}const ki=new ei,Rm=new ie;function Pm(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,hc(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function n(m,d,x,b,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,x,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Se&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Se&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const x=t.get(d),b=x.envMap,v=x.envMapRotation;b&&(m.envMap.value=b,ki.copy(v),ki.x*=-1,ki.y*=-1,ki.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.envMapRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(ki)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,x,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Se&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const x=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Lm(s,t,e,i){let n={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const v=b.program;i.uniformBlockBinding(x,v)}function c(x,b){let v=n[x.id];v===void 0&&(g(x),v=h(x),n[x.id]=v,x.addEventListener("dispose",m));const I=b.program;i.updateUBOMapping(x,I);const C=t.render.frame;r[x.id]!==C&&(f(x),r[x.id]=C)}function h(x){const b=u();x.__bindingPointIndex=b;const v=s.createBuffer(),I=x.__size,C=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,I,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const b=n[x.id],v=x.uniforms,I=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let C=0,R=v.length;C<R;C++){const L=Array.isArray(v[C])?v[C]:[v[C]];for(let w=0,y=L.length;w<y;w++){const P=L[w];if(p(P,C,w,I)===!0){const z=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let Y=0;Y<O.length;Y++){const V=O[Y],q=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,z+W,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,W),W+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(x,b,v,I){const C=x.value,R=b+"_"+v;if(I[R]===void 0)return typeof C=="number"||typeof C=="boolean"?I[R]=C:I[R]=C.clone(),!0;{const L=I[R];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return I[R]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function g(x){const b=x.uniforms;let v=0;const I=16;for(let R=0,L=b.length;R<L;R++){const w=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,P=w.length;y<P;y++){const z=w[y],O=Array.isArray(z.value)?z.value:[z.value];for(let W=0,Y=O.length;W<Y;W++){const V=O[W],q=_(V),G=v%I,nt=G%q.boundary,ut=G+nt;v+=nt,ut!==0&&I-ut<q.storage&&(v+=I-ut),z.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=q.storage}}}const C=v%I;return C>0&&(v+=I-C),x.__size=v,x.__cache={},this}function _(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function d(){for(const x in n)s.deleteBuffer(n[x]);o=[],n={},r={}}return{bind:l,update:c,dispose:d}}class Im{constructor(t={}){const{canvas:e=Mh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Ci,this.toneMappingExposure=1;const v=this;let I=!1,C=0,R=0,L=null,w=-1,y=null;const P=new ee,z=new ee;let O=null;const W=new Lt(0);let Y=0,V=e.width,q=e.height,G=1,nt=null,ut=null;const xt=new ee(0,0,V,q),Nt=new ee(0,0,V,q);let Ft=!1;const $=new Jo;let Q=!1,mt=!1;const st=new ie,Et=new ie,Ct=new T,zt=new ee,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function de(){return L===null?G:1}let F=i;function Oe(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),F===null){const U="webgl2";if(F=Oe(U,E),F===null)throw Oe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let kt,Ht,wt,oe,bt,A,M,B,K,J,j,Mt,at,dt,Xt,tt,ft,At,Rt,pt,Vt,Bt,se,D;function ot(){kt=new Bf(F),kt.init(),Bt=new Sm(F,kt),Ht=new Lf(F,kt,t,Bt),wt=new xm(F,kt),Ht.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),oe=new kf(F),bt=new sm,A=new ym(F,kt,wt,bt,Ht,Bt,oe),M=new Df(v),B=new Ff(v),K=new qh(F),se=new Rf(F,K),J=new Of(F,K,oe,se),j=new Vf(F,J,K,oe),Rt=new Hf(F,Ht,A),tt=new If(bt),Mt=new nm(v,M,B,kt,Ht,se,tt),at=new Pm(v,bt),dt=new om,Xt=new dm(kt),At=new Cf(v,M,B,wt,j,p,l),ft=new _m(v,j,Ht),D=new Lm(F,oe,Ht,wt),pt=new Pf(F,kt,oe),Vt=new zf(F,kt,oe),oe.programs=Mt.programs,v.capabilities=Ht,v.extensions=kt,v.properties=bt,v.renderLists=dt,v.shadowMap=ft,v.state=wt,v.info=oe}ot();const X=new Cm(v,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,q,!1))},this.getSize=function(E){return E.set(V,q)},this.setSize=function(E,U,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,q=U,e.width=Math.floor(E*G),e.height=Math.floor(U*G),k===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(V*G,q*G).floor()},this.setDrawingBufferSize=function(E,U,k){V=E,q=U,G=k,e.width=Math.floor(E*k),e.height=Math.floor(U*k),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,U,k,H){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,U,k,H),wt.viewport(P.copy(xt).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Nt)},this.setScissor=function(E,U,k,H){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,U,k,H),wt.scissor(z.copy(Nt).multiplyScalar(G).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(E){wt.setScissorTest(Ft=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){ut=E},this.getClearColor=function(E){return E.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(E=!0,U=!0,k=!0){let H=0;if(E){let N=!1;if(L!==null){const et=L.texture.format;N=et===Ko||et===jo||et===$o}if(N){const et=L.texture.type,ct=et===gi||et===Yi||et===Kn||et===bn||et===qo||et===Yo,gt=At.getClearColor(),_t=At.getClearAlpha(),Pt=gt.r,Dt=gt.g,vt=gt.b;ct?(g[0]=Pt,g[1]=Dt,g[2]=vt,g[3]=_t,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Pt,_[1]=Dt,_[2]=vt,_[3]=_t,F.clearBufferiv(F.COLOR,0,_))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT),k&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),dt.dispose(),Xt.dispose(),bt.dispose(),M.dispose(),B.dispose(),j.dispose(),se.dispose(),D.dispose(),Mt.dispose(),X.dispose(),X.removeEventListener("sessionstart",aa),X.removeEventListener("sessionend",la),Ui.stop()};function Z(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const E=oe.autoReset,U=ft.enabled,k=ft.autoUpdate,H=ft.needsUpdate,N=ft.type;ot(),oe.autoReset=E,ft.enabled=U,ft.autoUpdate=k,ft.needsUpdate=H,ft.type=N}function lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function It(E){const U=E.target;U.removeEventListener("dispose",It),ce(U)}function ce(E){xe(E),bt.remove(E)}function xe(E){const U=bt.get(E).programs;U!==void 0&&(U.forEach(function(k){Mt.releaseProgram(k)}),E.isShaderMaterial&&Mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,k,H,N,et){U===null&&(U=ne);const ct=N.isMesh&&N.matrixWorld.determinant()<0,gt=Dc(E,U,k,H,N);wt.setMaterial(H,ct);let _t=k.index,Pt=1;if(H.wireframe===!0){if(_t=J.getWireframeAttribute(k),_t===void 0)return;Pt=2}const Dt=k.drawRange,vt=k.attributes.position;let qt=Dt.start*Pt,re=(Dt.start+Dt.count)*Pt;et!==null&&(qt=Math.max(qt,et.start*Pt),re=Math.min(re,(et.start+et.count)*Pt)),_t!==null?(qt=Math.max(qt,0),re=Math.min(re,_t.count)):vt!=null&&(qt=Math.max(qt,0),re=Math.min(re,vt.count));const ae=re-qt;if(ae<0||ae===1/0)return;se.setup(N,H,gt,k,_t);let Re,jt=pt;if(_t!==null&&(Re=K.get(_t),jt=Vt,jt.setIndex(Re)),N.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*de()),jt.setMode(F.LINES)):jt.setMode(F.TRIANGLES);else if(N.isLine){let yt=H.linewidth;yt===void 0&&(yt=1),wt.setLineWidth(yt*de()),N.isLineSegments?jt.setMode(F.LINES):N.isLineLoop?jt.setMode(F.LINE_LOOP):jt.setMode(F.LINE_STRIP)}else N.isPoints?jt.setMode(F.POINTS):N.isSprite&&jt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)jt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const yt=N._multiDrawStarts,ni=N._multiDrawCounts,Kt=N._multiDrawCount,Ge=_t?K.get(_t).bytesPerElement:1,$i=bt.get(H).currentProgram.getUniforms();for(let De=0;De<Kt;De++)$i.setValue(F,"_gl_DrawID",De),jt.render(yt[De]/Ge,ni[De])}else if(N.isInstancedMesh)jt.renderInstances(qt,ae,N.count);else if(k.isInstancedBufferGeometry){const yt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ni=Math.min(k.instanceCount,yt);jt.renderInstances(qt,ae,ni)}else jt.render(qt,ae)};function Jt(E,U,k){E.transparent===!0&&E.side===he&&E.forceSinglePass===!1?(E.side=Se,E.needsUpdate=!0,rs(E,U,k),E.side=Li,E.needsUpdate=!0,rs(E,U,k),E.side=he):rs(E,U,k)}this.compile=function(E,U,k=null){k===null&&(k=E),d=Xt.get(k),d.init(U),b.push(d),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),E!==k&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();const H=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const et=N.material;if(et)if(Array.isArray(et))for(let ct=0;ct<et.length;ct++){const gt=et[ct];Jt(gt,k,N),H.add(gt)}else Jt(et,k,N),H.add(et)}),b.pop(),d=null,H},this.compileAsync=function(E,U,k=null){const H=this.compile(E,U,k);return new Promise(N=>{function et(){if(H.forEach(function(ct){bt.get(ct).currentProgram.isReady()&&H.delete(ct)}),H.size===0){N(E);return}setTimeout(et,10)}kt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Ve=null;function ii(E){Ve&&Ve(E)}function aa(){Ui.stop()}function la(){Ui.start()}const Ui=new fc;Ui.setAnimationLoop(ii),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(E){Ve=E,X.setAnimationLoop(E),E===null?Ui.stop():Ui.start()},X.addEventListener("sessionstart",aa),X.addEventListener("sessionend",la),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,U,L),d=Xt.get(E,b.length),d.init(U),b.push(d),Et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Et),mt=this.localClippingEnabled,Q=tt.init(this.clippingPlanes,mt),m=dt.get(E,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){const et=v.xr.getDepthSensingMesh();et!==null&&hr(et,U,-1/0,v.sortObjects)}hr(E,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,ut),Wt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Wt&&At.addToRenderList(m,E),this.info.render.frame++,Q===!0&&tt.beginShadows();const k=d.state.shadowsArray;ft.render(k,E,U),Q===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(d.setupLights(),U.isArrayCamera){const et=U.cameras;if(N.length>0)for(let ct=0,gt=et.length;ct<gt;ct++){const _t=et[ct];ha(H,N,E,_t)}Wt&&At.render(E);for(let ct=0,gt=et.length;ct<gt;ct++){const _t=et[ct];ca(m,E,_t,_t.viewport)}}else N.length>0&&ha(H,N,E,U),Wt&&At.render(E),ca(m,E,U);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(v,E,U),se.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],Q===!0&&tt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function hr(E,U,k,H){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){H&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Et);const ct=j.update(E),gt=E.material;gt.visible&&m.push(E,ct,gt,k,zt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const ct=j.update(E),gt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),zt.copy(ct.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(Et)),Array.isArray(gt)){const _t=ct.groups;for(let Pt=0,Dt=_t.length;Pt<Dt;Pt++){const vt=_t[Pt],qt=gt[vt.materialIndex];qt&&qt.visible&&m.push(E,ct,qt,k,zt.z,vt)}}else gt.visible&&m.push(E,ct,gt,k,zt.z,null)}}const et=E.children;for(let ct=0,gt=et.length;ct<gt;ct++)hr(et[ct],U,k,H)}function ca(E,U,k,H){const N=E.opaque,et=E.transmissive,ct=E.transparent;d.setupLightsView(k),Q===!0&&tt.setGlobalState(v.clippingPlanes,k),H&&wt.viewport(P.copy(H)),N.length>0&&ss(N,U,k),et.length>0&&ss(et,U,k),ct.length>0&&ss(ct,U,k),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ha(E,U,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new je(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?pi:gi,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gt.workingColorSpace}));const et=d.state.transmissionRenderTarget[H.id],ct=H.viewport||P;et.setSize(ct.z,ct.w);const gt=v.getRenderTarget();v.setRenderTarget(et),v.getClearColor(W),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&At.render(k);const _t=v.toneMapping;v.toneMapping=Ci;const Pt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),Q===!0&&tt.setGlobalState(v.clippingPlanes,H),ss(E,k,H),A.updateMultisampleRenderTarget(et),A.updateRenderTargetMipmap(et),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let vt=0,qt=U.length;vt<qt;vt++){const re=U[vt],ae=re.object,Re=re.geometry,jt=re.material,yt=re.group;if(jt.side===he&&ae.layers.test(H.layers)){const ni=jt.side;jt.side=Se,jt.needsUpdate=!0,ua(ae,k,H,Re,jt,yt),jt.side=ni,jt.needsUpdate=!0,Dt=!0}}Dt===!0&&(A.updateMultisampleRenderTarget(et),A.updateRenderTargetMipmap(et))}v.setRenderTarget(gt),v.setClearColor(W,Y),Pt!==void 0&&(H.viewport=Pt),v.toneMapping=_t}function ss(E,U,k){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,et=E.length;N<et;N++){const ct=E[N],gt=ct.object,_t=ct.geometry,Pt=H===null?ct.material:H,Dt=ct.group;gt.layers.test(k.layers)&&ua(gt,U,k,_t,Pt,Dt)}}function ua(E,U,k,H,N,et){E.onBeforeRender(v,U,k,H,N,et),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(v,U,k,H,E,et),N.transparent===!0&&N.side===he&&N.forceSinglePass===!1?(N.side=Se,N.needsUpdate=!0,v.renderBufferDirect(k,U,H,N,E,et),N.side=Li,N.needsUpdate=!0,v.renderBufferDirect(k,U,H,N,E,et),N.side=he):v.renderBufferDirect(k,U,H,N,E,et),E.onAfterRender(v,U,k,H,N,et)}function rs(E,U,k){U.isScene!==!0&&(U=ne);const H=bt.get(E),N=d.state.lights,et=d.state.shadowsArray,ct=N.state.version,gt=Mt.getParameters(E,N.state,et,U,k),_t=Mt.getProgramCacheKey(gt);let Pt=H.programs;H.environment=E.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(E.isMeshStandardMaterial?B:M).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",It),Pt=new Map,H.programs=Pt);let Dt=Pt.get(_t);if(Dt!==void 0){if(H.currentProgram===Dt&&H.lightsStateVersion===ct)return fa(E,gt),Dt}else gt.uniforms=Mt.getUniforms(E),E.onBeforeCompile(gt,v),Dt=Mt.acquireProgram(gt,_t),Pt.set(_t,Dt),H.uniforms=gt.uniforms;const vt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(vt.clippingPlanes=tt.uniform),fa(E,gt),H.needsLights=Nc(E),H.lightsStateVersion=ct,H.needsLights&&(vt.ambientLightColor.value=N.state.ambient,vt.lightProbe.value=N.state.probe,vt.directionalLights.value=N.state.directional,vt.directionalLightShadows.value=N.state.directionalShadow,vt.spotLights.value=N.state.spot,vt.spotLightShadows.value=N.state.spotShadow,vt.rectAreaLights.value=N.state.rectArea,vt.ltc_1.value=N.state.rectAreaLTC1,vt.ltc_2.value=N.state.rectAreaLTC2,vt.pointLights.value=N.state.point,vt.pointLightShadows.value=N.state.pointShadow,vt.hemisphereLights.value=N.state.hemi,vt.directionalShadowMap.value=N.state.directionalShadowMap,vt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,vt.spotShadowMap.value=N.state.spotShadowMap,vt.spotLightMatrix.value=N.state.spotLightMatrix,vt.spotLightMap.value=N.state.spotLightMap,vt.pointShadowMap.value=N.state.pointShadowMap,vt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Dt,H.uniformsList=null,Dt}function da(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Gs.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function fa(E,U){const k=bt.get(E);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function Dc(E,U,k,H,N){U.isScene!==!0&&(U=ne),A.resetTextureUnits();const et=U.fog,ct=H.isMeshStandardMaterial?U.environment:null,gt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Cn,_t=(H.isMeshStandardMaterial?B:M).get(H.envMap||ct),Pt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Dt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),vt=!!k.morphAttributes.position,qt=!!k.morphAttributes.normal,re=!!k.morphAttributes.color;let ae=Ci;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ae=v.toneMapping);const Re=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,jt=Re!==void 0?Re.length:0,yt=bt.get(H),ni=d.state.lights;if(Q===!0&&(mt===!0||E!==y)){const ze=E===y&&H.id===w;tt.setState(H,E,ze)}let Kt=!1;H.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==ni.state.version||yt.outputColorSpace!==gt||N.isBatchedMesh&&yt.batching===!1||!N.isBatchedMesh&&yt.batching===!0||N.isBatchedMesh&&yt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&yt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&yt.instancing===!1||!N.isInstancedMesh&&yt.instancing===!0||N.isSkinnedMesh&&yt.skinning===!1||!N.isSkinnedMesh&&yt.skinning===!0||N.isInstancedMesh&&yt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&yt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&yt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&yt.instancingMorph===!1&&N.morphTexture!==null||yt.envMap!==_t||H.fog===!0&&yt.fog!==et||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==tt.numPlanes||yt.numIntersection!==tt.numIntersection)||yt.vertexAlphas!==Pt||yt.vertexTangents!==Dt||yt.morphTargets!==vt||yt.morphNormals!==qt||yt.morphColors!==re||yt.toneMapping!==ae||yt.morphTargetsCount!==jt)&&(Kt=!0):(Kt=!0,yt.__version=H.version);let Ge=yt.currentProgram;Kt===!0&&(Ge=rs(H,U,N));let $i=!1,De=!1,Un=!1;const le=Ge.getUniforms(),Ze=yt.uniforms;if(wt.useProgram(Ge.program)&&($i=!0,De=!0,Un=!0),H.id!==w&&(w=H.id,De=!0),$i||y!==E){wt.buffers.depth.getReversed()?(st.copy(E.projectionMatrix),Sh(st),bh(st),le.setValue(F,"projectionMatrix",st)):le.setValue(F,"projectionMatrix",E.projectionMatrix),le.setValue(F,"viewMatrix",E.matrixWorldInverse);const _i=le.map.cameraPosition;_i!==void 0&&_i.setValue(F,Ct.setFromMatrixPosition(E.matrixWorld)),Ht.logarithmicDepthBuffer&&le.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&le.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,De=!0,Un=!0)}if(N.isSkinnedMesh){le.setOptional(F,N,"bindMatrix"),le.setOptional(F,N,"bindMatrixInverse");const ze=N.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),le.setValue(F,"boneTexture",ze.boneTexture,A))}N.isBatchedMesh&&(le.setOptional(F,N,"batchingTexture"),le.setValue(F,"batchingTexture",N._matricesTexture,A),le.setOptional(F,N,"batchingIdTexture"),le.setValue(F,"batchingIdTexture",N._indirectTexture,A),le.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&le.setValue(F,"batchingColorTexture",N._colorsTexture,A));const Nn=k.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&Rt.update(N,k,Ge),(De||yt.receiveShadow!==N.receiveShadow)&&(yt.receiveShadow=N.receiveShadow,le.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ze.envMap.value=_t,Ze.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Ze.envMapIntensity.value=U.environmentIntensity),De&&(le.setValue(F,"toneMappingExposure",v.toneMappingExposure),yt.needsLights&&Uc(Ze,Un),et&&H.fog===!0&&at.refreshFogUniforms(Ze,et),at.refreshMaterialUniforms(Ze,H,G,q,d.state.transmissionRenderTarget[E.id]),Gs.upload(F,da(yt),Ze,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Gs.upload(F,da(yt),Ze,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&le.setValue(F,"center",N.center),le.setValue(F,"modelViewMatrix",N.modelViewMatrix),le.setValue(F,"normalMatrix",N.normalMatrix),le.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const ze=H.uniformsGroups;for(let _i=0,vi=ze.length;_i<vi;_i++){const pa=ze[_i];D.update(pa,Ge),D.bind(pa,Ge)}}return Ge}function Uc(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Nc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,U,k){bt.get(E.texture).__webglTexture=U,bt.get(E.depthTexture).__webglTexture=k;const H=bt.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const k=bt.get(E);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,k=0){L=E,C=U,R=k;let H=!0,N=null,et=!1,ct=!1;if(E){const _t=bt.get(E);if(_t.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(_t.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(_t.__hasExternalTextures)A.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const vt=E.depthTexture;if(_t.__boundDepthTexture!==vt){if(vt!==null&&bt.has(vt)&&(E.width!==vt.image.width||E.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ct=!0);const Dt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[U])?N=Dt[U][k]:N=Dt[U],et=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?N=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?N=Dt[k]:N=Dt,P.copy(E.viewport),z.copy(E.scissor),O=E.scissorTest}else P.copy(xt).multiplyScalar(G).floor(),z.copy(Nt).multiplyScalar(G).floor(),O=Ft;if(wt.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&wt.drawBuffers(E,N),wt.viewport(P),wt.scissor(z),wt.setScissorTest(O),et){const _t=bt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,k)}else if(ct){const _t=bt.get(E.texture),Pt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.__webglTexture,k||0,Pt)}w=-1},this.readRenderTargetPixels=function(E,U,k,H,N,et,ct){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){wt.bindFramebuffer(F.FRAMEBUFFER,gt);try{const _t=E.texture,Pt=_t.format,Dt=_t.type;if(!Ht.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-H&&k>=0&&k<=E.height-N&&F.readPixels(U,k,H,N,Bt.convert(Pt),Bt.convert(Dt),et)}finally{const _t=L!==null?bt.get(L).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(E,U,k,H,N,et,ct){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){const _t=E.texture,Pt=_t.format,Dt=_t.type;if(!Ht.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-H&&k>=0&&k<=E.height-N){wt.bindFramebuffer(F.FRAMEBUFFER,gt);const vt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.bufferData(F.PIXEL_PACK_BUFFER,et.byteLength,F.STREAM_READ),F.readPixels(U,k,H,N,Bt.convert(Pt),Bt.convert(Dt),0);const qt=L!==null?bt.get(L).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,qt);const re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yh(F,re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,et),F.deleteBuffer(vt),F.deleteSync(re),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,k=0){E.isTexture!==!0&&(Yn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-k),N=Math.floor(E.image.width*H),et=Math.floor(E.image.height*H),ct=U!==null?U.x:0,gt=U!==null?U.y:0;A.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,k,0,0,ct,gt,N,et),wt.unbindTexture()},this.copyTextureToTexture=function(E,U,k=null,H=null,N=0){E.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,k=null);let et,ct,gt,_t,Pt,Dt,vt,qt,re;const ae=E.isCompressedTexture?E.mipmaps[N]:E.image;k!==null?(et=k.max.x-k.min.x,ct=k.max.y-k.min.y,gt=k.isBox3?k.max.z-k.min.z:1,_t=k.min.x,Pt=k.min.y,Dt=k.isBox3?k.min.z:0):(et=ae.width,ct=ae.height,gt=ae.depth||1,_t=0,Pt=0,Dt=0),H!==null?(vt=H.x,qt=H.y,re=H.z):(vt=0,qt=0,re=0);const Re=Bt.convert(U.format),jt=Bt.convert(U.type);let yt;U.isData3DTexture?(A.setTexture3D(U,0),yt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),yt=F.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),yt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const ni=F.getParameter(F.UNPACK_ROW_LENGTH),Kt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ge=F.getParameter(F.UNPACK_SKIP_PIXELS),$i=F.getParameter(F.UNPACK_SKIP_ROWS),De=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ae.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,_t),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Dt);const Un=E.isDataArrayTexture||E.isData3DTexture,le=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Ze=bt.get(E),Nn=bt.get(U),ze=bt.get(Ze.__renderTarget),_i=bt.get(Nn.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,ze.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let vi=0;vi<gt;vi++)Un&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,N,Dt+vi),E.isDepthTexture?(le&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(U).__webglTexture,N,re+vi),F.blitFramebuffer(_t,Pt,et,ct,vt,qt,et,ct,F.DEPTH_BUFFER_BIT,F.NEAREST)):le?F.copyTexSubImage3D(yt,N,vt,qt,re+vi,_t,Pt,et,ct):F.copyTexSubImage2D(yt,N,vt,qt,re+vi,_t,Pt,et,ct);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else le?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(yt,N,vt,qt,re,et,ct,gt,Re,jt,ae.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(yt,N,vt,qt,re,et,ct,gt,Re,ae.data):F.texSubImage3D(yt,N,vt,qt,re,et,ct,gt,Re,jt,ae):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,vt,qt,et,ct,Re,jt,ae.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,vt,qt,ae.width,ae.height,Re,ae.data):F.texSubImage2D(F.TEXTURE_2D,N,vt,qt,et,ct,Re,jt,ae);F.pixelStorei(F.UNPACK_ROW_LENGTH,ni),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Kt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),F.pixelStorei(F.UNPACK_SKIP_ROWS,$i),F.pixelStorei(F.UNPACK_SKIP_IMAGES,De),N===0&&U.generateMipmaps&&F.generateMipmap(yt),wt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,k=null,H=null,N=0){return E.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),Yn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,k,H,N)},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){C=0,R=0,L=null,wt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Gt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Gt._getUnpackColorSpace()}}class ea{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=i}clone(){return new ea(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dm extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Um{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uo,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const be=new T;class $s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Qe(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=te(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qe(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qe(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qe(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qe(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),i=te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),i=te(i,this.array),n=te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),i=te(i,this.array),n=te(n,this.array),r=te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ia extends Di{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hn;const kn=new T,un=new T,dn=new T,fn=new St,Hn=new St,xc=new ie,As=new T,Vn=new T,Cs=new T,ul=new St,Hr=new St,dl=new St;class Mc extends fe{constructor(t=new ia){if(super(),this.isSprite=!0,this.type="Sprite",hn===void 0){hn=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Um(e,5);hn.setIndex([0,1,2,0,2,3]),hn.setAttribute("position",new $s(i,3,0,!1)),hn.setAttribute("uv",new $s(i,2,3,!1))}this.geometry=hn,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),un.setFromMatrixScale(this.matrixWorld),xc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&un.multiplyScalar(-dn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const o=this.center;Rs(As.set(-.5,-.5,0),dn,o,un,n,r),Rs(Vn.set(.5,-.5,0),dn,o,un,n,r),Rs(Cs.set(.5,.5,0),dn,o,un,n,r),ul.set(0,0),Hr.set(1,0),dl.set(1,1);let a=t.ray.intersectTriangle(As,Vn,Cs,!1,kn);if(a===null&&(Rs(Vn.set(-.5,.5,0),dn,o,un,n,r),Hr.set(0,1),a=t.ray.intersectTriangle(As,Cs,Vn,!1,kn),a===null))return;const l=t.ray.origin.distanceTo(kn);l<t.near||l>t.far||e.push({distance:l,point:kn.clone(),uv:He.getInterpolation(kn,As,Vn,Cs,ul,Hr,dl,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Rs(s,t,e,i,n,r){fn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Hn.x=r*fn.x-n*fn.y,Hn.y=n*fn.x+r*fn.y):Hn.copy(fn),s.copy(t),s.x+=Hn.x,s.y+=Hn.y,s.applyMatrix4(xc)}class yc extends Di{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const js=new T,Ks=new T,fl=new ie,Gn=new rr,Ps=new es,Vr=new T,pl=new T;class Nm extends fe{constructor(t=new ue,e=new yc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)js.fromBufferAttribute(e,n-1),Ks.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=js.distanceTo(Ks);t.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(n),Ps.radius+=r,t.ray.intersectsSphere(Ps)===!1)return;fl.copy(n).invert(),Gn.copy(t.ray).applyMatrix4(fl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const d=h.getX(_),x=h.getX(_+1),b=Ls(this,t,Gn,l,d,x);b&&e.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),d=Ls(this,t,Gn,l,_,m);d&&e.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const d=Ls(this,t,Gn,l,_,_+1);d&&e.push(d)}if(this.isLineLoop){const _=Ls(this,t,Gn,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ls(s,t,e,i,n,r){const o=s.geometry.attributes.position;if(js.fromBufferAttribute(o,n),Ks.fromBufferAttribute(o,r),e.distanceSqToSegment(js,Ks,Vr,pl)>i)return;Vr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Vr);if(!(l<t.near||l>t.far))return{distance:l,point:pl.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const ml=new T,gl=new T;class Fm extends Nm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)ml.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+ml.distanceTo(gl);t.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class is extends Di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _l=new ie,Bo=new rr,Is=new es,Ds=new T;class ar extends fe{constructor(t=new ue,e=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Is.copy(i.boundingSphere),Is.applyMatrix4(n),Is.radius+=r,t.ray.intersectsSphere(Is)===!1)return;_l.copy(n).invert(),Bo.copy(t.ray).applyMatrix4(_l);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,_=p;g<_;g++){const m=c.getX(g);Ds.fromBufferAttribute(u,m),vl(Ds,m,l,n,t,e,this)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,_=p;g<_;g++)Ds.fromBufferAttribute(u,g),vl(Ds,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function vl(s,t,e,i,n,r,o){const a=Bo.distanceSqToPoint(s);if(a<e){const l=new T;Bo.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class na extends Te{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tn extends ue{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new T,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=i+u/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ce extends ue{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const _=[],m=i/2;let d=0;x(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(p,2));function x(){const v=new T,I=new T;let C=0;const R=(e-t)/i;for(let L=0;L<=r;L++){const w=[],y=L/r,P=y*(e-t)+t;for(let z=0;z<=n;z++){const O=z/n,W=O*l+a,Y=Math.sin(W),V=Math.cos(W);I.x=P*Y,I.y=-y*i+m,I.z=P*V,u.push(I.x,I.y,I.z),v.set(Y,R,V).normalize(),f.push(v.x,v.y,v.z),p.push(O,1-y),w.push(g++)}_.push(w)}for(let L=0;L<n;L++)for(let w=0;w<r;w++){const y=_[w][L],P=_[w+1][L],z=_[w+1][L+1],O=_[w][L+1];(t>0||w!==0)&&(h.push(y,P,O),C+=3),(e>0||w!==r-1)&&(h.push(P,z,O),C+=3)}c.addGroup(d,C,0),d+=C}function b(v){const I=g,C=new St,R=new T;let L=0;const w=v===!0?t:e,y=v===!0?1:-1;for(let z=1;z<=n;z++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const P=g;for(let z=0;z<=n;z++){const W=z/n*l+a,Y=Math.cos(W),V=Math.sin(W);R.x=w*V,R.y=m*y,R.z=w*Y,u.push(R.x,R.y,R.z),f.push(0,y,0),C.x=Y*.5+.5,C.y=V*.5*y+.5,p.push(C.x,C.y),g++}for(let z=0;z<n;z++){const O=I+z,W=P+z;v===!0?h.push(W,W+1,O):h.push(W+1,W,O),L+=3}c.addGroup(d,L,v===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zs extends Ce{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Zs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lr extends ue{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const b=new T,v=new T,I=new T;for(let C=0;C<e.length;C+=3)p(e[C+0],b),p(e[C+1],v),p(e[C+2],I),l(b,v,I,x)}function l(x,b,v,I){const C=I+1,R=[];for(let L=0;L<=C;L++){R[L]=[];const w=x.clone().lerp(v,L/C),y=b.clone().lerp(v,L/C),P=C-L;for(let z=0;z<=P;z++)z===0&&L===C?R[L][z]=w:R[L][z]=w.clone().lerp(y,z/P)}for(let L=0;L<C;L++)for(let w=0;w<2*(C-L)-1;w++){const y=Math.floor(w/2);w%2===0?(f(R[L][y+1]),f(R[L+1][y]),f(R[L][y])):(f(R[L][y+1]),f(R[L+1][y+1]),f(R[L+1][y]))}}function c(x){const b=new T;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(x),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){const x=new T;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const v=m(x)/2/Math.PI+.5,I=d(x)/Math.PI+.5;o.push(v,1-I)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const b=o[x+0],v=o[x+2],I=o[x+4],C=Math.max(b,v,I),R=Math.min(b,v,I);C>.9&&R<.1&&(b<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),I<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,b){const v=x*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function g(){const x=new T,b=new T,v=new T,I=new T,C=new St,R=new St,L=new St;for(let w=0,y=0;w<r.length;w+=9,y+=6){x.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),C.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),I.copy(x).add(b).add(v).divideScalar(3);const P=m(I);_(C,y+0,x,P),_(R,y+2,b,P),_(L,y+4,v,P)}}function _(x,b,v,I){I<0&&x.x===1&&(o[b]=x.x-1),v.x===0&&v.z===0&&(o[b]=I/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.vertices,t.indices,t.radius,t.details)}}class sa extends lr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sa(t.radius,t.detail)}}class ns extends lr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ns(t.radius,t.detail)}}class Ii extends ue{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/n,p=new T,g=new St;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){const d=r+m/i*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<n;_++){const m=_*(i+1);for(let d=0;d<i;d++){const x=d+m,b=x,v=x+i+1,I=x+i+2,C=x+1;a.push(b,v,C),a.push(v,I,C)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ke extends ue{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new T,f=new T,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){const x=[],b=d/i;let v=0;d===0&&o===0?v=.5/e:d===i&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){const C=I/e;u.x=-t*Math.cos(n+C*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(n+C*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+v,1-b),x.push(c++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){const b=h[d][x+1],v=h[d][x],I=h[d+1][x],C=h[d+1][x+1];(d!==0||o>0)&&p.push(b,v,C),(d!==i-1||l<Math.PI)&&p.push(v,I,C)}this.setIndex(p),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends ue{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const o=[],a=[],l=[],c=[],h=new T,u=new T,f=new T;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const _=g/n*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const _=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,d=(n+1)*(p-1)+g,x=(n+1)*p+g;o.push(_,m,x),o.push(m,d,x)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bm extends we{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ie extends Di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ra extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Om extends ra{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new ie,xl=new T,Ml=new T;class Sc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(xl),Ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ml),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yl=new ie,Wn=new T,Wr=new T;class zm extends Sc{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Wn.setFromMatrixPosition(t.matrixWorld),i.position.copy(Wn),Wr.copy(i.position),Wr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Wr),i.updateMatrixWorld(),n.makeTranslation(-Wn.x,-Wn.y,-Wn.z),yl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl)}}class bc extends ra{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new zm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class km extends Sc{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hm extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new km}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ec{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Sl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Sl(){return performance.now()}const bl=new ie;class wc{constructor(t,e,i=0,n=1/0){this.ray=new rr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bl),this}intersectObject(t,e=!0,i=[]){return Oo(t,this,i,e),i.sort(El),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Oo(t[n],this,i,e);return i.sort(El),i}}function El(s,t){return s.distance-t.distance}function Oo(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Oo(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);const Tc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Dn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vm=new Qo(-1,1,1,-1,0,1);class Gm extends ue{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}}const Wm=new Gm;class oa{constructor(t){this._mesh=new it(Wm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Vm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Xm extends Dn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zn.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new oa(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class wl extends Dn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class qm extends Dn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ym{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new St);this._width=i.width,this._height=i.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xm(Tc),this.copyPass.material.blending=fi,this.clock=new Ec}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wl!==void 0&&(o instanceof wl?i=!0:o instanceof qm&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $m extends Dn{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Lt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const jm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class An extends Dn{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new Lt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,o,{type:pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new je(r,o,{type:pi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new je(r,o,{type:pi});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=jm;this.highPassUniforms=Zn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new St(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Tc;this.copyUniforms=Zn.clone(h.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Yt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Lt,this.oldClearAlpha=1,this.basic=new Tt,this.fsQuad=new oa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new St(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=An.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=An.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}An.BlurDirectionX=new St(1,0);An.BlurDirectionY=new St(0,1);const Km={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Zm extends Dn{constructor(){super();const t=Km;this.uniforms=Zn.clone(t.uniforms),this.material=new Bm({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new oa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Gt.getTransfer(this._outputColorSpace)===Qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Pi=20,Ws=5,Jm=.05,Qm=18,Pe={radius:.5,eyeHeight:1.7,walkSpeed:5.5,sprintSpeed:8.5,maxHp:100,jumpVelocity:6.5},pn={speed:16,duration:.16,cooldown:1.3,doubleTapMs:280,iFrames:.3},Xn={window:3,maxStacks:20,step:.1},Xr=[{kills:2,label:"双杀",bonus:0},{kills:3,label:"三连杀",bonus:.1},{kills:4,label:"四连杀",bonus:.15},{kills:5,label:"五连杀·大杀四方",bonus:.3},{kills:7,label:"七连·势不可挡",bonus:.4},{kills:10,label:"十连·杀戮机器",bonus:.6},{kills:15,label:"十五连·毁灭风暴",bonus:.8},{kills:20,label:"二十连·传奇",bonus:1}],t0=26,e0={moveSpread:.018},Tl=.0022,Al=1e-4,i0=2.6,Cl=Math.PI/2-.05,Us=75,Xs=[{name:"熔火船坞",covers:[[-9,-9,3.2,1.2,1.5],[9,-9,3.2,1.2,1.5],[-9,9,3.2,1.2,1.5],[9,9,3.2,1.2,1.5],[-4.5,0,1.2,3.2,1.5],[4.5,0,1.2,3.2,1.5],[0,-12.5,2.2,2.2,1.5],[0,12.5,2.2,2.2,1.5],[0,0,2,2,2.4]]},{name:"冰晶裂原",covers:[[-10,-7,1.2,10,1.5],[10,-7,1.2,10,1.5],[-10,7,1.2,10,1.5],[10,7,1.2,10,1.5],[0,-11,8,1.2,1.5],[0,8.5,8,1.2,1.5],[-5,0,2.2,2.2,1.5],[5,0,2.2,2.2,1.5]]},{name:"轨道天穹",covers:[[-6,-6,2.4,2.4,2.8],[6,-6,2.4,2.4,2.8],[-6,6,2.4,2.4,2.8],[6,6,2.4,2.4,2.8],[-13,0,2,2,1.5],[13,0,2,2,1.5],[0,-14,2,2,1.5],[0,10,2,2,1.5],[-13,-13,3,1.2,1.5],[13,13,3,1.2,1.5]]},{name:"异星遗迹",covers:[[8,0,2.6,2.6,2.2],[-8,0,2.6,2.6,2.2],[0,8,2.6,2.6,2.2],[5.7,5.7,2.2,2.2,1.5],[-5.7,5.7,2.2,2.2,1.5],[5.7,-5.7,2.2,2.2,1.5],[-5.7,-5.7,2.2,2.2,1.5],[0,-13,2.2,2.2,1.5],[14,14,3.2,1.2,1.5],[-14,-14,3.2,1.2,1.5]]}],Ns=Xs.map(s=>s.name),Rl=[{skyTop:"#170502",skyMid:"#3a0e04",skyBottom:"#69200a",fog:1706501,fogNear:30,fogFar:130,floor:2365974,grid:[16742959,2757640],wall:2827040,glow:16742959,hemiSky:14191194,hemiGround:2101256,rim:16757370,rimIntensity:.95,point:16747068,pointIntensity:50,cover:3813160,coverTop:16747586},{skyTop:"#03101d",skyMid:"#0a2438",skyBottom:"#1d4a66",fog:728363,fogNear:26,fogFar:135,floor:1779507,grid:[8377599,1319470],wall:2899278,glow:10479871,hemiSky:11065584,hemiGround:1450542,rim:13625855,rimIntensity:1.15,point:10479871,pointIntensity:46,cover:3491932,coverTop:8377599},{skyTop:"#020210",skyMid:"#080b28",skyBottom:"#151d4a",fog:461336,fogNear:32,fogFar:150,floor:1250857,grid:[9072639,1645619],wall:2303551,glow:9072639,hemiSky:9082072,hemiGround:1184294,rim:11116543,rimIntensity:1.05,point:10128639,pointIntensity:48,cover:3093330,coverTop:9072639},{skyTop:"#02120a",skyMid:"#062417",skyBottom:"#0e3b25",fog:464398,fogNear:28,fogFar:138,floor:1451035,grid:[5234826,1188890],wall:2372904,glow:5570463,hemiSky:8378536,hemiGround:990998,rim:9437118,rimIntensity:.9,point:5562506,pointIntensity:42,cover:2900532,coverTop:5570463}];function n0(s){const t=Pi,e=[],i=[],n=new Om(9417944,1317414,.75);s.add(n);const r=new Hm(10470399,1.1);r.position.set(28,42,-18),s.add(r);const o=[];for(const[W,Y]of[[-10,-10],[10,-10],[-10,10],[10,10]]){const V=new bc(8377599,55,34,2);V.position.set(W,4.2,Y),s.add(V),o.push(V)}s.background=new Lt(329485),s.fog=new ea(329485,30,150);const a=new Tt({side:Se,fog:!1,depthWrite:!1}),l=new it(new Ke(150,24,16),a);s.add(l);const c=new Ie({color:1449257,roughness:.85,metalness:.1}),h=new it(new Pn(t*2+2,t*2+2),c);h.rotation.x=-Math.PI/2,s.add(h);const u=new yc({color:2781071}),f=r0(t*2,20,u);f.position.y=.02,s.add(f);const p=new Tt({color:2086911,transparent:!0,opacity:.28,side:he,blending:Yt,depthWrite:!1}),g=new it(new Ii(2.4,2.7,48),p);g.rotation.x=-Math.PI/2,g.position.y=.03,s.add(g);const _=new Tt({color:3073736,transparent:!0,opacity:.12,blending:Yt,depthWrite:!1}),m=new Tn(1.1,24);for(const[W,Y]of[[-16,-16],[16,-16],[-16,16],[16,16]]){const V=new it(m,_);V.rotation.x=-Math.PI/2,V.position.set(W,.03,Y),s.add(V)}const d=new Ie({color:2305600,roughness:.6,metalness:.25}),x=new Tt({color:2086911}),b=(W,Y,V,q)=>{const G=new $t(W,Ws,Y),nt=new it(G,d);nt.position.set(V,Ws/2,q),s.add(nt),i.push(nt),e.push({minX:V-W/2,maxX:V+W/2,minZ:q-Y/2,maxZ:q+Y/2,height:Ws})},v=1;b(t*2+v*2,v,0,-20.5),b(t*2+v*2,v,0,t+v/2),b(v,t*2+v*2,-20.5,0),b(v,t*2+v*2,t+v/2,0);const I=3;for(const[W,Y,V,q]of[[t*2,.06,0,-t+.04],[t*2,.06,0,t-.04],[.06,t*2,-t+.04,0],[.06,t*2,t-.04,0]]){const G=new it(new $t(W,.14,Y),x);G.position.set(V,I,q),s.add(G)}const C=e.length,R=i.length,L=new Ie({color:2898510,roughness:.6,metalness:.2}),w=new Tt({color:1620128}),y=new me;s.add(y);const P=s0(s),z=Rl.map(()=>{const W=new me;return W.visible=!1,s.add(W),W});l0(z[0]),c0(z[1]),h0(z[2]),u0(z[3]);const O={obstacles:e,collidables:i,layoutName:Xs[0].name,spawnPoints:[new T(-17,0,-17),new T(17,0,-17),new T(-17,0,17),new T(17,0,17),new T(0,0,-17),new T(0,0,17),new T(-17,0,0),new T(17,0,0)],setLayout(W){var xt,Nt;const Y=Xs.length,V=(Math.floor(W)%Y+Y)%Y,q=Rl[V],G=s.fog;G.color.setHex(q.fog),G.near=q.fogNear,G.far=q.fogFar,s.background.setHex(q.fog),n.color.setHex(q.hemiSky),n.groundColor.setHex(q.hemiGround),r.color.setHex(q.rim),r.intensity=q.rimIntensity;for(const Ft of o)Ft.color.setHex(q.point),Ft.intensity=q.pointIntensity;(xt=a.map)==null||xt.dispose(),a.map=o0(q),a.needsUpdate=!0;const nt=V===2?.9:V===1?.45:.3;P[0].material.opacity=nt*.8,P[1].material.opacity=nt,c.color.setHex(q.floor),u.color.setHex(q.grid[0]),d.color.setHex(q.wall),x.color.setHex(q.glow),p.color.setHex(q.glow),_.color.setHex(q.glow),L.color.setHex(q.cover),w.color.setHex(q.coverTop),z.forEach((Ft,$)=>Ft.visible=$===V);for(const Ft of[...y.children])y.remove(Ft),(Nt=Ft.geometry)==null||Nt.dispose();e.length=C,i.length=R;const ut=Xs[V];O.layoutName=ut.name;for(const[Ft,$,Q,mt,st]of ut.covers){const Et=new $t(Q,st,mt),Ct=new it(Et,L);Ct.position.set(Ft,st/2,$),y.add(Ct),i.push(Ct);const zt=new $t(Q*.96,.05,mt*.96),ne=new it(zt,w);ne.position.set(Ft,st+.026,$),y.add(ne),e.push({minX:Ft-Q/2,maxX:Ft+Q/2,minZ:$-mt/2,maxZ:$+mt/2,height:st})}}};return O.setLayout(0),O}function s0(s){return[[900,1.4,.55],[140,2.6,.7]].map(([e,i,n])=>{const r=new ue;r.setAttribute("position",new Ae(a0(e,140),3));const o=new is({color:13625327,size:i,sizeAttenuation:!1,transparent:!0,opacity:n,fog:!1,depthWrite:!1}),a=new ar(r,o);return s.add(a),a})}function r0(s,t,e){const i=[],n=s/2;for(let o=0;o<=t;o++){const a=-n+o/t*s;i.push(-n,0,a,n,0,a),i.push(a,0,-n,a,0,n)}const r=new ue;return r.setAttribute("position",new Zt(i,3)),new Fm(r,e)}function o0(s){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);i.addColorStop(0,s.skyTop),i.addColorStop(.5,s.skyMid),i.addColorStop(1,s.skyBottom),e.fillStyle=i,e.fillRect(0,0,1024,512);for(const[r,o,a,l]of[[220,170,200,.14],[720,120,250,.12],[480,300,170,.1]]){const c=e.createRadialGradient(r,o,0,r,o,a);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(r-a,o-a,a*2,a*2)}const n=new na(t);return n.colorSpace=Fe,n}function a0(s,t){const e=new Float32Array(s*3);for(let i=0;i<s;i++){const n=Math.random()*Math.PI*2,r=Math.random()*.95+.02,o=Math.sqrt(Math.max(0,1-r*r));e[i*3]=Math.cos(n)*o*t,e[i*3+1]=r*t,e[i*3+2]=Math.sin(n)*o*t}return e}function cr(s){let t=s;return()=>(t=t*16807%2147483647,t/2147483647)}function l0(s){const t=cr(7),e=new Tt({color:1707272}),i=new Tt({color:16738858});for(let c=0;c<14;c++){const h=c/14*Math.PI*2+t()*.4,u=58+t()*50,f=5+t()*9,p=12+t()*30,g=Math.cos(h)*u,_=Math.sin(h)*u,m=new it(new $t(f,p,f),e);m.position.set(g,p/2-2,_),s.add(m);const d=new it(new $t(f*.5,.6,f*.5),i);d.position.set(g,p-1.6,_),s.add(d)}const n=new Tt({color:16734751,transparent:!0,opacity:.85,blending:Yt,depthWrite:!1});for(const[c,h,u,f]of[[-14,-3.5,5,.5],[14,3.5,5,.5],[-3.5,-15.5,.5,4],[3.5,15.5,.5,4],[-14,10,4,.5],[14,-10,4,.5]]){const p=new it(new $t(u,.06,f),n);p.position.set(c,.05,h),s.add(p)}const r=new ue,o=new Float32Array(180);for(let c=0;c<60;c++)o[c*3]=(t()-.5)*40,o[c*3+1]=t()*8,o[c*3+2]=(t()-.5)*40;r.setAttribute("position",new Ae(o,3));const a=new ar(r,new is({color:16752720,size:.12,transparent:!0,opacity:.8,blending:Yt,depthWrite:!1}));s.add(a);const l=()=>{if(s.visible){const c=r.attributes.position.array;for(let h=0;h<60;h++)c[h*3+1]+=.016*(.8+h%5*.25),c[h*3+1]>9&&(c[h*3+1]=0);r.attributes.position.needsUpdate=!0}requestAnimationFrame(l)};requestAnimationFrame(l)}function c0(s){const t=cr(13),e=new Tt({color:1454143});for(let l=0;l<12;l++){const c=l/12*Math.PI*2+t()*.5,h=62+t()*48,u=8+t()*16,f=10+t()*26,p=new it(new Zs(u,f,5),e);p.position.set(Math.cos(c)*h,f/2-3,Math.sin(c)*h),p.rotation.y=t()*Math.PI,s.add(p)}const i=new Ie({color:10479871,roughness:.15,metalness:.1,transparent:!0,opacity:.85,emissive:2781071,emissiveIntensity:.6});for(const[l,c]of[[-16.5,-16.5],[16.5,-16.5],[-16.5,16.5],[16.5,16.5]]){const h=new me;for(let u=0;u<3;u++){const f=.8+t()*1.4,p=new it(new Zs(.35+t()*.3,f,4),i);p.position.set((t()-.5)*1.4,f/2,(t()-.5)*1.4),p.rotation.set((t()-.5)*.4,t()*Math.PI,(t()-.5)*.4),h.add(p)}h.position.set(l,0,c),s.add(h)}const n=new ue,r=new Float32Array(420);for(let l=0;l<140;l++)r[l*3]=(t()-.5)*44,r[l*3+1]=t()*9,r[l*3+2]=(t()-.5)*44;n.setAttribute("position",new Ae(r,3));const o=new ar(n,new is({color:14677247,size:.1,transparent:!0,opacity:.7,depthWrite:!1}));s.add(o);const a=()=>{if(s.visible){const l=n.attributes.position.array;for(let c=0;c<140;c++)l[c*3]+=.05+c%7*.01,l[c*3+1]-=.012,l[c*3]>22&&(l[c*3]=-22),l[c*3+1]<0&&(l[c*3+1]=9);n.attributes.position.needsUpdate=!0}requestAnimationFrame(a)};requestAnimationFrame(a)}function h0(s){const t=new it(new Ke(34,28,20),new Tt({color:1780309,fog:!1}));t.position.set(0,26,-110),s.add(t);const e=new it(new Ke(36.5,28,20),new Tt({color:5930968,transparent:!0,opacity:.22,side:Se,fog:!1,blending:Yt,depthWrite:!1}));e.position.copy(t.position),s.add(e);const i=new it(new In(52,1.2,8,90),new Tt({color:9072639,transparent:!0,opacity:.5,fog:!1}));i.position.copy(t.position),i.rotation.set(1.35,.2,.3),s.add(i);const n=new Tt({color:2304586}),r=[],o=cr(23);for(let c=0;c<8;c++){const h=1.5+o()*3,u=new it(new $t(h,h*.4,h*.7),n),f=c/8*Math.PI*2;u.userData={angle:f,dist:70+o()*30,y:12+o()*26},s.add(u),r.push(u)}let a=0;const l=()=>{if(s.visible){a+=.004;for(const c of r){const{angle:h,dist:u,y:f}=c.userData,p=h+a;c.position.set(Math.cos(p)*u,f,Math.sin(p)*u),c.rotation.y+=.002}}requestAnimationFrame(l)};requestAnimationFrame(l)}function u0(s){const t=cr(31),e=new Tt({color:859924}),i=new Tt({color:5570463});for(let u=0;u<12;u++){const f=u/12*Math.PI*2+t()*.4,p=60+t()*45,g=3+t()*5,_=14+t()*30,m=Math.cos(f)*p,d=Math.sin(f)*p,x=new it(new $t(g,_,g),e);x.position.set(m,_/2-2,d),s.add(x);const b=new it(new $t(g*.3,.5,g*1.04),i);b.position.set(m,_-3,d),s.add(b)}const n=new Ie({color:2920282,emissive:5570463,emissiveIntensity:.55,roughness:.7}),r=new Ke(.28,10,8);for(const[u,f]of[[-17,-17],[17,-17],[-17,17],[17,17],[-17,0],[17,0]])for(let p=0;p<3;p++){const g=.6+t()*1.2,_=new it(new Ce(.05,.09,g,5),n),m=u+(t()-.5)*1.6,d=f+(t()-.5)*1.6;_.position.set(m,g/2,d),s.add(_);const x=new it(r,n);x.position.set(m,g+.2,d),s.add(x)}const o=new ue,a=new Float32Array(240);for(let u=0;u<80;u++)a[u*3]=(t()-.5)*42,a[u*3+1]=t()*7,a[u*3+2]=(t()-.5)*42;o.setAttribute("position",new Ae(a,3));const l=new ar(o,new is({color:9437112,size:.14,transparent:!0,opacity:.65,blending:Yt,depthWrite:!1}));s.add(l);let c=0;const h=()=>{if(s.visible){c+=.016;const u=o.attributes.position.array;for(let f=0;f<80;f++)u[f*3+1]+=.008+f%4*.004,u[f*3]+=Math.sin(c+f)*.004,u[f*3+1]>7.5&&(u[f*3+1]=0);o.attributes.position.needsUpdate=!0}requestAnimationFrame(h)};requestAnimationFrame(h)}const Pl=1.3,qr={lava:{color:16734751,dmg:8,slow:1,duration:4.5,period:11},spore:{color:8257374,dmg:4,slow:.7,duration:5.5,period:13},grid:{color:9072639,dmg:7,slow:1,duration:3.5,period:12}};class d0{constructor(t,e,i){S(this,"root",new me);S(this,"audio");S(this,"cb");S(this,"zones",[]);S(this,"vents",[]);S(this,"gusts",[]);S(this,"active",!1);S(this,"slowMul",1);S(this,"slowSources",[]);S(this,"launchCooldown",0);this.audio=e,this.cb=i,t.add(this.root)}setLayout(t){switch(this.clear(),(t%4+4)%4){case 0:this.zone("lava",-13,8,2.6,"熔岩槽"),this.zone("lava",13,-8,2.6,"熔岩槽"),this.zone("lava",0,-14.5,2.2,"熔岩槽"),this.vent(-8,-12,7,!1,"喷焰口"),this.vent(8,12,8.5,!1,"喷焰口"),this.vent(13,-2.5,10,!0,"蒸汽喷口");break;case 1:this.zone("spore",-11,-10,2.8,"冰雾区"),this.zone("spore",11,9,2.8,"冰雾区"),this.gust(-14.5,8,"裂谷风穴"),this.gust(14.5,10,"裂谷风穴"),this.vent(-4.5,12,9,!1,"冰爆节点"),this.vent(5,-11,11,!1,"冰爆节点");break;case 2:this.gust(-9,7.5,"弹射气流"),this.gust(9,9.5,"弹射气流"),this.zone("grid",-12,3,2.4,"过载电网"),this.zone("grid",12,-3,2.4,"过载电网"),this.vent(0,14.5,9,!0,"护盾脉冲");break;case 3:this.zone("spore",-9,-12,3,"孢子云"),this.zone("spore",10,10,3,"孢子云"),this.vent(-13,6,8,!1,"遗迹放电柱"),this.vent(13,-6,10,!1,"遗迹放电柱"),this.zone("grid",0,-6.5,1.9,"地裂根须");break}}setActive(t){this.active=t,t||(this.slowSources=[],this.slowMul=1,this.launchCooldown=0,this.cb.setSlow(1))}tick(t,e){if(!this.active)return;this.slowSources=[],this.launchCooldown=Math.max(0,this.launchCooldown-t);for(const r of this.zones)r.cooldown>0?r.cooldown-=t:r.warn<=0&&r.active<=0&&(r.warn=Pl,r.cooldown=r.warnPeriod+r.activeDuration,r.warnMesh.visible=!0,this.audio.enemyShoot(),this.cb.onWarning(r.warnText));for(const r of this.vents)r.cooldown>0?r.cooldown-=t:r.warn<=0&&(r.warn=Pl,this.audio.enemyShoot(),this.cb.onWarning(r.warnText));for(const r of this.gusts)r.cooldown>0?r.cooldown-=t:r.warn<=0&&r.active<=0&&(r.warn=1.1,r.cooldown=r.period,this.audio.enemyShoot(),this.cb.onWarning(r.warnText));const i=.5+.5*Math.sin(performance.now()*.018);for(const r of this.zones){if(r.warn>0){r.warn-=t,r.warnMesh.material.opacity=.12+.38*i,r.warn<=0&&(r.active=r.activeDuration,r.tickAcc=0,r.warnMesh.visible=!1,r.activeMesh.visible=!0,this.audio.explosion(),this.cb.onBurstFeedback(qr[r.kind].color));continue}if(r.active>0){r.active-=t,r.activeMesh.material.opacity=.4+.18*i;const o=qr[r.kind];Math.hypot(e.x-r.x,e.z-r.z)<r.radius&&(o.slow<1&&this.slowSources.push(o.slow),r.tickAcc+=t,r.tickAcc>=.5&&(r.tickAcc=0,this.cb.onTickDamage(o.dmg),this.cb.onTickFeedback())),r.active<=0&&(r.activeMesh.visible=!1)}}for(const r of this.vents)r.warn<=0||(r.warn-=t,r.disc.material.opacity=.25+.55*i,r.warn<=0&&this.fireVent(r,e));for(const r of this.gusts){if(r.warn>0){r.warn-=t,r.strip.material.opacity=.25+.5*i,r.warn<=0&&(r.active=.55,this.audio.dash());continue}r.active>0&&(r.active-=t,r.strip.material.opacity=.85,Math.abs(e.z-r.z)<1.5&&this.launchCooldown<=0&&(this.launchCooldown=.8,this.cb.onLaunch(0,r.dir)),r.active<=0&&(r.strip.material.opacity=.12))}const n=this.slowSources.length?Math.min(...this.slowSources):1;n!==this.slowMul&&(this.slowMul=n,this.cb.setSlow(n))}get slow(){return this.slowMul}fireVent(t,e){const i=t.steam?13625599:16751178,n=new it(new Ce(.45,.85,3.4,10,1,!0),new Tt({color:i,transparent:!0,opacity:.8,blending:Yt,depthWrite:!1,side:he}));n.position.set(t.x,1.7,t.z),this.root.add(n);let r=.5;const o=()=>{if(r-=.016,n.material.opacity=Math.max(0,r*1.6),r<=0){this.root.remove(n),n.geometry.dispose(),n.material.dispose();return}requestAnimationFrame(o)};requestAnimationFrame(o),t.cooldown=t.period,t.disc.material.opacity=.12;const a=Math.hypot(e.x-t.x,e.z-t.z);t.steam?(a<2.6&&this.slowSources.push(.55),this.cb.onBurstFeedback(13625599)):a<2.8&&(this.cb.onBurst(14,t.x,t.z,2.8),this.cb.onBurstFeedback(16738858))}zone(t,e,i,n,r){const o=qr[t],a=l=>{const c=new it(new Tn(n,28),new Tt({color:o.color,transparent:!0,opacity:l,side:he,blending:Yt,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.set(e,.045,i),c.visible=!1,this.root.add(c),c};this.zones.push({kind:t,x:e,z:i,radius:n,warn:0,active:0,cooldown:Math.random()*3+3,warnPeriod:o.period,activeDuration:o.duration,tickAcc:0,warnText:r,warnMesh:a(.2),activeMesh:a(.5)})}vent(t,e,i,n,r){const o=new it(new Tn(1.1,20),new Tt({color:n?13625599:16738858,transparent:!0,opacity:.12,side:he,blending:Yt,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(t,.05,e),this.root.add(o),this.vents.push({x:t,z:e,steam:n,warn:0,cooldown:i*.5,period:i,warnText:r,disc:o})}gust(t,e,i){const n=new it(new Pn(40,2.8),new Tt({color:8377599,transparent:!0,opacity:.12,side:he,blending:Yt,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.set(0,.05,t),this.root.add(n),this.gusts.push({z:t,dir:t>0?-1:1,warn:0,active:0,cooldown:e*.6,period:e,warnText:i,strip:n})}clear(){var t;for(const e of[...this.root.children]){this.root.remove(e);const i=e;(t=i.geometry)==null||t.dispose();const n=i.material;n==null||n.dispose()}this.zones=[],this.vents=[],this.gusts=[]}reset(){this.setActive(!1),this.clear()}}function Ll(s,t,e,i,n=0){for(const r of i)if(!(n>=r.height)&&s>r.minX-e&&s<r.maxX+e&&t>r.minZ-e&&t<r.maxZ+e)return!0;return!1}function Js(s,t,e,i,n,r,o,a=0){let l=s,c=t,h=!1;const u=s+e;e!==0&&(!Ll(u,t,n,r,a)&&Math.abs(u)<o?l=u:h=!0);const f=t+i;return i!==0&&(!Ll(l,f,n,r,a)&&Math.abs(f)<o?c=f:h=!0),{x:l,z:c,blocked:h}}function f0(s,t,e,i){for(const n of i)if(s>n.minX&&s<n.maxX&&e>n.minZ&&e<n.maxZ&&t<n.height)return!0;return!1}class p0{constructor(){S(this,"position",new T(0,Pe.eyeHeight,16));S(this,"yaw",0);S(this,"pitch",0);S(this,"hp",Pe.maxHp);S(this,"maxHp",Pe.maxHp);S(this,"speedMul",1);S(this,"buffSpeedMul",1);S(this,"hazardSlow",1);S(this,"dashCdMul",1);S(this,"launchVX",0);S(this,"launchVZ",0);S(this,"bobPhase",0);S(this,"bobOffset",0);S(this,"shakePitch",0);S(this,"shakeYaw",0);S(this,"shakeTime",0);S(this,"vy",0);S(this,"grounded",!0);S(this,"dashTime",0);S(this,"dashCooldown",0);S(this,"dashIFrames",0);S(this,"dashDirX",0);S(this,"dashDirZ",0)}get isGrounded(){return this.grounded}get isDashing(){return this.dashTime>0}get isInvulnerable(){return this.dashIFrames>0}get dashCooldownFrac(){return Math.min(1,this.dashCooldown/(pn.cooldown*this.dashCdMul))}reset(){this.position.set(0,Pe.eyeHeight,16),this.yaw=0,this.pitch=0,this.hp=Pe.maxHp,this.bobPhase=0,this.bobOffset=0,this.shakeTime=0,this.shakePitch=0,this.shakeYaw=0,this.vy=0,this.grounded=!0,this.maxHp=Pe.maxHp,this.speedMul=1,this.buffSpeedMul=1,this.hazardSlow=1,this.launchVX=0,this.launchVZ=0,this.dashCdMul=1,this.dashTime=0,this.dashCooldown=0,this.dashIFrames=0}jump(){return!this.grounded||this.isDashing?!1:(this.vy=Pe.jumpVelocity,this.grounded=!1,!0)}heal(t){this.hp=Math.min(this.maxHp,this.hp+t)}tryDash(t,e){if(this.dashCooldown>0||this.dashTime>0)return!1;const i=Math.hypot(t,e);return i<.001?!1:(this.dashDirX=t/i,this.dashDirZ=e/i,this.dashTime=pn.duration,this.dashIFrames=pn.iFrames,this.dashCooldown=pn.cooldown*this.dashCdMul,!0)}get dashDir(){return{x:this.dashDirX,z:this.dashDirZ}}addShake(){this.shakeTime=.3}takeDamage(t){return this.hp=Math.max(0,this.hp-t),this.hp<=0}launch(t,e,i=13){this.launchVX=t*i,this.launchVZ=e*i}look(t,e,i,n){this.yaw-=t*i,this.pitch-=e*i,this.pitch=Math.max(-n,Math.min(n,this.pitch))}update(t,e,i,n,r){if(this.shakeTime>0){this.shakeTime-=t;const x=Math.max(this.shakeTime,0)*.05;this.shakePitch=(Math.random()-.5)*x,this.shakeYaw=(Math.random()-.5)*x}else this.shakePitch=0,this.shakeYaw=0;let o=!1;this.grounded||(this.vy-=Qm*t,this.position.y+=this.vy*t,this.position.y<=Pe.eyeHeight&&(this.position.y=Pe.eyeHeight,this.vy=0,this.grounded=!0,o=!0));const a=this.position.y-Pe.eyeHeight,l=Math.abs(this.launchVX)>.01||Math.abs(this.launchVZ)>.01,c=this.launchVX*t,h=this.launchVZ*t;if(l){const x=Math.max(0,1-t*3.2);this.launchVX*=x,this.launchVZ*=x}if(this.dashCooldown=Math.max(0,this.dashCooldown-t),this.dashIFrames=Math.max(0,this.dashIFrames-t),this.dashTime>0){this.dashTime-=t;const x=pn.speed*t,b=Js(this.position.x,this.position.z,this.dashDirX*x+c,this.dashDirZ*x+h,Pe.radius,r,Pi,a);return this.position.x=b.x,this.position.z=b.z,this.bobOffset*=Math.max(0,1-t*8),{moving:!1,landed:o}}const u=Math.sin(this.yaw),f=Math.cos(this.yaw);let p=-u*e+f*i,g=-f*e-u*i;const _=Math.hypot(p,g);if(_<.001&&!l)return this.bobOffset*=Math.max(0,1-t*8),this.bobPhase=0,{moving:!1,landed:o};_>=.001&&(p/=_,g/=_);const m=(n?Pe.sprintSpeed:Pe.walkSpeed)*this.speedMul*this.buffSpeedMul*this.hazardSlow,d=Js(this.position.x,this.position.z,p*m*t+c,g*m*t+h,Pe.radius,r,Pi,a);return this.position.x=d.x,this.position.z=d.z,this.bobPhase+=t*(n?11:8),this.bobOffset=Math.sin(this.bobPhase)*.035,{moving:!0,landed:o}}}const Jn=[{id:"rifle",name:"突击步枪",desc:"制式能量步枪,均衡可靠,任何流派的基础",cost:0,damage:12,pellets:1,spread:.004,moveSpreadMul:1,fireInterval:.11,magSize:30,reloadTime:1.9,recoil:.013,color:3073736,unlockWave:1,bloom:8e-4,evolve:{level:3,name:"涌流模式",desc:"每第 4 发发射贯穿涌流弹,命中触发连锁闪电"}},{id:"smg",name:"冲锋枪",desc:"射速极快,近距离压制力强;12 米外伤害衰减",cost:600,damage:8,pellets:1,spread:.009,moveSpreadMul:.7,fireInterval:.06,magSize:40,reloadTime:1.6,recoil:.008,color:3716863,unlockWave:2,bloom:.0016,falloff:{start:12,end:30,min:.5}},{id:"shotgun",name:"霰弹枪",desc:"一次抛出 8 枚弹丸,近身毁灭性打击;8 米外明显衰减",cost:1e3,damage:12,pellets:8,spread:.05,moveSpreadMul:1.2,fireInterval:.65,magSize:8,reloadTime:2.4,recoil:.03,color:16754237,unlockWave:4,falloff:{start:8,end:20,min:.35},evolve:{level:3,name:"熔毁弹",desc:"每第 3 发装填熔毁弹,命中后爆燃并点燃敌人"}},{id:"sniper",name:"狙击枪",desc:"单发 105 高伤,贯穿最多 3 名敌人,无距离衰减",cost:1500,damage:105,pellets:1,spread:.001,moveSpreadMul:1.5,fireInterval:.85,magSize:5,reloadTime:2.2,recoil:.035,color:11824127,unlockWave:6,pierce:3},{id:"plasma",name:"等离子枪",desc:"高连射能量武器,持续开火精度下降,适合点射爆发",cost:2500,damage:16,pellets:1,spread:.005,moveSpreadMul:.9,fireInterval:.095,magSize:25,reloadTime:1.8,recoil:.012,color:7208798,unlockWave:8,bloom:.003,falloff:{start:18,end:36,min:.6}}],Ai=Jn[0];function Fs(s){return Jn.find(t=>t.id===s)}const hi={maxLevel:5,damagePerLevel:.12,ratePerLevel:.04,magPerLevel:4,reloadPerLevel:.05,cost:s=>300+s*250},Ac=[{id:"medkit",name:"纳米医疗包",desc:"立即回复 50 点生命",cost:750,hotkey:"1",icon:"✚"},{id:"shield",name:"能量护盾",desc:"6 秒免疫所有伤害,期间武器无限弹药",cost:1e3,hotkey:"2",icon:"🛡"},{id:"overload",name:"超载核心",desc:"8 秒内武器伤害翻倍",cost:1250,hotkey:"3",icon:"⚡"}],zo=3,Il=[{id:"damage",name:"火力强化",desc:"所有武器伤害 +10%",maxLevel:5,cost:s=>400+s*300},{id:"health",name:"生命强化",desc:"生命上限 +20,并立即回复 20 点",maxLevel:5,cost:s=>350+s*300},{id:"speed",name:"机动强化",desc:"移动与冲刺速度 +6%",maxLevel:4,cost:s=>300+s*250}];class m0{constructor(t,e,i){S(this,"gun",new me);S(this,"def",Ai);S(this,"ammo",Ai.magSize);S(this,"reloading",!1);S(this,"recoilPitch",0);S(this,"recoilYaw",0);S(this,"infiniteAmmo",!1);S(this,"fireRateMul",1);S(this,"reloadMul",1);S(this,"phaseTint",!1);S(this,"lastShotSpecial","none");S(this,"shotCount",0);S(this,"reloadTimer",0);S(this,"cooldown",0);S(this,"kick",0);S(this,"flashTime",0);S(this,"bloom",0);S(this,"extras",{});S(this,"muzzle");S(this,"flash");S(this,"flashMat");S(this,"flashLight");S(this,"cellMat");S(this,"bodyMesh");S(this,"barrelMesh");S(this,"cellMesh");S(this,"raycaster",new wc);S(this,"collidables",[]);S(this,"effects");S(this,"audio");S(this,"disposables",[]);S(this,"baseDef",Ai);S(this,"level",0);this.effects=e,this.audio=i;const n=new $t(.09,.12,.55),r=new Ie({color:2238513,roughness:.4,metalness:.8}),o=new it(n,r);o.position.set(0,0,-.1),this.gun.add(o),this.bodyMesh=o,this.disposables.push(n,r);const a=new Ce(.025,.025,.4,8),l=new Ie({color:3818578,roughness:.3,metalness:.9}),c=new it(a,l);c.rotation.x=Math.PI/2,c.position.set(0,.02,-.5),this.gun.add(c),this.barrelMesh=c,this.disposables.push(a,l);const h=new $t(.06,.09,.14);this.cellMat=new Tt({color:this.def.color});const u=new it(h,this.cellMat);u.position.set(0,-.08,-.05),this.gun.add(u),this.cellMesh=u,this.disposables.push(h,this.cellMat);const f=new $t(.05,.15,.07),p=new Ie({color:1711912,roughness:.8,metalness:.3}),g=new it(f,p);g.position.set(0,-.13,.12),g.rotation.x=.3,this.gun.add(g),this.disposables.push(f,p),this.buildExtras(p,l),this.muzzle=new fe,this.muzzle.position.set(0,.02,-.72),this.gun.add(this.muzzle);const _=new sa(.08,0);this.flashMat=new Tt({color:16769184,transparent:!0,opacity:.95,blending:Yt,depthWrite:!1}),this.flash=new it(_,this.flashMat),this.flash.position.copy(this.muzzle.position),this.flash.visible=!1,this.gun.add(this.flash),this.disposables.push(_,this.flashMat),this.flashLight=new bc(16764040,0,12,2),this.flashLight.position.copy(this.muzzle.position),this.gun.add(this.flashLight),this.gun.position.set(.28,-.24,-.55),t.add(this.gun),this.applyModel()}setCollidables(t){this.collidables=t}setDefinition(t){this.baseDef=t,this.level=0,this.cellMat.color.setHex(t.color),this.applyModel(),this.applyLevel(),this.reset()}setLevel(t){this.level=Math.max(0,Math.min(t,hi.maxLevel)),this.applyLevel(),this.ammo=Math.min(this.ammo,this.def.magSize)}applyLevel(){const t=this.baseDef,e=this.level;this.def={...t,damage:Math.round(t.damage*(1+hi.damagePerLevel*e)),fireInterval:t.fireInterval*(1-hi.ratePerLevel*e),magSize:t.magSize+hi.magPerLevel*e,reloadTime:t.reloadTime*(1-hi.reloadPerLevel*e)}}applyModel(){this.bodyMesh.scale.set(1,1,1),this.barrelMesh.scale.set(1,1,1),this.cellMesh.scale.set(1,1,1),this.barrelMesh.position.set(0,.02,-.5),this.barrelMesh.visible=this.def.id!=="shotgun";for(const t of Object.keys(this.extras))this.extras[t].visible=t===this.def.id;switch(this.def.id){case"smg":this.bodyMesh.scale.set(.8,.85,.68),this.barrelMesh.scale.set(.8,.55,.8),this.barrelMesh.position.z=-.42;break;case"shotgun":this.bodyMesh.scale.set(1.3,1.2,1);break;case"sniper":this.bodyMesh.scale.set(.85,.95,1.25),this.barrelMesh.scale.set(.6,1.9,.6),this.barrelMesh.position.z=-.66,this.cellMesh.scale.set(.8,.8,1.3);break;case"plasma":this.bodyMesh.scale.set(1.05,1,1.05),this.cellMesh.scale.set(1.5,1.5,1.5);break}}buildExtras(t,e){const i=new Ie({color:9067051,roughness:.7,metalness:.2});this.disposables.push(i);const n=new me;this.addBox(n,t,.05,.035,.34,0,.085,-.12),this.addBox(n,t,.07,.11,.2,0,-.02,.26),this.extras.rifle=n;const r=new me;this.addBox(r,t,.05,.18,.09,0,-.16,-.16,.18),this.addBox(r,e,.05,.05,.18,0,-.06,-.36),this.extras.smg=r;const o=new me;this.addCyl(o,e,.02,.55,-.035,.02,-.5),this.addCyl(o,e,.02,.55,.035,.02,-.5),this.addBox(o,i,.1,.07,.24,0,-.04,-.42),this.addBox(o,i,.07,.1,.22,0,-.03,.25),this.extras.shotgun=o;const a=new me;this.addCyl(a,t,.035,.26,0,.12,-.16),this.addBox(a,t,.03,.06,.04,0,.075,-.08),this.addBox(a,t,.03,.06,.04,0,.075,-.24),this.addCyl(a,e,.032,.1,0,.02,-.95),this.extras.sniper=a;const l=new me,c=new In(.06,.015,8,20);this.disposables.push(c);for(const h of[-.36,-.46]){const u=new it(c,this.cellMat);u.position.set(0,.02,h),l.add(u)}this.extras.plasma=l;for(const h of Object.values(this.extras))this.gun.add(h)}addBox(t,e,i,n,r,o,a,l,c=0){const h=new $t(i,n,r);this.disposables.push(h);const u=new it(h,e);u.position.set(o,a,l),u.rotation.x=c,t.add(u)}addCyl(t,e,i,n,r,o,a){const l=new Ce(i,i,n,10);this.disposables.push(l);const c=new it(l,e);c.rotation.x=Math.PI/2,c.position.set(r,o,a),t.add(c)}get reloadingProgress(){return this.reloading?1-this.reloadTimer/this.def.reloadTime:0}startReload(){this.reloading||this.ammo>=this.def.magSize||(this.reloading=!0,this.reloadTimer=this.def.reloadTime*this.reloadMul,this.audio.reload())}tryShoot(t,e,i){if(this.reloading||this.cooldown>0)return null;if(!this.infiniteAmmo){if(this.ammo<=0)return this.reloading||this.audio.empty(),this.startReload(),null;this.ammo--}this.bloom=Math.min(.06,this.bloom+(this.def.bloom??0)),this.cooldown=this.def.fireInterval*this.fireRateMul,this.shotCount++,this.lastShotSpecial="none";const n=this.baseDef.evolve;n&&this.level>=n.level&&(this.def.id==="rifle"&&this.shotCount%4===0?this.lastShotSpecial="surge":this.def.id==="shotgun"&&this.shotCount%3===0&&(this.lastShotSpecial="meltdown")),this.recoilPitch=Math.min(this.recoilPitch+this.def.recoil,this.def.recoil*4.5),this.recoilYaw+=(Math.random()-.5)*this.def.recoil*.6,this.kick=1,this.flashTime=.045,this.flash.visible=!0,this.flash.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0);const r=this.def.id==="shotgun"?1.7:this.def.id==="sniper"?1.8:this.def.id==="smg"?.75:this.def.id==="plasma"?1.25:1.05;this.flash.scale.setScalar((.8+Math.random()*.6)*r),this.flashMat.color.setHex(this.def.color).lerp(new Lt(16771520),.45),this.lastShotSpecial==="meltdown"&&(this.flashMat.color.setHex(16738858),this.flash.scale.multiplyScalar(1.6)),this.flashLight.intensity=8+r*4,this.audio.shoot(this.def.id),t.updateMatrixWorld();const o=t.getWorldPosition(new T),a=this.muzzle.getWorldPosition(new T);let l=this.def.color,c=this.def.id==="plasma"?.026:this.def.id==="sniper"?.014:.02,h=this.def.id==="sniper"?.11:.085;if(this.lastShotSpecial==="surge"?(l=10475775,c=.034,h=.13):this.phaseTint&&(l=8254463),this.def.id==="rifle"||this.def.id==="smg"||this.def.id==="sniper"){const p=t.getWorldDirection(new T),g=new T().crossVectors(p,t.up).normalize(),_=o.clone().addScaledVector(g,.42).addScaledVector(p,.18);_.y-=.3,this.effects.addShell(_,g.x,g.z)}const u=[],f=this.def.spread+(i?e0.moveSpread*this.def.moveSpreadMul:0)+this.recoilPitch*.35+this.bloom;for(let p=0;p<this.def.pellets;p++){const g=t.getWorldDirection(new T),_=new T().crossVectors(g,t.up).normalize(),m=new T().crossVectors(_,g).normalize();g.addScaledVector(_,(Math.random()*2-1)*f).addScaledVector(m,(Math.random()*2-1)*f).normalize(),this.raycaster.set(o,g),this.raycaster.far=120;const d=this.raycaster.intersectObjects([...e,...this.collidables],!0);let x=this.raycaster.ray.at(100,new T);const b=this.lastShotSpecial==="surge"?3:this.def.pierce??1;let v=0;for(const I of d){const C=this.findEnemy(I.object);if(!C){x=I.point.clone();const R=this.findProp(I.object);if(R&&R.alive){if(this.effects.addSparks(x,16755285,5),u.push({enemy:null,prop:R,point:x,damageMul:1,head:!1}),++v>=b)break;continue}this.effects.addSparks(x,16764040,4);break}if(x=I.point.clone(),this.effects.addSparks(x,6745855,6),u.push({enemy:C,prop:null,point:x,damageMul:this.falloffMul(o.distanceTo(x)),head:I.object.userData.head===!0}),++v>=b)break}this.effects.addTracer(a,x,l,c,h)}return u}falloffMul(t){const e=this.def.falloff;return!e||t<=e.start?1:t>=e.end?e.min:1+(e.min-1)*(t-e.start)/(e.end-e.start)}update(t,e,i){this.cooldown=Math.max(0,this.cooldown-t),this.bloom=Math.max(0,this.bloom-this.bloom*5*t-.002*t),this.reloading&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.reloading=!1,this.ammo=this.def.magSize)),this.recoilPitch=Math.max(0,this.recoilPitch-this.recoilPitch*9*t),this.recoilYaw=Math.max(0,Math.abs(this.recoilYaw)-.02*t)*Math.sign(this.recoilYaw),this.kick=Math.max(0,this.kick-t*6),this.flashTime>0&&(this.flashTime-=t,this.flashTime<=0&&(this.flash.visible=!1,this.flashLight.intensity=0));const n=e?Math.sin(i*2)*.012:0,r=e?Math.cos(i)*.008:0,o=Math.sin(this.reloadingProgress*Math.PI)*.55;this.gun.position.set(.28+r,-.24+n-o*.12,-.55+this.kick*.07),this.gun.rotation.x=this.kick*.06-o,this.gun.rotation.z=e?Math.sin(i)*.01:0}get evolved(){const t=this.baseDef.evolve;return!!t&&this.level>=t.level}reset(){this.ammo=this.def.magSize,this.reloading=!1,this.reloadTimer=0,this.cooldown=0,this.bloom=0,this.shotCount=0,this.lastShotSpecial="none",this.phaseTint=!1,this.infiniteAmmo=!1,this.fireRateMul=1,this.reloadMul=1,this.kick=0,this.recoilPitch=0,this.recoilYaw=0,this.flashTime=0,this.flash.visible=!1,this.flashLight.intensity=0,this.gun.position.set(.28,-.24,-.55),this.gun.rotation.set(0,0,0)}dispose(){this.gun.removeFromParent();for(const t of this.disposables)t.dispose();this.disposables=[]}findEnemy(t){let e=t;for(;e;){if(e.userData.enemy)return e.userData.enemy;e=e.parent}return null}findProp(t){let e=t;for(;e;){if(e.userData.prop)return e.userData.prop;e=e.parent}return null}}const jn={frenzy:{name:"狂怒体",icon:"狂",color:16733474,css:"#ff5522",desc:"高速逼近,伤害更高"},bulwark:{name:"护盾体",icon:"盾",color:4500223,css:"#44aaff",desc:"能量护盾会吸收大量伤害"},volatile:{name:"爆裂体",icon:"爆",color:11992883,css:"#b6ff33",desc:"死亡时剧烈爆炸,别贴脸补枪"}},Cc={grunt:16724804,scout:16765286,tank:16747586,kamikaze:7208798,boss:11824127,sentinel:8254463,splitter:5164484},g0=new T(0,1,0),er=class er{constructor(t,e,i=null){S(this,"group",new me);S(this,"kind");S(this,"stats");S(this,"hp");S(this,"maxHp");S(this,"fireTimer");S(this,"attackTimer",0);S(this,"flashTime",0);S(this,"bobPhase",Math.random()*Math.PI*2);S(this,"stuckTimer",0);S(this,"strafeDir",Math.random()<.5?1:-1);S(this,"burstLeft",0);S(this,"burstTimer",0);S(this,"attackCount",0);S(this,"affix");S(this,"shieldHp",0);S(this,"shieldMax",0);S(this,"shieldBroken",!1);S(this,"bossPhase",1);S(this,"staggerTimer",0);S(this,"specialTimer",6);S(this,"bodyMat");S(this,"glowMat");S(this,"core",null);S(this,"aura",null);S(this,"bubble",null);S(this,"disposables",[]);S(this,"labelTex",null);this.kind=e.kind,this.stats=e,this.affix=i,this.fireTimer=1+Math.random()*1.5,i&&(i==="frenzy"?(e.speed=Math.min(e.speed*1.55,6),e.damage=Math.round(e.damage*1.3),e.hp=Math.round(e.hp*1.15),e.scale*=1.18):i==="bulwark"?(e.hp=Math.round(e.hp*.9),e.scale*=1.1):(e.hp=Math.round(e.hp*.9),e.damage=Math.round(e.damage*1.15))),this.hp=e.hp,this.maxHp=e.hp,i==="bulwark"&&(this.shieldMax=Math.round(e.hp*.6),this.shieldHp=this.shieldMax);const n=g=>(this.disposables.push(g),g);this.bodyMat=n(new Ie({color:3819094,roughness:.4,metalness:.85})),this.glowMat=n(new Tt({color:Cc[e.kind]}));const r=n(new $t(.7,.8,.45)),o=new it(r,this.bodyMat);if(o.position.y=1,e.kind==="tank"&&o.scale.set(1.3,1,1.3),e.kind==="boss"&&o.scale.set(1.15,1.1,1.15),e.kind==="sentinel"&&o.scale.set(.72,1,.72),e.kind==="splitter"&&o.scale.set(1.2,.85,1.2),this.group.add(o),e.kind==="sentinel"){const g=n(new Ce(.05,.05,.75,8)),_=new it(g,this.bodyMat);_.rotation.x=Math.PI/2,_.position.set(.46,1.05,.45),this.group.add(_)}const a=n(new $t(.45,.35,.4)),l=new it(a,this.bodyMat);l.position.y=1.62,l.userData.head=!0,this.group.add(l);const c=n(new $t(.3,.07,.06)),h=new it(c,this.glowMat);h.position.set(0,1.64,.21),h.userData.head=!0,this.group.add(h);const u=n(new $t(.16,.62,.16));for(const g of[-1,1]){const _=new it(u,this.bodyMat);_.position.set(g*.46,1,0),this.group.add(_)}const f=n(new In(.34,.055,8,20)),p=new it(f,this.glowMat);if(p.rotation.x=Math.PI/2,p.position.y=.32,this.group.add(p),e.kind==="kamikaze"){const g=n(new Ke(.2,10,8));this.core=new it(g,this.glowMat),this.core.position.set(0,1.05,.28),this.group.add(this.core)}if(i){const g=jn[i];this.glowMat.color.setHex(g.color);const _=n(new Ii(.52,.7,28)),m=n(new Tt({color:g.color,transparent:!0,opacity:.5,side:he,blending:Yt,depthWrite:!1}));if(this.aura=new it(_,m),this.aura.rotation.x=-Math.PI/2,this.aura.position.y=.07,this.group.add(this.aura),i==="bulwark"){const b=n(new Ke(1.05,14,10)),v=n(new Tt({color:4500223,transparent:!0,opacity:.16,blending:Yt,depthWrite:!1}));this.bubble=new it(b,v),this.bubble.position.y=1,this.bubble.raycast=()=>{},this.group.add(this.bubble)}if(i==="volatile"){const b=n(new Ke(.24,10,8));this.core=new it(b,this.glowMat),this.core.position.set(0,1.1,.28),this.group.add(this.core)}const d=document.createElement("canvas");d.width=96,d.height=48;const x=d.getContext("2d");if(x){x.font='bold 34px "Microsoft YaHei", sans-serif',x.textAlign="center",x.textBaseline="middle",x.lineWidth=6,x.strokeStyle="rgba(0, 0, 0, 0.9)",x.strokeText(g.icon,48,24),x.fillStyle=g.css,x.fillText(g.icon,48,24),this.labelTex=new na(d);const b=n(new ia({map:this.labelTex,transparent:!0,depthWrite:!1})),v=new Mc(b);v.position.y=2.35,v.scale.set(.85,.42,1),v.raycast=()=>{},this.group.add(v)}}this.group.scale.setScalar(e.scale),this.group.position.set(t.x,0,t.z)}hit(t){if(this.flashTime=.12,this.shieldMax>0&&this.shieldHp>0){const e=Math.min(this.shieldHp,t);if(this.shieldHp-=e,t-=e,this.shieldHp<=0&&(this.shieldBroken=!0),t<=0)return!1}return this.hp-=t,this.hp<=0}consumeShieldBreak(){const t=this.shieldBroken;return this.shieldBroken=!1,t}update(t,e,i,n,r,o){const a=this.stats;if(this.bobPhase+=t*3,this.group.position.y=Math.sin(this.bobPhase)*.08,this.core&&this.core.scale.setScalar(1+Math.sin(this.bobPhase*2.5)*.3),this.aura){const _=this.aura.material;_.opacity=.35+.25*Math.sin(this.bobPhase*2),this.aura.scale.setScalar(1+.12*Math.sin(this.bobPhase*2))}if(this.bubble){const _=this.bubble.material,m=this.shieldMax>0?this.shieldHp/this.shieldMax:0;_.opacity=.04+.14*m,this.bubble.visible=m>0}if(this.flashTime>0){this.flashTime-=t;const _=Math.max(this.flashTime,0)/.12;this.bodyMat.emissive.setRGB(_,_*.15,_*.15)}else this.bodyMat.emissive.setRGB(0,0,0);const l=this.group.position,c=e.x-l.x,h=e.z-l.z,u=Math.hypot(c,h)||.001;if(a.kind==="boss"&&this.hp>0){const _=this.hp/this.maxHp,m=_<=.35?3:_<=.7?2:1;m>this.bossPhase&&(this.bossPhase=m,this.staggerTimer=.8,this.specialTimer=3.5,m===3&&(a.speed*=1.4,a.fireInterval=Math.max(.9,a.fireInterval*.7),this.glowMat.color.setHex(16720452)),o.phaseShift(this,m))}if(this.staggerTimer>0){this.staggerTimer-=t;return}if(this.group.rotation.y=Math.atan2(c,h),a.kind==="boss"&&this.bossPhase>=2&&this.burstLeft===0&&(this.specialTimer-=t,this.specialTimer<=0)){this.specialTimer=this.bossPhase>=3?5.5:8,this.fireTimer=Math.max(this.fireTimer,2.6);const _=this.bossPhase>=3?["laser","orbital","ring"]:["laser","orbital"],m=_[Math.floor(Math.random()*_.length)];m==="ring"?this.fireRingBarrage(o):o.bossAttack(this,m)||(this.specialTimer=1.5)}if(a.explodes&&u<a.explodeRadius){o.explode(this);return}let f=0,p=0;if(a.explodes||a.melee){const _=a.melee?1.3:a.explodeRadius*.75;u>_&&(f=c/u,p=h/u)}else u>a.stopDistance?(f=c/u,p=h/u):u<a.stopDistance*.5&&(f=-c/u,p=-h/u);for(const _ of n){if(_===this)continue;const m=l.x-_.group.position.x,d=l.z-_.group.position.z,x=Math.hypot(m,d),b=a.radius+_.stats.radius+.4;x<b&&x>.001&&(f+=m/x*.7,p+=d/x*.7)}const g=Math.hypot(f,p);if(g>.001){const _=a.speed*t,m=Js(l.x,l.z,f/g*_,p/g*_,a.radius,i,Pi);if(l.x=m.x,l.z=m.z,!m.blocked)this.stuckTimer=0;else if(this.stuckTimer+=t,this.stuckTimer>.3){this.strafeDir*=-1,this.stuckTimer=0;const d=-h/u*this.strafeDir,x=c/u*this.strafeDir,b=Js(l.x,l.z,d*_*2,x*_*2,a.radius,i,Pi);l.x=b.x,l.z=b.z}}if(a.melee){this.attackTimer-=t,u<1.9&&this.attackTimer<=0&&(this.attackTimer=.9,o.melee(this));return}if(this.burstLeft>0){this.burstTimer-=t,this.burstTimer<=0&&(this.fireAt(e,o),this.burstLeft--,this.burstTimer=.16);return}if(this.fireTimer-=t,!(this.fireTimer>0)){if(u>=a.fireRange){this.fireTimer=.3;return}if(!this.hasLineOfSight(e,r)){this.fireTimer=.3;return}if(this.fireTimer=a.fireInterval*(.75+Math.random()*.5),this.attackCount++,a.kind==="boss"&&this.attackCount%3===0){const _=new T(l.x,1.6*a.scale,l.z),m=new T(e.x,1.25,e.z),d=new T().subVectors(m,_).normalize(),x=new T().crossVectors(g0,d).normalize(),b=this.bossPhase>=3?3:2,v=this.bossPhase>=3?2:2.4;for(let I=-b;I<=b;I++){const C=m.clone().addScaledVector(x,I*v);o.fire(_,C,a)}}else a.kind==="boss"?(this.burstLeft=3,this.burstTimer=0):this.fireAt(e,o)}}dispose(){var t;this.group.removeFromParent(),(t=this.labelTex)==null||t.dispose();for(const e of this.disposables)e.dispose();this.disposables=[]}fireRingBarrage(t){const e=this.group.position,i=new T(e.x,1.6*this.stats.scale,e.z),n=18,r=Math.random()*Math.PI*2;for(let o=0;o<n;o++){if(o%6<2)continue;const a=r+o/n*Math.PI*2,l=new T(i.x+Math.cos(a)*12,1.2,i.z+Math.sin(a)*12);t.fire(i,l,this.stats)}}fireAt(t,e){const i=this.group.position,n=new T(i.x,1.55*this.stats.scale,i.z),r=new T(t.x,1.25,t.z);e.fire(n,r,this.stats)}hasLineOfSight(t,e){const i=this.group.position,n=new T(i.x,1.5*this.stats.scale,i.z),r=new T(t.x,1.3,t.z),o=new T().subVectors(r,n),a=o.length();o.normalize();const l=er.losRay;return l.set(n,o),l.far=a,l.intersectObjects(e,!1).length===0}};S(er,"losRay",new wc);let Qs=er;const ko={volt:{name:"雷暴",icon:"⚡",color:"#7df3ff"},melt:{name:"熔毁",icon:"🔥",color:"#ff8c42"},phase:{name:"相位",icon:"💠",color:"#6ff7d2"}},mn=[{id:"damage",name:"火力模组",desc:"所有武器伤害 +12%,可叠加",icon:"🔥",school:"melt",weight:3},{id:"rate",name:"超频芯片",desc:"射速 +8%,可叠加",icon:"⚙️",school:"volt",weight:3},{id:"crit",name:"暴击核心",desc:"暴击率 +15%(暴击 ×2),可叠加",icon:"🎯",school:"phase",weight:3},{id:"closeheal",name:"战斗续行",desc:"近距离击杀回复 +6 生命,可叠加",icon:"❤️",school:"melt",weight:3},{id:"speed",name:"轻量框架",desc:"移动速度 +8%,可叠加",icon:"👟",school:"phase",weight:3},{id:"reload",name:"快枪手",desc:"换弹速度 +25%,可叠加",icon:"🔄",school:"volt",weight:3},{id:"dash",name:"缩短冷却",desc:"冲刺冷却 -20%,可叠加",icon:"💨",school:"phase",weight:3},{id:"drop",name:"拾荒者",desc:"敌人掉落率 +60%,可叠加",icon:"📦",school:null,weight:2},{id:"combo",name:"节奏大师",desc:"连杀窗口 +1.5 秒,可叠加",icon:"🎵",school:null,weight:2},{id:"waveclear",name:"波次赏金",desc:"波次清除奖励 +50%,可叠加",icon:"💰",school:"melt",weight:3},{id:"maxhp",name:"强化装甲",desc:"生命上限 +20,并立即回复 20",icon:"🛡️",school:null,weight:2},{id:"magnet",name:"磁力核心",desc:"拾取范围 +60%,可叠加",icon:"🧲",school:"volt",weight:3}],Ho=[{id:"chain",school:"volt",name:"雷暴连锁",desc:"命中有 25% 几率放出电弧,连锁弹跳至多 3 个敌人",icon:"⚡",threshold:4},{id:"meltdown",school:"melt",name:"熔毁爆破",desc:"每命中 6 次引发熔毁爆炸并点燃范围内敌人",icon:"🔥",threshold:4},{id:"phase",school:"phase",name:"相位猎手",desc:"冲刺后 3 秒/4 发进入相位:暴击率 +50% 且暴击 ×3",icon:"💠",threshold:4}];function Dl(s){const t={volt:0,melt:0,phase:0};for(const e of mn)e.school&&(t[e.school]+=s[e.id]??0);return t}function _0(s,t,e){if(e){const o=mn.filter(a=>a.school===e);return o[Math.floor(s()*o.length)]}const i=o=>o.school&&t[o.school]>=2?o.weight*2.5:o.weight,n=mn.reduce((o,a)=>o+i(a),0);let r=s()*n;for(const o of mn)if(r-=i(o),r<0)return o;return mn[mn.length-1]}function v0(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Rc(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ul(){const s=new Date;return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`}const x0=[{id:"swift",name:"疾行",desc:"敌人移速 +30% · 奖励 +30%",hpMul:1,speedMul:1.3,damageMul:1,rewardMul:1.3,countMul:1,dropMul:1.3,extraKamikaze:0},{id:"ironwall",name:"铁壁",desc:"敌人生命 +40% · 奖励 +30%",hpMul:1.4,speedMul:1,damageMul:1,rewardMul:1.3,countMul:1,dropMul:1.3,extraKamikaze:0},{id:"deadly",name:"致命",desc:"敌人伤害 +50% · 奖励 +50%",hpMul:1,speedMul:1,damageMul:1.5,rewardMul:1.5,countMul:1,dropMul:1.5,extraKamikaze:0},{id:"bounty",name:"赏金",desc:"奖励 +60%",hpMul:1,speedMul:1,damageMul:1,rewardMul:1.6,countMul:1,dropMul:1.6,extraKamikaze:0},{id:"swarm",name:"虫群",desc:"敌人数量 +50% · 生命 -25% · 奖励 +40%",hpMul:.75,speedMul:1,damageMul:1,rewardMul:1.4,countMul:1.5,dropMul:1.4,extraKamikaze:0},{id:"heavy",name:"重甲",desc:"敌人生命 +60% · 移速 -20% · 奖励 +40%",hpMul:1.6,speedMul:.8,damageMul:1,rewardMul:1.4,countMul:1,dropMul:1.4,extraKamikaze:0},{id:"sappers",name:"爆破小组",desc:"额外自爆兵入场 · 奖励 +30%",hpMul:1,speedMul:1,damageMul:1,rewardMul:1.3,countMul:1,dropMul:1.3,extraKamikaze:3}];function M0(s,t,e=Math.random){if(s<2||s%5===0)return null;const i=x0.filter(n=>n.id!==t);return i[Math.floor(e()*i.length)]}const wi={bounty:{name:"悬赏猎杀",desc:"在限时内消灭高价值精英目标",color:16765286,css:"#ffd166"},domination:{name:"数据上传",desc:"占领中枢站点并保持在内完成上传",color:8254463,css:"#7df3ff"},survival:{name:"生存过载",desc:"在过载洪峰中存活到倒计时结束",color:16735610,css:"#ff5d7a"}},y0=["bounty","domination","survival"],Bs=3.2;function S0(s,t,e){if(s<2||s%5===0||s%2!==0)return null;const i=y0.filter(n=>n!==t);return i[Math.floor(e()*i.length)]}const Nl=s=>Math.max(0,Math.min(1,s));class b0{constructor(t,e){S(this,"scene");S(this,"hooks");S(this,"onEnd",()=>{});S(this,"active",!1);S(this,"type","bounty");S(this,"wave",0);S(this,"duration",0);S(this,"timeLeft",0);S(this,"elapsed",0);S(this,"progress",0);S(this,"surgeStage",0);S(this,"elite",null);S(this,"beacon",null);S(this,"fillMesh",null);S(this,"markerMeshes",[]);S(this,"ownedGeo",[]);this.scene=t,this.hooks=e}get isActive(){return this.active}get blocksWaveEnd(){return this.active&&this.type==="survival"}start(t,e){switch(this.cleanup(),this.active=!0,this.type=t,this.wave=e,this.elapsed=0,this.surgeStage=0,this.progress=0,t){case"bounty":{this.duration=45,this.timeLeft=this.duration;const i=this.hooks.buildStats("tank",e);i.hp=Math.round(i.hp*2.4),i.speed=Math.min(i.speed*1.35,3.4),i.damage=Math.round(i.damage*1.2),i.scale=1.9,i.radius=1.25,this.elite=this.hooks.spawnEnemy(i),this.attachEliteMarker();break}case"domination":{this.duration=35,this.timeLeft=this.duration,this.buildDominationBeacon();break}case"survival":{this.duration=25,this.timeLeft=this.duration,this.buildSurvivalBeacon();break}}}update(t,e){if(this.active){switch(this.elapsed+=t,this.timeLeft-=t,this.type){case"bounty":{this.animateMarker(t),this.timeLeft<=0&&(this.elite&&this.hooks.removeEnemy(this.elite),this.finish(!1,"目标已逃脱"));break}case"domination":{const i=Math.hypot(e.x,e.z)<Bs;this.progress+=(i?.13:-.05)*t,this.progress=Nl(this.progress),this.fillMesh&&this.fillMesh.scale.setScalar(Math.max(.001,this.progress)),this.progress>=1?this.finish(!0,"数据上传完成"):this.timeLeft<=0&&this.finish(!1,"上传超时");break}case"survival":{this.runSurge(this.elapsed),this.timeLeft<=0&&this.finish(!0,"扛过过载洪峰");break}}this.animateBeacon()}}notifyKill(t){!this.active||this.type!=="bounty"||t!==this.elite||this.finish(!0,"精英目标已消灭")}endWave(){this.active&&this.finish(!1,"波次结束",!0)}debugAbort(){this.active&&this.finish(!1,"调试终止",!0)}runSurge(t){const e=[{t:2,spawns:[["scout",3]]},{t:9,spawns:[["kamikaze",1],["scout",2]]},{t:16,spawns:[["scout",2],["kamikaze",1]]}];for(;this.surgeStage<e.length&&t>=e[this.surgeStage].t;){const i=e[this.surgeStage];this.surgeStage++;for(const[n,r]of i.spawns)for(let o=0;o<r;o++){const a=this.hooks.buildStats(n,this.wave);n==="scout"?(a.hp=Math.round(a.hp*.9),a.speed=Math.min(a.speed*1.5,6.5),a.damage=Math.round(a.damage*1.1)):a.speed=Math.min(a.speed*1.35,6),this.hooks.spawnEnemy(a)}}}finish(t,e,i=!1){const n={type:this.type,success:t,reason:e};this.cleanup(),this.active=!1,i||this.onEnd(n)}cleanup(){this.beacon&&(this.scene.remove(this.beacon),this.beacon=null),this.fillMesh=null;for(const t of this.markerMeshes)t.removeFromParent();this.markerMeshes=[];for(const t of this.ownedGeo)t.dispose();this.ownedGeo=[],this.elite=null}track(t){return this.ownedGeo.push(t),t}attachEliteMarker(){if(!this.elite)return;const t=this.track(new In(.85,.05,8,32)),e=this.track(new Tt({color:wi.bounty.color,transparent:!0,opacity:.85,blending:Yt,depthWrite:!1})),i=new it(t,e);i.rotation.x=Math.PI/2,i.position.y=.12,this.elite.group.add(i);const n=this.track(new ns(.22)),r=new it(n,e);r.position.y=2.4,this.elite.group.add(r),this.markerMeshes=[i,r]}buildDominationBeacon(){const t=new me,e=this.track(new Tt({color:wi.domination.color,transparent:!0,opacity:.7,side:he,blending:Yt,depthWrite:!1})),i=new it(this.track(new Ii(Bs-.2,Bs,48)),e);i.rotation.x=-Math.PI/2,i.position.y=.05,t.add(i);const n=this.track(new Tt({color:5570463,transparent:!0,opacity:.22,side:he,blending:Yt,depthWrite:!1})),r=new it(this.track(new Tn(Bs-.3,40)),n);r.rotation.x=-Math.PI/2,r.position.y=.04,t.add(r),this.fillMesh=r;const o=this.track(new Tt({color:wi.domination.color,transparent:!0,opacity:.3,blending:Yt,depthWrite:!1,side:he})),a=new it(this.track(new Ce(.35,.55,7,12,1,!0)),o);a.position.y=3.5,t.add(a),this.beacon=t,this.scene.add(t)}buildSurvivalBeacon(){const t=new me,e=this.track(new Tt({color:wi.survival.color,transparent:!0,opacity:.6,side:he,blending:Yt,depthWrite:!1})),i=new it(this.track(new Ii(2,2.3,40)),e);i.rotation.x=-Math.PI/2,i.position.y=.05,t.add(i);const n=this.track(new Tt({color:wi.survival.color,transparent:!0,opacity:.25,blending:Yt,depthWrite:!1,side:he})),r=new it(this.track(new Ce(.3,.5,6,12,1,!0)),n);r.position.y=3,t.add(r),this.beacon=t,this.scene.add(t)}animateMarker(t){for(const e of this.markerMeshes)e.rotation.z+=t*2.2}animateBeacon(){if(!this.beacon)return;const t=.5+.5*Math.sin(performance.now()*.012);for(const e of this.beacon.children){const i=e,n=i.material;i!==this.fillMesh&&(n.opacity=Math.min(.9,n.opacity*.92+(.35+.4*t)*.08))}}snapshot(){if(!this.active)return null;const t=wi[this.type];let e=1,i="";this.type==="domination"?(e=this.progress,i=`上传 ${Math.floor(this.progress*100)}%`):(e=Nl(this.timeLeft/this.duration),i=`剩余 ${Math.max(0,Math.ceil(this.timeLeft))}s`);let n=null;return this.type==="bounty"&&this.elite?n={x:this.elite.group.position.x,z:this.elite.group.position.z}:this.type!=="bounty"&&(n={x:0,z:0}),{type:this.type,name:t.name,desc:t.desc,color:t.css,frac:e,sub:i,target:n}}}const E0=.55,w0=5,T0=2.5,A0=.55,C0=15,R0=1.4;class P0{constructor(t,e){S(this,"enemies",[]);S(this,"wave",0);S(this,"onPlayerDamage",()=>{});S(this,"onEnemyShoot",()=>{});S(this,"onEnemyKilled",()=>{});S(this,"onWaveStart",()=>{});S(this,"onWaveClear",()=>{});S(this,"onIntermission",()=>{});S(this,"onPickup",()=>{});S(this,"onExplosion",()=>{});S(this,"onWaveModifier",()=>{});S(this,"onBossPhase",()=>{});S(this,"onEliteSpawn",()=>{});S(this,"onBossWarn",()=>{});S(this,"onShieldBreak",()=>{});S(this,"onLaserFire",()=>{});S(this,"onMissionStart",()=>{});S(this,"onMissionEnd",()=>{});S(this,"mod",null);S(this,"lastModId","");S(this,"mission");S(this,"lastMissionType",null);S(this,"missionSeed",null);S(this,"dropBonusMul",1);S(this,"pickupMul",1);S(this,"rng",Math.random);S(this,"scene");S(this,"effects");S(this,"projectiles",[]);S(this,"drops",[]);S(this,"projGeo");S(this,"projMats");S(this,"healthGeo");S(this,"healthMat");S(this,"creditGeo");S(this,"creditMat");S(this,"spawnQueue",[]);S(this,"spawnTimer",0);S(this,"lastPlayerX",0);S(this,"lastPlayerZ",0);S(this,"laser",null);S(this,"orbital",null);S(this,"arenaRef",null);S(this,"phase","idle");S(this,"intermissionTimer",0);S(this,"enemyCallbacks",{fire:(t,e,i)=>{this.spawnProjectile(t,e,i)},melee:t=>{this.onPlayerDamage(t.stats.damage)},explode:t=>{const e=t.group.position.clone();this.removeEnemy(t),this.explodeAt(e,t.stats,1)},phaseShift:(t,e)=>{this.onBossPhase(e)},bossAttack:(t,e)=>this.startBossSpecial(t,e)});this.scene=t,this.effects=e,this.projGeo=new Ke(.16,10,8),this.projMats={normal:new Tt({color:16742195}),heavy:new Tt({color:16724821}),boss:new Tt({color:13391359})},this.healthGeo=new $t(.32,.32,.32),this.healthMat=new Ie({color:2088319,emissive:678965,roughness:.4}),this.creditGeo=new ns(.26),this.creditMat=new Tt({color:16765286}),this.mission=new b0(t,{buildStats:(i,n)=>this.buildStats(i,n),spawnEnemy:i=>this.spawnAtFarthest(i),removeEnemy:i=>this.removeEnemy(i)}),this.mission.onEnd=i=>this.onMissionEnd(i.type,i.success,i.reason)}setRng(t){this.rng=t??Math.random}nextRandom(){return this.rng()}get rewardMul(){var t;return((t=this.mod)==null?void 0:t.rewardMul)??1}setMissionSeed(t){this.missionSeed=t}get missionSnapshot(){return this.mission.snapshot()}get remaining(){return this.enemies.length+this.spawnQueue.length}get boss(){return this.enemies.find(t=>t.kind==="boss")}get radarBlips(){return this.enemies.map(t=>({x:t.group.position.x,z:t.group.position.z,kind:t.kind,elite:t.affix}))}get dropPositions(){return this.drops.map(t=>({x:t.mesh.position.x,z:t.mesh.position.z}))}enemyRoots(){return this.enemies.map(t=>t.group)}reset(){for(const t of this.enemies)t.dispose();this.enemies=[];for(const t of this.projectiles)this.scene.remove(t.mesh);this.projectiles=[],this.removeDropMeshes(),this.wave=0,this.spawnQueue=[],this.spawnTimer=0,this.cancelBossSpecials(),this.mod=null,this.lastModId="",this.mission.debugAbort(),this.lastMissionType=null,this.dropBonusMul=1,this.pickupMul=1,this.phase="intermission",this.intermissionTimer=T0,this.onIntermission(Math.ceil(this.intermissionTimer)),this.onWaveModifier(null)}update(t,e,i){var n;switch(this.lastPlayerX=e.x,this.lastPlayerZ=e.z,this.arenaRef=i,this.phase){case"intermission":this.intermissionTimer-=t,this.onIntermission(Math.max(0,Math.ceil(this.intermissionTimer))),this.intermissionTimer<=0&&this.startWave(this.wave+1);break;case"spawning":{this.spawnTimer-=t;const r=Math.min(5+this.wave,14);this.spawnQueue.length>0&&this.spawnTimer<=0&&this.enemies.length<r&&(this.spawnOne(i.spawnPoints),this.spawnTimer=((n=this.spawnQueue[0])==null?void 0:n.pause)??0),this.spawnQueue.length===0&&(this.phase="combat"),this.updateEnemies(t,e,i);break}case"combat":{this.updateEnemies(t,e,i),this.enemies.length===0&&!this.mission.blocksWaveEnd&&(this.mission.endWave(),this.phase="intermission",this.intermissionTimer=w0,this.onWaveClear(this.wave));break}}this.mission.isActive&&(this.phase==="spawning"||this.phase==="combat")&&this.mission.update(t,e),this.updateLaser(t,e),this.updateOrbital(t),this.updateProjectiles(t,e,i.obstacles),this.updateDrops(t,e)}applyDamage(t,e){const i=t.hit(e);if(t.consumeShieldBreak()){const h=t.group.position.clone(),u=new T(h.x,1.1,h.z);this.effects.addRing(h,4500223,2.4),this.effects.addSparks(u,4500223,10),this.onShieldBreak(u)}if(!i)return!1;const n=t.kind,r=t.group.position.clone(),o=t.stats,a=t.affix;this.mission.notifyKill(t),this.effects.addDebris(r,16742212,n==="boss"?26:12);const l=Cc[n],c=new T(r.x,1*t.stats.scale,r.z);return this.effects.addEnergyBurst(c,l,n==="boss"?24:n==="tank"?16:12),this.effects.addRing(r,l,n==="boss"?4:n==="tank"?2.6:1.8),this.removeEnemy(t),this.maybeDrop(r,n,a),this.onEnemyKilled(n,this.wave,r,a),n==="kamikaze"&&this.explodeAt(r,o,.6),a==="volatile"&&this.explodeAt(r,{...o,explodeRadius:2.8},.85),n==="splitter"&&(this.spawnSplitterChild(r),this.spawnSplitterChild(r)),n==="boss"&&(this.effects.addExplosion(new T(r.x,1.5,r.z),6),this.onExplosion(1)),!0}dispose(){this.reset(),this.projGeo.dispose();for(const t of Object.values(this.projMats))t.dispose();this.healthGeo.dispose(),this.healthMat.dispose(),this.creditGeo.dispose(),this.creditMat.dispose()}startWave(t){var n;this.wave=t,this.mod=M0(t,this.lastModId,this.rng),this.lastModId=((n=this.mod)==null?void 0:n.id)??"",this.spawnQueue=this.buildWaveQueue(t),this.spawnTimer=0,this.phase="spawning",this.onIntermission(0),this.onWaveStart(t),this.onWaveModifier(this.mod),this.mission.debugAbort();const e=this.missionSeed!==null?Rc((this.missionSeed^Math.imul(t,2654435761))>>>0):this.rng,i=S0(t,this.lastMissionType,e);i&&(this.lastMissionType=i,this.mission.start(i,t),this.onMissionStart(i))}debugStartWave(t){for(const e of[...this.enemies])e.dispose();this.enemies=[];for(const e of this.projectiles)this.scene.remove(e.mesh);this.projectiles=[],this.cancelBossSpecials(),this.startWave(Math.max(1,Math.min(99,Math.floor(t))))}debugClearQueue(){this.spawnQueue=[],this.mission.debugAbort(),this.phase==="spawning"&&(this.phase="combat")}buildWaveQueue(t){var _,m;const e=d=>{for(let x=d.length-1;x>0;x--){const b=Math.floor(this.rng()*(x+1));[d[x],d[b]]=[d[b],d[x]]}return d};if(t%5===0){const d=[{kind:"boss",pause:0,side:"far"}],x=2+Math.floor(t/5);for(let b=0;b<x;b++)d.push({kind:b%2===0?"scout":"grunt",pause:E0,side:"far"});return d}const i=((_=this.mod)==null?void 0:_.countMul)??1,n=Math.round((3+t)*i),r=t>=2?Math.round(Math.floor(t/2)*i):0,o=t>=3?Math.round(Math.floor((t-1)/3)*i):0,a=(t>=4?Math.round(Math.floor(t/4)*i):0)+(((m=this.mod)==null?void 0:m.extraKamikaze)??0),l=t>=5?Math.round(Math.floor(t/4)*i):0,c=t>=7?Math.round(Math.floor((t-5)/3)*i):0,h=Math.ceil(n*.4),u=[];for(let d=0;d<r;d++)u.push("scout");for(let d=0;d<h;d++)u.push("grunt");e(u);const f=[];for(let d=h;d<n;d++)f.push("grunt");for(let d=0;d<o;d++)f.push("tank");for(let d=0;d<l;d++)f.push("sentinel");e(f);const p=[];for(let d=0;d<a;d++)p.push("kamikaze");for(let d=0;d<c;d++)p.push("splitter");e(p);const g=[];if(u.forEach((d,x)=>g.push({kind:d,pause:x===0?0:.32,side:"far"})),f.forEach((d,x)=>g.push({kind:d,pause:x===0?2:x%4===3?1:.6,side:x%3===2?"flank":"far"})),p.forEach((d,x)=>g.push({kind:d,pause:x===0?1.6:.45,side:x%2===1?"flank":"far"})),t>=3){const d=Math.min(1+Math.floor((t-3)/4),3),x=u.length,b=[...u,...f,...p],v=[];for(let C=x;C<b.length;C++)b[C]!=="kamikaze"&&v.push(C);e(v);const I=["frenzy","bulwark","volatile"];e(I);for(let C=0;C<Math.min(d,v.length);C++)g[v[C]].elite=I[C%I.length]}return g}buildStats(t,e){const i=this.buildBaseStats(t,e),n=this.mod;return n&&(i.hp=Math.round(i.hp*n.hpMul),i.speed*=n.speedMul,i.damage=Math.round(i.damage*n.damageMul)),i}buildBaseStats(t,e){switch(t){case"scout":return{kind:t,hp:8+e*4,speed:Math.min(3.8+e*.25,5.5),damage:8+e,fireInterval:0,projectileSpeed:0,projScale:0,fireRange:0,radius:.45,scale:.72,stopDistance:0,melee:!0,explodes:!1,explodeRadius:0};case"tank":return{kind:t,hp:55+e*18,speed:Math.min(1.1+e*.1,2),damage:16+e*2,fireInterval:3.2,projectileSpeed:9,projScale:1.9,fireRange:20,radius:.95,scale:1.5,stopDistance:13,melee:!1,explodes:!1,explodeRadius:0};case"kamikaze":return{kind:t,hp:12+e*5,speed:Math.min(3.2+e*.25,5),damage:22+e*2,fireInterval:0,projectileSpeed:0,projScale:0,fireRange:0,radius:.55,scale:.9,stopDistance:0,melee:!1,explodes:!0,explodeRadius:2.3};case"sentinel":return{kind:t,hp:14+e*5,speed:Math.min(2+e*.15,3.2),damage:14+Math.round(e*1.5),fireInterval:2.8,projectileSpeed:16,projScale:.7,fireRange:32,radius:.5,scale:.85,stopDistance:22,melee:!1,explodes:!1,explodeRadius:0};case"splitter":return{kind:t,hp:30+e*10,speed:Math.min(2.2+e*.15,3.4),damage:10+e,fireInterval:0,projectileSpeed:0,projScale:0,fireRange:0,radius:.7,scale:1.15,stopDistance:0,melee:!0,explodes:!1,explodeRadius:0};case"boss":return{kind:t,hp:500+e*150,speed:1.3,damage:14+e,fireInterval:2.4,projectileSpeed:12,projScale:1.5,fireRange:26,radius:1.5,scale:2.6,stopDistance:14,melee:!1,explodes:!1,explodeRadius:0};default:return{kind:"grunt",hp:18+e*8,speed:Math.min(1.8+e*.2,3.6),damage:7+e,fireInterval:Math.max(2.6-e*.15,1.3),projectileSpeed:11+e,projScale:1,fireRange:22,radius:.6,scale:1,stopDistance:11,melee:!1,explodes:!1,explodeRadius:0}}}spawnOne(t){const e=this.spawnQueue.shift();if(!e)return;const i=this.spawnEnemyAt(e.side,this.buildStats(e.kind,this.wave),t,e.elite??null);this.enemies.push(i),i.affix&&this.onEliteSpawn(i.affix)}spawnEnemyAt(t,e,i,n=null){let r=i[0],o=t==="far"?-1:1/0;for(const l of i){const c=Math.hypot(l.x-this.lastPlayerX,l.z-this.lastPlayerZ);(t==="far"?c>o:c<o)&&(o=c,r=l)}const a=new Qs(r,e,n);return a.group.traverse(l=>{l.userData.enemy=a}),this.scene.add(a.group),a}spawnAtFarthest(t){var n;const e=((n=this.arenaRef)==null?void 0:n.spawnPoints)??[new T(0,0,-17)],i=this.spawnEnemyAt("far",t,e);return this.enemies.push(i),i}damageArea(t,e,i){for(const n of[...this.enemies])Math.hypot(n.group.position.x-t.x,n.group.position.z-t.z)<e+n.stats.radius&&this.applyDamage(n,i)}dropCredits(t,e){this.spawnDrop("credit",e,t)}removeEnemy(t){var i;const e=this.enemies.indexOf(t);e>=0&&this.enemies.splice(e,1),t.kind==="boss"&&((i=this.laser)==null?void 0:i.boss)===t&&this.clearLaser(),t.dispose()}spawnSplitterChild(t){const e=this.buildStats("scout",this.wave);e.hp=Math.round(e.hp*.6),e.damage=Math.round(e.damage*.7),e.scale=.6,e.radius=.35;const i=new T(t.x+(this.rng()-.5)*1.6,0,t.z+(this.rng()-.5)*1.6),n=new Qs(i,e);n.group.traverse(r=>{r.userData.enemy=n}),this.scene.add(n.group),this.enemies.push(n)}updateEnemies(t,e,i){for(let n=this.enemies.length-1;n>=0;n--)this.enemies[n].update(t,e,i.obstacles,this.enemies,i.collidables,this.enemyCallbacks)}explodeAt(t,e,i){const n=e.explodeRadius+1.5;this.effects.addExplosion(new T(t.x,1,t.z),n);const r=Math.hypot(t.x-this.lastPlayerX,t.z-this.lastPlayerZ);if(r<n){const o=1-r/n;this.onPlayerDamage(Math.round(e.damage*i*(.5+o*.5))),this.onExplosion(Math.min(1,.3+o))}else this.onExplosion(.25)}enemyEye(t){const e=t.group.position;return new T(e.x,1.6*t.stats.scale,e.z)}setSegment(t,e,i){const n=new T(0,1,0),r=new T().subVectors(i,e),o=r.length();o<.01||(t.position.copy(e).addScaledVector(r,.5),t.quaternion.setFromUnitVectors(n,r.normalize()),t.scale.set(1,o,1))}startBossSpecial(t,e){if(t.hp<=0)return!1;if(e==="laser"){if(this.laser)return!1;const h=this.enemyEye(t),u=new T(this.lastPlayerX,h.y,this.lastPlayerZ),f=new it(new Ce(.035,.035,1,4,1,!0),new Tt({color:16724804,transparent:!0,opacity:.5,blending:Yt,depthWrite:!1}));return this.scene.add(f),this.laser={boss:t,target:u,t:1.3,firing:!1,hitDone:!1,line:f,beam:null},this.onBossWarn("laser"),!0}if(this.orbital)return!1;const i=t.bossPhase>=3?5:3,n=Pi-2.5,r=h=>Math.max(-n,Math.min(n,h)),o=r(this.lastPlayerX),a=r(this.lastPlayerZ),l=[new T(o,0,a)];for(let h=1;h<i;h++){const u=this.rng()*Math.PI*2,f=3+this.rng()*4.5;l.push(new T(r(o+Math.cos(u)*f),0,r(a+Math.sin(u)*f)))}const c=[];for(const h of l){const u=new it(new Ii(2.2,2.6,32),new Tt({color:16720452,transparent:!0,opacity:.7,side:he,blending:Yt,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(h.x,.05,h.z),this.scene.add(u),c.push(u)}return this.orbital={points:l,damage:Math.round(t.stats.damage*1.15),t:1.7,rings:c,strikeLeft:l.length,strikeTimer:0},this.onBossWarn("orbital"),!0}updateLaser(t,e){const i=this.laser;if(!i)return;const n=this.enemyEye(i.boss);if(i.t-=t,!i.firing){const a=i.line.material;if(this.setSegment(i.line,n,i.target),a.opacity=.3+.3*Math.abs(Math.sin(performance.now()*.02)),i.t<=0){i.firing=!0,i.t=.55,i.line.visible=!1;const l=new T().subVectors(i.target,n);l.y=0,l.normalize(),i.beam=new it(new Ce(.22,.22,1,6,1,!0),new Tt({color:16729173,transparent:!0,opacity:.9,blending:Yt,depthWrite:!1})),this.scene.add(i.beam),this.setSegment(i.beam,n,n.clone().addScaledVector(l,40)),this.effects.addSparks(n,16729173,6),this.onLaserFire()}return}const r=new T().subVectors(i.target,n);r.y=0;const o=r.length();if(r.normalize(),i.beam&&this.setSegment(i.beam,n,n.clone().addScaledVector(r,40)),!i.hitDone&&o>.5){const a=e.x-n.x,l=e.z-n.z,c=a*r.x+l*r.z;c>0&&c<o+1.5&&Math.abs(a*r.z-l*r.x)<1&&(i.hitDone=!0,this.onPlayerDamage(Math.round(i.boss.stats.damage*1.2)),this.effects.addSparks(e.clone().setY(1.2),16729173,8))}i.t<=0&&this.clearLaser()}clearLaser(){const t=this.laser;if(t){for(const e of[t.line,t.beam])e&&(this.scene.remove(e),e.geometry.dispose(),e.material.dispose());this.laser=null}}updateOrbital(t){const e=this.orbital;if(e){if(e.t-=t,e.t>0){const i=.5+.5*Math.sin(performance.now()*.015),n=1-.12*(1-Math.max(0,e.t)/1.7);for(const r of e.rings)r.material.opacity=.35+.45*i,r.scale.setScalar(n);return}if(e.strikeTimer-=t,e.strikeLeft>0&&e.strikeTimer<=0){e.strikeTimer=.14;const i=e.points[e.points.length-e.strikeLeft];e.strikeLeft--,this.effects.addExplosion(new T(i.x,1,i.z),2.6),this.effects.addRing(i,16724804,3.4);const n=3,r=Math.hypot(i.x-this.lastPlayerX,i.z-this.lastPlayerZ);if(r<n){const o=1-r/n;this.onPlayerDamage(Math.round(e.damage*(.55+.45*o)))}this.onExplosion(.5)}e.strikeLeft<=0&&this.clearOrbital()}}clearOrbital(){const t=this.orbital;if(t){for(const e of t.rings)this.scene.remove(e),e.geometry.dispose(),e.material.dispose();this.orbital=null}}cancelBossSpecials(){this.clearLaser(),this.clearOrbital()}maybeDrop(t,e,i=null){var o;if(e==="boss"){this.spawnDrop("health",50,t),this.spawnDrop("credit",300,t);return}const n=(((o=this.mod)==null?void 0:o.dropMul)??1)*this.dropBonusMul;if(i){this.spawnDrop("credit",Math.round((90+this.wave*9)*n),t),this.rng()<.3&&this.spawnDrop("health",20,t);return}const r=this.rng();r<.13*n?this.spawnDrop("health",25,t):r<.27*n&&this.spawnDrop("credit",Math.round((60+this.wave*6)*n),t)}spawnDrop(t,e,i){const n=t==="health"?new it(this.healthGeo,this.healthMat):new it(this.creditGeo,this.creditMat);n.position.set(i.x+(Math.random()-.5)*1.2,.55,i.z+(Math.random()-.5)*1.2),this.scene.add(n),this.drops.push({mesh:n,kind:t,value:e,life:C0,phase:Math.random()*6})}updateDrops(t,e){for(let i=this.drops.length-1;i>=0;i--){const n=this.drops[i];n.life-=t,n.phase+=t,n.mesh.position.y=.55+Math.sin(n.phase*3)*.12,n.mesh.rotation.y+=t*2.5,Math.hypot(n.mesh.position.x-e.x,n.mesh.position.z-e.z)<R0*this.pickupMul?(this.onPickup(n.kind,n.value,n.mesh.position.clone()),this.scene.remove(n.mesh),this.drops.splice(i,1)):n.life<=0&&(this.scene.remove(n.mesh),this.drops.splice(i,1))}}removeDropMeshes(){for(const t of this.drops)this.scene.remove(t.mesh);this.drops=[]}spawnProjectile(t,e,i){const n=new T().subVectors(e,t).normalize();n.x+=(this.rng()-.5)*.03,n.y+=(this.rng()-.5)*.02,n.z+=(this.rng()-.5)*.03,n.normalize();const r=i.kind==="boss"?"boss":i.kind==="tank"?"heavy":"normal",o=new it(this.projGeo,this.projMats[r]);o.position.copy(t),o.scale.setScalar(i.projScale),this.scene.add(o),this.onEnemyShoot(),this.projectiles.push({mesh:o,vel:n.multiplyScalar(i.projectileSpeed),damage:i.damage,life:5})}updateProjectiles(t,e,i){for(let n=this.projectiles.length-1;n>=0;n--){const r=this.projectiles[n];r.life-=t,r.mesh.position.addScaledVector(r.vel,t);const o=r.mesh.position;let a=r.life<=0||Math.abs(o.x)>Pi+1||Math.abs(o.z)>Pi+1||o.y<0||o.y>Ws;!a&&Math.hypot(o.x-e.x,o.z-e.z)<A0&&o.y>.1&&o.y<1.9&&(this.effects.addSparks(o,16729156,4),this.onPlayerDamage(r.damage),a=!0),!a&&f0(o.x,o.y,o.z,i)&&(this.effects.addSparks(o,16755285,5),a=!0),a&&(this.scene.remove(r.mesh),this.projectiles.splice(n,1))}}}const L0=new T(0,1,0);class I0{constructor(t){S(this,"scene");S(this,"items",[]);S(this,"particleMul",1);this.scene=t}scaleCount(t){return Math.max(1,Math.round(t*this.particleMul))}addTracer(t,e,i=16767392,n=.015,r=.07){const o=new T().subVectors(e,t),a=o.length();if(a<.05)return;const l=new Ce(n,n,a,4,1,!0),c=new Tt({color:i,transparent:!0,opacity:.9,blending:Yt,depthWrite:!1}),h=new it(l,c);h.position.copy(t).addScaledVector(o,.5),h.quaternion.setFromUnitVectors(L0,o.normalize()),this.scene.add(h),this.items.push({mesh:h,vel:new T,spin:new T,life:r,maxLife:r,gravity:0,grow:0})}addSparks(t,e,i=6){for(let n=0;n<this.scaleCount(i);n++){const r=new $t(.05,.05,.05),o=new Tt({color:e,transparent:!0,blending:Yt,depthWrite:!1}),a=new it(r,o);a.position.copy(t),this.scene.add(a);const l=new T(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize().multiplyScalar(2+Math.random()*4);this.items.push({mesh:a,vel:l,spin:new T,life:.28+Math.random()*.15,maxLife:.43,gravity:-12,grow:0})}}addDebris(t,e,i=10){for(let n=0;n<this.scaleCount(i);n++){const r=.08+Math.random()*.1,o=new $t(r,r,r),a=new Ie({color:e,roughness:.5,metalness:.6,transparent:!0}),l=new it(o,a);l.position.set(t.x+(Math.random()-.5)*.5,.8+Math.random()*.9,t.z+(Math.random()-.5)*.5),this.scene.add(l);const c=new T((Math.random()-.5)*5,2+Math.random()*4,(Math.random()-.5)*5),h=new T((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10);this.items.push({mesh:l,vel:c,spin:h,life:.6+Math.random()*.3,maxLife:.9,gravity:-10,grow:0})}}addExplosion(t,e){const i=new Ke(.5,12,10),n=new Tt({color:16755268,transparent:!0,opacity:.9,blending:Yt,depthWrite:!1}),r=new it(i,n);r.position.copy(t),this.scene.add(r),this.items.push({mesh:r,vel:new T,spin:new T,life:.3,maxLife:.3,gravity:0,grow:e*3}),this.addSparks(t,16746547,14)}addEnergyBurst(t,e,i=12){for(let n=0;n<this.scaleCount(i);n++){const r=new $t(.07,.07,.07),o=new Tt({color:e,transparent:!0,blending:Yt,depthWrite:!1}),a=new it(r,o);a.position.copy(t),this.scene.add(a);const l=Math.random()*Math.PI*2,c=.4+Math.random()*.6,h=new T(Math.cos(l),c,Math.sin(l)).normalize().multiplyScalar(3+Math.random()*5);this.items.push({mesh:a,vel:h,spin:new T((Math.random()-.5)*14,(Math.random()-.5)*14,0),life:.35+Math.random()*.25,maxLife:.6,gravity:-6,grow:0})}}addRing(t,e,i=2){const n=new Ii(.86,1,32),r=new Tt({color:e,transparent:!0,opacity:.85,side:he,blending:Yt,depthWrite:!1}),o=new it(n,r);o.rotation.x=-Math.PI/2,o.position.set(t.x,.06,t.z),this.scene.add(o),this.items.push({mesh:o,vel:new T,spin:new T,life:.35,maxLife:.35,gravity:0,grow:i})}addShell(t,e,i){const n=new $t(.035,.02,.05),r=new Tt({color:10122288,transparent:!0}),o=new it(n,r);o.position.copy(t),this.scene.add(o),this.items.push({mesh:o,vel:new T(e*(1.5+Math.random()),1.2+Math.random()*.8,i*(1.5+Math.random())),spin:new T((Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20),life:.4,maxLife:.4,gravity:-9,grow:0})}addDashStreaks(t,e,i){const n=-e,r=-i;for(let o=0;o<this.scaleCount(7);o++){const a=.8+Math.random()*1.6,l=new $t(.02,.02,a),c=new Tt({color:7337938,transparent:!0,opacity:.6,blending:Yt,depthWrite:!1}),h=new it(l,c);h.position.set(t.x+(Math.random()-.5)*1.6,Math.max(.3,t.y+(Math.random()-.5)*1.4),t.z+(Math.random()-.5)*1.6),h.rotation.y=Math.atan2(n,r),this.scene.add(h),this.items.push({mesh:h,vel:new T(n*6,0,r*6),spin:new T,life:.22,maxLife:.22,gravity:0,grow:0})}}update(t){for(let e=this.items.length-1;e>=0;e--){const i=this.items[e];if(i.life-=t,i.life<=0){this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.items.splice(e,1);continue}if((i.gravity!==0||i.vel.lengthSq()>0)&&(i.vel.y+=i.gravity*t,i.mesh.position.addScaledVector(i.vel,t),i.gravity!==0&&i.mesh.position.y<.04&&i.vel.y<0&&(i.mesh.position.y=.04,i.vel.y*=-.35,i.vel.x*=.7,i.vel.z*=.7)),i.spin.lengthSq()>0&&(i.mesh.rotation.x+=i.spin.x*t,i.mesh.rotation.y+=i.spin.y*t,i.mesh.rotation.z+=i.spin.z*t),i.grow>0){const r=1-i.life/i.maxLife;i.mesh.scale.setScalar(1+r*i.grow)}const n=i.mesh.material;n.transparent&&(n.opacity=Math.max(0,i.life/i.maxLife))}}reset(){for(const t of this.items)this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose();this.items=[]}}const D0=40;class U0{constructor(t){S(this,"scene");S(this,"items",[]);this.scene=t}add(t,e,i="#ffd166",n=1){if(this.items.length>=D0)return;const r=document.createElement("canvas");r.width=256,r.height=64;const o=r.getContext("2d");if(!o)return;o.font='bold 34px "Segoe UI", "Microsoft YaHei", sans-serif',o.textAlign="center",o.textBaseline="middle",o.lineWidth=6,o.strokeStyle="rgba(0, 0, 0, 0.85)",o.strokeText(e,128,32),o.fillStyle=i,o.fillText(e,128,32);const a=new na(r),l=new ia({map:a,transparent:!0,depthWrite:!1}),c=new Mc(l);c.position.copy(t),c.scale.set(2.2*n,.55*n,1),this.scene.add(c),this.items.push({sprite:c,vel:new T((Math.random()-.5)*.6,1.6,(Math.random()-.5)*.6),life:.9,maxLife:.9})}update(t){var e;for(let i=this.items.length-1;i>=0;i--){const n=this.items[i];if(n.life-=t,n.life<=0){this.scene.remove(n.sprite);const r=n.sprite.material;(e=r.map)==null||e.dispose(),r.dispose(),this.items.splice(i,1);continue}n.sprite.position.addScaledVector(n.vel,t),n.vel.y*=Math.max(0,1-t*2),n.sprite.material.opacity=n.life/n.maxLife}}reset(){var t;for(const e of this.items){this.scene.remove(e.sprite);const i=e.sprite.material;(t=i.map)==null||t.dispose(),i.dispose()}this.items=[]}}const N0="https://kjy-fps-demo1.netlify.app";function Pc(){const s=location.hostname;return s.endsWith("netlify.app")||s==="localhost"||s==="127.0.0.1"?"":N0}const Vo="sfps-player-name";function tr(){let s="";try{s=localStorage.getItem(Vo)??""}catch{return`星际战士${Math.floor(1e3+Math.random()*9e3)}`}if(!s.trim()){s=`星际战士${Math.floor(1e3+Math.random()*9e3)}`;try{localStorage.setItem(Vo,s)}catch{}}return s}function F0(s){try{localStorage.setItem(Vo,s)}catch{}}function Lc(s){return s.replace(/[<>]/g,"").trim().slice(0,16)||tr()}async function B0(){try{const s=await fetch(`${Pc()}/api/leaderboard`,{headers:{Accept:"application/json"},cache:"no-store"});if(!s.ok)return null;const t=await s.json();return Array.isArray(t.entries)?t.entries:null}catch{return null}}async function O0(s,t,e){try{const i=await fetch(`${Pc()}/api/leaderboard`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:Lc(s),score:Math.round(t),wave:e})});if(!i.ok)return null;const n=await i.json();return typeof n.rank=="number"?n.rank:null}catch{return null}}function z0(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const k0={grunt:"#ff5d5d",scout:"#ffd166",tank:"#ff8c42",kamikaze:"#6dff5e",boss:"#b46bff",sentinel:"#7df3ff",splitter:"#4ecdc4"};class H0{constructor(t){S(this,"hudRoot",document.getElementById("hud"));S(this,"healthBar",document.getElementById("health-bar"));S(this,"healthText",document.getElementById("health-text"));S(this,"ammoEl",document.getElementById("ammo"));S(this,"ammoSep",document.getElementById("ammo-sep"));S(this,"reloadHint",document.getElementById("reload-hint"));S(this,"scoreEl",document.getElementById("score"));S(this,"creditsEl",document.getElementById("credits"));S(this,"weaponNameEl",document.getElementById("weapon-name"));S(this,"waveEl",document.getElementById("wave"));S(this,"enemiesLeftEl",document.getElementById("enemies-left"));S(this,"bannerEl",document.getElementById("wave-banner"));S(this,"intermissionEl",document.getElementById("intermission"));S(this,"damageFlashEl",document.getElementById("damage-flash"));S(this,"hitmarkerEl",document.getElementById("hitmarker"));S(this,"comboEl",document.getElementById("combo"));S(this,"comboBarEl",document.getElementById("combo-bar"));S(this,"comboBarFillEl",document.getElementById("combo-bar-fill"));S(this,"comboCalloutEl",document.getElementById("combo-callout"));S(this,"dashFillEl",document.getElementById("dash-fill"));S(this,"dashMeterEl",document.getElementById("dash-meter"));S(this,"tcDashEl",document.getElementById("tc-dash"));S(this,"bossBarEl",document.getElementById("boss-bar"));S(this,"bossFillEl",document.getElementById("boss-fill"));S(this,"bossLabelEl",document.querySelector("#boss-bar .boss-label"));S(this,"bossLabelCache",-1);S(this,"missionHudEl",document.getElementById("mission-hud"));S(this,"missionNameEl",document.getElementById("mission-name"));S(this,"missionSubEl",document.getElementById("mission-sub"));S(this,"missionArrowEl",document.getElementById("mission-arrow"));S(this,"missionFillEl",document.getElementById("mission-fill"));S(this,"radarCtx",document.getElementById("radar").getContext("2d"));S(this,"overlays",{start:document.getElementById("overlay-start"),pause:document.getElementById("overlay-pause"),dead:document.getElementById("overlay-dead"),shop:document.getElementById("overlay-shop"),board:document.getElementById("overlay-board"),debug:document.getElementById("overlay-debug")});S(this,"modPill",document.getElementById("mod-pill"));S(this,"buildChipEl",document.getElementById("build-chip"));S(this,"buildSummaryEl",document.getElementById("build-summary"));S(this,"buildExpandEl",document.getElementById("build-expand"));S(this,"buildCache","");S(this,"debugMessageEl",document.getElementById("debug-message"));S(this,"dbgGodBtn",document.getElementById("dbg-god"));S(this,"boardList",document.getElementById("board-list"));S(this,"itemNameInput",document.getElementById("player-name"));S(this,"itemSlots",Array.from(document.querySelectorAll(".item-slot")));S(this,"finalStats",document.getElementById("final-stats"));S(this,"lockHintEl",document.getElementById("lock-hint"));S(this,"shopCredits",document.getElementById("shop-credits"));S(this,"shopGrid",document.getElementById("shop-grid"));S(this,"shopMessageEl",document.getElementById("shop-message"));S(this,"tabWeapons",document.getElementById("tab-weapons"));S(this,"tabUpgrades",document.getElementById("tab-upgrades"));S(this,"sensStart",document.getElementById("sens-start"));S(this,"sensPause",document.getElementById("sens-pause"));S(this,"sensStartVal",document.getElementById("sens-start-val"));S(this,"sensPauseVal",document.getElementById("sens-pause-val"));S(this,"bannerTimeout",0);S(this,"hintTimeout",0);S(this,"shopMsgTimeout",0);S(this,"shopTab","weapons");S(this,"shopData",null);S(this,"comboCalloutTimeout",0);this.initBuildChip(),document.getElementById("btn-start").addEventListener("click",n=>{n.stopPropagation(),t.onStart()}),document.getElementById("btn-daily").addEventListener("click",n=>{n.stopPropagation(),t.onDailyStart()}),document.getElementById("btn-restart").addEventListener("click",n=>{n.stopPropagation(),t.onRestart()}),document.getElementById("btn-resume").addEventListener("click",n=>{n.stopPropagation(),t.onResume()}),document.getElementById("btn-shop-close").addEventListener("click",n=>{n.stopPropagation(),t.onShopClose()});for(const n of["btn-board","btn-board-dead"])document.getElementById(n).addEventListener("click",r=>{r.stopPropagation(),t.onShowBoard()});document.getElementById("btn-board-back").addEventListener("click",n=>{n.stopPropagation(),t.onHideBoard()});for(const n of this.itemSlots){const r=n.dataset.item;n.addEventListener("click",()=>t.onUseItem(r))}this.itemNameInput.value=tr(),this.itemNameInput.addEventListener("change",()=>{const n=Lc(this.itemNameInput.value);this.itemNameInput.value=n,F0(n)}),this.overlays.pause.addEventListener("click",n=>{n.target.closest(".sens-row")||t.onResume()});const e=document.getElementById("tab-items");this.tabWeapons.addEventListener("click",()=>{this.shopTab="weapons",t.onShopTab(),this.renderCurrentTab()}),this.tabUpgrades.addEventListener("click",()=>{this.shopTab="upgrades",t.onShopTab(),this.renderCurrentTab()}),e.addEventListener("click",()=>{this.shopTab="items",t.onShopTab(),this.renderCurrentTab()}),this.shopGrid.addEventListener("click",n=>{const r=n.target.closest("button[data-action]");if(!r||r.disabled)return;const o=r.dataset.id;o&&(r.dataset.action==="buy"?t.onBuy(o):r.dataset.action==="equip"?t.onEquip(o):r.dataset.action==="upgrade"?t.onUpgrade(o):r.dataset.action==="weapon-upgrade"?t.onWeaponUpgrade(o):r.dataset.action==="buy-item"&&t.onBuyItem(o))});const i=n=>{t.onSensitivity(Number(n.value))};this.sensStart.addEventListener("input",()=>i(this.sensStart)),this.sensPause.addEventListener("input",()=>i(this.sensPause))}initBuildChip(){this.buildChipEl.addEventListener("click",()=>{this.buildExpandEl.classList.toggle("hidden")})}setBuild(t){if(t===null){this.buildCache="",this.buildChipEl.classList.add("hidden"),this.buildExpandEl.classList.add("hidden");return}const e=JSON.stringify(t);if(e===this.buildCache)return;this.buildCache=e,this.buildChipEl.classList.remove("hidden");const i=["volt","melt","phase"];this.buildSummaryEl.innerHTML=i.map(n=>{const r=ko[n],o=Ho.some(a=>a.school===n&&t.active.includes(a.id));return`<span class="bs-school${o?" active":""}" style="color:${o?r.color:""}">${r.icon}${t.counts[n]}</span>`}).join(""),this.buildExpandEl.innerHTML=Ho.map(n=>{const r=ko[n.school],o=t.counts[n.school],a=t.active.includes(n.id),l=Math.min(100,Math.round(o/n.threshold*100));return`<div class="build-row${a?" active":""}">
          <span class="build-row-head" style="color:${r.color}">${n.icon} ${n.name}${a?" ✓":` ${o}/${n.threshold}`}</span>
          <span class="build-row-desc">${n.desc}</span>
          ${a?"":`<span class="build-track"><span class="build-fill" style="width:${l}%;background:${r.color}"></span></span>`}
        </div>`}).join("")+(t.weaponLine?`<div class="build-weapon">${t.weaponLine}</div>`:"")}setModifier(t){this.modPill.classList.toggle("hidden",t===null),t&&(this.modPill.textContent=`修饰符 · ${t.name}`,this.modPill.title=t.desc)}setOverlay(t){for(const e of Object.keys(this.overlays))this.overlays[e].classList.toggle("hidden",e!==t)}setShowHud(t){this.hudRoot.classList.toggle("hidden",!t)}update(t){const e=Math.max(0,t.hp/t.maxHp*100);this.healthBar.style.width=`${e}%`,this.healthBar.classList.toggle("low",e<=35),this.healthText.textContent=String(Math.ceil(t.hp)),this.ammoEl.textContent=t.infiniteAmmo?"∞":String(t.ammo),this.ammoEl.classList.toggle("low",!t.infiniteAmmo&&t.ammo<=5),this.ammoSep.textContent=`/ ${t.magSize}`,this.reloadHint.classList.toggle("hidden",!t.reloading),this.scoreEl.textContent=String(t.score),this.creditsEl.textContent=String(t.credits),this.weaponNameEl.textContent=t.weaponName,this.waveEl.textContent=String(t.wave),this.enemiesLeftEl.textContent=String(t.enemiesLeft),this.intermissionEl.textContent=t.intermission??"",this.setDash(t.dashFrac),t.comboFrac>0&&(this.comboBarFillEl.style.width=`${Math.round(t.comboFrac*100)}%`);for(const i of this.itemSlots){const n=i.dataset.item,r=t.items[n]??0,o=i.querySelector(".item-count");o.textContent=String(r),i.classList.toggle("empty",r<=0),n==="shield"&&i.classList.toggle("active",t.shieldActive),n==="overload"&&i.classList.toggle("active",t.overloadActive)}}waveBanner(t){this.bannerEl.textContent=t,this.bannerEl.classList.add("show"),window.clearTimeout(this.bannerTimeout),this.bannerTimeout=window.setTimeout(()=>{this.bannerEl.classList.remove("show")},2200)}damageFlash(){this.damageFlashEl.classList.remove("on"),this.damageFlashEl.offsetWidth,this.damageFlashEl.classList.add("on")}hitMarker(t="hit"){this.hitmarkerEl.classList.remove("on","crit","kill"),this.hitmarkerEl.offsetWidth,t==="crit"&&this.hitmarkerEl.classList.add("crit"),t==="kill"&&this.hitmarkerEl.classList.add("kill"),this.hitmarkerEl.classList.add("on")}comboCallout(t,e){this.comboCalloutEl.textContent=`${t} ×${e}`,this.comboCalloutEl.classList.remove("show"),this.comboCalloutEl.offsetWidth,this.comboCalloutEl.classList.add("show"),window.clearTimeout(this.comboCalloutTimeout),this.comboCalloutTimeout=window.setTimeout(()=>{this.comboCalloutEl.classList.remove("show")},1300)}setDash(t){this.dashFillEl.style.width=`${Math.round((1-t)*100)}%`,this.dashMeterEl.classList.toggle("charging",t>0),this.tcDashEl.style.background=t>0?`conic-gradient(rgba(111, 247, 210, .38) ${Math.round((1-t)*360)}deg, rgba(8, 16, 26, .55) 0deg)`:""}setCombo(t,e){if(t===null||t<2){this.comboEl.classList.add("hidden"),this.comboBarEl.classList.add("hidden");return}this.comboEl.classList.remove("hidden"),this.comboBarEl.classList.remove("hidden"),this.comboEl.textContent=`连杀 ×${t} · 积分 ×${e.toFixed(1)}`}setBoss(t,e,i=1){if(t===null){this.bossBarEl.classList.add("hidden"),this.bossLabelCache=-1;return}this.bossBarEl.classList.remove("hidden"),this.bossFillEl.style.width=`${Math.max(0,t/e*100)}%`,this.bossLabelCache!==i&&(this.bossLabelCache=i,this.bossLabelEl.textContent=i>=3?"BOSS · 最终阶段":i===2?"BOSS · 第二阶段":"BOSS",this.bossLabelEl.style.color=i>=3?"#ff2244":"")}setMission(t){if(t===null){this.missionHudEl.classList.add("hidden");return}this.missionHudEl.classList.remove("hidden"),this.missionNameEl.textContent=`任务 · ${t.name}`,this.missionNameEl.style.color=t.color,this.missionArrowEl.style.color=t.color,this.missionFillEl.style.background=t.color,this.missionHudEl.title=t.desc,this.missionSubEl.textContent=""}updateMission(t,e,i){this.missionFillEl.style.width=`${Math.round(Math.max(0,Math.min(1,t))*100)}%`,this.missionSubEl.textContent=e,i===null?this.missionArrowEl.style.visibility="hidden":(this.missionArrowEl.style.visibility="visible",this.missionArrowEl.style.transform=`rotate(${i*180/Math.PI-90}deg)`)}drawRadar(t,e,i,n,r,o=null){const a=this.radarCtx,l=140,c=l/2,h=56;a.clearRect(0,0,l,l),a.beginPath(),a.arc(c,c,h+10,0,Math.PI*2),a.fillStyle="rgba(8, 16, 26, 0.75)",a.fill(),a.strokeStyle="rgba(64, 190, 230, 0.45)",a.lineWidth=1.5,a.stroke(),a.strokeStyle="rgba(64, 190, 230, 0.15)",a.lineWidth=1,a.beginPath(),a.arc(c,c,h*.5,0,Math.PI*2),a.stroke();const u=Math.sin(i),f=Math.cos(i),p=h/t0,g=(_,m,d,x)=>{const b=_-t,v=m-e,I=b*-u+v*-f;let R=(b*f+v*-u)*p,L=-I*p;const w=Math.hypot(R,L);w>h&&(R=R/w*h,L=L/w*h),a.beginPath(),a.arc(c+R,c+L,x,0,Math.PI*2),a.fillStyle=d,a.fill()};for(const _ of r)g(_.x,_.z,"#2ee6c8",2);if(o){const _=o.x-t,m=o.z-e,d=_*-u+m*-f;let b=(_*f+m*-u)*p,v=-d*p;const I=Math.hypot(b,v);I>h&&(b=b/I*h,v=v/I*h),a.save(),a.translate(c+b,c+v),a.rotate(Math.PI/4),a.fillStyle=o.color,a.fillRect(-4,-4,8,8),a.restore()}for(const _ of n){const m=_.elite?jn[_.elite].css:k0[_.kind];g(_.x,_.z,m,_.kind==="boss"?5:_.elite||_.kind==="tank"?4:3)}a.save(),a.translate(c,c),a.beginPath(),a.moveTo(0,-6),a.lineTo(4.5,5),a.lineTo(-4.5,5),a.closePath(),a.fillStyle="#6ff7d2",a.fill(),a.restore()}finalScore(t,e,i){this.finalStats.innerHTML=`最终得分 <b>${t}</b><br>坚持到第 <b>${e}</b> 波`+(i?`<br><span style="color:#ffd166">${i}</span>`:"")}debugMessage(t){window.clearTimeout(this.shopMsgTimeout),this.debugMessageEl.textContent=t,this.shopMsgTimeout=window.setTimeout(()=>{this.debugMessageEl.textContent=""},2500)}setDebugGod(t){this.dbgGodBtn.textContent=`无敌:${t?"开":"关"}`}scoreRank(t){this.finalStats.innerHTML+=`<br>成绩已上传 · 排名 <b>#${t}</b>`}loadBoard(){this.boardList.innerHTML='<div class="board-tip">读取中…</div>',B0().then(t=>{if(t===null){this.boardList.innerHTML='<div class="board-tip">排行榜暂时无法访问,稍后再试</div>';return}if(t.length===0){this.boardList.innerHTML='<div class="board-tip">暂无记录,快来抢下首榜!</div>';return}const e=tr();this.boardList.innerHTML=t.map((i,n)=>`<div class="board-row${i.name===e?" me":""}">
            <span class="board-rank r${Math.min(n+1,4)}">${n+1}</span>
            <span class="board-name">${z0(i.name)}</span>
            <span class="board-wave">第${i.wave}波</span>
            <span class="board-score">${i.score}</span>
          </div>`).join("")})}lockHint(t){if(window.clearTimeout(this.hintTimeout),t===null){this.lockHintEl.classList.add("hidden");return}this.lockHintEl.textContent=t,this.lockHintEl.classList.remove("hidden"),this.hintTimeout=window.setTimeout(()=>{this.lockHintEl.classList.add("hidden")},3e3)}renderShop(t){this.shopData=t,this.renderCurrentTab()}renderCurrentTab(){const t=this.shopData;if(!t)return;const e=document.getElementById("tab-items");this.tabWeapons.classList.toggle("active",this.shopTab==="weapons"),this.tabUpgrades.classList.toggle("active",this.shopTab==="upgrades"),e.classList.toggle("active",this.shopTab==="items"),this.shopCredits.textContent=String(t.credits),this.shopTab==="weapons"?this.shopGrid.innerHTML=Jn.map(i=>{const n=t.owned.has(i.id),r=i.id===t.equippedId,o=t.credits>=i.cost,a=!n&&t.wave<i.unlockWave,l=`#${i.color.toString(16).padStart(6,"0")}`,c=t.weaponLevels[i.id]??0,h=c>=hi.maxLevel,u=hi.cost(c);let f;r?f="<button disabled>已装备</button>":n?f=`<button data-action="equip" data-id="${i.id}">装备</button>`:a?f=`<button disabled>第 ${i.unlockWave} 波解锁</button>`:f=`<button data-action="buy" data-id="${i.id}"${o?"":" disabled"}>购买 · ${i.cost}</button>`;const p=n?h?"<button disabled>强化已满级</button>":`<button data-action="weapon-upgrade" data-id="${i.id}"${t.credits>=u?"":" disabled"}>强化 Lv.${c+1} · ${u}</button>`:"",g=i.evolve?`<div class="shop-evolve${c>=i.evolve.level?" done":""}">Lv${i.evolve.level} 进化 · ${i.evolve.name}:${i.evolve.desc}</div>`:"";return`<div class="shop-card${r?" equipped":""}">
          <h3 style="color:${l}">${i.name}${n?` <span class="wlevel">Lv.${c}</span>`:""}</h3>
          <p class="shop-desc">${i.desc}</p>
          ${g}
          <ul class="shop-stats">
            <li>伤害 <b>${i.damage}${i.pellets>1?" ×"+i.pellets:""}</b></li>
            <li>射速 <b>${(1/i.fireInterval).toFixed(1)}/秒</b></li>
            <li>弹匣 <b>${i.magSize}</b></li>
            <li>换弹 <b>${i.reloadTime.toFixed(1)}秒</b></li>
          </ul>
          ${n?"":`<div class="shop-price">价格 ${i.cost}${a?` · 第 ${i.unlockWave} 波解锁`:""}</div>`}
          ${f}
          ${p}
        </div>`}).join(""):this.shopTab==="items"?this.shopGrid.innerHTML=Ac.map(i=>{const n=t.items[i.id]??0,r=n>=zo,o=t.credits>=i.cost;return`<div class="shop-card">
          <h3>${i.icon} ${i.name}</h3>
          <p class="shop-desc">${i.desc}</p>
          <ul class="shop-stats">
            <li>快捷键 <b>${i.hotkey}</b></li>
            <li>携带 <b>${n}/${zo}</b></li>
          </ul>
          <div class="shop-price">价格 ${i.cost}</div>
          <button data-action="buy-item" data-id="${i.id}"${r||!o?" disabled":""}>${r?"已达上限":"购买"}</button>
        </div>`}).join(""):this.shopGrid.innerHTML=t.upgrades.map(i=>{const n=i.cost!==null&&t.credits>=i.cost,r=i.cost===null?"<button disabled>已满级</button>":`<button data-action="upgrade" data-id="${i.id}"${n?"":" disabled"}>升级 · ${i.cost}</button>`;return`<div class="shop-card">
            <h3 style="color:#7df3ff">${i.name}</h3>
            <p class="shop-desc">${i.desc}</p>
            <div class="shop-price">等级 ${i.level}/${i.maxLevel}</div>
            ${r}
          </div>`}).join("")}shopMessage(t){if(window.clearTimeout(this.shopMsgTimeout),t===null){this.shopMessageEl.textContent="";return}this.shopMessageEl.textContent=t,this.shopMsgTimeout=window.setTimeout(()=>{this.shopMessageEl.textContent=""},2500)}setSensitivity(t){this.sensStart.value=String(t),this.sensPause.value=String(t),this.sensStartVal.textContent=String(t),this.sensPauseVal.textContent=String(t)}}class V0{constructor(){S(this,"ctx",null);S(this,"master",null);S(this,"noiseBuf",null);S(this,"musicGain",null);S(this,"schedTimer",null);S(this,"nextStepTime",0);S(this,"step",0);S(this,"musicIntensity",0);S(this,"musicEnabled",!0);S(this,"droneOscs",[])}unlock(){if(!this.ctx){this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=.4,this.master.connect(this.ctx.destination);const t=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate),e=t.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;this.noiseBuf=t}this.ctx.state==="suspended"&&this.ctx.resume(),this.startMusic()}dispose(){this.schedTimer!==null&&(window.clearInterval(this.schedTimer),this.schedTimer=null);for(const t of this.droneOscs)try{t.stop()}catch{}this.droneOscs=[],this.musicGain=null,this.ctx&&this.ctx.close(),this.ctx=null,this.master=null,this.noiseBuf=null}shoot(t){switch(t){case"smg":this.noise({dur:.07,vol:.32,filter:"lowpass",from:3500,to:600}),this.tone({type:"square",from:300,to:80,dur:.05,vol:.18});break;case"shotgun":this.noise({dur:.2,vol:.7,filter:"lowpass",from:1500,to:150}),this.tone({type:"square",from:150,to:40,dur:.16,vol:.4});break;case"sniper":this.noise({dur:.3,vol:.6,filter:"lowpass",from:4e3,to:200}),this.tone({type:"sawtooth",from:900,to:80,dur:.2,vol:.3});break;case"plasma":this.tone({type:"sawtooth",from:1200,to:150,dur:.18,vol:.32}),this.tone({type:"sine",from:400,to:100,dur:.18,vol:.28});break;default:this.noise({dur:.09,vol:.45,filter:"lowpass",from:3e3,to:400}),this.tone({type:"square",from:240,to:60,dur:.07,vol:.24})}}enemyShoot(){this.tone({type:"sawtooth",from:620,to:120,dur:.18,vol:.16}),this.noise({dur:.1,vol:.1,filter:"highpass",from:1200,to:2400})}enemyHit(){this.tone({type:"square",from:520,to:320,dur:.06,vol:.16})}headshotPing(){this.tone({type:"sine",from:1400,to:1900,dur:.07,vol:.2}),this.tone({type:"sine",from:2100,to:2600,dur:.05,vol:.12,delay:.03})}comboTier(t){const e=440*Math.pow(1.12,Math.min(t,8));this.tone({type:"square",from:e,to:e,dur:.07,vol:.16}),this.tone({type:"square",from:e*1.25,to:e*1.25,dur:.07,vol:.16,delay:.07}),t>=3&&this.tone({type:"square",from:e*1.5,to:e*1.5,dur:.12,vol:.18,delay:.14}),t>=5&&this.tone({type:"sawtooth",from:e*2,to:e*2,dur:.16,vol:.12,delay:.2})}dashReady(){this.tone({type:"sine",from:700,to:1e3,dur:.06,vol:.1})}enemyDeath(){this.noise({dur:.35,vol:.5,filter:"lowpass",from:2200,to:100}),this.tone({type:"sine",from:200,to:40,dur:.3,vol:.35})}playerHit(){this.tone({type:"sine",from:130,to:45,dur:.22,vol:.5}),this.noise({dur:.15,vol:.3,filter:"lowpass",from:800,to:100})}reload(){this.noise({dur:.04,vol:.25,filter:"highpass",from:1800,to:2400}),this.noise({dur:.05,vol:.3,filter:"highpass",from:1200,to:1800,delay:.18}),this.tone({type:"square",from:220,to:160,dur:.05,vol:.15,delay:.5})}empty(){this.tone({type:"square",from:800,to:500,dur:.04,vol:.2})}jump(){this.tone({type:"sine",from:280,to:520,dur:.12,vol:.14})}land(){this.noise({dur:.07,vol:.28,filter:"lowpass",from:600,to:100})}waveStart(){this.tone({type:"square",from:440,to:440,dur:.12,vol:.18}),this.tone({type:"square",from:660,to:660,dur:.14,vol:.18,delay:.16})}waveClear(){this.tone({type:"square",from:523,to:523,dur:.1,vol:.16}),this.tone({type:"square",from:784,to:784,dur:.16,vol:.16,delay:.12})}purchase(){this.tone({type:"square",from:523,to:523,dur:.07,vol:.15}),this.tone({type:"square",from:659,to:659,dur:.07,vol:.15,delay:.08}),this.tone({type:"square",from:784,to:784,dur:.12,vol:.15,delay:.16})}deny(){this.tone({type:"sawtooth",from:170,to:110,dur:.22,vol:.22})}uiClick(){this.tone({type:"square",from:700,to:480,dur:.05,vol:.13})}pickup(){this.tone({type:"sine",from:600,to:900,dur:.1,vol:.2}),this.tone({type:"sine",from:900,to:1250,dur:.12,vol:.18,delay:.08})}creditPickup(){this.tone({type:"square",from:880,to:880,dur:.06,vol:.14}),this.tone({type:"square",from:1175,to:1175,dur:.1,vol:.14,delay:.07})}dash(){this.noise({dur:.18,vol:.3,filter:"bandpass",from:400,to:2200})}explosion(){this.noise({dur:.5,vol:.8,filter:"lowpass",from:3e3,to:60}),this.tone({type:"sine",from:90,to:28,dur:.45,vol:.6})}bossSpawn(){this.tone({type:"sawtooth",from:90,to:38,dur:.9,vol:.5}),this.noise({dur:.7,vol:.35,filter:"lowpass",from:500,to:80})}upgrade(){this.tone({type:"square",from:659,to:659,dur:.07,vol:.15}),this.tone({type:"square",from:880,to:880,dur:.07,vol:.15,delay:.08}),this.tone({type:"square",from:1047,to:1047,dur:.14,vol:.15,delay:.16})}missionStart(){this.tone({type:"square",from:660,to:660,dur:.1,vol:.16}),this.tone({type:"square",from:880,to:880,dur:.12,vol:.16,delay:.12}),this.tone({type:"square",from:660,to:660,dur:.1,vol:.13,delay:.28})}missionSuccess(){this.tone({type:"square",from:523,to:523,dur:.08,vol:.15}),this.tone({type:"square",from:659,to:659,dur:.08,vol:.15,delay:.09}),this.tone({type:"square",from:784,to:784,dur:.08,vol:.15,delay:.18}),this.tone({type:"square",from:1047,to:1047,dur:.18,vol:.17,delay:.27})}missionFail(){this.tone({type:"sawtooth",from:320,to:160,dur:.25,vol:.18}),this.tone({type:"sawtooth",from:240,to:110,dur:.3,vol:.15,delay:.18})}chainZap(){this.tone({type:"sawtooth",from:1500,to:280,dur:.08,vol:.13}),this.noise({dur:.06,vol:.1,filter:"highpass",from:2200,to:4200})}meltdown(){this.noise({dur:.28,vol:.38,filter:"lowpass",from:1400,to:90}),this.tone({type:"sine",from:150,to:42,dur:.24,vol:.32})}eliteSpawn(){this.tone({type:"square",from:520,to:520,dur:.08,vol:.14}),this.tone({type:"square",from:780,to:780,dur:.1,vol:.14,delay:.09})}shieldBreak(){this.noise({dur:.16,vol:.24,filter:"highpass",from:2600,to:5200}),this.tone({type:"sine",from:1600,to:500,dur:.14,vol:.16})}bossCharge(){this.tone({type:"sawtooth",from:200,to:1400,dur:1.25,vol:.12})}laserFire(){this.tone({type:"sawtooth",from:1800,to:300,dur:.4,vol:.2}),this.noise({dur:.35,vol:.2,filter:"bandpass",from:900,to:2400})}orbitalWarn(){this.tone({type:"sine",from:1500,to:350,dur:.9,vol:.13}),this.tone({type:"square",from:300,to:300,dur:.1,vol:.12,delay:.95})}bossPhase(){this.tone({type:"sawtooth",from:110,to:110,dur:.3,vol:.22}),this.tone({type:"sawtooth",from:165,to:165,dur:.35,vol:.2,delay:.22}),this.tone({type:"sawtooth",from:220,to:190,dur:.5,vol:.22,delay:.46})}phaseBurst(){this.tone({type:"sine",from:520,to:1500,dur:.12,vol:.13}),this.tone({type:"sine",from:900,to:1900,dur:.1,vol:.09,delay:.06})}synergyActive(){this.tone({type:"square",from:523,to:523,dur:.08,vol:.15}),this.tone({type:"square",from:784,to:784,dur:.08,vol:.15,delay:.09}),this.tone({type:"square",from:1047,to:1047,dur:.16,vol:.17,delay:.18})}get musicOn(){return this.musicEnabled}setMusicEnabled(t){this.musicEnabled=t,this.ctx&&this.musicGain&&this.musicGain.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.05)}updateMusic(t){this.musicIntensity=Math.max(0,Math.min(3,Math.round(t)))}startMusic(){if(!this.ctx||!this.master||this.schedTimer!==null)return;const t=this.ctx;this.musicGain=t.createGain(),this.musicGain.gain.value=this.musicEnabled?.5:0,this.musicGain.connect(this.master);const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=300;const i=t.createGain();i.gain.value=.05,e.connect(i),i.connect(this.musicGain);for(const[n,r]of[[55,0],[55,6],[110,-6]]){const o=t.createOscillator();o.type="sawtooth",o.frequency.value=n,o.detune.value=r,o.connect(e),o.start(),this.droneOscs.push(o)}this.nextStepTime=t.currentTime+.1,this.step=0,this.schedTimer=window.setInterval(()=>this.scheduleSteps(),90)}scheduleSteps(){if(!this.ctx)return;const t=60/132/4;for(;this.nextStepTime<this.ctx.currentTime+.25;)this.scheduleStep(this.step,this.nextStepTime),this.step=(this.step+1)%64,this.nextStepTime+=t}scheduleStep(t,e){const i=this.musicIntensity,n=Math.floor(t/16)%4,r=[110,87.31,98,130.81][n];if(t%4===0&&this.musicTone("sawtooth",r,r,.22,.09,e,480),i>=3&&t%4===0&&this.musicTone("sine",150,45,.12,.28,e),i>=3&&t%8===4&&this.musicNoise(.12,.1,"highpass",1800,900,e),i>=2&&t%2===1&&this.musicNoise(.04,.045,"highpass",6e3,8e3,e),i>=2&&t%2===0){const a=[1,1.2,1.333,1.5,1.8][t*3%5];this.musicTone("square",r*2*a,r*2*a,.09,.04,e,2400)}}musicTone(t,e,i,n,r,o,a){if(!this.ctx||!this.musicGain)return;const l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(Math.max(e,1),o),i!==e&&l.frequency.exponentialRampToValueAtTime(Math.max(i,1),o+n);const c=this.ctx.createGain();c.gain.setValueAtTime(r,o),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c);let h=c;if(a){const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=a,c.connect(u),h=u}h.connect(this.musicGain),l.start(o),l.stop(o+n+.02)}musicNoise(t,e,i,n,r,o){if(!this.ctx||!this.musicGain||!this.noiseBuf)return;const a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type=i,l.frequency.setValueAtTime(Math.max(n,20),o),l.frequency.exponentialRampToValueAtTime(Math.max(r,20),o+t);const c=this.ctx.createGain();c.gain.setValueAtTime(e,o),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(c),c.connect(this.musicGain),a.start(o),a.stop(o+t+.02)}tone(t){if(!this.ctx||!this.master)return;const e=this.ctx.currentTime+(t.delay??0),i=this.ctx.createOscillator();i.type=t.type,i.frequency.setValueAtTime(Math.max(t.from,1),e),i.frequency.exponentialRampToValueAtTime(Math.max(t.to,1),e+t.dur);const n=this.ctx.createGain();n.gain.setValueAtTime(t.vol,e),n.gain.exponentialRampToValueAtTime(1e-4,e+t.dur),i.connect(n),n.connect(this.master),i.start(e),i.stop(e+t.dur+.02)}noise(t){if(!this.ctx||!this.master||!this.noiseBuf)return;const e=this.ctx.currentTime+(t.delay??0),i=this.ctx.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;const n=this.ctx.createBiquadFilter();n.type=t.filter,n.frequency.setValueAtTime(Math.max(t.from,20),e),n.frequency.exponentialRampToValueAtTime(Math.max(t.to,20),e+t.dur);const r=this.ctx.createGain();r.gain.setValueAtTime(t.vol,e),r.gain.exponentialRampToValueAtTime(1e-4,e+t.dur),i.connect(n),n.connect(r),r.connect(this.master),i.start(e),i.stop(e+t.dur+.02)}}const qn=52,G0=.9;class W0{constructor(t){S(this,"root",document.getElementById("touch-controls"));S(this,"joyZone",document.getElementById("tc-joy-zone"));S(this,"lookZone",document.getElementById("tc-look-zone"));S(this,"joyBase",document.getElementById("tc-joy-base"));S(this,"joyKnob",document.getElementById("tc-joy-knob"));S(this,"fireBtn",document.getElementById("tc-fire"));S(this,"joyId",null);S(this,"joyOriginX",0);S(this,"joyOriginY",0);S(this,"lookId",null);S(this,"lookLastX",0);S(this,"lookLastY",0);S(this,"fireId",null);S(this,"fireLastX",0);S(this,"fireLastY",0);this.cb=t,this.wireJoystick(),this.wireLook(),this.wireFireButton(),this.wireButton(document.getElementById("tc-jump"),this.cb.onJump),this.wireButton(document.getElementById("tc-reload"),this.cb.onReload),this.wireButton(document.getElementById("tc-dash"),this.cb.onDash),this.wireButton(document.getElementById("tc-shop"),this.cb.onShop),this.wireButton(document.getElementById("tc-pause"),this.cb.onPause)}setVisible(t){this.root.classList.toggle("hidden",!t),t||(this.resetJoystick(),this.lookId=null,this.fireId!==null&&(this.fireId=null,this.cb.onFire(!1),this.fireBtn.classList.remove("active")))}wireButton(t,e){t.addEventListener("pointerdown",i=>{i.preventDefault(),e()})}wireFireButton(){const t=this.fireBtn;t.addEventListener("pointerdown",i=>{i.preventDefault(),this.fireId===null&&(this.fireId=i.pointerId,t.setPointerCapture(i.pointerId),t.classList.add("active"),this.fireLastX=i.clientX,this.fireLastY=i.clientY,this.cb.onFire(!0))}),t.addEventListener("pointermove",i=>{i.pointerId===this.fireId&&(i.preventDefault(),this.cb.onLook(i.clientX-this.fireLastX,i.clientY-this.fireLastY),this.fireLastX=i.clientX,this.fireLastY=i.clientY)});const e=i=>{i.pointerId===this.fireId&&(this.fireId=null,t.classList.remove("active"),this.cb.onFire(!1))};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}wireJoystick(){this.joyZone.addEventListener("pointerdown",e=>{e.preventDefault(),this.joyId===null&&(this.joyId=e.pointerId,this.joyZone.setPointerCapture(e.pointerId),this.joyOriginX=e.clientX,this.joyOriginY=e.clientY,this.joyBase.style.display="block",this.joyBase.style.left=`${e.clientX}px`,this.joyBase.style.top=`${e.clientY}px`,this.joyKnob.style.transform="translate(0px, 0px)")}),this.joyZone.addEventListener("pointermove",e=>{if(e.pointerId!==this.joyId)return;e.preventDefault();let i=e.clientX-this.joyOriginX,n=e.clientY-this.joyOriginY;const r=Math.hypot(i,n);r>qn&&(i=i/r*qn,n=n/r*qn),this.joyKnob.style.transform=`translate(${i}px, ${n}px)`;const o=i/qn,a=-n/qn;this.cb.onMove(o,a,Math.hypot(o,a)>G0)});const t=e=>{e.pointerId===this.joyId&&this.resetJoystick()};this.joyZone.addEventListener("pointerup",t),this.joyZone.addEventListener("pointercancel",t)}resetJoystick(){this.joyId=null,this.joyBase.style.display="none",this.joyKnob.style.transform="translate(0px, 0px)",this.cb.onMove(0,0,!1)}wireLook(){this.lookZone.addEventListener("pointerdown",e=>{e.preventDefault(),this.lookId===null&&(this.lookId=e.pointerId,this.lookZone.setPointerCapture(e.pointerId),this.lookLastX=e.clientX,this.lookLastY=e.clientY)}),this.lookZone.addEventListener("pointermove",e=>{e.pointerId===this.lookId&&(e.preventDefault(),this.cb.onLook(e.clientX-this.lookLastX,e.clientY-this.lookLastY),this.lookLastX=e.clientX,this.lookLastY=e.clientY)});const t=e=>{e.pointerId===this.lookId&&(this.lookId=null)};this.lookZone.addEventListener("pointerup",t),this.lookZone.addEventListener("pointercancel",t)}}const X0=[[-16,-5],[16,5],[-6,-16],[6,16]],Yr=[[-16,10],[16,-10],[10,16],[-10,-16]],Fl=40,q0=1.35;class Y0{constructor(t,e){S(this,"roots",[]);S(this,"scene");S(this,"hooks");S(this,"barrels",[]);S(this,"pod",null);S(this,"pulse",0);S(this,"disposables",[]);this.scene=t,this.hooks=e,this.buildBarrels()}resetForWave(t,e){for(const i of this.barrels)i.hp=Fl,i.alive=!0,i.group.visible=!0;if(this.removePod(),this.roots=this.barrels.map(i=>i.group),t>=2&&t%5!==0){const[i,n]=Yr[Math.floor(e()*Yr.length)%Yr.length];this.pod=this.buildPod(i,n),this.roots.push(this.pod.group)}}detach(t){this.roots=this.roots.filter(e=>e!==t.group)}update(t,e){if(this.pulse+=t,!this.pod||!this.pod.alive)return;const i=this.pod.group.position,n=.55+.4*Math.sin(this.pulse*4);for(const o of this.pod.group.children)o.userData.glow&&(o.material.opacity=n);this.pod.group.rotation.y+=t*.6,Math.hypot(e.x-i.x,e.z-i.z)<q0&&(this.pod.alive=!1,this.pod.group.visible=!1,this.detach(this.pod),this.hooks.onPodCollected(i.clone()))}damage(t,e){return t.kind!=="barrel"||!t.alive||(t.hp-=e,t.hp>0)?!1:(t.alive=!1,t.group.visible=!1,this.detach(t),this.hooks.onBarrelDestroyed(t.group.position.clone()),!0)}chainExplode(t,e){for(const i of this.barrels){if(!i.alive)continue;Math.hypot(i.group.position.x-t.x,i.group.position.z-t.z)<e&&this.damage(i,1e9)}}clear(){for(const t of this.barrels)t.alive=!1,t.group.visible=!1;this.removePod(),this.roots=[]}buildBarrels(){const t=this.track(new Ce(.45,.45,1.15,12)),e=this.track(new Ie({color:3620941,roughness:.45,metalness:.7})),i=this.track(new Ce(.47,.47,.18,12)),n=this.track(new Tt({color:16747586}));for(const[r,o]of X0){const a=new me,l=new it(t,e);l.position.y=.58,a.add(l);const c=new it(i,n);c.position.y=.82,a.add(c);const h=new it(i,n);h.scale.setScalar(.6),h.position.y=1.2,a.add(h),a.position.set(r,0,o),a.userData.prop={kind:"barrel",group:a,hp:Fl,alive:!0},this.scene.add(a);const u=a.userData.prop;this.barrels.push(u),a.visible=!1}this.roots=[]}buildPod(t,e){const i=new me,n=this.track(new $t(.8,.55,.6)),r=this.track(new Ie({color:2900532,roughness:.5,metalness:.4})),o=new it(n,r);o.position.y=.28,i.add(o);const a=this.track(new Tt({color:7208798,transparent:!0,opacity:.8})),l=this.track(new $t(.84,.08,.64)),c=new it(l,a);c.position.y=.42,c.userData.glow=!0,i.add(c);const h=this.track(new ns(.14)),u=new it(h,a);return u.position.y=.85,u.userData.glow=!0,i.add(u),i.position.set(t,0,e),i.userData.prop={kind:"pod",group:i,hp:0,alive:!0},this.scene.add(i),i.userData.prop}removePod(){this.pod&&(this.scene.remove(this.pod.group),this.pod=null)}track(t){return this.disposables.push(t),t}}const $0=["KeyW","KeyA","KeyS","KeyD"],ir=class ir{constructor(t){S(this,"renderer");S(this,"scene",new Dm);S(this,"camera");S(this,"clock",new Ec);S(this,"hud");S(this,"audio",new V0);S(this,"arena");S(this,"hazards");S(this,"effects");S(this,"floatText");S(this,"hazardWarnTime",0);S(this,"hazardTickTime",0);S(this,"player",new p0);S(this,"weapon");S(this,"enemies");S(this,"fieldProps");S(this,"state","menu");S(this,"score",0);S(this,"credits",0);S(this,"ownedWeapons",new Set([Ai.id]));S(this,"equippedId",Ai.id);S(this,"upgrades",{damage:0,health:0,speed:0});S(this,"weaponLevels",{});S(this,"items",{medkit:0,shield:0,overload:0});S(this,"shieldTime",0);S(this,"overloadTime",0);S(this,"sensitivity",Tl);S(this,"intermissionText",null);S(this,"buffs",{});S(this,"synergies",new Set);S(this,"grantsSinceSynergy",0);S(this,"meltCharge",0);S(this,"phaseShots",0);S(this,"phaseTime",0);S(this,"burns",new Map);S(this,"burnTickTimer",0);S(this,"lastZapSoundAt",0);S(this,"synergyToastAt",{});S(this,"godMode",!1);S(this,"dailyMode",!1);S(this,"lastLayout",-1);S(this,"debugReturn","menu");S(this,"konamiIdx",0);S(this,"streak",0);S(this,"comboTimer",0);S(this,"comboWindow",Xn.window);S(this,"lastTapCode","");S(this,"lastTapTime",0);S(this,"dodgeShown",!1);S(this,"prevDashFrac",0);S(this,"menuTime",0);S(this,"composer",null);S(this,"keys",new Set);S(this,"firing",!1);S(this,"rafId",0);S(this,"disposed",!1);S(this,"isTouch",window.matchMedia("(pointer: coarse)").matches);S(this,"touchControls",null);S(this,"touchMove",{x:0,y:0,sprint:!1});S(this,"boardReturn","menu");S(this,"onKeyDown",t=>{var i;if(this.keys.add(t.code),((i=document.activeElement)==null?void 0:i.tagName)!=="INPUT"&&this.handleKonami(t.code),t.code==="Escape"&&this.state==="debug"){this.closeDebug();return}if(t.code==="Space"){t.preventDefault(),this.state==="playing"&&this.player.jump()&&this.audio.jump();return}if(t.code==="KeyR"&&this.state==="playing"&&this.weapon.startReload(),t.code==="KeyB"){if(this.konamiIdx>0)return;this.state==="playing"?this.openShop():this.state==="shop"&&this.closeShop()}if(t.code==="KeyM"&&!t.repeat&&this.toggleMusic(),t.code==="Digit1"?this.useItem("medkit"):t.code==="Digit2"?this.useItem("shield"):t.code==="Digit3"&&this.useItem("overload"),$0.includes(t.code)&&!t.repeat&&this.state==="playing"){const n=performance.now();if(this.lastTapCode===t.code&&n-this.lastTapTime<pn.doubleTapMs){const r=this.currentWishDir();this.player.tryDash(r.x,r.z)&&this.onDashStarted(r),this.lastTapCode=""}else this.lastTapCode=t.code,this.lastTapTime=n}});S(this,"onKeyUp",t=>{this.keys.delete(t.code)});S(this,"onBlur",()=>{this.keys.clear(),this.firing=!1});S(this,"onMouseMove",t=>{this.state==="playing"&&document.pointerLockElement===this.renderer.domElement&&this.player.look(t.movementX,t.movementY,this.sensitivity,Cl)});S(this,"onMouseDown",t=>{this.state==="playing"&&document.pointerLockElement===this.renderer.domElement&&t.button===0&&(this.firing=!0)});S(this,"onMouseUp",t=>{t.button===0&&(this.firing=!1)});S(this,"onPointerLockChange",()=>{document.pointerLockElement===this.renderer.domElement?(this.hud.lockHint(null),this.applyLockSuccess()):this.state==="playing"&&this.pause()});S(this,"onPointerLockError",()=>{this.hud.lockHint("指针锁定失败(刚按 Esc 时需稍等一秒再点),请重试")});S(this,"onResize",()=>{var t;this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),(t=this.composer)==null||t.setSize(window.innerWidth,window.innerHeight)});S(this,"onContextMenu",t=>{t.preventDefault()});S(this,"tick",()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.tick);const t=Math.min(this.clock.getDelta(),Jm);if(this.state==="playing")this.updatePlaying(t);else if(this.state==="menu"||this.state==="board"||this.state==="dead"){this.menuTime+=t;const e=this.menuTime*.07;this.camera.position.set(Math.sin(e)*15,3.2+Math.sin(e*.6)*.7,Math.cos(e)*15),this.camera.lookAt(0,1.6,0)}this.weapon.gun.visible=this.state==="playing"||this.state==="paused"||this.state==="shop",this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)});this.renderer=new Im({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.isTouch?1.5:2)),t.appendChild(this.renderer.domElement),this.camera=new Be(Us,window.innerWidth/window.innerHeight,.05,300),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.arena=n0(this.scene),this.effects=new I0(this.scene),this.isTouch&&(this.effects.particleMul=.5),this.hazards=new d0(this.scene,this.audio,{onTickDamage:e=>this.hazardDamage(e,!0),onBurst:(e,i,n,r)=>{Math.hypot(this.player.position.x-i,this.player.position.z-n)<r&&this.hazardDamage(e,!1)},setSlow:e=>{this.player.hazardSlow=e},onLaunch:(e,i)=>{this.player.launch(e,i),this.audio.dash(),this.floatTextAtView("被气流弹飞!","#7fd4ff")},onWarning:e=>this.hazardWarning(e),onBurstFeedback:()=>{this.player.addShake()},onTickFeedback:()=>{this.hazardTickTime>0||(this.hazardTickTime=1,this.audio.playerHit(),this.hud.damageFlash(),this.floatTextAtView("环境危险!","#ff8d7a"))}}),this.isTouch||(this.composer=new Ym(this.renderer),this.composer.addPass(new $m(this.scene,this.camera)),this.composer.addPass(new An(new St(window.innerWidth,window.innerHeight),.45,.35,.6)),this.composer.addPass(new Zm)),this.floatText=new U0(this.scene),this.weapon=new m0(this.camera,this.effects,this.audio),this.weapon.setCollidables(this.arena.collidables),this.enemies=new P0(this.scene,this.effects),this.fieldProps=new Y0(this.scene,{onBarrelDestroyed:e=>{this.audio.explosion(),this.player.addShake(),this.enemies.damageArea(e,3.4,50+this.enemies.wave*10),this.enemies.dropCredits(e,40+this.enemies.wave*8),this.fieldProps.chainExplode(e,3.5),Math.hypot(this.player.position.x-e.x,this.player.position.z-e.z)<3&&this.hazardDamage(18,!1)},onPodCollected:e=>{this.audio.pickup(),this.player.heal(20),this.floatText.add(e,"补给舱已开启","#6dff5e",.9),this.grantRandomBuff()}}),this.hud=new H0({onStart:()=>{this.dailyMode=!1,this.enterFullscreen(),this.requestLock()},onDailyStart:()=>{this.dailyMode=!0,this.enterFullscreen(),this.requestLock()},onRestart:()=>{this.enterFullscreen(),this.requestLock()},onResume:()=>this.requestLock(),onShopClose:()=>this.closeShop(),onBuy:e=>this.buyWeapon(e),onEquip:e=>this.equipWeapon(e),onUpgrade:e=>this.buyUpgrade(e),onWeaponUpgrade:e=>this.buyWeaponUpgrade(e),onBuyItem:e=>this.buyItem(e),onUseItem:e=>this.useItem(e),onSensitivity:e=>this.setSensitivity(e),onShopTab:()=>this.audio.uiClick(),onShowBoard:()=>this.showBoard(),onHideBoard:()=>this.hideBoard()}),this.hud.setSensitivity(Math.round(Tl/Al)),this.isTouch&&(document.body.classList.add("touch"),this.touchControls=new W0({onMove:(e,i,n)=>{this.touchMove.x=e,this.touchMove.y=i,this.touchMove.sprint=n},onLook:(e,i)=>{this.state==="playing"&&this.player.look(e*i0,i,this.sensitivity,Cl)},onFire:e=>{this.firing=e&&this.state==="playing"},onJump:()=>{this.state==="playing"&&this.player.jump()&&this.audio.jump()},onReload:()=>{this.state==="playing"&&this.weapon.startReload()},onDash:()=>{if(this.state!=="playing")return;const e=this.currentWishDir();this.player.tryDash(e.x,e.z)&&this.onDashStarted(e)},onShop:()=>{this.state==="playing"&&this.openShop()},onPause:()=>{this.pause()}})),this.wireEnemyCallbacks(),this.addListeners(),localStorage.getItem("sfsf-music")==="0"&&this.audio.setMusicEnabled(!1),document.getElementById("btn-music").addEventListener("click",()=>this.toggleMusic()),this.updateMusicLabel();for(const e of document.querySelectorAll("[data-dbg]")){const i=e;i.addEventListener("click",()=>this.debugAction(i.dataset.dbg??""))}document.getElementById("btn-debug-close").addEventListener("click",()=>this.closeDebug()),document.getElementById("overlay-debug").addEventListener("click",e=>{e.target.closest("button, input, label")||this.closeDebug()}),this.hud.setOverlay("start"),this.hud.setShowHud(!1),this.tick()}requestLock(){if(this.audio.unlock(),this.hud.lockHint(null),this.isTouch){this.applyLockSuccess();return}try{const t=this.renderer.domElement.requestPointerLock();t instanceof Promise&&t.catch(()=>{this.hud.lockHint("指针锁定失败,请再试一次")})}catch{this.hud.lockHint("指针锁定失败,请再试一次")}}enterFullscreen(){if(!this.isTouch||document.fullscreenElement)return;const t=document.documentElement;t.requestFullscreen&&t.requestFullscreen().then(()=>{var i,n;const e=screen.orientation;(n=(i=e.lock)==null?void 0:i.call(e,"landscape"))==null||n.catch(()=>{})}).catch(()=>{})}applyLockSuccess(){var t,e;this.state==="menu"||this.state==="dead"?this.beginPlay():this.state==="paused"?this.resume():this.state==="shop"?(this.state="playing",this.hud.setOverlay("none"),this.blurActiveElement(),(t=this.touchControls)==null||t.setVisible(!0)):this.state==="debug"&&(this.state="playing",this.hud.setOverlay("none"),this.blurActiveElement(),(e=this.touchControls)==null||e.setVisible(!0))}beginPlay(){var t;if(this.resetRun(),this.dailyMode){const e=v0(Ul());this.enemies.setRng(Rc(e)),this.enemies.setMissionSeed(e),this.arena.setLayout(e%Ns.length)}else{this.enemies.setRng(null),this.enemies.setMissionSeed(null);let e=Math.floor(Math.random()*Ns.length);e===this.lastLayout&&(e=(e+1)%Ns.length),this.lastLayout=e,this.arena.setLayout(e)}this.hazards.setLayout(Ns.indexOf(this.arena.layoutName)),this.hazards.setActive(!0),this.state="playing",this.hud.setOverlay("none"),this.hud.setShowHud(!0),this.hud.waveBanner(this.dailyMode?`每日挑战 · ${this.arena.layoutName}`:`准备战斗 · ${this.arena.layoutName}`),this.blurActiveElement(),(t=this.touchControls)==null||t.setVisible(!0)}pause(){var t;this.state==="playing"&&(this.state="paused",this.firing=!1,this.audio.updateMusic(0),this.keys.clear(),(t=this.touchControls)==null||t.setVisible(!1),this.hud.setOverlay("pause"))}resume(){var t;this.state==="paused"&&(this.state="playing",this.hud.setOverlay("none"),this.blurActiveElement(),(t=this.touchControls)==null||t.setVisible(!0))}openShop(){var t;this.state==="playing"&&(this.state="shop",this.firing=!1,this.keys.clear(),this.audio.uiClick(),(t=this.touchControls)==null||t.setVisible(!1),document.exitPointerLock(),this.hud.shopMessage(null),this.renderShopUI(),this.hud.setOverlay("shop"))}closeShop(){this.state==="shop"&&(this.audio.uiClick(),this.requestLock())}grantRandomBuff(){const t=Dl(this.buffs);this.grantsSinceSynergy++;let e=null;if(this.synergies.size===0&&this.grantsSinceSynergy>=4){let r="volt";for(const o of["melt","phase"])t[o]>t[r]&&(r=o);e=r}const i=_0(()=>this.enemies.nextRandom(),t,e);this.buffs[i.id]=(this.buffs[i.id]??0)+1,i.id==="maxhp"&&(this.player.maxHp+=20,this.player.heal(20)),this.applyBuffs(),this.audio.upgrade();const n=this.buffs[i.id];this.floatTextAtView(`${i.icon} 获得强化:${i.name}${n>1?` ×${n}`:""}`,"#6ff7d2"),i.school&&(t[i.school]++,this.checkSynergyActivation(t))}checkSynergyActivation(t){for(const e of Ho){if(this.synergies.has(e.id)||t[e.school]<e.threshold)continue;this.synergies.add(e.id),this.grantsSinceSynergy=0;const i=ko[e.school];this.audio.synergyActive(),this.floatTextAtView(`${i.icon} 流派构筑成型:${e.name} — ${e.desc}`,i.color)}}synergyToast(t,e,i){const n=performance.now();(this.synergyToastAt[t]??0)>n-1200||(this.synergyToastAt[t]=n,this.floatTextAtView(e,i))}openDebug(){var i;const t=this.state;if(t!=="menu"&&t!=="paused"&&t!=="playing"&&t!=="shop"&&t!=="dead")return;this.debugReturn=t,this.state="debug",this.firing=!1,this.keys.clear(),document.pointerLockElement&&document.exitPointerLock(),(i=this.touchControls)==null||i.setVisible(!1);const e=document.getElementById("dbg-wave");e&&(e.value=String(Math.max(1,this.enemies.wave+1))),this.hud.setOverlay("debug"),this.hud.debugMessage("")}closeDebug(){var e;if(this.state!=="debug")return;this.audio.uiClick();const t=this.debugReturn;this.blurActiveElement(),t==="playing"?this.requestLock():(this.state=t,this.hud.setOverlay(t==="dead"?"dead":t==="shop"?"shop":t==="paused"?"pause":"start"),(e=this.touchControls)==null||e.setVisible(!1))}debugAction(t){const e=this.debugReturn==="playing"||this.debugReturn==="paused"||this.debugReturn==="shop",i=()=>e?!0:(this.hud.debugMessage('请先开始游戏(或使用"跳转"直接开局)'),this.audio.deny(),!1);switch(t){case"jump":case"next":{this.audio.uiClick();let n=this.enemies.wave+1;if(t==="jump"){const r=document.getElementById("dbg-wave");n=Math.max(1,Math.min(99,Math.floor(Number(r==null?void 0:r.value))||n))}this.debugReturn==="menu"||this.debugReturn==="dead"?(this.beginPlay(),this.enemies.debugStartWave(n),this.requestLock()):(this.enemies.debugStartWave(n),this.closeDebug());break}case"credits":{if(!i())break;this.credits+=2e3,this.audio.purchase(),this.hud.debugMessage("+2000 积分");break}case"unlock":{if(!i())break;for(const n of Jn)this.ownedWeapons.add(n.id);this.audio.purchase(),this.hud.debugMessage("已解锁全部武器(商店可直接购买)");break}case"god":{this.godMode=!this.godMode,this.hud.setDebugGod(this.godMode),this.audio.uiClick(),this.hud.debugMessage(this.godMode?"无敌已开启":"无敌已关闭");break}case"clear":{if(!i())break;for(const n of[...this.enemies.enemies])this.enemies.applyDamage(n,1e9);this.enemies.debugClearQueue(),this.audio.explosion(),this.hud.debugMessage("已清场");break}case"heal":{if(!i())break;this.player.hp=this.player.maxHp,this.weapon.ammo=this.weapon.def.magSize,this.audio.pickup(),this.hud.debugMessage("生命与弹药已补满");break}}}applyBuffs(){const t=this.buffs;this.weapon.fireRateMul=1/(1+.08*(t.rate??0)),this.weapon.reloadMul=1/(1+.25*(t.reload??0)),this.player.buffSpeedMul=1+.08*(t.speed??0),this.player.dashCdMul=Math.pow(.8,t.dash??0),this.enemies.dropBonusMul=1+.6*(t.drop??0),this.enemies.pickupMul=1+.6*(t.magnet??0)}toggleMusic(){const t=!this.audio.musicOn;this.audio.setMusicEnabled(t),localStorage.setItem("sfsf-music",t?"1":"0"),this.updateMusicLabel()}updateMusicLabel(){const t=document.getElementById("btn-music");t&&(t.textContent=`音乐：${this.audio.musicOn?"开":"关"}`)}showBoard(){this.state!=="menu"&&this.state!=="dead"||(this.boardReturn=this.state,this.state="board",this.audio.uiClick(),this.hud.setOverlay("board"),this.hud.loadBoard())}hideBoard(){this.state==="board"&&(this.audio.uiClick(),this.state=this.boardReturn,this.hud.setOverlay(this.boardReturn==="dead"?"dead":"start"))}gameOver(){var e;this.state="dead",this.firing=!1,this.audio.updateMusic(0),this.keys.clear(),(e=this.touchControls)==null||e.setVisible(!1),document.exitPointerLock(),this.audio.explosion();let t;if(this.dailyMode){const i=`sfsf-daily-${Ul()}`,n=Number(localStorage.getItem(i)??0);this.score>n?(localStorage.setItem(i,String(this.score)),t=n>0?`刷新今日最佳!原最佳 ${n}`:"今日最佳成绩已记录"):t=`今日最佳 ${n}`}this.hud.finalScore(this.score,this.enemies.wave,t),this.hud.setOverlay("dead"),this.submitScoreAsync()}submitScoreAsync(){this.score<=0||O0(tr(),this.score,this.enemies.wave).then(t=>{t!==null&&this.hud.scoreRank(t)}).catch(()=>{})}resetRun(){this.score=0,this.credits=0,this.ownedWeapons=new Set([Ai.id]),this.equippedId=Ai.id,this.upgrades={damage:0,health:0,speed:0},this.weaponLevels={},this.items={medkit:0,shield:0,overload:0},this.shieldTime=0,this.overloadTime=0,this.buffs={},this.applyBuffs(),this.synergies.clear(),this.grantsSinceSynergy=0,this.meltCharge=0,this.phaseShots=0,this.phaseTime=0,this.burns.clear(),this.burnTickTimer=0,this.synergyToastAt={},this.hud.setBuild(null),this.hud.setModifier(null),this.streak=0,this.comboTimer=0,this.comboWindow=Xn.window,this.dodgeShown=!1,this.prevDashFrac=0,this.intermissionText=null,this.player.reset(),this.weapon.setDefinition(Ai),this.enemies.reset(),this.effects.reset(),this.floatText.reset(),this.hazards.reset(),this.fieldProps.clear(),this.player.hazardSlow=1,this.hud.setCombo(null,1),this.hud.setBoss(null,1),this.hud.setMission(null)}blurActiveElement(){var t;(t=document.activeElement)==null||t.blur()}buildShopData(){const t=Il.map(e=>{const i=this.upgrades[e.id];return{id:e.id,name:e.name,desc:e.desc,level:i,maxLevel:e.maxLevel,cost:i>=e.maxLevel?null:e.cost(i)}});return{credits:this.credits,owned:this.ownedWeapons,equippedId:this.equippedId,upgrades:t,weaponLevels:this.weaponLevels,items:this.items,wave:this.enemies.wave}}renderShopUI(){this.hud.renderShop(this.buildShopData())}buyWeapon(t){const e=Fs(t);if(!(!e||this.ownedWeapons.has(t))){if(this.enemies.wave<e.unlockWave){this.audio.deny(),this.hud.shopMessage(`该武器第 ${e.unlockWave} 波后解锁`);return}if(this.credits<e.cost){this.audio.deny(),this.hud.shopMessage("积分不足");return}this.credits-=e.cost,this.ownedWeapons.add(t),this.audio.purchase(),this.equipWeapon(t,!0)}}equipWeapon(t,e=!1){const i=Fs(t);!i||!this.ownedWeapons.has(t)||(this.equippedId=t,this.weapon.setDefinition(i),this.weapon.setLevel(this.weaponLevels[t]??0),e||this.audio.uiClick(),this.renderShopUI())}buyWeaponUpgrade(t){const e=Fs(t);if(!e||!this.ownedWeapons.has(t))return;const i=this.weaponLevels[t]??0;if(i>=hi.maxLevel)return;const n=hi.cost(i);if(this.credits<n){this.audio.deny(),this.hud.shopMessage("积分不足");return}this.credits-=n,this.weaponLevels[t]=i+1,t===this.equippedId&&this.weapon.setLevel(i+1),e.evolve&&i+1===e.evolve.level&&(this.audio.synergyActive(),this.floatTextAtView(`武器进化:${e.name} → ${e.evolve.name}(${e.evolve.desc})`,"#ffd166")),this.audio.upgrade(),this.renderShopUI()}buyItem(t){const e=Ac.find(i=>i.id===t);if(e){if(this.items[t]>=zo){this.audio.deny(),this.hud.shopMessage("该类道具已达携带上限");return}if(this.credits<e.cost){this.audio.deny(),this.hud.shopMessage("积分不足");return}this.credits-=e.cost,this.items[t]+=1,this.audio.purchase(),this.renderShopUI()}}useItem(t){if(this.state==="playing"){if(this.items[t]<=0){this.audio.deny();return}if(t==="medkit"){if(this.player.hp>=this.player.maxHp){this.audio.deny(),this.floatTextAtView("生命已满");return}this.player.heal(50),this.audio.pickup(),this.floatTextAtView("+50 生命","#6dff5e")}else t==="shield"?(this.shieldTime=6,this.audio.upgrade(),this.floatTextAtView("能量护盾 6 秒 · 无限弹药","#7df3ff")):t==="overload"&&(this.overloadTime=8,this.audio.upgrade(),this.floatTextAtView("伤害翻倍 8 秒","#ffd166"));this.items[t]-=1}}hazardDamage(t,e){this.state==="playing"&&(this.godMode||this.player.isInvulnerable||this.shieldTime>0||(e||(this.audio.playerHit(),this.player.addShake(),this.hud.damageFlash()),this.player.takeDamage(t)&&this.gameOver()))}hazardWarning(t){this.hazardWarnTime>0||(this.hazardWarnTime=1.2,this.floatTextAtView(`⚠ ${t}`,"#ffc857"))}floatTextAtView(t,e="#ffffff"){const i=new T;this.camera.getWorldDirection(i);const n=this.camera.position.clone().addScaledVector(i,2.5);n.y+=.3,this.floatText.add(n,t,e,.9)}buyUpgrade(t){const e=Il.find(r=>r.id===t);if(!e)return;const i=this.upgrades[t];if(i>=e.maxLevel)return;const n=e.cost(i);if(this.credits<n){this.audio.deny(),this.hud.shopMessage("积分不足");return}this.credits-=n,this.upgrades[t]=i+1,t==="health"?(this.player.maxHp+=20,this.player.heal(20)):t==="speed"&&(this.player.speedMul=1+this.upgrades.speed*.06),this.audio.upgrade(),this.renderShopUI()}setSensitivity(t){this.sensitivity=t*Al,this.hud.setSensitivity(t)}onDashStarted(t){this.audio.dash(),this.effects.addDashStreaks(this.camera.position,t.x,t.z),this.dodgeShown=!1,this.synergies.has("phase")&&(this.phaseShots=4,this.phaseTime=3,this.audio.phaseBurst(),this.effects.addRing(this.player.position,7337938,1.8),this.synergyToast("phase","💠 相位猎手:接下来 4 发相位暴击","#6ff7d2"))}enemyChest(t){const e=t.group.position;return new T(e.x,1*t.stats.scale,e.z)}nearestEnemyExcluding(t,e,i){let n=null,r=i;const o=t.group.position.x,a=t.group.position.z;for(const l of this.enemies.enemies){if(l===t||e.has(l)||l.hp<=0)continue;const c=Math.hypot(l.group.position.x-o,l.group.position.z-a);c<r&&(r=c,n=l)}return n}chainLightning(t,e){const i=new Set([t]);let n=t,r=this.enemyChest(n),o=e*.45,a=0;for(let c=0;c<3;c++){const h=this.nearestEnemyExcluding(n,i,6);if(!h)break;const u=this.enemyChest(h);this.effects.addTracer(r,u,10475775,.018,.12),this.effects.addSparks(u,8254463,4),i.add(h),this.enemies.applyDamage(h,o),a++,o*=.62,n=h,r=u}if(a===0)return;const l=performance.now();l-this.lastZapSoundAt>90&&(this.audio.chainZap(),this.lastZapSoundAt=l),this.synergyToast("chain","⚡ 雷暴连锁","#7df3ff")}meltdownBlast(t){const e=new T(t.x,Math.max(.6,t.y),t.z);this.effects.addExplosion(e,2.4),this.effects.addRing(t,16738858,3.4),this.enemies.damageArea(t,3.4,this.weapon.def.damage*.7);for(const i of this.enemies.enemies){if(i.hp<=0)continue;Math.hypot(i.group.position.x-t.x,i.group.position.z-t.z)<3.4&&this.burns.set(i,4)}this.audio.meltdown(),this.synergyToast("meltdown","🔥 熔毁爆破","#ff8c42")}comboMult(){let t=0;for(const e of Xr)this.streak>=e.kills&&(t=e.bonus);return 1+Math.min(Math.max(this.streak-1,0),Xn.maxStacks)*Xn.step+t}baseKillReward(t,e){switch(t){case"scout":return 80+e*8;case"tank":return 220+e*20;case"kamikaze":return 120+e*12;case"sentinel":return 160+e*14;case"splitter":return 180+e*16;case"boss":return 1e3+e*100;default:return 100+e*10}}wireEnemyCallbacks(){this.enemies.onPlayerDamage=t=>{if(this.state==="playing"&&!this.godMode){if(this.player.isInvulnerable){this.dodgeShown||(this.dodgeShown=!0,this.floatTextAtView("闪避!","#6ff7d2"),this.audio.dashReady());return}if(this.shieldTime>0){this.audio.uiClick();return}this.audio.playerHit(),this.player.addShake(),this.hud.damageFlash(),this.player.takeDamage(t)&&this.gameOver()}},this.enemies.onEnemyShoot=()=>{this.state==="playing"&&this.audio.enemyShoot()},this.enemies.onEnemyKilled=(t,e,i,n)=>{this.streak++,this.comboWindow=Xn.window+1.5*(this.buffs.combo??0),this.comboTimer=this.comboWindow;const r=Xr.findIndex(h=>h.kills===this.streak);r>=0&&(this.hud.comboCallout(Xr[r].label,this.streak),this.audio.comboTier(r));const o=this.comboMult(),a=n?2.5:1,l=Math.round(this.baseKillReward(t,e)*o*this.enemies.rewardMul*a);n&&(this.audio.comboTier(3),this.floatTextAtView(`精英讨伐:${jn[n].name} 奖励 ×2.5`,jn[n].css)),this.score+=l,this.credits+=l,this.audio.enemyDeath(),this.floatText.add(new T(i.x,i.y+1.8,i.z),`+${l}`,"#ffd166");const c=6*(this.buffs.closeheal??0);c>0&&i.distanceTo(this.player.position)<6&&(this.player.heal(c),this.floatText.add(new T(i.x,i.y+1.2,i.z),`+${c} 生命`,"#6dff5e",.8)),this.hud.setCombo(this.streak>=2?this.streak:null,o)},this.enemies.onWaveClear=t=>{const e=Math.round((200+t*100)*(1+.5*(this.buffs.waveclear??0))*this.enemies.rewardMul);this.score+=e,this.credits+=e,this.audio.waveClear(),this.hud.waveBanner(`波次清除 +${e}`),this.grantRandomBuff()},this.enemies.onBossPhase=t=>{var i;this.audio.bossPhase(),this.player.addShake();const e=(i=this.enemies.boss)==null?void 0:i.group.position;e&&this.effects.addRing(e,11824127,7),t===2?(this.hud.waveBanner("BOSS 第二阶段"),this.floatTextAtView("BOSS 解锁:锁定激光 与 轨道轰炸 — 看预警躲!","#ff5d7a")):(this.hud.damageFlash(),this.hud.waveBanner("BOSS 最终阶段 · 狂暴!"),this.floatTextAtView("BOSS 陷入狂暴:移速射速提升,弹幕成环","#ff2244"))},this.enemies.onEliteSpawn=t=>{const e=jn[t];this.audio.eliteSpawn(),this.floatTextAtView(`⚠ 精英敌人:${e.name} — ${e.desc}`,e.css)},this.enemies.onShieldBreak=()=>{this.audio.shieldBreak()},this.enemies.onLaserFire=()=>{this.audio.laserFire()},this.enemies.onBossWarn=t=>{t==="laser"?(this.audio.bossCharge(),this.floatTextAtView("⚠ 锁定激光充能 — 横向移动离开红线!","#ff5d7a")):(this.audio.orbitalWarn(),this.floatTextAtView("⚠ 轨道轰炸来袭 — 立即离开红圈!","#ff5d7a"))},this.enemies.onWaveModifier=t=>{this.hud.setModifier(t),t&&this.floatTextAtView(`修饰符：${t.name}（${t.desc}）`,"#ff8d7a")},this.enemies.onWaveStart=t=>{t%5===0?(this.audio.bossSpawn(),this.hud.waveBanner("BOSS 来袭"),this.floatTextAtView("三阶段泰坦 — 血量越低,攻击越凶狠","#b46bff")):(this.audio.waveStart(),this.hud.waveBanner(`第 ${t} 波来袭`));const e=Jn.find(i=>i.unlockWave===t);e&&this.floatTextAtView(`商店解锁:${e.name}`,"#ffd166"),this.fieldProps.resetForWave(t,()=>this.enemies.nextRandom()),this.hud.setMission(null)},this.enemies.onMissionStart=t=>{const e=wi[t];this.hud.setMission({name:e.name,desc:e.desc,color:e.css}),this.audio.missionStart(),this.floatTextAtView(`任务:${e.name} — ${e.desc}`,e.css)},this.enemies.onMissionEnd=(t,e,i)=>{this.hud.setMission(null);const n=wi[t];if(e){const r=this.enemies.wave;let o=0,a=!1;t==="bounty"?o=250+r*50:t==="domination"?o=300+r*60:(o=350+r*70,a=!0),this.score+=o,this.credits+=o,this.audio.missionSuccess(),this.hud.waveBanner(`任务完成:${n.name} +${o}`),this.floatTextAtView(`任务奖励 +${o} 积分`,n.css),a&&this.grantRandomBuff()}else this.audio.missionFail(),this.hud.waveBanner(`任务失败:${i}`)},this.enemies.onIntermission=t=>{this.state!=="playing"&&this.state!=="menu"||(this.intermissionText=t>0?`下一波敌人 ${t} 秒后到达`:null)},this.enemies.onPickup=(t,e,i)=>{t==="health"?(this.player.heal(e),this.audio.pickup(),this.floatText.add(i,`+${e} 生命`,"#6dff5e",.9)):(this.credits+=e,this.audio.creditPickup(),this.floatText.add(i,`+${e} 积分`,"#ffd166",.9))},this.enemies.onExplosion=t=>{this.audio.explosion(),this.player.addShake(),t>.5&&this.hud.damageFlash()}}handleKonami(t){const e=ir.KONAMI;t===e[this.konamiIdx]?(this.konamiIdx++,this.konamiIdx===e.length&&(this.konamiIdx=0,this.state==="debug"?this.closeDebug():this.openDebug())):this.konamiIdx=t===e[0]?1:0}moveInput(){const t=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),e=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),i=n=>Math.max(-1,Math.min(1,n));return{forward:i(t+this.touchMove.y),strafe:i(e+this.touchMove.x),sprint:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchMove.sprint}}currentWishDir(){const{forward:t,strafe:e}=this.moveInput(),i=Math.sin(this.player.yaw),n=Math.cos(this.player.yaw);let r=-i*t+n*e,o=-n*t-i*e;return Math.hypot(r,o)<.001&&(r=-i,o=-n),{x:r,z:o}}addListeners(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),window.addEventListener("resize",this.onResize),window.addEventListener("mousemove",this.onMouseMove),window.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),document.addEventListener("pointerlockchange",this.onPointerLockChange),document.addEventListener("pointerlockerror",this.onPointerLockError),this.renderer.domElement.addEventListener("contextmenu",this.onContextMenu)}removeListeners(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),window.removeEventListener("resize",this.onResize),window.removeEventListener("mousemove",this.onMouseMove),window.removeEventListener("mousedown",this.onMouseDown),window.removeEventListener("mouseup",this.onMouseUp),document.removeEventListener("pointerlockchange",this.onPointerLockChange),document.removeEventListener("pointerlockerror",this.onPointerLockError),this.renderer.domElement.removeEventListener("contextmenu",this.onContextMenu)}updatePlaying(t){const{forward:e,strafe:i,sprint:n}=this.moveInput(),r=this.player.update(t,e,i,n,this.arena.obstacles);r.landed&&this.audio.land(),this.streak>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.streak=0,this.hud.setCombo(null,1)));const o=this.player.dashCooldownFrac;this.prevDashFrac>0&&o<=0&&this.audio.dashReady(),this.prevDashFrac=o,this.shieldTime=Math.max(0,this.shieldTime-t),this.overloadTime=Math.max(0,this.overloadTime-t),this.weapon.infiniteAmmo=this.shieldTime>0,this.phaseTime>0&&(this.phaseTime=Math.max(0,this.phaseTime-t),this.phaseTime<=0&&(this.phaseShots=0)),this.weapon.phaseTint=this.phaseShots>0&&this.phaseTime>0;let a=0;this.enemies.wave>=1&&(a=1),(this.enemies.wave>=4||this.enemies.remaining>=8)&&(a=2),(this.enemies.boss||this.streak>=8)&&(a=3),this.audio.updateMusic(a);const l=this.player;this.camera.position.set(l.position.x,l.position.y+l.bobOffset,l.position.z),this.camera.rotation.set(l.pitch+this.weapon.recoilPitch+l.shakePitch,l.yaw+this.weapon.recoilYaw+l.shakeYaw,0);const c=l.isDashing?Us+17:n&&r.moving?Us+5:Us;if(Math.abs(this.camera.fov-c)>.05&&(this.camera.fov+=(c-this.camera.fov)*Math.min(1,t*9),this.camera.updateProjectionMatrix()),this.firing&&this.shoot(r.moving),this.weapon.update(t,r.moving,l.bobPhase),this.enemies.update(t,l.position,this.arena),this.burns.size>0){this.burnTickTimer-=t;const m=this.burnTickTimer<=0;m&&(this.burnTickTimer=.5);const d=this.weapon.def.damage*.06;for(const[x,b]of this.burns){const v=b-t;if(x.hp<=0||v<=0){this.burns.delete(x);continue}this.burns.set(x,v),m&&(this.enemies.applyDamage(x,d),Math.random()<.35&&this.effects.addSparks(this.enemyChest(x),16747586,2))}}this.hazardWarnTime=Math.max(0,this.hazardWarnTime-t),this.hazardTickTime=Math.max(0,this.hazardTickTime-t),this.hazards.tick(t,l.position),this.fieldProps.update(t,l.position),this.effects.update(t),this.floatText.update(t),this.hud.update({hp:l.hp,maxHp:l.maxHp,ammo:this.weapon.ammo,magSize:this.weapon.def.magSize,score:this.score,credits:this.credits,wave:this.enemies.wave,enemiesLeft:this.enemies.remaining,weaponName:this.weapon.evolved&&this.weapon.def.evolve?`${this.weapon.def.name} · ${this.weapon.def.evolve.name}`:this.weapon.def.name,reloading:this.weapon.reloading,intermission:this.intermissionText,items:this.items,shieldActive:this.shieldTime>0,overloadActive:this.overloadTime>0,infiniteAmmo:this.shieldTime>0,dashFrac:o,comboFrac:this.streak>=2?Math.max(0,this.comboTimer/this.comboWindow):0});const h=Object.values(this.buffs).reduce((m,d)=>m+d,0);let u=null;const f=Fs(this.equippedId);if(f!=null&&f.evolve){const m=this.weaponLevels[this.equippedId]??0;u=m>=f.evolve.level?`武器:${f.name} 已进化 · ${f.evolve.name} ✓`:`武器:${f.name} Lv${m}/${f.evolve.level} → ${f.evolve.name}`}this.hud.setBuild(h>0?{counts:Dl(this.buffs),active:[...this.synergies],weaponLine:u}:null);const p=this.enemies.boss;this.hud.setBoss(p?p.hp:null,p?p.maxHp:1,p?p.bossPhase:1);const g=this.enemies.missionSnapshot;let _=null;if(g){let m=null;if(g.target){const d=g.target.x-l.position.x,x=g.target.z-l.position.z,b=Math.sin(l.yaw),v=Math.cos(l.yaw),I=-b*d-v*x,C=v*d-b*x;m=Math.atan2(C,I),_={x:g.target.x,z:g.target.z,color:g.color}}this.hud.updateMission(g.frac,g.sub,m)}this.hud.drawRadar(l.position.x,l.position.z,l.yaw,this.enemies.radarBlips,this.enemies.dropPositions,_)}shoot(t){const e=this.weapon.tryShoot(this.camera,[...this.enemies.enemyRoots(),...this.fieldProps.roots],t);if(!e)return;const i=this.weapon.def.damage*(1+this.upgrades.damage*.1)*(1+.12*(this.buffs.damage??0))*(this.overloadTime>0?2:1);let n=.15*(this.buffs.crit??0),r=2;const o=this.phaseShots>0&&this.phaseTime>0;o&&(n=Math.min(1,n+.5),r=3);const a=this.weapon.lastShotSpecial;let l=0,c=null,h=!1,u="hit",f=!1;for(const p of e){if(p.prop){this.audio.enemyHit(),this.fieldProps.damage(p.prop,i);continue}if(!p.enemy)continue;const g=p.head||n>0&&Math.random()<n,_=i*p.damageMul*(g?r:1);g&&(u="crit",f=p.head),this.audio.enemyHit(),this.floatText.add(new T(p.point.x,p.point.y+.35,p.point.z),g?`暴击 ${Math.round(_)}`:String(Math.round(_)),g?"#ffd166":"#ffffff",.7),this.enemies.applyDamage(p.enemy,_)&&(u="kill"),l++,c=p.point,h||(a==="surge"?(h=!0,this.chainLightning(p.enemy,i)):this.synergies.has("chain")&&Math.random()<.25&&(h=!0,this.chainLightning(p.enemy,i)))}o&&l>0&&(this.phaseShots--,this.phaseShots<=0&&(this.phaseTime=0)),a==="meltdown"&&c?this.meltdownBlast(c):this.synergies.has("meltdown")&&l>0&&a!=="meltdown"&&(this.meltCharge+=l,this.meltCharge>=6&&c&&(this.meltCharge=0,this.meltdownBlast(c))),(u!=="hit"||e.some(p=>p.enemy))&&(this.hud.hitMarker(u),f&&u!=="kill"&&this.audio.headshotPing())}dispose(){var t;this.disposed||(this.disposed=!0,cancelAnimationFrame(this.rafId),this.removeListeners(),this.effects.reset(),this.floatText.reset(),this.enemies.dispose(),this.weapon.dispose(),this.audio.dispose(),this.scene.traverse(e=>{const i=e;i.geometry&&i.geometry.dispose();const n=i.material;if(Array.isArray(n))for(const r of n)r.dispose();else n&&n.dispose()}),(t=this.composer)==null||t.dispose(),this.renderer.dispose(),this.renderer.domElement.remove())}};S(ir,"KONAMI",["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","KeyB","KeyA"]);let Go=ir;const Ic=document.getElementById("app");if(!Ic)throw new Error("找不到 #app 容器");const j0=new Go(Ic);window.addEventListener("beforeunload",()=>{j0.dispose()});
