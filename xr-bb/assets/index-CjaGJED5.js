(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ur="170",zl=0,Fr=1,Hl=2,el=1,Gl=2,cn=3,vn=0,Rt=1,un=2,Cn=0,mi=1,kr=2,Or=3,Br=4,Vl=5,Wn=100,Wl=101,ql=102,Xl=103,Yl=104,$l=200,jl=201,Kl=202,Zl=203,Ma=204,Sa=205,Jl=206,Ql=207,ec=208,tc=209,nc=210,ic=211,sc=212,ac=213,rc=214,ba=0,wa=1,Ea=2,_i=3,Ta=4,Aa=5,Ca=6,Ra=7,dr=0,oc=1,lc=2,pn=0,cc=1,hc=2,uc=3,dc=4,fc=5,pc=6,mc=7,tl=300,yi=301,xi=302,Pa=303,Da=304,Ns=306,Xi=1e3,Xn=1001,Ia=1002,Nt=1003,gc=1004,Ji=1005,bt=1006,Hs=1007,Yn=1008,_n=1009,nl=1010,il=1011,Yi=1012,fr=1013,$n=1014,en=1015,$i=1016,pr=1017,mr=1018,Mi=1020,sl=35902,al=1021,rl=1022,Kt=1023,ol=1024,ll=1025,gi=1026,Si=1027,gr=1028,vr=1029,cl=1030,_r=1031,yr=1033,ws=33776,Es=33777,Ts=33778,As=33779,La=35840,Ua=35841,Na=35842,Fa=35843,ka=36196,Oa=37492,Ba=37496,za=37808,Ha=37809,Ga=37810,Va=37811,Wa=37812,qa=37813,Xa=37814,Ya=37815,$a=37816,ja=37817,Ka=37818,Za=37819,Ja=37820,Qa=37821,Cs=36492,er=36494,tr=36495,hl=36283,nr=36284,ir=36285,sr=36286,vc=3200,_c=3201,ul=0,yc=1,An="",gt="srgb",Ei="srgb-linear",Fs="linear",et="srgb",Jn=7680,zr=519,xc=512,Mc=513,Sc=514,dl=515,bc=516,wc=517,Ec=518,Tc=519,Hr=35044,Gr="300 es",dn=2e3,Ds=2001;class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gs=Math.PI/180,ar=180/Math.PI;function ji(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yt[i&255]+yt[i>>8&255]+yt[i>>16&255]+yt[i>>24&255]+"-"+yt[e&255]+yt[e>>8&255]+"-"+yt[e>>16&15|64]+yt[e>>24&255]+"-"+yt[t&63|128]+yt[t>>8&255]+"-"+yt[t>>16&255]+yt[t>>24&255]+yt[n&255]+yt[n>>8&255]+yt[n>>16&255]+yt[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function Ac(i,e){return(i%e+e)%e}function Vs(i,e,t){return(1-t)*i+t*e}function Ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,t,n,s,a,r,o,l,h){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,h)}set(e,t,n,s,a,r,o,l,h){const c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=a,c[5]=l,c[6]=n,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],p=n[2],f=n[5],y=n[8],M=s[0],m=s[3],u=s[6],T=s[1],E=s[4],b=s[7],B=s[2],A=s[5],P=s[8];return a[0]=r*M+o*T+l*B,a[3]=r*m+o*E+l*A,a[6]=r*u+o*b+l*P,a[1]=h*M+c*T+d*B,a[4]=h*m+c*E+d*A,a[7]=h*u+c*b+d*P,a[2]=p*M+f*T+y*B,a[5]=p*m+f*E+y*A,a[8]=p*u+f*b+y*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*r*c-t*o*h-n*a*c+n*o*l+s*a*h-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*r-o*h,p=o*l-c*a,f=h*a-r*l,y=t*d+n*p+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/y;return e[0]=d*M,e[1]=(s*h-c*n)*M,e[2]=(o*n-s*r)*M,e[3]=p*M,e[4]=(c*t-s*l)*M,e[5]=(s*a-o*t)*M,e[6]=f*M,e[7]=(n*l-h*t)*M,e[8]=(r*t-n*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),h=Math.sin(a);return this.set(n*l,n*h,-n*(l*r+h*o)+r+e,-s*h,s*l,-s*(-h*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ws.makeScale(e,t)),this}rotate(e){return this.premultiply(Ws.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ws=new Oe;function fl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cc(){const i=Is("canvas");return i.style.display="block",i}const Vr={};function Vi(i){i in Vr||(Vr[i]=!0,console.warn(i))}function Rc(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function Pc(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dc(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ye={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===et&&(i.r=mn(i.r),i.g=mn(i.g),i.b=mn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===et&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?Fs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Wr=[.64,.33,.3,.6,.15,.06],qr=[.2126,.7152,.0722],Xr=[.3127,.329],Yr=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$r=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[Ei]:{primaries:Wr,whitePoint:Xr,transfer:Fs,toXYZ:Yr,fromXYZ:$r,luminanceCoefficients:qr,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:Wr,whitePoint:Xr,transfer:et,toXYZ:Yr,fromXYZ:$r,luminanceCoefficients:qr,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}});let Qn;class Ic{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qn===void 0&&(Qn=Is("canvas")),Qn.width=e.width,Qn.height=e.height;const n=Qn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Is("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=mn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mn(t[n]/255)*255):t[n]=mn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lc=0;class pl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lc++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(qs(s[r].image)):a.push(qs(s[r]))}else a=qs(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function qs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uc=0;class vt extends Ti{constructor(e=vt.DEFAULT_IMAGE,t=vt.DEFAULT_MAPPING,n=Xn,s=Xn,a=bt,r=Yn,o=Kt,l=_n,h=vt.DEFAULT_ANISOTROPY,c=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uc++}),this.uuid=ji(),this.name="",this.source=new pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=tl;vt.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,s=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,h=l[0],c=l[4],d=l[8],p=l[1],f=l[5],y=l[9],M=l[2],m=l[6],u=l[10];if(Math.abs(c-p)<.01&&Math.abs(d-M)<.01&&Math.abs(y-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(d+M)<.1&&Math.abs(y+m)<.1&&Math.abs(h+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(h+1)/2,b=(f+1)/2,B=(u+1)/2,A=(c+p)/4,P=(d+M)/4,k=(y+m)/4;return E>b&&E>B?E<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(E),s=A/n,a=P/n):b>B?b<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),n=A/s,a=k/s):B<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(B),n=P/a,s=k/a),this.set(n,s,a,t),this}let T=Math.sqrt((m-y)*(m-y)+(d-M)*(d-M)+(p-c)*(p-c));return Math.abs(T)<.001&&(T=1),this.x=(m-y)/T,this.y=(d-M)/T,this.z=(p-c)/T,this.w=Math.acos((h+f+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nc extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new pl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ml extends vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fc extends vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3];const p=a[r+0],f=a[r+1],y=a[r+2],M=a[r+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=y,e[t+3]=M;return}if(d!==M||l!==p||h!==f||c!==y){let m=1-o;const u=l*p+h*f+c*y+d*M,T=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){const B=Math.sqrt(E),A=Math.atan2(B,u*T);m=Math.sin(m*A)/B,o=Math.sin(o*A)/B}const b=o*T;if(l=l*m+p*b,h=h*m+f*b,c=c*m+y*b,d=d*m+M*b,m===1-o){const B=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=B,h*=B,c*=B,d*=B}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=a[r],p=a[r+1],f=a[r+2],y=a[r+3];return e[t]=o*y+c*d+l*f-h*p,e[t+1]=l*y+c*p+h*d-o*f,e[t+2]=h*y+c*f+o*p-l*d,e[t+3]=c*y-o*d-l*p-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),d=o(a/2),p=l(n/2),f=l(s/2),y=l(a/2);switch(r){case"XYZ":this._x=p*c*d+h*f*y,this._y=h*f*d-p*c*y,this._z=h*c*y+p*f*d,this._w=h*c*d-p*f*y;break;case"YXZ":this._x=p*c*d+h*f*y,this._y=h*f*d-p*c*y,this._z=h*c*y-p*f*d,this._w=h*c*d+p*f*y;break;case"ZXY":this._x=p*c*d-h*f*y,this._y=h*f*d+p*c*y,this._z=h*c*y+p*f*d,this._w=h*c*d-p*f*y;break;case"ZYX":this._x=p*c*d-h*f*y,this._y=h*f*d+p*c*y,this._z=h*c*y-p*f*d,this._w=h*c*d+p*f*y;break;case"YZX":this._x=p*c*d+h*f*y,this._y=h*f*d+p*c*y,this._z=h*c*y-p*f*d,this._w=h*c*d-p*f*y;break;case"XZY":this._x=p*c*d-h*f*y,this._y=h*f*d-p*c*y,this._z=h*c*y+p*f*d,this._w=h*c*d+p*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],p=n+o+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-l)*f,this._y=(a-h)*f,this._z=(r-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+h)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(a-h)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-s)/f,this._x=(a+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+r*o+s*h-a*l,this._y=s*c+r*l+a*o-n*h,this._z=a*c+r*h+n*l-s*o,this._w=r*c-n*o-s*l-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-t)*c)/h,p=Math.sin(t*c)/h;return this._w=r*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jr.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,h=2*(r*s-o*n),c=2*(o*t-a*s),d=2*(a*n-r*t);return this.x=t+l*h+r*d-o*c,this.y=n+l*c+o*h-a*d,this.z=s+l*d+a*c-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xs.copy(this).projectOnVector(e),this.sub(Xs)}reflect(e){return this.sub(Xs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xs=new O,jr=new Pn;class Kn{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Wt):Wt.fromBufferAttribute(a,r),Wt.applyMatrix4(e.matrixWorld),this.expandByPoint(Wt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qi.copy(n.boundingBox)),Qi.applyMatrix4(e.matrixWorld),this.union(Qi)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wt),Wt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),es.subVectors(this.max,Li),ei.subVectors(e.a,Li),ti.subVectors(e.b,Li),ni.subVectors(e.c,Li),Mn.subVectors(ti,ei),Sn.subVectors(ni,ti),In.subVectors(ei,ni);let t=[0,-Mn.z,Mn.y,0,-Sn.z,Sn.y,0,-In.z,In.y,Mn.z,0,-Mn.x,Sn.z,0,-Sn.x,In.z,0,-In.x,-Mn.y,Mn.x,0,-Sn.y,Sn.x,0,-In.y,In.x,0];return!Ys(t,ei,ti,ni,es)||(t=[1,0,0,0,1,0,0,0,1],!Ys(t,ei,ti,ni,es))?!1:(ts.crossVectors(Mn,Sn),t=[ts.x,ts.y,ts.z],Ys(t,ei,ti,ni,es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const sn=[new O,new O,new O,new O,new O,new O,new O,new O],Wt=new O,Qi=new Kn,ei=new O,ti=new O,ni=new O,Mn=new O,Sn=new O,In=new O,Li=new O,es=new O,ts=new O,Ln=new O;function Ys(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ln.fromArray(i,a);const o=s.x*Math.abs(Ln.x)+s.y*Math.abs(Ln.y)+s.z*Math.abs(Ln.z),l=e.dot(Ln),h=t.dot(Ln),c=n.dot(Ln);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const kc=new Kn,Ui=new O,$s=new O;class Ai{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kc.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ui.subVectors(e,this.center);const t=Ui.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ui,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($s.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ui.copy(e.center).add($s)),this.expandByPoint(Ui.copy(e.center).sub($s))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const an=new O,js=new O,ns=new O,bn=new O,Ks=new O,is=new O,Zs=new O;class xr{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,an)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=an.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(an.copy(this.origin).addScaledVector(this.direction,t),an.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){js.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),bn.copy(this.origin).sub(js);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ns),o=bn.dot(this.direction),l=-bn.dot(ns),h=bn.lengthSq(),c=Math.abs(1-r*r);let d,p,f,y;if(c>0)if(d=r*l-o,p=r*o-l,y=a*c,d>=0)if(p>=-y)if(p<=y){const M=1/c;d*=M,p*=M,f=d*(d+r*p+2*o)+p*(r*d+p+2*l)+h}else p=a,d=Math.max(0,-(r*p+o)),f=-d*d+p*(p+2*l)+h;else p=-a,d=Math.max(0,-(r*p+o)),f=-d*d+p*(p+2*l)+h;else p<=-y?(d=Math.max(0,-(-r*a+o)),p=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+p*(p+2*l)+h):p<=y?(d=0,p=Math.min(Math.max(-a,-l),a),f=p*(p+2*l)+h):(d=Math.max(0,-(r*a+o)),p=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+p*(p+2*l)+h);else p=r>0?-a:a,d=Math.max(0,-(r*p+o)),f=-d*d+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(js).addScaledVector(ns,p),f}intersectSphere(e,t){an.subVectors(e.center,this.origin);const n=an.dot(this.direction),s=an.dot(an)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),c>=0?(a=(e.min.y-p.y)*c,r=(e.max.y-p.y)*c):(a=(e.max.y-p.y)*c,r=(e.min.y-p.y)*c),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,an)!==null}intersectTriangle(e,t,n,s,a){Ks.subVectors(t,e),is.subVectors(n,e),Zs.crossVectors(Ks,is);let r=this.direction.dot(Zs),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;bn.subVectors(this.origin,e);const l=o*this.direction.dot(is.crossVectors(bn,is));if(l<0)return null;const h=o*this.direction.dot(Ks.cross(bn));if(h<0||l+h>r)return null;const c=-o*bn.dot(Zs);return c<0?null:this.at(c/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,n,s,a,r,o,l,h,c,d,p,f,y,M,m){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,h,c,d,p,f,y,M,m)}set(e,t,n,s,a,r,o,l,h,c,d,p,f,y,M,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=h,u[6]=c,u[10]=d,u[14]=p,u[3]=f,u[7]=y,u[11]=M,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ii.setFromMatrixColumn(e,0).length(),a=1/ii.setFromMatrixColumn(e,1).length(),r=1/ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const p=r*c,f=r*d,y=o*c,M=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+y*h,t[5]=p-M*h,t[9]=-o*l,t[2]=M-p*h,t[6]=y+f*h,t[10]=r*l}else if(e.order==="YXZ"){const p=l*c,f=l*d,y=h*c,M=h*d;t[0]=p+M*o,t[4]=y*o-f,t[8]=r*h,t[1]=r*d,t[5]=r*c,t[9]=-o,t[2]=f*o-y,t[6]=M+p*o,t[10]=r*l}else if(e.order==="ZXY"){const p=l*c,f=l*d,y=h*c,M=h*d;t[0]=p-M*o,t[4]=-r*d,t[8]=y+f*o,t[1]=f+y*o,t[5]=r*c,t[9]=M-p*o,t[2]=-r*h,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const p=r*c,f=r*d,y=o*c,M=o*d;t[0]=l*c,t[4]=y*h-f,t[8]=p*h+M,t[1]=l*d,t[5]=M*h+p,t[9]=f*h-y,t[2]=-h,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const p=r*l,f=r*h,y=o*l,M=o*h;t[0]=l*c,t[4]=M-p*d,t[8]=y*d+f,t[1]=d,t[5]=r*c,t[9]=-o*c,t[2]=-h*c,t[6]=f*d+y,t[10]=p-M*d}else if(e.order==="XZY"){const p=r*l,f=r*h,y=o*l,M=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=p*d+M,t[5]=r*c,t[9]=f*d-y,t[2]=y*d-f,t[6]=o*c,t[10]=M*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oc,e,Bc)}lookAt(e,t,n){const s=this.elements;return It.subVectors(e,t),It.lengthSq()===0&&(It.z=1),It.normalize(),wn.crossVectors(n,It),wn.lengthSq()===0&&(Math.abs(n.z)===1?It.x+=1e-4:It.z+=1e-4,It.normalize(),wn.crossVectors(n,It)),wn.normalize(),ss.crossVectors(It,wn),s[0]=wn.x,s[4]=ss.x,s[8]=It.x,s[1]=wn.y,s[5]=ss.y,s[9]=It.y,s[2]=wn.z,s[6]=ss.z,s[10]=It.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],p=n[9],f=n[13],y=n[2],M=n[6],m=n[10],u=n[14],T=n[3],E=n[7],b=n[11],B=n[15],A=s[0],P=s[4],k=s[8],w=s[12],v=s[1],D=s[5],Y=s[9],W=s[13],j=s[2],Q=s[6],K=s[10],se=s[14],X=s[3],ce=s[7],ne=s[11],he=s[15];return a[0]=r*A+o*v+l*j+h*X,a[4]=r*P+o*D+l*Q+h*ce,a[8]=r*k+o*Y+l*K+h*ne,a[12]=r*w+o*W+l*se+h*he,a[1]=c*A+d*v+p*j+f*X,a[5]=c*P+d*D+p*Q+f*ce,a[9]=c*k+d*Y+p*K+f*ne,a[13]=c*w+d*W+p*se+f*he,a[2]=y*A+M*v+m*j+u*X,a[6]=y*P+M*D+m*Q+u*ce,a[10]=y*k+M*Y+m*K+u*ne,a[14]=y*w+M*W+m*se+u*he,a[3]=T*A+E*v+b*j+B*X,a[7]=T*P+E*D+b*Q+B*ce,a[11]=T*k+E*Y+b*K+B*ne,a[15]=T*w+E*W+b*se+B*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],p=e[10],f=e[14],y=e[3],M=e[7],m=e[11],u=e[15];return y*(+a*l*d-s*h*d-a*o*p+n*h*p+s*o*f-n*l*f)+M*(+t*l*f-t*h*p+a*r*p-s*r*f+s*h*c-a*l*c)+m*(+t*h*d-t*o*f-a*r*d+n*r*f+a*o*c-n*h*c)+u*(-s*o*c-t*l*d+t*o*p+s*r*d-n*r*p+n*l*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],p=e[10],f=e[11],y=e[12],M=e[13],m=e[14],u=e[15],T=d*m*h-M*p*h+M*l*f-o*m*f-d*l*u+o*p*u,E=y*p*h-c*m*h-y*l*f+r*m*f+c*l*u-r*p*u,b=c*M*h-y*d*h+y*o*f-r*M*f-c*o*u+r*d*u,B=y*d*l-c*M*l-y*o*p+r*M*p+c*o*m-r*d*m,A=t*T+n*E+s*b+a*B;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return e[0]=T*P,e[1]=(M*p*a-d*m*a-M*s*f+n*m*f+d*s*u-n*p*u)*P,e[2]=(o*m*a-M*l*a+M*s*h-n*m*h-o*s*u+n*l*u)*P,e[3]=(d*l*a-o*p*a-d*s*h+n*p*h+o*s*f-n*l*f)*P,e[4]=E*P,e[5]=(c*m*a-y*p*a+y*s*f-t*m*f-c*s*u+t*p*u)*P,e[6]=(y*l*a-r*m*a-y*s*h+t*m*h+r*s*u-t*l*u)*P,e[7]=(r*p*a-c*l*a+c*s*h-t*p*h-r*s*f+t*l*f)*P,e[8]=b*P,e[9]=(y*d*a-c*M*a-y*n*f+t*M*f+c*n*u-t*d*u)*P,e[10]=(r*M*a-y*o*a+y*n*h-t*M*h-r*n*u+t*o*u)*P,e[11]=(c*o*a-r*d*a-c*n*h+t*d*h+r*n*f-t*o*f)*P,e[12]=B*P,e[13]=(c*M*s-y*d*s+y*n*p-t*M*p-c*n*m+t*d*m)*P,e[14]=(y*o*s-r*M*s-y*n*l+t*M*l+r*n*m-t*o*m)*P,e[15]=(r*d*s-c*o*s+c*n*l-t*d*l-r*n*p+t*o*p)*P,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,h=a*r,c=a*o;return this.set(h*r+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*r,0,h*l-s*o,c*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,h=a+a,c=r+r,d=o+o,p=a*h,f=a*c,y=a*d,M=r*c,m=r*d,u=o*d,T=l*h,E=l*c,b=l*d,B=n.x,A=n.y,P=n.z;return s[0]=(1-(M+u))*B,s[1]=(f+b)*B,s[2]=(y-E)*B,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(p+u))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(y+E)*P,s[9]=(m-T)*P,s[10]=(1-(p+M))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=ii.set(s[0],s[1],s[2]).length();const r=ii.set(s[4],s[5],s[6]).length(),o=ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],qt.copy(this);const h=1/a,c=1/r,d=1/o;return qt.elements[0]*=h,qt.elements[1]*=h,qt.elements[2]*=h,qt.elements[4]*=c,qt.elements[5]*=c,qt.elements[6]*=c,qt.elements[8]*=d,qt.elements[9]*=d,qt.elements[10]*=d,t.setFromRotationMatrix(qt),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=dn){const l=this.elements,h=2*a/(t-e),c=2*a/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s);let f,y;if(o===dn)f=-(r+a)/(r-a),y=-2*r*a/(r-a);else if(o===Ds)f=-r/(r-a),y=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=dn){const l=this.elements,h=1/(t-e),c=1/(n-s),d=1/(r-a),p=(t+e)*h,f=(n+s)*c;let y,M;if(o===dn)y=(r+a)*d,M=-2*d;else if(o===Ds)y=a*d,M=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ii=new O,qt=new nt,Oc=new O(0,0,0),Bc=new O(1,1,1),wn=new O,ss=new O,It=new O,Kr=new nt,Zr=new Pn;class Zt{constructor(e=0,t=0,n=0,s=Zt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zr.setFromEuler(this),this.setFromQuaternion(Zr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zt.DEFAULT_ORDER="XYZ";class Mr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zc=0;const Jr=new O,si=new Pn,rn=new nt,as=new O,Ni=new O,Hc=new O,Gc=new Pn,Qr=new O(1,0,0),eo=new O(0,1,0),to=new O(0,0,1),no={type:"added"},Vc={type:"removed"},ai={type:"childadded",child:null},Js={type:"childremoved",child:null};class ht extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zc++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ht.DEFAULT_UP.clone();const e=new O,t=new Zt,n=new Pn,s=new O(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Oe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.multiply(si),this}rotateOnWorldAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.premultiply(si),this}rotateX(e){return this.rotateOnAxis(Qr,e)}rotateY(e){return this.rotateOnAxis(eo,e)}rotateZ(e){return this.rotateOnAxis(to,e)}translateOnAxis(e,t){return Jr.copy(e).applyQuaternion(this.quaternion),this.position.add(Jr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qr,e)}translateY(e){return this.translateOnAxis(eo,e)}translateZ(e){return this.translateOnAxis(to,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?as.copy(e):as.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Ni,as,this.up):rn.lookAt(as,Ni,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),si.setFromRotationMatrix(rn),this.quaternion.premultiply(si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(no),ai.child=e,this.dispatchEvent(ai),ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vc),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(no),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,e,Hc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,Gc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),h=r(e.textures),c=r(e.images),d=r(e.shapes),p=r(e.skeletons),f=r(e.animations),y=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}ht.DEFAULT_UP=new O(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xt=new O,on=new O,Qs=new O,ln=new O,ri=new O,oi=new O,io=new O,ea=new O,ta=new O,na=new O,ia=new ct,sa=new ct,aa=new ct;class jt{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xt.subVectors(e,t),s.cross(Xt);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Xt.subVectors(s,t),on.subVectors(n,t),Qs.subVectors(e,t);const r=Xt.dot(Xt),o=Xt.dot(on),l=Xt.dot(Qs),h=on.dot(on),c=on.dot(Qs),d=r*h-o*o;if(d===0)return a.set(0,0,0),null;const p=1/d,f=(h*l-o*c)*p,y=(r*c-o*l)*p;return a.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ln.x),l.addScaledVector(r,ln.y),l.addScaledVector(o,ln.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return ia.setScalar(0),sa.setScalar(0),aa.setScalar(0),ia.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ia,a.x),r.addScaledVector(sa,a.y),r.addScaledVector(aa,a.z),r}static isFrontFacing(e,t,n,s){return Xt.subVectors(n,t),on.subVectors(e,t),Xt.cross(on).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xt.subVectors(this.c,this.b),on.subVectors(this.a,this.b),Xt.cross(on).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return jt.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;ri.subVectors(s,n),oi.subVectors(a,n),ea.subVectors(e,n);const l=ri.dot(ea),h=oi.dot(ea);if(l<=0&&h<=0)return t.copy(n);ta.subVectors(e,s);const c=ri.dot(ta),d=oi.dot(ta);if(c>=0&&d<=c)return t.copy(s);const p=l*d-c*h;if(p<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(n).addScaledVector(ri,r);na.subVectors(e,a);const f=ri.dot(na),y=oi.dot(na);if(y>=0&&f<=y)return t.copy(a);const M=f*h-l*y;if(M<=0&&h>=0&&y<=0)return o=h/(h-y),t.copy(n).addScaledVector(oi,o);const m=c*y-f*d;if(m<=0&&d-c>=0&&f-y>=0)return io.subVectors(a,s),o=(d-c)/(d-c+(f-y)),t.copy(s).addScaledVector(io,o);const u=1/(m+M+p);return r=M*u,o=p*u,t.copy(n).addScaledVector(ri,r).addScaledVector(oi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},rs={h:0,s:0,l:0};function ra(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=Ac(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=ra(r,a,e+1/3),this.g=ra(r,a,e),this.b=ra(r,a,e-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(e,t=gt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){const n=gl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}copyLinearToSRGB(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Ye.fromWorkingColorSpace(xt.copy(this),e),Math.round(Ct(xt.r*255,0,255))*65536+Math.round(Ct(xt.g*255,0,255))*256+Math.round(Ct(xt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(xt.copy(this),t);const n=xt.r,s=xt.g,a=xt.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const d=r-o;switch(h=c<=.5?d/(r+o):d/(2-r-o),r){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=gt){Ye.fromWorkingColorSpace(xt.copy(this),e);const t=xt.r,n=xt.g,s=xt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(rs);const n=Vs(En.h,rs.h,t),s=Vs(En.s,rs.s,t),a=Vs(En.l,rs.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xt=new Ve;Ve.NAMES=gl;let Wc=0;class Ci extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=ji(),this.name="",this.blending=mi,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Sa,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jn,this.stencilZFail=Jn,this.stencilZPass=Jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ma&&(n.blendSrc=this.blendSrc),this.blendDst!==Sa&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ut extends Ci{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=dr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ut=new O,os=new Ke;class zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hr,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyMatrix3(e),this.setXY(t,os.x,os.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),a=Tt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hr&&(e.usage=this.usage),e}}class vl extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class _l extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Pt extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let qc=0;const kt=new nt,oa=new ht,li=new O,Lt=new Kn,Fi=new Kn,mt=new O;class Ht extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fl(e)?_l:vl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Oe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kt.makeRotationFromQuaternion(e),this.applyMatrix4(kt),this}rotateX(e){return kt.makeRotationX(e),this.applyMatrix4(kt),this}rotateY(e){return kt.makeRotationY(e),this.applyMatrix4(kt),this}rotateZ(e){return kt.makeRotationZ(e),this.applyMatrix4(kt),this}translate(e,t,n){return kt.makeTranslation(e,t,n),this.applyMatrix4(kt),this}scale(e,t,n){return kt.makeScale(e,t,n),this.applyMatrix4(kt),this}lookAt(e){return oa.lookAt(e),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(li).negate(),this.translate(li.x,li.y,li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Pt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Lt.setFromBufferAttribute(a),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Fi.setFromBufferAttribute(o),this.morphTargetsRelative?(mt.addVectors(Lt.min,Fi.min),Lt.expandByPoint(mt),mt.addVectors(Lt.max,Fi.max),Lt.expandByPoint(mt)):(Lt.expandByPoint(Fi.min),Lt.expandByPoint(Fi.max))}Lt.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)mt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(mt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)mt.fromBufferAttribute(o,h),l&&(li.fromBufferAttribute(e,h),mt.add(li)),s=Math.max(s,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new O,l[k]=new O;const h=new O,c=new O,d=new O,p=new Ke,f=new Ke,y=new Ke,M=new O,m=new O;function u(k,w,v){h.fromBufferAttribute(n,k),c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,v),p.fromBufferAttribute(a,k),f.fromBufferAttribute(a,w),y.fromBufferAttribute(a,v),c.sub(h),d.sub(h),f.sub(p),y.sub(p);const D=1/(f.x*y.y-y.x*f.y);isFinite(D)&&(M.copy(c).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-y.x).multiplyScalar(D),o[k].add(M),o[w].add(M),o[v].add(M),l[k].add(m),l[w].add(m),l[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let k=0,w=T.length;k<w;++k){const v=T[k],D=v.start,Y=v.count;for(let W=D,j=D+Y;W<j;W+=3)u(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const E=new O,b=new O,B=new O,A=new O;function P(k){B.fromBufferAttribute(s,k),A.copy(B);const w=o[k];E.copy(w),E.sub(B.multiplyScalar(B.dot(w))).normalize(),b.crossVectors(A,w);const D=b.dot(l[k])<0?-1:1;r.setXYZW(k,E.x,E.y,E.z,D)}for(let k=0,w=T.length;k<w;++k){const v=T[k],D=v.start,Y=v.count;for(let W=D,j=D+Y;W<j;W+=3)P(e.getX(W+0)),P(e.getX(W+1)),P(e.getX(W+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const s=new O,a=new O,r=new O,o=new O,l=new O,h=new O,c=new O,d=new O;if(e)for(let p=0,f=e.count;p<f;p+=3){const y=e.getX(p+0),M=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,M),r.fromBufferAttribute(t,m),c.subVectors(r,a),d.subVectors(s,a),c.cross(d),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),r.fromBufferAttribute(t,p+2),c.subVectors(r,a),d.subVectors(s,a),c.cross(d),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(o,l){const h=o.array,c=o.itemSize,d=o.normalized,p=new h.constructor(l.length*c);let f=0,y=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*c;for(let u=0;u<c;u++)p[y++]=h[f++]}return new zt(p,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=e(l,n);t.setAttribute(o,h)}const a=this.morphAttributes;for(const o in a){const l=[],h=a[o];for(let c=0,d=h.length;c<d;c++){const p=h[c],f=e(p,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,p=h.length;d<p;d++){const f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(t))}const a=e.morphAttributes;for(const h in a){const c=[],d=a[h];for(let p=0,f=d.length;p<f;p++)c.push(d[p].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let h=0,c=r.length;h<c;h++){const d=r[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const so=new nt,Un=new xr,ls=new Ai,ao=new O,cs=new O,hs=new O,us=new O,la=new O,ds=new O,ro=new O,fs=new O;class tt extends ht{constructor(e=new Ht,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){ds.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const c=o[l],d=a[l];c!==0&&(la.fromBufferAttribute(d,e),r?ds.addScaledVector(la,c):ds.addScaledVector(la.sub(t),c))}t.add(ds)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(a),Un.copy(e.ray).recast(e.near),!(ls.containsPoint(Un.origin)===!1&&(Un.intersectSphere(ls,ao)===null||Un.origin.distanceToSquared(ao)>(e.far-e.near)**2))&&(so.copy(a).invert(),Un.copy(e.ray).applyMatrix4(so),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Un)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,c=a.attributes.uv1,d=a.attributes.normal,p=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let y=0,M=p.length;y<M;y++){const m=p[y],u=r[m.materialIndex],T=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=T,B=E;b<B;b+=3){const A=o.getX(b),P=o.getX(b+1),k=o.getX(b+2);s=ps(this,u,e,n,h,c,d,A,P,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const y=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=y,u=M;m<u;m+=3){const T=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=ps(this,r,e,n,h,c,d,T,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let y=0,M=p.length;y<M;y++){const m=p[y],u=r[m.materialIndex],T=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=T,B=E;b<B;b+=3){const A=b,P=b+1,k=b+2;s=ps(this,u,e,n,h,c,d,A,P,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const y=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=y,u=M;m<u;m+=3){const T=m,E=m+1,b=m+2;s=ps(this,r,e,n,h,c,d,T,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Xc(i,e,t,n,s,a,r,o){let l;if(e.side===Rt?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===vn,o),l===null)return null;fs.copy(o),fs.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(fs);return h<t.near||h>t.far?null:{distance:h,point:fs.clone(),object:i}}function ps(i,e,t,n,s,a,r,o,l,h){i.getVertexPosition(o,cs),i.getVertexPosition(l,hs),i.getVertexPosition(h,us);const c=Xc(i,e,t,n,cs,hs,us,ro);if(c){const d=new O;jt.getBarycoord(ro,cs,hs,us,d),s&&(c.uv=jt.getInterpolatedAttribute(s,o,l,h,d,new Ke)),a&&(c.uv1=jt.getInterpolatedAttribute(a,o,l,h,d,new Ke)),r&&(c.normal=jt.getInterpolatedAttribute(r,o,l,h,d,new O),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const p={a:o,b:l,c:h,normal:new O,materialIndex:0};jt.getNormal(cs,hs,us,p.normal),c.face=p,c.barycoord=d}return c}class St extends Ht{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],h=[],c=[],d=[];let p=0,f=0;y("z","y","x",-1,-1,n,t,e,r,a,0),y("z","y","x",1,-1,n,t,-e,r,a,1),y("x","z","y",1,1,e,n,t,s,r,2),y("x","z","y",1,-1,e,n,-t,s,r,3),y("x","y","z",1,-1,e,t,n,s,a,4),y("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(d,2));function y(M,m,u,T,E,b,B,A,P,k,w){const v=b/P,D=B/k,Y=b/2,W=B/2,j=A/2,Q=P+1,K=k+1;let se=0,X=0;const ce=new O;for(let ne=0;ne<K;ne++){const he=ne*D-W;for(let Le=0;Le<Q;Le++){const He=Le*v-Y;ce[M]=He*T,ce[m]=he*E,ce[u]=j,h.push(ce.x,ce.y,ce.z),ce[M]=0,ce[m]=0,ce[u]=A>0?1:-1,c.push(ce.x,ce.y,ce.z),d.push(Le/P),d.push(1-ne/k),se+=1}}for(let ne=0;ne<k;ne++)for(let he=0;he<P;he++){const Le=p+he+Q*ne,He=p+he+Q*(ne+1),R=p+(he+1)+Q*(ne+1),z=p+(he+1)+Q*ne;l.push(Le,He,z),l.push(He,R,z),X+=6}o.addGroup(f,X,w),f+=X,p+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wt(i){const e={};for(let t=0;t<i.length;t++){const n=bi(i[t]);for(const s in n)e[s]=n[s]}return e}function Yc(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const $c={clone:bi,merge:wt};var jc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Ci{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jc,this.fragmentShader=Kc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=Yc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class xl extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tn=new O,oo=new Ke,lo=new Ke;class Bt extends xl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z)}getViewSize(e,t){return this.getViewBounds(e,oo,lo),t.subVectors(lo,oo)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/h,s*=r.width/l,n*=r.height/h}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ci=-90,hi=1;class Zc extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bt(ci,hi,e,t);s.layers=this.layers,this.add(s);const a=new Bt(ci,hi,e,t);a.layers=this.layers,this.add(a);const r=new Bt(ci,hi,e,t);r.layers=this.layers,this.add(r);const o=new Bt(ci,hi,e,t);o.layers=this.layers,this.add(o);const l=new Bt(ci,hi,e,t);l.layers=this.layers,this.add(l);const h=new Bt(ci,hi,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const h of t)this.remove(h);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,h,c]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(d,p,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}}class Ml extends vt{constructor(e,t,n,s,a,r,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:yi,super(e,t,n,s,a,r,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jc extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ml(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new St(5,5,5),a=new Rn({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rt,blending:Cn});a.uniforms.tEquirect.value=t;const r=new tt(s,a),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=bt),new Zc(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const ca=new O,Qc=new O,eh=new Oe;class Gn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ca.subVectors(n,t).cross(Qc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||eh.getNormalMatrix(e),s=this.coplanarPoint(ca).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Nn=new Ai,ms=new O;class Sr{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,a=new Gn,r=new Gn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn){const n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],p=s[7],f=s[8],y=s[9],M=s[10],m=s[11],u=s[12],T=s[13],E=s[14],b=s[15];if(n[0].setComponents(l-a,p-h,m-f,b-u).normalize(),n[1].setComponents(l+a,p+h,m+f,b+u).normalize(),n[2].setComponents(l+r,p+c,m+y,b+T).normalize(),n[3].setComponents(l-r,p-c,m-y,b-T).normalize(),n[4].setComponents(l-o,p-d,m-M,b-E).normalize(),t===dn)n[5].setComponents(l+o,p+d,m+M,b+E).normalize();else if(t===Ds)n[5].setComponents(o,d,M,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(e){return Nn.center.set(0,0,0),Nn.radius=.7071067811865476,Nn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ms.x=s.normal.x>0?e.max.x:e.min.x,ms.y=s.normal.y>0?e.max.y:e.min.y,ms.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ms)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Sl(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function th(i){const e=new WeakMap;function t(o,l){const h=o.array,c=o.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){const c=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,c);else{d.sort((f,y)=>f.start-y.start);let p=0;for(let f=1;f<d.length;f++){const y=d[p],M=d[f];M.start<=y.start+y.count+1?y.count=Math.max(y.count,M.start+M.count-y.start):(++p,d[p]=M)}d.length=p+1;for(let f=0,y=d.length;f<y;f++){const M=d[f];i.bufferSubData(h,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:a,update:r}}class gn extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,d=e/o,p=t/l,f=[],y=[],M=[],m=[];for(let u=0;u<c;u++){const T=u*p-r;for(let E=0;E<h;E++){const b=E*d-a;y.push(b,-T,0),M.push(0,0,1),m.push(E/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<o;T++){const E=T+h*u,b=T+h*(u+1),B=T+1+h*(u+1),A=T+1+h*u;f.push(E,b,A),f.push(b,B,A)}this.setIndex(f),this.setAttribute("position",new Pt(y,3)),this.setAttribute("normal",new Pt(M,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.width,e.height,e.widthSegments,e.heightSegments)}}var nh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ih=`#ifdef USE_ALPHAHASH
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
#endif`,sh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ah=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lh=`#ifdef USE_AOMAP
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
#endif`,ch=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hh=`#ifdef USE_BATCHING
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
#endif`,uh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ph=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mh=`#ifdef USE_IRIDESCENCE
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
#endif`,gh=`#ifdef USE_BUMPMAP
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
#endif`,vh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Eh=`#define PI 3.141592653589793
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
} // validated`,Th=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ah=`vec3 transformedNormal = objectNormal;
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
#endif`,Ch=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ph=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ih="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uh=`#ifdef USE_ENVMAP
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
#endif`,Nh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fh=`#ifdef USE_ENVMAP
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
#endif`,kh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Oh=`#ifdef USE_ENVMAP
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
#endif`,Bh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vh=`#ifdef USE_GRADIENTMAP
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
}`,Wh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yh=`uniform bool receiveShadow;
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
#endif`,$h=`#ifdef USE_ENVMAP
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
#endif`,jh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qh=`PhysicalMaterial material;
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
#endif`,eu=`struct PhysicalMaterial {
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
}`,tu=`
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
#endif`,nu=`#if defined( RE_IndirectDiffuse )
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
#endif`,iu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,su=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,au=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ru=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ou=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uu=`#if defined( USE_POINTS_UV )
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
#endif`,du=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vu=`#ifdef USE_MORPHTARGETS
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
#endif`,_u=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Su=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wu=`#ifdef USE_NORMALMAP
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
#endif`,Eu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Au=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ru=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Du=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ku=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ou=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zu=`float getShadowMask() {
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
}`,Hu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gu=`#ifdef USE_SKINNING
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
#endif`,Vu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wu=`#ifdef USE_SKINNING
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
#endif`,qu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$u=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ju=`#ifdef USE_TRANSMISSION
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
#endif`,Ku=`#ifdef USE_TRANSMISSION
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
#endif`,Zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ed=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const td=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nd=`uniform sampler2D t2D;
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
}`,id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,od=`#include <common>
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
}`,ld=`#if DEPTH_PACKING == 3200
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
}`,cd=`#define DISTANCE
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
}`,hd=`#define DISTANCE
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
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fd=`uniform float scale;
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
}`,pd=`uniform vec3 diffuse;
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
}`,md=`#include <common>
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
}`,gd=`uniform vec3 diffuse;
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
}`,vd=`#define LAMBERT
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
}`,_d=`#define LAMBERT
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
}`,yd=`#define MATCAP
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
}`,xd=`#define MATCAP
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
}`,Md=`#define NORMAL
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
}`,Sd=`#define NORMAL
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
}`,bd=`#define PHONG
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
}`,wd=`#define PHONG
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
}`,Ed=`#define STANDARD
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
}`,Td=`#define STANDARD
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
}`,Ad=`#define TOON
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
}`,Cd=`#define TOON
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
}`,Rd=`uniform float size;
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
}`,Pd=`uniform vec3 diffuse;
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
}`,Dd=`#include <common>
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
}`,Id=`uniform vec3 color;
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
}`,Ld=`uniform float rotation;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:nh,alphahash_pars_fragment:ih,alphamap_fragment:sh,alphamap_pars_fragment:ah,alphatest_fragment:rh,alphatest_pars_fragment:oh,aomap_fragment:lh,aomap_pars_fragment:ch,batching_pars_vertex:hh,batching_vertex:uh,begin_vertex:dh,beginnormal_vertex:fh,bsdfs:ph,iridescence_fragment:mh,bumpmap_pars_fragment:gh,clipping_planes_fragment:vh,clipping_planes_pars_fragment:_h,clipping_planes_pars_vertex:yh,clipping_planes_vertex:xh,color_fragment:Mh,color_pars_fragment:Sh,color_pars_vertex:bh,color_vertex:wh,common:Eh,cube_uv_reflection_fragment:Th,defaultnormal_vertex:Ah,displacementmap_pars_vertex:Ch,displacementmap_vertex:Rh,emissivemap_fragment:Ph,emissivemap_pars_fragment:Dh,colorspace_fragment:Ih,colorspace_pars_fragment:Lh,envmap_fragment:Uh,envmap_common_pars_fragment:Nh,envmap_pars_fragment:Fh,envmap_pars_vertex:kh,envmap_physical_pars_fragment:$h,envmap_vertex:Oh,fog_vertex:Bh,fog_pars_vertex:zh,fog_fragment:Hh,fog_pars_fragment:Gh,gradientmap_pars_fragment:Vh,lightmap_pars_fragment:Wh,lights_lambert_fragment:qh,lights_lambert_pars_fragment:Xh,lights_pars_begin:Yh,lights_toon_fragment:jh,lights_toon_pars_fragment:Kh,lights_phong_fragment:Zh,lights_phong_pars_fragment:Jh,lights_physical_fragment:Qh,lights_physical_pars_fragment:eu,lights_fragment_begin:tu,lights_fragment_maps:nu,lights_fragment_end:iu,logdepthbuf_fragment:su,logdepthbuf_pars_fragment:au,logdepthbuf_pars_vertex:ru,logdepthbuf_vertex:ou,map_fragment:lu,map_pars_fragment:cu,map_particle_fragment:hu,map_particle_pars_fragment:uu,metalnessmap_fragment:du,metalnessmap_pars_fragment:fu,morphinstance_vertex:pu,morphcolor_vertex:mu,morphnormal_vertex:gu,morphtarget_pars_vertex:vu,morphtarget_vertex:_u,normal_fragment_begin:yu,normal_fragment_maps:xu,normal_pars_fragment:Mu,normal_pars_vertex:Su,normal_vertex:bu,normalmap_pars_fragment:wu,clearcoat_normal_fragment_begin:Eu,clearcoat_normal_fragment_maps:Tu,clearcoat_pars_fragment:Au,iridescence_pars_fragment:Cu,opaque_fragment:Ru,packing:Pu,premultiplied_alpha_fragment:Du,project_vertex:Iu,dithering_fragment:Lu,dithering_pars_fragment:Uu,roughnessmap_fragment:Nu,roughnessmap_pars_fragment:Fu,shadowmap_pars_fragment:ku,shadowmap_pars_vertex:Ou,shadowmap_vertex:Bu,shadowmask_pars_fragment:zu,skinbase_vertex:Hu,skinning_pars_vertex:Gu,skinning_vertex:Vu,skinnormal_vertex:Wu,specularmap_fragment:qu,specularmap_pars_fragment:Xu,tonemapping_fragment:Yu,tonemapping_pars_fragment:$u,transmission_fragment:ju,transmission_pars_fragment:Ku,uv_pars_fragment:Zu,uv_pars_vertex:Ju,uv_vertex:Qu,worldpos_vertex:ed,background_vert:td,background_frag:nd,backgroundCube_vert:id,backgroundCube_frag:sd,cube_vert:ad,cube_frag:rd,depth_vert:od,depth_frag:ld,distanceRGBA_vert:cd,distanceRGBA_frag:hd,equirect_vert:ud,equirect_frag:dd,linedashed_vert:fd,linedashed_frag:pd,meshbasic_vert:md,meshbasic_frag:gd,meshlambert_vert:vd,meshlambert_frag:_d,meshmatcap_vert:yd,meshmatcap_frag:xd,meshnormal_vert:Md,meshnormal_frag:Sd,meshphong_vert:bd,meshphong_frag:wd,meshphysical_vert:Ed,meshphysical_frag:Td,meshtoon_vert:Ad,meshtoon_frag:Cd,points_vert:Rd,points_frag:Pd,shadow_vert:Dd,shadow_frag:Id,sprite_vert:Ld,sprite_frag:Ud},de={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Qt={basic:{uniforms:wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:wt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:wt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:wt([de.points,de.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:wt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:wt([de.common,de.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:wt([de.sprite,de.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:wt([de.common,de.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:wt([de.lights,de.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Qt.physical={uniforms:wt([Qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const gs={r:0,b:0,g:0},Fn=new Zt,Nd=new nt;function Fd(i,e,t,n,s,a,r){const o=new Ve(0);let l=a===!0?0:1,h,c,d=null,p=0,f=null;function y(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?t:e).get(E)),E}function M(T){let E=!1;const b=y(T);b===null?u(o,l):b&&b.isColor&&(u(b,1),E=!0);const B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,r):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,E){const b=y(E);b&&(b.isCubeTexture||b.mapping===Ns)?(c===void 0&&(c=new tt(new St(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:bi(Qt.backgroundCube.uniforms),vertexShader:Qt.backgroundCube.vertexShader,fragmentShader:Qt.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(B,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Fn.copy(E.backgroundRotation),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nd.makeRotationFromEuler(Fn)),c.material.toneMapped=Ye.getTransfer(b.colorSpace)!==et,(d!==b||p!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,p=b.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new tt(new gn(2,2),new Rn({name:"BackgroundMaterial",uniforms:bi(Qt.background.uniforms),vertexShader:Qt.background.vertexShader,fragmentShader:Qt.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=Ye.getTransfer(b.colorSpace)!==et,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||p!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=b,p=b.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function u(T,E){T.getRGB(gs,yl(i)),n.buffers.color.setClear(gs.r,gs.g,gs.b,E,r)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),l=E,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(o,l)},render:M,addToRenderList:m}}function kd(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let a=s,r=!1;function o(v,D,Y,W,j){let Q=!1;const K=d(W,Y,D);a!==K&&(a=K,h(a.object)),Q=f(v,W,Y,j),Q&&y(v,W,Y,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(Q||r)&&(r=!1,b(v,D,Y,W),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function h(v){return i.bindVertexArray(v)}function c(v){return i.deleteVertexArray(v)}function d(v,D,Y){const W=Y.wireframe===!0;let j=n[v.id];j===void 0&&(j={},n[v.id]=j);let Q=j[D.id];Q===void 0&&(Q={},j[D.id]=Q);let K=Q[W];return K===void 0&&(K=p(l()),Q[W]=K),K}function p(v){const D=[],Y=[],W=[];for(let j=0;j<t;j++)D[j]=0,Y[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:W,object:v,attributes:{},index:null}}function f(v,D,Y,W){const j=a.attributes,Q=D.attributes;let K=0;const se=Y.getAttributes();for(const X in se)if(se[X].location>=0){const ne=j[X];let he=Q[X];if(he===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(he=v.instanceColor)),ne===void 0||ne.attribute!==he||he&&ne.data!==he.data)return!0;K++}return a.attributesNum!==K||a.index!==W}function y(v,D,Y,W){const j={},Q=D.attributes;let K=0;const se=Y.getAttributes();for(const X in se)if(se[X].location>=0){let ne=Q[X];ne===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));const he={};he.attribute=ne,ne&&ne.data&&(he.data=ne.data),j[X]=he,K++}a.attributes=j,a.attributesNum=K,a.index=W}function M(){const v=a.newAttributes;for(let D=0,Y=v.length;D<Y;D++)v[D]=0}function m(v){u(v,0)}function u(v,D){const Y=a.newAttributes,W=a.enabledAttributes,j=a.attributeDivisors;Y[v]=1,W[v]===0&&(i.enableVertexAttribArray(v),W[v]=1),j[v]!==D&&(i.vertexAttribDivisor(v,D),j[v]=D)}function T(){const v=a.newAttributes,D=a.enabledAttributes;for(let Y=0,W=D.length;Y<W;Y++)D[Y]!==v[Y]&&(i.disableVertexAttribArray(Y),D[Y]=0)}function E(v,D,Y,W,j,Q,K){K===!0?i.vertexAttribIPointer(v,D,Y,j,Q):i.vertexAttribPointer(v,D,Y,W,j,Q)}function b(v,D,Y,W){M();const j=W.attributes,Q=Y.getAttributes(),K=D.defaultAttributeValues;for(const se in Q){const X=Q[se];if(X.location>=0){let ce=j[se];if(ce===void 0&&(se==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),se==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor)),ce!==void 0){const ne=ce.normalized,he=ce.itemSize,Le=e.get(ce);if(Le===void 0)continue;const He=Le.buffer,R=Le.type,z=Le.bytesPerElement,ee=R===i.INT||R===i.UNSIGNED_INT||ce.gpuType===fr;if(ce.isInterleavedBufferAttribute){const ae=ce.data,re=ae.stride,ve=ce.offset;if(ae.isInstancedInterleavedBuffer){for(let Re=0;Re<X.locationSize;Re++)u(X.location+Re,ae.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Re=0;Re<X.locationSize;Re++)m(X.location+Re);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Re=0;Re<X.locationSize;Re++)E(X.location+Re,he/X.locationSize,R,ne,re*z,(ve+he/X.locationSize*Re)*z,ee)}else{if(ce.isInstancedBufferAttribute){for(let ae=0;ae<X.locationSize;ae++)u(X.location+ae,ce.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ae=0;ae<X.locationSize;ae++)m(X.location+ae);i.bindBuffer(i.ARRAY_BUFFER,He);for(let ae=0;ae<X.locationSize;ae++)E(X.location+ae,he/X.locationSize,R,ne,he*z,he/X.locationSize*ae*z,ee)}}else if(K!==void 0){const ne=K[se];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(X.location,ne);break;case 3:i.vertexAttrib3fv(X.location,ne);break;case 4:i.vertexAttrib4fv(X.location,ne);break;default:i.vertexAttrib1fv(X.location,ne)}}}}T()}function B(){k();for(const v in n){const D=n[v];for(const Y in D){const W=D[Y];for(const j in W)c(W[j].object),delete W[j];delete D[Y]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const D=n[v.id];for(const Y in D){const W=D[Y];for(const j in W)c(W[j].object),delete W[j];delete D[Y]}delete n[v.id]}function P(v){for(const D in n){const Y=n[D];if(Y[v.id]===void 0)continue;const W=Y[v.id];for(const j in W)c(W[j].object),delete W[j];delete Y[v.id]}}function k(){w(),r=!0,a!==s&&(a=s,h(a.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:w,dispose:B,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:m,disableUnusedAttributes:T}}function Od(i,e,t){let n;function s(h){n=h}function a(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function r(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),t.update(c,n,d))}function o(h,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let f=0;for(let y=0;y<d;y++)f+=c[y];t.update(f,n,1)}function l(h,c,d,p){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<h.length;y++)r(h[y],c[y],p[y]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,p,0,d);let y=0;for(let M=0;M<d;M++)y+=c[M]*p[M];t.update(y,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bd(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==Kt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const k=P===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==_n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==en&&!k)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=y>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:B,maxSamples:A}}function zd(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Gn,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){t=c(d,p,0)},this.setState=function(d,p,f){const y=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||y===null||y.length===0||a&&!m)a?c(null):h();else{const T=a?0:n,E=T*4;let b=u.clippingState||null;l.value=b,b=c(y,p,E,f);for(let B=0;B!==E;++B)b[B]=t[B];u.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,p,f,y){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=l.value,y!==!0||m===null){const u=f+M*4,T=p.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,b=f;E!==M;++E,b+=4)r.copy(d[E]).applyMatrix4(T,o),r.normal.toArray(m,b),m[b+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function Hd(i){let e=new WeakMap;function t(r,o){return o===Pa?r.mapping=yi:o===Da&&(r.mapping=xi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Pa||o===Da)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const h=new Jc(l.height);return h.fromEquirectangularTexture(i,r),e.set(r,h),r.addEventListener("dispose",s),t(h.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class bl extends xl{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const fi=4,co=[.125,.215,.35,.446,.526,.582],qn=20,ha=new bl,ho=new Ve;let ua=null,da=0,fa=0,pa=!1;const Vn=(1+Math.sqrt(5))/2,ui=1/Vn,uo=[new O(-Vn,ui,0),new O(Vn,ui,0),new O(-ui,0,Vn),new O(ui,0,Vn),new O(0,Vn,-ui),new O(0,Vn,ui),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class fo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ua=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=go(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ua,da,fa),this._renderer.xr.enabled=pa,e.scissorTest=!1,vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yi||e.mapping===xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ua=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:$i,format:Kt,colorSpace:Ei,depthBuffer:!1},s=po(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=po(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gd(a)),this._blurMaterial=Vd(a,e,t)}return s}_compileMaterial(e){const t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,ha)}_sceneToCubeUV(e,t,n,s){const o=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,p=c.toneMapping;c.getClearColor(ho),c.toneMapping=pn,c.autoClear=!1;const f=new Ut({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),y=new tt(new St,f);let M=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,M=!0):(f.color.copy(ho),M=!0);for(let u=0;u<6;u++){const T=u%3;T===0?(o.up.set(0,l[u],0),o.lookAt(h[u],0,0)):T===1?(o.up.set(0,0,l[u]),o.lookAt(0,h[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,h[u]));const E=this._cubeSize;vs(s,T*E,u>2?E:0,E,E),c.setRenderTarget(s),M&&c.render(y,o),c.render(e,o)}y.geometry.dispose(),y.material.dispose(),c.toneMapping=p,c.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===yi||e.mapping===xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=go()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mo());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new tt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;vs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,ha)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=uo[(s-a-1)%uo.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new tt(this._lodPlanes[s],h),p=h.uniforms,f=this._sizeLods[n]-1,y=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*qn-1),M=a/y,m=isFinite(a)?1+Math.floor(c*M):qn;m>qn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qn}`);const u=[];let T=0;for(let P=0;P<qn;++P){const k=P/M,w=Math.exp(-k*k/2);u.push(w),P===0?T+=w:P<m&&(T+=2*w)}for(let P=0;P<u.length;P++)u[P]=u[P]/T;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:E}=this;p.dTheta.value=y,p.mipInt.value=E-n;const b=this._sizeLods[s],B=3*b*(s>E-fi?s-E+fi:0),A=4*(this._cubeSize-b);vs(t,B,A,3*b,2*b),l.setRenderTarget(t),l.render(d,ha)}}function Gd(i){const e=[],t=[],n=[];let s=i;const a=i-fi+1+co.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>i-fi?l=co[r-i+fi-1]:r===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,d=1+h,p=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,y=6,M=3,m=2,u=1,T=new Float32Array(M*y*f),E=new Float32Array(m*y*f),b=new Float32Array(u*y*f);for(let A=0;A<f;A++){const P=A%3*2/3-1,k=A>2?0:-1,w=[P,k,0,P+2/3,k,0,P+2/3,k+1,0,P,k,0,P+2/3,k+1,0,P,k+1,0];T.set(w,M*y*A),E.set(p,m*y*A);const v=[A,A,A,A,A,A];b.set(v,u*y*A)}const B=new Ht;B.setAttribute("position",new zt(T,M)),B.setAttribute("uv",new zt(E,m)),B.setAttribute("faceIndex",new zt(b,u)),e.push(B),s>fi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function po(i,e,t){const n=new jn(i,e,t);return n.texture.mapping=Ns,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vd(i,e,t){const n=new Float32Array(qn),s=new O(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:br(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function mo(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:br(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function go(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:br(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function br(){return`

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
	`}function Wd(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Pa||l===Da,c=l===yi||l===xi;if(h||c){let d=e.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new fo(i)),d=h?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return h&&f&&f.height>0||c&&f&&s(f)?(t===null&&(t=new fo(i)),d=h?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function a(o){const l=o.target;l.removeEventListener("dispose",a);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function qd(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Vi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xd(i,e,t,n){const s={},a=new WeakMap;function r(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const y in p.attributes)e.remove(p.attributes[y]);for(const y in p.morphAttributes){const M=p.morphAttributes[y];for(let m=0,u=M.length;m<u;m++)e.remove(M[m])}p.removeEventListener("dispose",r),delete s[p.id];const f=a.get(p);f&&(e.remove(f),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,t.memory.geometries++),p}function l(d){const p=d.attributes;for(const y in p)e.update(p[y],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const y in f){const M=f[y];for(let m=0,u=M.length;m<u;m++)e.update(M[m],i.ARRAY_BUFFER)}}function h(d){const p=[],f=d.index,y=d.attributes.position;let M=0;if(f!==null){const T=f.array;M=f.version;for(let E=0,b=T.length;E<b;E+=3){const B=T[E+0],A=T[E+1],P=T[E+2];p.push(B,A,A,P,P,B)}}else if(y!==void 0){const T=y.array;M=y.version;for(let E=0,b=T.length/3-1;E<b;E+=3){const B=E+0,A=E+1,P=E+2;p.push(B,A,A,P,P,B)}}else return;const m=new(fl(p)?_l:vl)(p,1);m.version=M;const u=a.get(d);u&&e.remove(u),a.set(d,m)}function c(d){const p=a.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&h(d)}else h(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function Yd(i,e,t){let n;function s(p){n=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,f){i.drawElements(n,f,a,p*r),t.update(f,n,1)}function h(p,f,y){y!==0&&(i.drawElementsInstanced(n,f,a,p*r,y),t.update(f,n,y))}function c(p,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,p,0,y);let m=0;for(let u=0;u<y;u++)m+=f[u];t.update(m,n,1)}function d(p,f,y,M){if(y===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)h(p[u]/r,f[u],M[u]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,p,0,M,0,y);let u=0;for(let T=0;T<y;T++)u+=f[T]*M[T];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function $d(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jd(i,e,t){const n=new WeakMap,s=new ct;function a(r,o,l){const h=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let p=n.get(o);if(p===void 0||p.count!==d){let w=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();const f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let E=0;f===!0&&(E=1),y===!0&&(E=2),M===!0&&(E=3);let b=o.attributes.position.count*E,B=1;b>e.maxTextureSize&&(B=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const A=new Float32Array(b*B*4*d),P=new ml(A,b,B,d);P.type=en,P.needsUpdate=!0;const k=E*4;for(let v=0;v<d;v++){const D=m[v],Y=u[v],W=T[v],j=b*B*4*v;for(let Q=0;Q<D.count;Q++){const K=Q*k;f===!0&&(s.fromBufferAttribute(D,Q),A[j+K+0]=s.x,A[j+K+1]=s.y,A[j+K+2]=s.z,A[j+K+3]=0),y===!0&&(s.fromBufferAttribute(Y,Q),A[j+K+4]=s.x,A[j+K+5]=s.y,A[j+K+6]=s.z,A[j+K+7]=0),M===!0&&(s.fromBufferAttribute(W,Q),A[j+K+8]=s.x,A[j+K+9]=s.y,A[j+K+10]=s.z,A[j+K+11]=W.itemSize===4?s.w:1)}}p={count:d,texture:P,size:new Ke(b,B)},n.set(o,p),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let M=0;M<h.length;M++)f+=h[M];const y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function Kd(i,e,t,n){let s=new WeakMap;function a(l){const h=n.render.frame,c=l.geometry,d=e.get(l,c);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function r(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:r}}class wl extends vt{constructor(e,t,n,s,a,r,o,l,h,c=gi){if(c!==gi&&c!==Si)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===gi&&(n=$n),n===void 0&&c===Si&&(n=Mi),super(null,s,a,r,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Nt,this.minFilter=l!==void 0?l:Nt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const El=new vt,vo=new wl(1,1),Tl=new ml,Al=new Fc,Cl=new Ml,_o=[],yo=[],xo=new Float32Array(16),Mo=new Float32Array(9),So=new Float32Array(4);function Ri(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=_o[s];if(a===void 0&&(a=new Float32Array(s),_o[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ks(i,e){let t=yo[e];t===void 0&&(t=new Int32Array(e),yo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zd(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2fv(this.addr,e),pt(t,e)}}function Qd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ft(t,e))return;i.uniform3fv(this.addr,e),pt(t,e)}}function ef(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4fv(this.addr,e),pt(t,e)}}function tf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(ft(t,n))return;So.set(n),i.uniformMatrix2fv(this.addr,!1,So),pt(t,n)}}function nf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(ft(t,n))return;Mo.set(n),i.uniformMatrix3fv(this.addr,!1,Mo),pt(t,n)}}function sf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(ft(t,n))return;xo.set(n),i.uniformMatrix4fv(this.addr,!1,xo),pt(t,n)}}function af(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2iv(this.addr,e),pt(t,e)}}function of(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3iv(this.addr,e),pt(t,e)}}function lf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4iv(this.addr,e),pt(t,e)}}function cf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2uiv(this.addr,e),pt(t,e)}}function uf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3uiv(this.addr,e),pt(t,e)}}function df(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4uiv(this.addr,e),pt(t,e)}}function ff(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(vo.compareFunction=dl,a=vo):a=El,t.setTexture2D(e||a,s)}function pf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Al,s)}function mf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cl,s)}function gf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tl,s)}function vf(i){switch(i){case 5126:return Zd;case 35664:return Jd;case 35665:return Qd;case 35666:return ef;case 35674:return tf;case 35675:return nf;case 35676:return sf;case 5124:case 35670:return af;case 35667:case 35671:return rf;case 35668:case 35672:return of;case 35669:case 35673:return lf;case 5125:return cf;case 36294:return hf;case 36295:return uf;case 36296:return df;case 35678:case 36198:case 36298:case 36306:case 35682:return ff;case 35679:case 36299:case 36307:return pf;case 35680:case 36300:case 36308:case 36293:return mf;case 36289:case 36303:case 36311:case 36292:return gf}}function _f(i,e){i.uniform1fv(this.addr,e)}function yf(i,e){const t=Ri(e,this.size,2);i.uniform2fv(this.addr,t)}function xf(i,e){const t=Ri(e,this.size,3);i.uniform3fv(this.addr,t)}function Mf(i,e){const t=Ri(e,this.size,4);i.uniform4fv(this.addr,t)}function Sf(i,e){const t=Ri(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bf(i,e){const t=Ri(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wf(i,e){const t=Ri(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ef(i,e){i.uniform1iv(this.addr,e)}function Tf(i,e){i.uniform2iv(this.addr,e)}function Af(i,e){i.uniform3iv(this.addr,e)}function Cf(i,e){i.uniform4iv(this.addr,e)}function Rf(i,e){i.uniform1uiv(this.addr,e)}function Pf(i,e){i.uniform2uiv(this.addr,e)}function Df(i,e){i.uniform3uiv(this.addr,e)}function If(i,e){i.uniform4uiv(this.addr,e)}function Lf(i,e,t){const n=this.cache,s=e.length,a=ks(t,s);ft(n,a)||(i.uniform1iv(this.addr,a),pt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||El,a[r])}function Uf(i,e,t){const n=this.cache,s=e.length,a=ks(t,s);ft(n,a)||(i.uniform1iv(this.addr,a),pt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Al,a[r])}function Nf(i,e,t){const n=this.cache,s=e.length,a=ks(t,s);ft(n,a)||(i.uniform1iv(this.addr,a),pt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Cl,a[r])}function Ff(i,e,t){const n=this.cache,s=e.length,a=ks(t,s);ft(n,a)||(i.uniform1iv(this.addr,a),pt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Tl,a[r])}function kf(i){switch(i){case 5126:return _f;case 35664:return yf;case 35665:return xf;case 35666:return Mf;case 35674:return Sf;case 35675:return bf;case 35676:return wf;case 5124:case 35670:return Ef;case 35667:case 35671:return Tf;case 35668:case 35672:return Af;case 35669:case 35673:return Cf;case 5125:return Rf;case 36294:return Pf;case 36295:return Df;case 36296:return If;case 35678:case 36198:case 36298:case 36306:case 35682:return Lf;case 35679:case 36299:case 36307:return Uf;case 35680:case 36300:case 36308:case 36293:return Nf;case 36289:case 36303:case 36311:case 36292:return Ff}}class Of{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vf(t.type)}}class Bf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kf(t.type)}}class zf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const ma=/(\w+)(\])?(\[|\.)?/g;function bo(i,e){i.seq.push(e),i.map[e.id]=e}function Hf(i,e,t){const n=i.name,s=n.length;for(ma.lastIndex=0;;){const a=ma.exec(n),r=ma.lastIndex;let o=a[1];const l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===s){bo(t,h===void 0?new Of(o,i,e):new Bf(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new zf(o),bo(t,d)),t=d}}}class Rs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);Hf(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function wo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Gf=37297;let Vf=0;function Wf(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Eo=new Oe;function qf(i){Ye._getMatrix(Eo,Ye.workingColorSpace,i);const e=`mat3( ${Eo.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function To(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Wf(i.getShaderSource(e),r)}else return s}function Xf(i,e){const t=qf(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yf(i,e){let t;switch(e){case cc:t="Linear";break;case hc:t="Reinhard";break;case uc:t="Cineon";break;case dc:t="ACESFilmic";break;case pc:t="AgX";break;case mc:t="Neutral";break;case fc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _s=new O;function $f(){Ye.getLuminanceCoefficients(_s);const i=_s.x.toFixed(4),e=_s.y.toFixed(4),t=_s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wi).join(`
`)}function Kf(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zf(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Wi(i){return i!==""}function Ao(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Co(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jf=/^[ \t]*#include +<([\w\d./]+)>/gm;function rr(i){return i.replace(Jf,ep)}const Qf=new Map;function ep(i,e){let t=ze[e];if(t===void 0){const n=Qf.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rr(t)}const tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ro(i){return i.replace(tp,np)}function np(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Po(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ip(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===el?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cn&&(e="SHADOWMAP_TYPE_VSM"),e}function sp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yi:case xi:e="ENVMAP_TYPE_CUBE";break;case Ns:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ap(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xi:e="ENVMAP_MODE_REFRACTION";break}return e}function rp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dr:e="ENVMAP_BLENDING_MULTIPLY";break;case oc:e="ENVMAP_BLENDING_MIX";break;case lc:e="ENVMAP_BLENDING_ADD";break}return e}function op(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lp(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=ip(t),h=sp(t),c=ap(t),d=rp(t),p=op(t),f=jf(t),y=Kf(a),M=s.createProgram();let m,u,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Wi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Wi).join(`
`),u.length>0&&(u+=`
`)):(m=[Po(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wi).join(`
`),u=[Po(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?ze.tonemapping_pars_fragment:"",t.toneMapping!==pn?Yf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Xf("linearToOutputTexel",t.outputColorSpace),$f(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wi).join(`
`)),r=rr(r),r=Ao(r,t),r=Co(r,t),o=rr(o),o=Ao(o,t),o=Co(o,t),r=Ro(r),o=Ro(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Gr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const E=T+m+r,b=T+u+o,B=wo(s,s.VERTEX_SHADER,E),A=wo(s,s.FRAGMENT_SHADER,b);s.attachShader(M,B),s.attachShader(M,A),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function P(D){if(i.debug.checkShaderErrors){const Y=s.getProgramInfoLog(M).trim(),W=s.getShaderInfoLog(B).trim(),j=s.getShaderInfoLog(A).trim();let Q=!0,K=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,B,A);else{const se=To(s,B,"vertex"),X=To(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+se+`
`+X)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||j==="")&&(K=!1);K&&(D.diagnostics={runnable:Q,programLog:Y,vertexShader:{log:W,prefix:m},fragmentShader:{log:j,prefix:u}})}s.deleteShader(B),s.deleteShader(A),k=new Rs(s,M),w=Zf(s,M)}let k;this.getUniforms=function(){return k===void 0&&P(this),k};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(M,Gf)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vf++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=B,this.fragmentShader=A,this}let cp=0;class hp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new up(e),t.set(e,n)),n}}class up{constructor(e){this.id=cp++,this.code=e,this.usedTimes=0}}function dp(i,e,t,n,s,a,r){const o=new Mr,l=new hp,h=new Set,c=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,v,D,Y,W){const j=Y.fog,Q=W.geometry,K=w.isMeshStandardMaterial?Y.environment:null,se=(w.isMeshStandardMaterial?t:e).get(w.envMap||K),X=se&&se.mapping===Ns?se.image.height:null,ce=y[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ne=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,he=ne!==void 0?ne.length:0;let Le=0;Q.morphAttributes.position!==void 0&&(Le=1),Q.morphAttributes.normal!==void 0&&(Le=2),Q.morphAttributes.color!==void 0&&(Le=3);let He,R,z,ee;if(ce){const Qe=Qt[ce];He=Qe.vertexShader,R=Qe.fragmentShader}else He=w.vertexShader,R=w.fragmentShader,l.update(w),z=l.getVertexShaderID(w),ee=l.getFragmentShaderID(w);const ae=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ve=W.isInstancedMesh===!0,Re=W.isBatchedMesh===!0,Xe=!!w.map,Ee=!!w.matcap,Ge=!!se,L=!!w.aoMap,$e=!!w.lightMap,Ae=!!w.bumpMap,Ne=!!w.normalMap,_e=!!w.displacementMap,_=!!w.emissiveMap,C=!!w.metalnessMap,x=!!w.roughnessMap,g=w.anisotropy>0,I=w.clearcoat>0,q=w.dispersion>0,Z=w.iridescence>0,H=w.sheen>0,ie=w.transmission>0,oe=g&&!!w.anisotropyMap,ue=I&&!!w.clearcoatMap,Pe=I&&!!w.clearcoatNormalMap,te=I&&!!w.clearcoatRoughnessMap,ye=Z&&!!w.iridescenceMap,Ce=Z&&!!w.iridescenceThicknessMap,De=H&&!!w.sheenColorMap,xe=H&&!!w.sheenRoughnessMap,We=!!w.specularMap,Be=!!w.specularColorMap,it=!!w.specularIntensityMap,U=ie&&!!w.transmissionMap,fe=ie&&!!w.thicknessMap,$=!!w.gradientMap,J=!!w.alphaMap,ge=w.alphaTest>0,pe=!!w.alphaHash,Fe=!!w.extensions;let lt=pn;w.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(lt=i.toneMapping);const _t={shaderID:ce,shaderType:w.type,shaderName:w.name,vertexShader:He,fragmentShader:R,defines:w.defines,customVertexShaderID:z,customFragmentShaderID:ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Re,batchingColor:Re&&W._colorsTexture!==null,instancing:ve,instancingColor:ve&&W.instanceColor!==null,instancingMorph:ve&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ei,alphaToCoverage:!!w.alphaToCoverage,map:Xe,matcap:Ee,envMap:Ge,envMapMode:Ge&&se.mapping,envMapCubeUVHeight:X,aoMap:L,lightMap:$e,bumpMap:Ae,normalMap:Ne,displacementMap:p&&_e,emissiveMap:_,normalMapObjectSpace:Ne&&w.normalMapType===yc,normalMapTangentSpace:Ne&&w.normalMapType===ul,metalnessMap:C,roughnessMap:x,anisotropy:g,anisotropyMap:oe,clearcoat:I,clearcoatMap:ue,clearcoatNormalMap:Pe,clearcoatRoughnessMap:te,dispersion:q,iridescence:Z,iridescenceMap:ye,iridescenceThicknessMap:Ce,sheen:H,sheenColorMap:De,sheenRoughnessMap:xe,specularMap:We,specularColorMap:Be,specularIntensityMap:it,transmission:ie,transmissionMap:U,thicknessMap:fe,gradientMap:$,opaque:w.transparent===!1&&w.blending===mi&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:ge,alphaHash:pe,combine:w.combine,mapUv:Xe&&M(w.map.channel),aoMapUv:L&&M(w.aoMap.channel),lightMapUv:$e&&M(w.lightMap.channel),bumpMapUv:Ae&&M(w.bumpMap.channel),normalMapUv:Ne&&M(w.normalMap.channel),displacementMapUv:_e&&M(w.displacementMap.channel),emissiveMapUv:_&&M(w.emissiveMap.channel),metalnessMapUv:C&&M(w.metalnessMap.channel),roughnessMapUv:x&&M(w.roughnessMap.channel),anisotropyMapUv:oe&&M(w.anisotropyMap.channel),clearcoatMapUv:ue&&M(w.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&M(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&M(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&M(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&M(w.iridescenceThicknessMap.channel),sheenColorMapUv:De&&M(w.sheenColorMap.channel),sheenRoughnessMapUv:xe&&M(w.sheenRoughnessMap.channel),specularMapUv:We&&M(w.specularMap.channel),specularColorMapUv:Be&&M(w.specularColorMap.channel),specularIntensityMapUv:it&&M(w.specularIntensityMap.channel),transmissionMapUv:U&&M(w.transmissionMap.channel),thicknessMapUv:fe&&M(w.thicknessMap.channel),alphaMapUv:J&&M(w.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ne||g),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Q.attributes.uv&&(Xe||J),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:re,skinning:W.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Le,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Xe&&w.map.isVideoTexture===!0&&Ye.getTransfer(w.map.colorSpace)===et,decodeVideoTextureEmissive:_&&w.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(w.emissiveMap.colorSpace)===et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===un,flipSided:w.side===Rt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Fe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&w.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _t.vertexUv1s=h.has(1),_t.vertexUv2s=h.has(2),_t.vertexUv3s=h.has(3),h.clear(),_t}function u(w){const v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)v.push(D),v.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(T(v,w),E(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function T(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function E(w,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),w.push(o.mask)}function b(w){const v=y[w.type];let D;if(v){const Y=Qt[v];D=$c.clone(Y.uniforms)}else D=w.uniforms;return D}function B(w,v){let D;for(let Y=0,W=c.length;Y<W;Y++){const j=c[Y];if(j.cacheKey===v){D=j,++D.usedTimes;break}}return D===void 0&&(D=new lp(i,v,w,a),c.push(D)),D}function A(w){if(--w.usedTimes===0){const v=c.indexOf(w);c[v]=c[c.length-1],c.pop(),w.destroy()}}function P(w){l.remove(w)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:b,acquireProgram:B,releaseProgram:A,releaseShaderCache:P,programs:c,dispose:k}}function fp(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function pp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Do(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Io(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d,p,f,y,M,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:y,renderOrder:d.renderOrder,z:M,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=y,u.renderOrder=d.renderOrder,u.z=M,u.group=m),e++,u}function o(d,p,f,y,M,m){const u=r(d,p,f,y,M,m);f.transmission>0?n.push(u):f.transparent===!0?s.push(u):t.push(u)}function l(d,p,f,y,M,m){const u=r(d,p,f,y,M,m);f.transmission>0?n.unshift(u):f.transparent===!0?s.unshift(u):t.unshift(u)}function h(d,p){t.length>1&&t.sort(d||pp),n.length>1&&n.sort(p||Do),s.length>1&&s.sort(p||Do)}function c(){for(let d=e,p=i.length;d<p;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:c,sort:h}}function mp(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Io,i.set(n,[r])):s>=a.length?(r=new Io,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function gp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ve};break;case"SpotLight":t={position:new O,direction:new O,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function vp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let _p=0;function yp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xp(i){const e=new gp,t=vp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new O);const s=new O,a=new nt,r=new nt;function o(h){let c=0,d=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,y=0,M=0,m=0,u=0,T=0,E=0,b=0,B=0,A=0,P=0;h.sort(yp);for(let w=0,v=h.length;w<v;w++){const D=h[w],Y=D.color,W=D.intensity,j=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=Y.r*W,d+=Y.g*W,p+=Y.b*W;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],W);P++}else if(D.isDirectionalLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const se=D.shadow,X=t.get(D);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=Q,n.directionalShadowMatrix[f]=D.shadow.matrix,T++}n.directional[f]=K,f++}else if(D.isSpotLight){const K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(Y).multiplyScalar(W),K.distance=j,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[M]=K;const se=D.shadow;if(D.map&&(n.spotLightMap[B]=D.map,B++,se.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[M]=se.matrix,D.castShadow){const X=t.get(D);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=Q,b++}M++}else if(D.isRectAreaLight){const K=e.get(D);K.color.copy(Y).multiplyScalar(W),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=K,m++}else if(D.isPointLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){const se=D.shadow,X=t.get(D);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,X.shadowCameraNear=se.camera.near,X.shadowCameraFar=se.camera.far,n.pointShadow[y]=X,n.pointShadowMap[y]=Q,n.pointShadowMatrix[y]=D.shadow.matrix,E++}n.point[y]=K,y++}else if(D.isHemisphereLight){const K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(W),K.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[u]=K,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=p;const k=n.hash;(k.directionalLength!==f||k.pointLength!==y||k.spotLength!==M||k.rectAreaLength!==m||k.hemiLength!==u||k.numDirectionalShadows!==T||k.numPointShadows!==E||k.numSpotShadows!==b||k.numSpotMaps!==B||k.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=m,n.point.length=y,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=b+B-A,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,k.directionalLength=f,k.pointLength=y,k.spotLength=M,k.rectAreaLength=m,k.hemiLength=u,k.numDirectionalShadows=T,k.numPointShadows=E,k.numSpotShadows=b,k.numSpotMaps=B,k.numLightProbes=P,n.version=_p++)}function l(h,c){let d=0,p=0,f=0,y=0,M=0;const m=c.matrixWorldInverse;for(let u=0,T=h.length;u<T;u++){const E=h[u];if(E.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(E.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(E.isRectAreaLight){const b=n.rectArea[y];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),r.identity(),a.copy(E.matrixWorld),a.premultiply(m),r.extractRotation(a),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),y++}else if(E.isPointLight){const b=n.point[p];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){const b=n.hemi[M];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(m),M++}}}return{setup:o,setupView:l,state:n}}function Lo(i){const e=new xp(i),t=[],n=[];function s(c){h.camera=c,t.length=0,n.length=0}function a(c){t.push(c)}function r(c){n.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Mp(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Lo(i),e.set(s,[o])):a>=r.length?(o=new Lo(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Sp extends Ci{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bp extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ep=`uniform sampler2D shadow_pass;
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
}`;function Tp(i,e,t){let n=new Sr;const s=new Ke,a=new Ke,r=new ct,o=new Sp({depthPacking:_c}),l=new bp,h={},c=t.maxTextureSize,d={[vn]:Rt,[Rt]:vn,[un]:un},p=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:wp,fragmentShader:Ep}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const y=new Ht;y.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new tt(y,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let u=this.type;this.render=function(A,P,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Cn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const W=u!==cn&&this.type===cn,j=u===cn&&this.type!==cn;for(let Q=0,K=A.length;Q<K;Q++){const se=A[Q],X=se.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ce=X.getFrameExtents();if(s.multiply(ce),a.copy(X.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(a.x=Math.floor(c/ce.x),s.x=a.x*ce.x,X.mapSize.x=a.x),s.y>c&&(a.y=Math.floor(c/ce.y),s.y=a.y*ce.y,X.mapSize.y=a.y)),X.map===null||W===!0||j===!0){const he=this.type!==cn?{minFilter:Nt,magFilter:Nt}:{};X.map!==null&&X.map.dispose(),X.map=new jn(s.x,s.y,he),X.map.texture.name=se.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const ne=X.getViewportCount();for(let he=0;he<ne;he++){const Le=X.getViewport(he);r.set(a.x*Le.x,a.y*Le.y,a.x*Le.z,a.y*Le.w),Y.viewport(r),X.updateMatrices(se,he),n=X.getFrustum(),b(P,k,X.camera,se,this.type)}X.isPointLightShadow!==!0&&this.type===cn&&T(X,k),X.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(w,v,D)};function T(A,P){const k=e.update(M);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new jn(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,k,p,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,k,f,M,null)}function E(A,P,k,w){let v=null;const D=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)v=D;else if(v=k.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const Y=v.uuid,W=P.uuid;let j=h[Y];j===void 0&&(j={},h[Y]=j);let Q=j[W];Q===void 0&&(Q=v.clone(),j[W]=Q,P.addEventListener("dispose",B)),v=Q}if(v.visible=P.visible,v.wireframe=P.wireframe,w===cn?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:d[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,k.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const Y=i.properties.get(v);Y.light=k}return v}function b(A,P,k,w,v){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===cn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);const W=e.update(A),j=A.material;if(Array.isArray(j)){const Q=W.groups;for(let K=0,se=Q.length;K<se;K++){const X=Q[K],ce=j[X.materialIndex];if(ce&&ce.visible){const ne=E(A,ce,w,v);A.onBeforeShadow(i,A,P,k,W,ne,X),i.renderBufferDirect(k,null,W,ne,A,X),A.onAfterShadow(i,A,P,k,W,ne,X)}}}else if(j.visible){const Q=E(A,j,w,v);A.onBeforeShadow(i,A,P,k,W,Q,null),i.renderBufferDirect(k,null,W,Q,A,null),A.onAfterShadow(i,A,P,k,W,Q,null)}}const Y=A.children;for(let W=0,j=Y.length;W<j;W++)b(Y[W],P,k,w,v)}function B(A){A.target.removeEventListener("dispose",B);for(const k in h){const w=h[k],v=A.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}const Ap={[ba]:wa,[Ea]:Ca,[Ta]:Ra,[_i]:Aa,[wa]:ba,[Ca]:Ea,[Ra]:Ta,[Aa]:_i};function Cp(i,e){function t(){let U=!1;const fe=new ct;let $=null;const J=new ct(0,0,0,0);return{setMask:function(ge){$!==ge&&!U&&(i.colorMask(ge,ge,ge,ge),$=ge)},setLocked:function(ge){U=ge},setClear:function(ge,pe,Fe,lt,_t){_t===!0&&(ge*=lt,pe*=lt,Fe*=lt),fe.set(ge,pe,Fe,lt),J.equals(fe)===!1&&(i.clearColor(ge,pe,Fe,lt),J.copy(fe))},reset:function(){U=!1,$=null,J.set(-1,0,0,0)}}}function n(){let U=!1,fe=!1,$=null,J=null,ge=null;return{setReversed:function(pe){if(fe!==pe){const Fe=e.get("EXT_clip_control");fe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);const lt=ge;ge=null,this.setClear(lt)}fe=pe},getReversed:function(){return fe},setTest:function(pe){pe?ae(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(pe){$!==pe&&!U&&(i.depthMask(pe),$=pe)},setFunc:function(pe){if(fe&&(pe=Ap[pe]),J!==pe){switch(pe){case ba:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case _i:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=pe}},setLocked:function(pe){U=pe},setClear:function(pe){ge!==pe&&(fe&&(pe=1-pe),i.clearDepth(pe),ge=pe)},reset:function(){U=!1,$=null,J=null,ge=null,fe=!1}}}function s(){let U=!1,fe=null,$=null,J=null,ge=null,pe=null,Fe=null,lt=null,_t=null;return{setTest:function(Qe){U||(Qe?ae(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Qe){fe!==Qe&&!U&&(i.stencilMask(Qe),fe=Qe)},setFunc:function(Qe,Gt,tn){($!==Qe||J!==Gt||ge!==tn)&&(i.stencilFunc(Qe,Gt,tn),$=Qe,J=Gt,ge=tn)},setOp:function(Qe,Gt,tn){(pe!==Qe||Fe!==Gt||lt!==tn)&&(i.stencilOp(Qe,Gt,tn),pe=Qe,Fe=Gt,lt=tn)},setLocked:function(Qe){U=Qe},setClear:function(Qe){_t!==Qe&&(i.clearStencil(Qe),_t=Qe)},reset:function(){U=!1,fe=null,$=null,J=null,ge=null,pe=null,Fe=null,lt=null,_t=null}}}const a=new t,r=new n,o=new s,l=new WeakMap,h=new WeakMap;let c={},d={},p=new WeakMap,f=[],y=null,M=!1,m=null,u=null,T=null,E=null,b=null,B=null,A=null,P=new Ve(0,0,0),k=0,w=!1,v=null,D=null,Y=null,W=null,j=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,se=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),K=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),K=se>=2);let ce=null,ne={};const he=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),He=new ct().fromArray(he),R=new ct().fromArray(Le);function z(U,fe,$,J){const ge=new Uint8Array(4),pe=i.createTexture();i.bindTexture(U,pe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<$;Fe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(fe+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return pe}const ee={};ee[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),r.setFunc(_i),Ae(!1),Ne(Fr),ae(i.CULL_FACE),L(Cn);function ae(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function re(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function ve(U,fe){return d[U]!==fe?(i.bindFramebuffer(U,fe),d[U]=fe,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=fe),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Re(U,fe){let $=f,J=!1;if(U){$=p.get(fe),$===void 0&&($=[],p.set(fe,$));const ge=U.textures;if($.length!==ge.length||$[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Fe=ge.length;pe<Fe;pe++)$[pe]=i.COLOR_ATTACHMENT0+pe;$.length=ge.length,J=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,J=!0);J&&i.drawBuffers($)}function Xe(U){return y!==U?(i.useProgram(U),y=U,!0):!1}const Ee={[Wn]:i.FUNC_ADD,[Wl]:i.FUNC_SUBTRACT,[ql]:i.FUNC_REVERSE_SUBTRACT};Ee[Xl]=i.MIN,Ee[Yl]=i.MAX;const Ge={[$l]:i.ZERO,[jl]:i.ONE,[Kl]:i.SRC_COLOR,[Ma]:i.SRC_ALPHA,[nc]:i.SRC_ALPHA_SATURATE,[ec]:i.DST_COLOR,[Jl]:i.DST_ALPHA,[Zl]:i.ONE_MINUS_SRC_COLOR,[Sa]:i.ONE_MINUS_SRC_ALPHA,[tc]:i.ONE_MINUS_DST_COLOR,[Ql]:i.ONE_MINUS_DST_ALPHA,[ic]:i.CONSTANT_COLOR,[sc]:i.ONE_MINUS_CONSTANT_COLOR,[ac]:i.CONSTANT_ALPHA,[rc]:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,fe,$,J,ge,pe,Fe,lt,_t,Qe){if(U===Cn){M===!0&&(re(i.BLEND),M=!1);return}if(M===!1&&(ae(i.BLEND),M=!0),U!==Vl){if(U!==m||Qe!==w){if((u!==Wn||b!==Wn)&&(i.blendEquation(i.FUNC_ADD),u=Wn,b=Wn),Qe)switch(U){case mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFunc(i.ONE,i.ONE);break;case Or:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Br:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Or:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Br:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,E=null,B=null,A=null,P.set(0,0,0),k=0,m=U,w=Qe}return}ge=ge||fe,pe=pe||$,Fe=Fe||J,(fe!==u||ge!==b)&&(i.blendEquationSeparate(Ee[fe],Ee[ge]),u=fe,b=ge),($!==T||J!==E||pe!==B||Fe!==A)&&(i.blendFuncSeparate(Ge[$],Ge[J],Ge[pe],Ge[Fe]),T=$,E=J,B=pe,A=Fe),(lt.equals(P)===!1||_t!==k)&&(i.blendColor(lt.r,lt.g,lt.b,_t),P.copy(lt),k=_t),m=U,w=!1}function $e(U,fe){U.side===un?re(i.CULL_FACE):ae(i.CULL_FACE);let $=U.side===Rt;fe&&($=!$),Ae($),U.blending===mi&&U.transparent===!1?L(Cn):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function Ne(U){U!==zl?(ae(i.CULL_FACE),U!==D&&(U===Fr?i.cullFace(i.BACK):U===Hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),D=U}function _e(U){U!==Y&&(K&&i.lineWidth(U),Y=U)}function _(U,fe,$){U?(ae(i.POLYGON_OFFSET_FILL),(W!==fe||j!==$)&&(i.polygonOffset(fe,$),W=fe,j=$)):re(i.POLYGON_OFFSET_FILL)}function C(U){U?ae(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function x(U){U===void 0&&(U=i.TEXTURE0+Q-1),ce!==U&&(i.activeTexture(U),ce=U)}function g(U,fe,$){$===void 0&&(ce===null?$=i.TEXTURE0+Q-1:$=ce);let J=ne[$];J===void 0&&(J={type:void 0,texture:void 0},ne[$]=J),(J.type!==U||J.texture!==fe)&&(ce!==$&&(i.activeTexture($),ce=$),i.bindTexture(U,fe||ee[U]),J.type=U,J.texture=fe)}function I(){const U=ne[ce];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(U){He.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),He.copy(U))}function xe(U){R.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),R.copy(U))}function We(U,fe){let $=h.get(fe);$===void 0&&($=new WeakMap,h.set(fe,$));let J=$.get(U);J===void 0&&(J=i.getUniformBlockIndex(fe,U.name),$.set(U,J))}function Be(U,fe){const J=h.get(fe).get(U);l.get(fe)!==J&&(i.uniformBlockBinding(fe,J,U.__bindingPointIndex),l.set(fe,J))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ce=null,ne={},d={},p=new WeakMap,f=[],y=null,M=!1,m=null,u=null,T=null,E=null,b=null,B=null,A=null,P=new Ve(0,0,0),k=0,w=!1,v=null,D=null,Y=null,W=null,j=null,He.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ae,disable:re,bindFramebuffer:ve,drawBuffers:Re,useProgram:Xe,setBlending:L,setMaterial:$e,setFlipSided:Ae,setCullFace:Ne,setLineWidth:_e,setPolygonOffset:_,setScissorTest:C,activeTexture:x,bindTexture:g,unbindTexture:I,compressedTexImage2D:q,compressedTexImage3D:Z,texImage2D:ye,texImage3D:Ce,updateUBOMapping:We,uniformBlockBinding:Be,texStorage2D:Pe,texStorage3D:te,texSubImage2D:H,texSubImage3D:ie,compressedTexSubImage2D:oe,compressedTexSubImage3D:ue,scissor:De,viewport:xe,reset:it}}function Uo(i,e,t,n){const s=Rp(n);switch(t){case al:return i*e;case ol:return i*e;case ll:return i*e*2;case gr:return i*e/s.components*s.byteLength;case vr:return i*e/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case _r:return i*e*2/s.components*s.byteLength;case rl:return i*e*3/s.components*s.byteLength;case Kt:return i*e*4/s.components*s.byteLength;case yr:return i*e*4/s.components*s.byteLength;case ws:case Es:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ts:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Fa:return Math.max(i,16)*Math.max(e,8)/4;case La:case Na:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cs:case er:case tr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case nr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ir:case sr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rp(i){switch(i){case _n:case nl:return{byteLength:1,components:1};case Yi:case il:case $i:return{byteLength:2,components:1};case pr:case mr:return{byteLength:2,components:4};case $n:case fr:case en:return{byteLength:4,components:1};case sl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Pp(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ke,c=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(x,g){return f?new OffscreenCanvas(x,g):Is("canvas")}function M(x,g,I){let q=1;const Z=C(x);if((Z.width>I||Z.height>I)&&(q=I/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){const H=Math.floor(q*Z.width),ie=Math.floor(q*Z.height);d===void 0&&(d=y(H,ie));const oe=g?y(H,ie):d;return oe.width=H,oe.height=ie,oe.getContext("2d").drawImage(x,0,0,H,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+H+"x"+ie+")."),oe}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),x;return x}function m(x){return x.generateMipmaps}function u(x){i.generateMipmap(x)}function T(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(x,g,I,q,Z=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let H=g;if(g===i.RED&&(I===i.FLOAT&&(H=i.R32F),I===i.HALF_FLOAT&&(H=i.R16F),I===i.UNSIGNED_BYTE&&(H=i.R8)),g===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(H=i.R8UI),I===i.UNSIGNED_SHORT&&(H=i.R16UI),I===i.UNSIGNED_INT&&(H=i.R32UI),I===i.BYTE&&(H=i.R8I),I===i.SHORT&&(H=i.R16I),I===i.INT&&(H=i.R32I)),g===i.RG&&(I===i.FLOAT&&(H=i.RG32F),I===i.HALF_FLOAT&&(H=i.RG16F),I===i.UNSIGNED_BYTE&&(H=i.RG8)),g===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(H=i.RG8UI),I===i.UNSIGNED_SHORT&&(H=i.RG16UI),I===i.UNSIGNED_INT&&(H=i.RG32UI),I===i.BYTE&&(H=i.RG8I),I===i.SHORT&&(H=i.RG16I),I===i.INT&&(H=i.RG32I)),g===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(H=i.RGB8UI),I===i.UNSIGNED_SHORT&&(H=i.RGB16UI),I===i.UNSIGNED_INT&&(H=i.RGB32UI),I===i.BYTE&&(H=i.RGB8I),I===i.SHORT&&(H=i.RGB16I),I===i.INT&&(H=i.RGB32I)),g===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),I===i.UNSIGNED_INT&&(H=i.RGBA32UI),I===i.BYTE&&(H=i.RGBA8I),I===i.SHORT&&(H=i.RGBA16I),I===i.INT&&(H=i.RGBA32I)),g===i.RGB&&I===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),g===i.RGBA){const ie=Z?Fs:Ye.getTransfer(q);I===i.FLOAT&&(H=i.RGBA32F),I===i.HALF_FLOAT&&(H=i.RGBA16F),I===i.UNSIGNED_BYTE&&(H=ie===et?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function b(x,g){let I;return x?g===null||g===$n||g===Mi?I=i.DEPTH24_STENCIL8:g===en?I=i.DEPTH32F_STENCIL8:g===Yi&&(I=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===$n||g===Mi?I=i.DEPTH_COMPONENT24:g===en?I=i.DEPTH_COMPONENT32F:g===Yi&&(I=i.DEPTH_COMPONENT16),I}function B(x,g){return m(x)===!0||x.isFramebufferTexture&&x.minFilter!==Nt&&x.minFilter!==bt?Math.log2(Math.max(g.width,g.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?g.mipmaps.length:1}function A(x){const g=x.target;g.removeEventListener("dispose",A),k(g),g.isVideoTexture&&c.delete(g)}function P(x){const g=x.target;g.removeEventListener("dispose",P),v(g)}function k(x){const g=n.get(x);if(g.__webglInit===void 0)return;const I=x.source,q=p.get(I);if(q){const Z=q[g.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(x),Object.keys(q).length===0&&p.delete(I)}n.remove(x)}function w(x){const g=n.get(x);i.deleteTexture(g.__webglTexture);const I=x.source,q=p.get(I);delete q[g.__cacheKey],r.memory.textures--}function v(x){const g=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(g.__webglFramebuffer[q]))for(let Z=0;Z<g.__webglFramebuffer[q].length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[q][Z]);else i.deleteFramebuffer(g.__webglFramebuffer[q]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[q])}else{if(Array.isArray(g.__webglFramebuffer))for(let q=0;q<g.__webglFramebuffer.length;q++)i.deleteFramebuffer(g.__webglFramebuffer[q]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let q=0;q<g.__webglColorRenderbuffer.length;q++)g.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[q]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const I=x.textures;for(let q=0,Z=I.length;q<Z;q++){const H=n.get(I[q]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),r.memory.textures--),n.remove(I[q])}n.remove(x)}let D=0;function Y(){D=0}function W(){const x=D;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),D+=1,x}function j(x){const g=[];return g.push(x.wrapS),g.push(x.wrapT),g.push(x.wrapR||0),g.push(x.magFilter),g.push(x.minFilter),g.push(x.anisotropy),g.push(x.internalFormat),g.push(x.format),g.push(x.type),g.push(x.generateMipmaps),g.push(x.premultiplyAlpha),g.push(x.flipY),g.push(x.unpackAlignment),g.push(x.colorSpace),g.join()}function Q(x,g){const I=n.get(x);if(x.isVideoTexture&&_e(x),x.isRenderTargetTexture===!1&&x.version>0&&I.__version!==x.version){const q=x.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(I,x,g);return}}t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+g)}function K(x,g){const I=n.get(x);if(x.version>0&&I.__version!==x.version){R(I,x,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+g)}function se(x,g){const I=n.get(x);if(x.version>0&&I.__version!==x.version){R(I,x,g);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+g)}function X(x,g){const I=n.get(x);if(x.version>0&&I.__version!==x.version){z(I,x,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+g)}const ce={[Xi]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},ne={[Nt]:i.NEAREST,[gc]:i.NEAREST_MIPMAP_NEAREST,[Ji]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[Hs]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},he={[xc]:i.NEVER,[Tc]:i.ALWAYS,[Mc]:i.LESS,[dl]:i.LEQUAL,[Sc]:i.EQUAL,[Ec]:i.GEQUAL,[bc]:i.GREATER,[wc]:i.NOTEQUAL};function Le(x,g){if(g.type===en&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===bt||g.magFilter===Hs||g.magFilter===Ji||g.magFilter===Yn||g.minFilter===bt||g.minFilter===Hs||g.minFilter===Ji||g.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,ce[g.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,ce[g.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,ce[g.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,ne[g.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,ne[g.minFilter]),g.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,he[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Nt||g.minFilter!==Ji&&g.minFilter!==Yn||g.type===en&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(x,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function He(x,g){let I=!1;x.__webglInit===void 0&&(x.__webglInit=!0,g.addEventListener("dispose",A));const q=g.source;let Z=p.get(q);Z===void 0&&(Z={},p.set(q,Z));const H=j(g);if(H!==x.__cacheKey){Z[H]===void 0&&(Z[H]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,I=!0),Z[H].usedTimes++;const ie=Z[x.__cacheKey];ie!==void 0&&(Z[x.__cacheKey].usedTimes--,ie.usedTimes===0&&w(g)),x.__cacheKey=H,x.__webglTexture=Z[H].texture}return I}function R(x,g,I){let q=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(q=i.TEXTURE_3D);const Z=He(x,g),H=g.source;t.bindTexture(q,x.__webglTexture,i.TEXTURE0+I);const ie=n.get(H);if(H.version!==ie.__version||Z===!0){t.activeTexture(i.TEXTURE0+I);const oe=Ye.getPrimaries(Ye.workingColorSpace),ue=g.colorSpace===An?null:Ye.getPrimaries(g.colorSpace),Pe=g.colorSpace===An||oe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let te=M(g.image,!1,s.maxTextureSize);te=_(g,te);const ye=a.convert(g.format,g.colorSpace),Ce=a.convert(g.type);let De=E(g.internalFormat,ye,Ce,g.colorSpace,g.isVideoTexture);Le(q,g);let xe;const We=g.mipmaps,Be=g.isVideoTexture!==!0,it=ie.__version===void 0||Z===!0,U=H.dataReady,fe=B(g,te);if(g.isDepthTexture)De=b(g.format===Si,g.type),it&&(Be?t.texStorage2D(i.TEXTURE_2D,1,De,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,De,te.width,te.height,0,ye,Ce,null));else if(g.isDataTexture)if(We.length>0){Be&&it&&t.texStorage2D(i.TEXTURE_2D,fe,De,We[0].width,We[0].height);for(let $=0,J=We.length;$<J;$++)xe=We[$],Be?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,xe.width,xe.height,ye,Ce,xe.data):t.texImage2D(i.TEXTURE_2D,$,De,xe.width,xe.height,0,ye,Ce,xe.data);g.generateMipmaps=!1}else Be?(it&&t.texStorage2D(i.TEXTURE_2D,fe,De,te.width,te.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,ye,Ce,te.data)):t.texImage2D(i.TEXTURE_2D,0,De,te.width,te.height,0,ye,Ce,te.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Be&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,De,We[0].width,We[0].height,te.depth);for(let $=0,J=We.length;$<J;$++)if(xe=We[$],g.format!==Kt)if(ye!==null)if(Be){if(U)if(g.layerUpdates.size>0){const ge=Uo(xe.width,xe.height,g.format,g.type);for(const pe of g.layerUpdates){const Fe=xe.data.subarray(pe*ge/xe.data.BYTES_PER_ELEMENT,(pe+1)*ge/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,pe,xe.width,xe.height,1,ye,Fe)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,xe.width,xe.height,te.depth,ye,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,De,xe.width,xe.height,te.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,xe.width,xe.height,te.depth,ye,Ce,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,De,xe.width,xe.height,te.depth,0,ye,Ce,xe.data)}else{Be&&it&&t.texStorage2D(i.TEXTURE_2D,fe,De,We[0].width,We[0].height);for(let $=0,J=We.length;$<J;$++)xe=We[$],g.format!==Kt?ye!==null?Be?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,xe.width,xe.height,ye,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,$,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,xe.width,xe.height,ye,Ce,xe.data):t.texImage2D(i.TEXTURE_2D,$,De,xe.width,xe.height,0,ye,Ce,xe.data)}else if(g.isDataArrayTexture)if(Be){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,De,te.width,te.height,te.depth),U)if(g.layerUpdates.size>0){const $=Uo(te.width,te.height,g.format,g.type);for(const J of g.layerUpdates){const ge=te.data.subarray(J*$/te.data.BYTES_PER_ELEMENT,(J+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,ye,Ce,ge)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,Ce,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,te.width,te.height,te.depth,0,ye,Ce,te.data);else if(g.isData3DTexture)Be?(it&&t.texStorage3D(i.TEXTURE_3D,fe,De,te.width,te.height,te.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,Ce,te.data)):t.texImage3D(i.TEXTURE_3D,0,De,te.width,te.height,te.depth,0,ye,Ce,te.data);else if(g.isFramebufferTexture){if(it)if(Be)t.texStorage2D(i.TEXTURE_2D,fe,De,te.width,te.height);else{let $=te.width,J=te.height;for(let ge=0;ge<fe;ge++)t.texImage2D(i.TEXTURE_2D,ge,De,$,J,0,ye,Ce,null),$>>=1,J>>=1}}else if(We.length>0){if(Be&&it){const $=C(We[0]);t.texStorage2D(i.TEXTURE_2D,fe,De,$.width,$.height)}for(let $=0,J=We.length;$<J;$++)xe=We[$],Be?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ye,Ce,xe):t.texImage2D(i.TEXTURE_2D,$,De,ye,Ce,xe);g.generateMipmaps=!1}else if(Be){if(it){const $=C(te);t.texStorage2D(i.TEXTURE_2D,fe,De,$.width,$.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ce,te)}else t.texImage2D(i.TEXTURE_2D,0,De,ye,Ce,te);m(g)&&u(q),ie.__version=H.version,g.onUpdate&&g.onUpdate(g)}x.__version=g.version}function z(x,g,I){if(g.image.length!==6)return;const q=He(x,g),Z=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+I);const H=n.get(Z);if(Z.version!==H.__version||q===!0){t.activeTexture(i.TEXTURE0+I);const ie=Ye.getPrimaries(Ye.workingColorSpace),oe=g.colorSpace===An?null:Ye.getPrimaries(g.colorSpace),ue=g.colorSpace===An||ie===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const Pe=g.isCompressedTexture||g.image[0].isCompressedTexture,te=g.image[0]&&g.image[0].isDataTexture,ye=[];for(let J=0;J<6;J++)!Pe&&!te?ye[J]=M(g.image[J],!0,s.maxCubemapSize):ye[J]=te?g.image[J].image:g.image[J],ye[J]=_(g,ye[J]);const Ce=ye[0],De=a.convert(g.format,g.colorSpace),xe=a.convert(g.type),We=E(g.internalFormat,De,xe,g.colorSpace),Be=g.isVideoTexture!==!0,it=H.__version===void 0||q===!0,U=Z.dataReady;let fe=B(g,Ce);Le(i.TEXTURE_CUBE_MAP,g);let $;if(Pe){Be&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,We,Ce.width,Ce.height);for(let J=0;J<6;J++){$=ye[J].mipmaps;for(let ge=0;ge<$.length;ge++){const pe=$[ge];g.format!==Kt?De!==null?Be?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,pe.width,pe.height,De,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,We,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,pe.width,pe.height,De,xe,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,We,pe.width,pe.height,0,De,xe,pe.data)}}}else{if($=g.mipmaps,Be&&it){$.length>0&&fe++;const J=C(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,We,J.width,J.height)}for(let J=0;J<6;J++)if(te){Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ye[J].width,ye[J].height,De,xe,ye[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,ye[J].width,ye[J].height,0,De,xe,ye[J].data);for(let ge=0;ge<$.length;ge++){const Fe=$[ge].image[J].image;Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Fe.width,Fe.height,De,xe,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,We,Fe.width,Fe.height,0,De,xe,Fe.data)}}else{Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,De,xe,ye[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,De,xe,ye[J]);for(let ge=0;ge<$.length;ge++){const pe=$[ge];Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,De,xe,pe.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,We,De,xe,pe.image[J])}}}m(g)&&u(i.TEXTURE_CUBE_MAP),H.__version=Z.version,g.onUpdate&&g.onUpdate(g)}x.__version=g.version}function ee(x,g,I,q,Z,H){const ie=a.convert(I.format,I.colorSpace),oe=a.convert(I.type),ue=E(I.internalFormat,ie,oe,I.colorSpace),Pe=n.get(g),te=n.get(I);if(te.__renderTarget=g,!Pe.__hasExternalTextures){const ye=Math.max(1,g.width>>H),Ce=Math.max(1,g.height>>H);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,H,ue,ye,Ce,g.depth,0,ie,oe,null):t.texImage2D(Z,H,ue,ye,Ce,0,ie,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,x),Ne(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Z,te.__webglTexture,0,Ae(g)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Z,te.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(x,g,I){if(i.bindRenderbuffer(i.RENDERBUFFER,x),g.depthBuffer){const q=g.depthTexture,Z=q&&q.isDepthTexture?q.type:null,H=b(g.stencilBuffer,Z),ie=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=Ae(g);Ne(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,H,g.width,g.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,H,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,H,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,x)}else{const q=g.textures;for(let Z=0;Z<q.length;Z++){const H=q[Z],ie=a.convert(H.format,H.colorSpace),oe=a.convert(H.type),ue=E(H.internalFormat,ie,oe,H.colorSpace),Pe=Ae(g);I&&Ne(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ue,g.width,g.height):Ne(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,ue,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ue,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(x,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,x),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(g.depthTexture);q.__renderTarget=g,(!q.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Q(g.depthTexture,0);const Z=q.__webglTexture,H=Ae(g);if(g.depthTexture.format===gi)Ne(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(g.depthTexture.format===Si)Ne(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function ve(x){const g=n.get(x),I=x.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==x.depthTexture){const q=x.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),q){const Z=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),g.__depthDisposeCallback=Z}g.__boundDepthTexture=q}if(x.depthTexture&&!g.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");re(g.__webglFramebuffer,x)}else if(I){g.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[q]),g.__webglDepthbuffer[q]===void 0)g.__webglDepthbuffer[q]=i.createRenderbuffer(),ae(g.__webglDepthbuffer[q],x,!1);else{const Z=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=g.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,H)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),ae(g.__webglDepthbuffer,x,!1);else{const q=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,Z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(x,g,I){const q=n.get(x);g!==void 0&&ee(q.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&ve(x)}function Xe(x){const g=x.texture,I=n.get(x),q=n.get(g);x.addEventListener("dispose",P);const Z=x.textures,H=x.isWebGLCubeRenderTarget===!0,ie=Z.length>1;if(ie||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=g.version,r.memory.textures++),H){I.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0){I.__webglFramebuffer[oe]=[];for(let ue=0;ue<g.mipmaps.length;ue++)I.__webglFramebuffer[oe][ue]=i.createFramebuffer()}else I.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){I.__webglFramebuffer=[];for(let oe=0;oe<g.mipmaps.length;oe++)I.__webglFramebuffer[oe]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ie)for(let oe=0,ue=Z.length;oe<ue;oe++){const Pe=n.get(Z[oe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),r.memory.textures++)}if(x.samples>0&&Ne(x)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let oe=0;oe<Z.length;oe++){const ue=Z[oe];I.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[oe]);const Pe=a.convert(ue.format,ue.colorSpace),te=a.convert(ue.type),ye=E(ue.internalFormat,Pe,te,ue.colorSpace,x.isXRRenderTarget===!0),Ce=Ae(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ye,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,I.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(I.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Le(i.TEXTURE_CUBE_MAP,g);for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0)for(let ue=0;ue<g.mipmaps.length;ue++)ee(I.__webglFramebuffer[oe][ue],x,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ue);else ee(I.__webglFramebuffer[oe],x,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(g)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let oe=0,ue=Z.length;oe<ue;oe++){const Pe=Z[oe],te=n.get(Pe);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),Le(i.TEXTURE_2D,Pe),ee(I.__webglFramebuffer,x,Pe,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),m(Pe)&&u(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(oe=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,q.__webglTexture),Le(oe,g),g.mipmaps&&g.mipmaps.length>0)for(let ue=0;ue<g.mipmaps.length;ue++)ee(I.__webglFramebuffer[ue],x,g,i.COLOR_ATTACHMENT0,oe,ue);else ee(I.__webglFramebuffer,x,g,i.COLOR_ATTACHMENT0,oe,0);m(g)&&u(oe),t.unbindTexture()}x.depthBuffer&&ve(x)}function Ee(x){const g=x.textures;for(let I=0,q=g.length;I<q;I++){const Z=g[I];if(m(Z)){const H=T(x),ie=n.get(Z).__webglTexture;t.bindTexture(H,ie),u(H),t.unbindTexture()}}}const Ge=[],L=[];function $e(x){if(x.samples>0){if(Ne(x)===!1){const g=x.textures,I=x.width,q=x.height;let Z=i.COLOR_BUFFER_BIT;const H=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(x),oe=g.length>1;if(oe)for(let ue=0;ue<g.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let ue=0;ue<g.length;ue++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ue]);const Pe=n.get(g[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,I,q,0,0,I,q,Z,i.NEAREST),l===!0&&(Ge.length=0,L.length=0,Ge.push(i.COLOR_ATTACHMENT0+ue),x.depthBuffer&&x.resolveDepthBuffer===!1&&(Ge.push(H),L.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let ue=0;ue<g.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ue]);const Pe=n.get(g[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&l){const g=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Ae(x){return Math.min(s.maxSamples,x.samples)}function Ne(x){const g=n.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function _e(x){const g=r.render.frame;c.get(x)!==g&&(c.set(x,g),x.update())}function _(x,g){const I=x.colorSpace,q=x.format,Z=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||I!==Ei&&I!==An&&(Ye.getTransfer(I)===et?(q!==Kt||Z!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),g}function C(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(h.width=x.naturalWidth||x.width,h.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(h.width=x.displayWidth,h.height=x.displayHeight):(h.width=x.width,h.height=x.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=Y,this.setTexture2D=Q,this.setTexture2DArray=K,this.setTexture3D=se,this.setTextureCube=X,this.rebindTextures=Re,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ne}function Dp(i,e){function t(n,s=An){let a;const r=Ye.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===pr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.BYTE;if(n===il)return i.SHORT;if(n===Yi)return i.UNSIGNED_SHORT;if(n===fr)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===$i)return i.HALF_FLOAT;if(n===al)return i.ALPHA;if(n===rl)return i.RGB;if(n===Kt)return i.RGBA;if(n===ol)return i.LUMINANCE;if(n===ll)return i.LUMINANCE_ALPHA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===gr)return i.RED;if(n===vr)return i.RED_INTEGER;if(n===cl)return i.RG;if(n===_r)return i.RG_INTEGER;if(n===yr)return i.RGBA_INTEGER;if(n===ws||n===Es||n===Ts||n===As)if(r===et)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ws)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Es)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ts)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===As)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ws)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Es)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ts)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===As)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Ua||n===Na||n===Fa)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===La)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Oa||n===Ba)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ka||n===Oa)return r===et?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ba)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===Ha||n===Ga||n===Va||n===Wa||n===qa||n===Xa||n===Ya||n===$a||n===ja||n===Ka||n===Za||n===Ja||n===Qa)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===za)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return r===et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cs||n===er||n===tr)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Cs)return r===et?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===er)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===nr||n===ir||n===sr)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Cs)return a.COMPRESSED_RED_RGTC1_EXT;if(n===nr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ir)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Ip extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class fn extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lp={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),u=this._getHandJoint(h,M);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=c.position.distanceTo(d.position),f=.02,y=.005;h.inputState.pinching&&p>f+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=f-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Up=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Np=`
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

}`;class Fp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new vt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rn({vertexShader:Up,fragmentShader:Np,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kp extends Ti{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,h=null,c=null,d=null,p=null,f=null,y=null;const M=new Fp,m=t.getContextAttributes();let u=null,T=null;const E=[],b=[],B=new Ke;let A=null;const P=new Bt;P.viewport=new ct;const k=new Bt;k.viewport=new ct;const w=[P,k],v=new Ip;let D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let z=E[R];return z===void 0&&(z=new ga,E[R]=z),z.getTargetRaySpace()},this.getControllerGrip=function(R){let z=E[R];return z===void 0&&(z=new ga,E[R]=z),z.getGripSpace()},this.getHand=function(R){let z=E[R];return z===void 0&&(z=new ga,E[R]=z),z.getHandSpace()};function W(R){const z=b.indexOf(R.inputSource);if(z===-1)return;const ee=E[z];ee!==void 0&&(ee.update(R.inputSource,R.frame,h||r),ee.dispatchEvent({type:R.type,data:R.inputSource}))}function j(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",Q);for(let R=0;R<E.length;R++){const z=b[R];z!==null&&(b[R]=null,E[R].disconnect(z))}D=null,Y=null,M.reset(),e.setRenderTarget(u),f=null,p=null,d=null,s=null,T=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){a=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){o=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(R){h=R},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(R){if(s=R,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",j),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(B),s.renderState.layers===void 0){const z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new jn(f.framebufferWidth,f.framebufferHeight,{format:Kt,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let z=null,ee=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=m.stencil?Si:gi,ee=m.stencil?Mi:$n);const re={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:a};d=new XRWebGLBinding(s,t),p=d.createProjectionLayer(re),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new jn(p.textureWidth,p.textureHeight,{format:Kt,type:_n,depthTexture:new wl(p.textureWidth,p.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(o),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Q(R){for(let z=0;z<R.removed.length;z++){const ee=R.removed[z],ae=b.indexOf(ee);ae>=0&&(b[ae]=null,E[ae].disconnect(ee))}for(let z=0;z<R.added.length;z++){const ee=R.added[z];let ae=b.indexOf(ee);if(ae===-1){for(let ve=0;ve<E.length;ve++)if(ve>=b.length){b.push(ee),ae=ve;break}else if(b[ve]===null){b[ve]=ee,ae=ve;break}if(ae===-1)break}const re=E[ae];re&&re.connect(ee)}}const K=new O,se=new O;function X(R,z,ee){K.setFromMatrixPosition(z.matrixWorld),se.setFromMatrixPosition(ee.matrixWorld);const ae=K.distanceTo(se),re=z.projectionMatrix.elements,ve=ee.projectionMatrix.elements,Re=re[14]/(re[10]-1),Xe=re[14]/(re[10]+1),Ee=(re[9]+1)/re[5],Ge=(re[9]-1)/re[5],L=(re[8]-1)/re[0],$e=(ve[8]+1)/ve[0],Ae=Re*L,Ne=Re*$e,_e=ae/(-L+$e),_=_e*-L;if(z.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(_),R.translateZ(_e),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),re[10]===-1)R.projectionMatrix.copy(z.projectionMatrix),R.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const C=Re+_e,x=Xe+_e,g=Ae-_,I=Ne+(ae-_),q=Ee*Xe/x*C,Z=Ge*Xe/x*C;R.projectionMatrix.makePerspective(g,I,q,Z,C,x),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function ce(R,z){z===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(z.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(s===null)return;let z=R.near,ee=R.far;M.texture!==null&&(M.depthNear>0&&(z=M.depthNear),M.depthFar>0&&(ee=M.depthFar)),v.near=k.near=P.near=z,v.far=k.far=P.far=ee,(D!==v.near||Y!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),D=v.near,Y=v.far),P.layers.mask=R.layers.mask|2,k.layers.mask=R.layers.mask|4,v.layers.mask=P.layers.mask|k.layers.mask;const ae=R.parent,re=v.cameras;ce(v,ae);for(let ve=0;ve<re.length;ve++)ce(re[ve],ae);re.length===2?X(v,P,k):v.projectionMatrix.copy(P.projectionMatrix),ne(R,v,ae)};function ne(R,z,ee){ee===null?R.matrix.copy(z.matrixWorld):(R.matrix.copy(ee.matrixWorld),R.matrix.invert(),R.matrix.multiply(z.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(z.projectionMatrix),R.projectionMatrixInverse.copy(z.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=ar*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(R){l=R,p!==null&&(p.fixedFoveation=R),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=R)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(v)};let he=null;function Le(R,z){if(c=z.getViewerPose(h||r),y=z,c!==null){const ee=c.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let ae=!1;ee.length!==v.cameras.length&&(v.cameras.length=0,ae=!0);for(let ve=0;ve<ee.length;ve++){const Re=ee[ve];let Xe=null;if(f!==null)Xe=f.getViewport(Re);else{const Ge=d.getViewSubImage(p,Re);Xe=Ge.viewport,ve===0&&(e.setRenderTargetTextures(T,Ge.colorTexture,p.ignoreDepthValues?void 0:Ge.depthStencilTexture),e.setRenderTarget(T))}let Ee=w[ve];Ee===void 0&&(Ee=new Bt,Ee.layers.enable(ve),Ee.viewport=new ct,w[ve]=Ee),Ee.matrix.fromArray(Re.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Re.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ve===0&&(v.matrix.copy(Ee.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ae===!0&&v.cameras.push(Ee)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")){const ve=d.getDepthInformation(ee[0]);ve&&ve.isValid&&ve.texture&&M.init(e,ve,s.renderState)}}for(let ee=0;ee<E.length;ee++){const ae=b[ee],re=E[ee];ae!==null&&re!==void 0&&re.update(ae,z,h||r)}he&&he(R,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),y=null}const He=new Sl;He.setAnimationLoop(Le),this.setAnimationLoop=function(R){he=R},this.dispose=function(){}}}const kn=new Zt,Op=new nt;function Bp(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,yl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,E,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(m,u):u.isMeshToonMaterial?(a(m,u),d(m,u)):u.isMeshPhongMaterial?(a(m,u),c(m,u)):u.isMeshStandardMaterial?(a(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,b)):u.isMeshMatcapMaterial?(a(m,u),y(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),M(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,T,E):u.isSpriteMaterial?h(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Rt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Rt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const T=e.get(u),E=T.envMap,b=T.envMapRotation;E&&(m.envMap.value=E,kn.copy(b),kn.x*=-1,kn.y*=-1,kn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),m.envMapRotation.value.setFromMatrix4(Op.makeRotationFromEuler(kn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=E*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Rt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,u){u.matcap&&(m.matcap.value=u.matcap)}function M(m,u){const T=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zp(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){const b=E.program;n.uniformBlockBinding(T,b)}function h(T,E){let b=s[T.id];b===void 0&&(y(T),b=c(T),s[T.id]=b,T.addEventListener("dispose",m));const B=E.program;n.updateUBOMapping(T,B);const A=e.render.frame;a[T.id]!==A&&(p(T),a[T.id]=A)}function c(T){const E=d();T.__bindingPointIndex=E;const b=i.createBuffer(),B=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,B,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function d(){for(let T=0;T<o;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){const E=s[T.id],b=T.uniforms,B=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,P=b.length;A<P;A++){const k=Array.isArray(b[A])?b[A]:[b[A]];for(let w=0,v=k.length;w<v;w++){const D=k[w];if(f(D,A,w,B)===!0){const Y=D.__offset,W=Array.isArray(D.value)?D.value:[D.value];let j=0;for(let Q=0;Q<W.length;Q++){const K=W[Q],se=M(K);typeof K=="number"||typeof K=="boolean"?(D.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,Y+j,D.__data)):K.isMatrix3?(D.__data[0]=K.elements[0],D.__data[1]=K.elements[1],D.__data[2]=K.elements[2],D.__data[3]=0,D.__data[4]=K.elements[3],D.__data[5]=K.elements[4],D.__data[6]=K.elements[5],D.__data[7]=0,D.__data[8]=K.elements[6],D.__data[9]=K.elements[7],D.__data[10]=K.elements[8],D.__data[11]=0):(K.toArray(D.__data,j),j+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,E,b,B){const A=T.value,P=E+"_"+b;if(B[P]===void 0)return typeof A=="number"||typeof A=="boolean"?B[P]=A:B[P]=A.clone(),!0;{const k=B[P];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return B[P]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function y(T){const E=T.uniforms;let b=0;const B=16;for(let P=0,k=E.length;P<k;P++){const w=Array.isArray(E[P])?E[P]:[E[P]];for(let v=0,D=w.length;v<D;v++){const Y=w[v],W=Array.isArray(Y.value)?Y.value:[Y.value];for(let j=0,Q=W.length;j<Q;j++){const K=W[j],se=M(K),X=b%B,ce=X%se.boundary,ne=X+ce;b+=ce,ne!==0&&B-ne<se.storage&&(b+=B-ne),Y.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=b,b+=se.storage}}}const A=b%B;return A>0&&(b+=B-A),T.__size=b,T.__cache={},this}function M(T){const E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){const E=T.target;E.removeEventListener("dispose",m);const b=r.indexOf(E.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function u(){for(const T in s)i.deleteBuffer(s[T]);r=[],s={},a={}}return{bind:l,update:h,dispose:u}}class Hp{constructor(e={}){const{canvas:t=Cc(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const y=new Uint32Array(4),M=new Int32Array(4);let m=null,u=null;const T=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=pn,this.toneMappingExposure=1;const b=this;let B=!1,A=0,P=0,k=null,w=-1,v=null;const D=new ct,Y=new ct;let W=null;const j=new Ve(0);let Q=0,K=t.width,se=t.height,X=1,ce=null,ne=null;const he=new ct(0,0,K,se),Le=new ct(0,0,K,se);let He=!1;const R=new Sr;let z=!1,ee=!1;const ae=new nt,re=new nt,ve=new O,Re=new ct,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function Ge(){return k===null?X:1}let L=n;function $e(S,N){return t.getContext(S,N)}try{const S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ur}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){const N="webgl2";if(L=$e(N,S),L===null)throw $e(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ae,Ne,_e,_,C,x,g,I,q,Z,H,ie,oe,ue,Pe,te,ye,Ce,De,xe,We,Be,it,U;function fe(){Ae=new qd(L),Ae.init(),Be=new Dp(L,Ae),Ne=new Bd(L,Ae,e,Be),_e=new Cp(L,Ae),Ne.reverseDepthBuffer&&p&&_e.buffers.depth.setReversed(!0),_=new $d(L),C=new fp,x=new Pp(L,Ae,_e,C,Ne,Be,_),g=new Hd(b),I=new Wd(b),q=new th(L),it=new kd(L,q),Z=new Xd(L,q,_,it),H=new Kd(L,Z,q,_),De=new jd(L,Ne,x),te=new zd(C),ie=new dp(b,g,I,Ae,Ne,it,te),oe=new Bp(b,C),ue=new mp,Pe=new Mp(Ae),Ce=new Fd(b,g,I,_e,H,f,l),ye=new Tp(b,H,Ne),U=new zp(L,_,Ne,_e),xe=new Od(L,Ae,_),We=new Yd(L,Ae,_),_.programs=ie.programs,b.capabilities=Ne,b.extensions=Ae,b.properties=C,b.renderLists=ue,b.shadowMap=ye,b.state=_e,b.info=_}fe();const $=new kp(b,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const S=Ae.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ae.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(K,se,!1))},this.getSize=function(S){return S.set(K,se)},this.setSize=function(S,N,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=S,se=N,t.width=Math.floor(S*X),t.height=Math.floor(N*X),G===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(K*X,se*X).floor()},this.setDrawingBufferSize=function(S,N,G){K=S,se=N,X=G,t.width=Math.floor(S*G),t.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(he)},this.setViewport=function(S,N,G,V){S.isVector4?he.set(S.x,S.y,S.z,S.w):he.set(S,N,G,V),_e.viewport(D.copy(he).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(Le)},this.setScissor=function(S,N,G,V){S.isVector4?Le.set(S.x,S.y,S.z,S.w):Le.set(S,N,G,V),_e.scissor(Y.copy(Le).multiplyScalar(X).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(S){_e.setScissorTest(He=S)},this.setOpaqueSort=function(S){ce=S},this.setTransparentSort=function(S){ne=S},this.getClearColor=function(S){return S.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(S=!0,N=!0,G=!0){let V=0;if(S){let F=!1;if(k!==null){const le=k.texture.format;F=le===yr||le===_r||le===vr}if(F){const le=k.texture.type,me=le===_n||le===$n||le===Yi||le===Mi||le===pr||le===mr,Se=Ce.getClearColor(),be=Ce.getClearAlpha(),Ue=Se.r,ke=Se.g,we=Se.b;me?(y[0]=Ue,y[1]=ke,y[2]=we,y[3]=be,L.clearBufferuiv(L.COLOR,0,y)):(M[0]=Ue,M[1]=ke,M[2]=we,M[3]=be,L.clearBufferiv(L.COLOR,0,M))}else V|=L.COLOR_BUFFER_BIT}N&&(V|=L.DEPTH_BUFFER_BIT),G&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ue.dispose(),Pe.dispose(),C.dispose(),g.dispose(),I.dispose(),H.dispose(),it.dispose(),U.dispose(),ie.dispose(),$.dispose(),$.removeEventListener("sessionstart",Cr),$.removeEventListener("sessionend",Rr),Dn.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const S=_.autoReset,N=ye.enabled,G=ye.autoUpdate,V=ye.needsUpdate,F=ye.type;fe(),_.autoReset=S,ye.enabled=N,ye.autoUpdate=G,ye.needsUpdate=V,ye.type=F}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Fe(S){const N=S.target;N.removeEventListener("dispose",Fe),lt(N)}function lt(S){_t(S),C.remove(S)}function _t(S){const N=C.get(S).programs;N!==void 0&&(N.forEach(function(G){ie.releaseProgram(G)}),S.isShaderMaterial&&ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,V,F,le){N===null&&(N=Xe);const me=F.isMesh&&F.matrixWorld.determinant()<0,Se=kl(S,N,G,V,F);_e.setMaterial(V,me);let be=G.index,Ue=1;if(V.wireframe===!0){if(be=Z.getWireframeAttribute(G),be===void 0)return;Ue=2}const ke=G.drawRange,we=G.attributes.position;let je=ke.start*Ue,st=(ke.start+ke.count)*Ue;le!==null&&(je=Math.max(je,le.start*Ue),st=Math.min(st,(le.start+le.count)*Ue)),be!==null?(je=Math.max(je,0),st=Math.min(st,be.count)):we!=null&&(je=Math.max(je,0),st=Math.min(st,we.count));const at=st-je;if(at<0||at===1/0)return;it.setup(F,V,Se,G,be);let Et,Ze=xe;if(be!==null&&(Et=q.get(be),Ze=We,Ze.setIndex(Et)),F.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*Ge()),Ze.setMode(L.LINES)):Ze.setMode(L.TRIANGLES);else if(F.isLine){let Te=V.linewidth;Te===void 0&&(Te=1),_e.setLineWidth(Te*Ge()),F.isLineSegments?Ze.setMode(L.LINES):F.isLineLoop?Ze.setMode(L.LINE_LOOP):Ze.setMode(L.LINE_STRIP)}else F.isPoints?Ze.setMode(L.POINTS):F.isSprite&&Ze.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ze.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))Ze.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Te=F._multiDrawStarts,nn=F._multiDrawCounts,Je=F._multiDrawCount,Vt=be?q.get(be).bytesPerElement:1,Zn=C.get(V).currentProgram.getUniforms();for(let Dt=0;Dt<Je;Dt++)Zn.setValue(L,"_gl_DrawID",Dt),Ze.render(Te[Dt]/Vt,nn[Dt])}else if(F.isInstancedMesh)Ze.renderInstances(je,at,F.count);else if(G.isInstancedBufferGeometry){const Te=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,nn=Math.min(G.instanceCount,Te);Ze.renderInstances(je,at,nn)}else Ze.render(je,at)};function Qe(S,N,G){S.transparent===!0&&S.side===un&&S.forceSinglePass===!1?(S.side=Rt,S.needsUpdate=!0,Zi(S,N,G),S.side=vn,S.needsUpdate=!0,Zi(S,N,G),S.side=un):Zi(S,N,G)}this.compile=function(S,N,G=null){G===null&&(G=S),u=Pe.get(G),u.init(N),E.push(u),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),S!==G&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();const V=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const le=F.material;if(le)if(Array.isArray(le))for(let me=0;me<le.length;me++){const Se=le[me];Qe(Se,G,F),V.add(Se)}else Qe(le,G,F),V.add(le)}),E.pop(),u=null,V},this.compileAsync=function(S,N,G=null){const V=this.compile(S,N,G);return new Promise(F=>{function le(){if(V.forEach(function(me){C.get(me).currentProgram.isReady()&&V.delete(me)}),V.size===0){F(S);return}setTimeout(le,10)}Ae.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Gt=null;function tn(S){Gt&&Gt(S)}function Cr(){Dn.stop()}function Rr(){Dn.start()}const Dn=new Sl;Dn.setAnimationLoop(tn),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(S){Gt=S,$.setAnimationLoop(S),S===null?Dn.stop():Dn.start()},$.addEventListener("sessionstart",Cr),$.addEventListener("sessionend",Rr),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,N,k),u=Pe.get(S,E.length),u.init(N),E.push(u),re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),R.setFromProjectionMatrix(re),ee=this.localClippingEnabled,z=te.init(this.clippingPlanes,ee),m=ue.get(S,T.length),m.init(),T.push(m),$.enabled===!0&&$.isPresenting===!0){const le=b.xr.getDepthSensingMesh();le!==null&&zs(le,N,-1/0,b.sortObjects)}zs(S,N,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ce,ne),Ee=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ee&&Ce.addToRenderList(m,S),this.info.render.frame++,z===!0&&te.beginShadows();const G=u.state.shadowsArray;ye.render(G,S,N),z===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,F=m.transmissive;if(u.setupLights(),N.isArrayCamera){const le=N.cameras;if(F.length>0)for(let me=0,Se=le.length;me<Se;me++){const be=le[me];Dr(V,F,S,be)}Ee&&Ce.render(S);for(let me=0,Se=le.length;me<Se;me++){const be=le[me];Pr(m,S,be,be.viewport)}}else F.length>0&&Dr(V,F,S,N),Ee&&Ce.render(S),Pr(m,S,N);k!==null&&(x.updateMultisampleRenderTarget(k),x.updateRenderTargetMipmap(k)),S.isScene===!0&&S.onAfterRender(b,S,N),it.resetDefaultState(),w=-1,v=null,E.pop(),E.length>0?(u=E[E.length-1],z===!0&&te.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function zs(S,N,G,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||R.intersectsSprite(S)){V&&Re.setFromMatrixPosition(S.matrixWorld).applyMatrix4(re);const me=H.update(S),Se=S.material;Se.visible&&m.push(S,me,Se,G,Re.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||R.intersectsObject(S))){const me=H.update(S),Se=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Re.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Re.copy(me.boundingSphere.center)),Re.applyMatrix4(S.matrixWorld).applyMatrix4(re)),Array.isArray(Se)){const be=me.groups;for(let Ue=0,ke=be.length;Ue<ke;Ue++){const we=be[Ue],je=Se[we.materialIndex];je&&je.visible&&m.push(S,me,je,G,Re.z,we)}}else Se.visible&&m.push(S,me,Se,G,Re.z,null)}}const le=S.children;for(let me=0,Se=le.length;me<Se;me++)zs(le[me],N,G,V)}function Pr(S,N,G,V){const F=S.opaque,le=S.transmissive,me=S.transparent;u.setupLightsView(G),z===!0&&te.setGlobalState(b.clippingPlanes,G),V&&_e.viewport(D.copy(V)),F.length>0&&Ki(F,N,G),le.length>0&&Ki(le,N,G),me.length>0&&Ki(me,N,G),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Dr(S,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[V.id]===void 0&&(u.state.transmissionRenderTarget[V.id]=new jn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?$i:_n,minFilter:Yn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const le=u.state.transmissionRenderTarget[V.id],me=V.viewport||D;le.setSize(me.z,me.w);const Se=b.getRenderTarget();b.setRenderTarget(le),b.getClearColor(j),Q=b.getClearAlpha(),Q<1&&b.setClearColor(16777215,.5),b.clear(),Ee&&Ce.render(G);const be=b.toneMapping;b.toneMapping=pn;const Ue=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),u.setupLightsView(V),z===!0&&te.setGlobalState(b.clippingPlanes,V),Ki(S,G,V),x.updateMultisampleRenderTarget(le),x.updateRenderTargetMipmap(le),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let we=0,je=N.length;we<je;we++){const st=N[we],at=st.object,Et=st.geometry,Ze=st.material,Te=st.group;if(Ze.side===un&&at.layers.test(V.layers)){const nn=Ze.side;Ze.side=Rt,Ze.needsUpdate=!0,Ir(at,G,V,Et,Ze,Te),Ze.side=nn,Ze.needsUpdate=!0,ke=!0}}ke===!0&&(x.updateMultisampleRenderTarget(le),x.updateRenderTargetMipmap(le))}b.setRenderTarget(Se),b.setClearColor(j,Q),Ue!==void 0&&(V.viewport=Ue),b.toneMapping=be}function Ki(S,N,G){const V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,le=S.length;F<le;F++){const me=S[F],Se=me.object,be=me.geometry,Ue=V===null?me.material:V,ke=me.group;Se.layers.test(G.layers)&&Ir(Se,N,G,be,Ue,ke)}}function Ir(S,N,G,V,F,le){S.onBeforeRender(b,N,G,V,F,le),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(b,N,G,V,S,le),F.transparent===!0&&F.side===un&&F.forceSinglePass===!1?(F.side=Rt,F.needsUpdate=!0,b.renderBufferDirect(G,N,V,F,S,le),F.side=vn,F.needsUpdate=!0,b.renderBufferDirect(G,N,V,F,S,le),F.side=un):b.renderBufferDirect(G,N,V,F,S,le),S.onAfterRender(b,N,G,V,F,le)}function Zi(S,N,G){N.isScene!==!0&&(N=Xe);const V=C.get(S),F=u.state.lights,le=u.state.shadowsArray,me=F.state.version,Se=ie.getParameters(S,F.state,le,N,G),be=ie.getProgramCacheKey(Se);let Ue=V.programs;V.environment=S.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(S.isMeshStandardMaterial?I:g).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",Fe),Ue=new Map,V.programs=Ue);let ke=Ue.get(be);if(ke!==void 0){if(V.currentProgram===ke&&V.lightsStateVersion===me)return Ur(S,Se),ke}else Se.uniforms=ie.getUniforms(S),S.onBeforeCompile(Se,b),ke=ie.acquireProgram(Se,be),Ue.set(be,ke),V.uniforms=Se.uniforms;const we=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(we.clippingPlanes=te.uniform),Ur(S,Se),V.needsLights=Bl(S),V.lightsStateVersion=me,V.needsLights&&(we.ambientLightColor.value=F.state.ambient,we.lightProbe.value=F.state.probe,we.directionalLights.value=F.state.directional,we.directionalLightShadows.value=F.state.directionalShadow,we.spotLights.value=F.state.spot,we.spotLightShadows.value=F.state.spotShadow,we.rectAreaLights.value=F.state.rectArea,we.ltc_1.value=F.state.rectAreaLTC1,we.ltc_2.value=F.state.rectAreaLTC2,we.pointLights.value=F.state.point,we.pointLightShadows.value=F.state.pointShadow,we.hemisphereLights.value=F.state.hemi,we.directionalShadowMap.value=F.state.directionalShadowMap,we.directionalShadowMatrix.value=F.state.directionalShadowMatrix,we.spotShadowMap.value=F.state.spotShadowMap,we.spotLightMatrix.value=F.state.spotLightMatrix,we.spotLightMap.value=F.state.spotLightMap,we.pointShadowMap.value=F.state.pointShadowMap,we.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=ke,V.uniformsList=null,ke}function Lr(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=Rs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Ur(S,N){const G=C.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function kl(S,N,G,V,F){N.isScene!==!0&&(N=Xe),x.resetTextureUnits();const le=N.fog,me=V.isMeshStandardMaterial?N.environment:null,Se=k===null?b.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ei,be=(V.isMeshStandardMaterial?I:g).get(V.envMap||me),Ue=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ke=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!G.morphAttributes.position,je=!!G.morphAttributes.normal,st=!!G.morphAttributes.color;let at=pn;V.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(at=b.toneMapping);const Et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ze=Et!==void 0?Et.length:0,Te=C.get(V),nn=u.state.lights;if(z===!0&&(ee===!0||S!==v)){const Ft=S===v&&V.id===w;te.setState(V,S,Ft)}let Je=!1;V.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==nn.state.version||Te.outputColorSpace!==Se||F.isBatchedMesh&&Te.batching===!1||!F.isBatchedMesh&&Te.batching===!0||F.isBatchedMesh&&Te.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Te.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Te.instancing===!1||!F.isInstancedMesh&&Te.instancing===!0||F.isSkinnedMesh&&Te.skinning===!1||!F.isSkinnedMesh&&Te.skinning===!0||F.isInstancedMesh&&Te.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Te.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Te.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Te.instancingMorph===!1&&F.morphTexture!==null||Te.envMap!==be||V.fog===!0&&Te.fog!==le||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==te.numPlanes||Te.numIntersection!==te.numIntersection)||Te.vertexAlphas!==Ue||Te.vertexTangents!==ke||Te.morphTargets!==we||Te.morphNormals!==je||Te.morphColors!==st||Te.toneMapping!==at||Te.morphTargetsCount!==Ze)&&(Je=!0):(Je=!0,Te.__version=V.version);let Vt=Te.currentProgram;Je===!0&&(Vt=Zi(V,N,F));let Zn=!1,Dt=!1,Pi=!1;const rt=Vt.getUniforms(),Jt=Te.uniforms;if(_e.useProgram(Vt.program)&&(Zn=!0,Dt=!0,Pi=!0),V.id!==w&&(w=V.id,Dt=!0),Zn||v!==S){_e.buffers.depth.getReversed()?(ae.copy(S.projectionMatrix),Pc(ae),Dc(ae),rt.setValue(L,"projectionMatrix",ae)):rt.setValue(L,"projectionMatrix",S.projectionMatrix),rt.setValue(L,"viewMatrix",S.matrixWorldInverse);const yn=rt.map.cameraPosition;yn!==void 0&&yn.setValue(L,ve.setFromMatrixPosition(S.matrixWorld)),Ne.logarithmicDepthBuffer&&rt.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&rt.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Dt=!0,Pi=!0)}if(F.isSkinnedMesh){rt.setOptional(L,F,"bindMatrix"),rt.setOptional(L,F,"bindMatrixInverse");const Ft=F.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),rt.setValue(L,"boneTexture",Ft.boneTexture,x))}F.isBatchedMesh&&(rt.setOptional(L,F,"batchingTexture"),rt.setValue(L,"batchingTexture",F._matricesTexture,x),rt.setOptional(L,F,"batchingIdTexture"),rt.setValue(L,"batchingIdTexture",F._indirectTexture,x),rt.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&rt.setValue(L,"batchingColorTexture",F._colorsTexture,x));const Di=G.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&De.update(F,G,Vt),(Dt||Te.receiveShadow!==F.receiveShadow)&&(Te.receiveShadow=F.receiveShadow,rt.setValue(L,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Jt.envMap.value=be,Jt.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Jt.envMapIntensity.value=N.environmentIntensity),Dt&&(rt.setValue(L,"toneMappingExposure",b.toneMappingExposure),Te.needsLights&&Ol(Jt,Pi),le&&V.fog===!0&&oe.refreshFogUniforms(Jt,le),oe.refreshMaterialUniforms(Jt,V,X,se,u.state.transmissionRenderTarget[S.id]),Rs.upload(L,Lr(Te),Jt,x)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Rs.upload(L,Lr(Te),Jt,x),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&rt.setValue(L,"center",F.center),rt.setValue(L,"modelViewMatrix",F.modelViewMatrix),rt.setValue(L,"normalMatrix",F.normalMatrix),rt.setValue(L,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ft=V.uniformsGroups;for(let yn=0,xn=Ft.length;yn<xn;yn++){const Nr=Ft[yn];U.update(Nr,Vt),U.bind(Nr,Vt)}}return Vt}function Ol(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Bl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(S,N,G){C.get(S.texture).__webglTexture=N,C.get(S.depthTexture).__webglTexture=G;const V=C.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const G=C.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,G=0){k=S,A=N,P=G;let V=!0,F=null,le=!1,me=!1;if(S){const be=C.get(S);if(be.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(be.__webglFramebuffer===void 0)x.setupRenderTarget(S);else if(be.__hasExternalTextures)x.rebindTextures(S,C.get(S.texture).__webglTexture,C.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const we=S.depthTexture;if(be.__boundDepthTexture!==we){if(we!==null&&C.has(we)&&(S.width!==we.image.width||S.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(S)}}const Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(me=!0);const ke=C.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?F=ke[N][G]:F=ke[N],le=!0):S.samples>0&&x.useMultisampledRTT(S)===!1?F=C.get(S).__webglMultisampledFramebuffer:Array.isArray(ke)?F=ke[G]:F=ke,D.copy(S.viewport),Y.copy(S.scissor),W=S.scissorTest}else D.copy(he).multiplyScalar(X).floor(),Y.copy(Le).multiplyScalar(X).floor(),W=He;if(_e.bindFramebuffer(L.FRAMEBUFFER,F)&&V&&_e.drawBuffers(S,F),_e.viewport(D),_e.scissor(Y),_e.setScissorTest(W),le){const be=C.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,be.__webglTexture,G)}else if(me){const be=C.get(S.texture),Ue=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.__webglTexture,G||0,Ue)}w=-1},this.readRenderTargetPixels=function(S,N,G,V,F,le,me){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=C.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){_e.bindFramebuffer(L.FRAMEBUFFER,Se);try{const be=S.texture,Ue=be.format,ke=be.type;if(!Ne.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&G>=0&&G<=S.height-F&&L.readPixels(N,G,V,F,Be.convert(Ue),Be.convert(ke),le)}finally{const be=k!==null?C.get(k).__webglFramebuffer:null;_e.bindFramebuffer(L.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,V,F,le,me){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=C.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){const be=S.texture,Ue=be.format,ke=be.type;if(!Ne.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-V&&G>=0&&G<=S.height-F){_e.bindFramebuffer(L.FRAMEBUFFER,Se);const we=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,we),L.bufferData(L.PIXEL_PACK_BUFFER,le.byteLength,L.STREAM_READ),L.readPixels(N,G,V,F,Be.convert(Ue),Be.convert(ke),0);const je=k!==null?C.get(k).__webglFramebuffer:null;_e.bindFramebuffer(L.FRAMEBUFFER,je);const st=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Rc(L,st,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,we),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,le),L.deleteBuffer(we),L.deleteSync(st),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,G=0){S.isTexture!==!0&&(Vi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const V=Math.pow(2,-G),F=Math.floor(S.image.width*V),le=Math.floor(S.image.height*V),me=N!==null?N.x:0,Se=N!==null?N.y:0;x.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,me,Se,F,le),_e.unbindTexture()},this.copyTextureToTexture=function(S,N,G=null,V=null,F=0){S.isTexture!==!0&&(Vi("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let le,me,Se,be,Ue,ke,we,je,st;const at=S.isCompressedTexture?S.mipmaps[F]:S.image;G!==null?(le=G.max.x-G.min.x,me=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,be=G.min.x,Ue=G.min.y,ke=G.isBox3?G.min.z:0):(le=at.width,me=at.height,Se=at.depth||1,be=0,Ue=0,ke=0),V!==null?(we=V.x,je=V.y,st=V.z):(we=0,je=0,st=0);const Et=Be.convert(N.format),Ze=Be.convert(N.type);let Te;N.isData3DTexture?(x.setTexture3D(N,0),Te=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(x.setTexture2DArray(N,0),Te=L.TEXTURE_2D_ARRAY):(x.setTexture2D(N,0),Te=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const nn=L.getParameter(L.UNPACK_ROW_LENGTH),Je=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Vt=L.getParameter(L.UNPACK_SKIP_PIXELS),Zn=L.getParameter(L.UNPACK_SKIP_ROWS),Dt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,at.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,at.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,be),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ue),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);const Pi=S.isDataArrayTexture||S.isData3DTexture,rt=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Jt=C.get(S),Di=C.get(N),Ft=C.get(Jt.__renderTarget),yn=C.get(Di.__renderTarget);_e.bindFramebuffer(L.READ_FRAMEBUFFER,Ft.__webglFramebuffer),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let xn=0;xn<Se;xn++)Pi&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,C.get(S).__webglTexture,F,ke+xn),S.isDepthTexture?(rt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,C.get(N).__webglTexture,F,st+xn),L.blitFramebuffer(be,Ue,le,me,we,je,le,me,L.DEPTH_BUFFER_BIT,L.NEAREST)):rt?L.copyTexSubImage3D(Te,F,we,je,st+xn,be,Ue,le,me):L.copyTexSubImage2D(Te,F,we,je,st+xn,be,Ue,le,me);_e.bindFramebuffer(L.READ_FRAMEBUFFER,null),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else rt?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Te,F,we,je,st,le,me,Se,Et,Ze,at.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Te,F,we,je,st,le,me,Se,Et,at.data):L.texSubImage3D(Te,F,we,je,st,le,me,Se,Et,Ze,at):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,we,je,le,me,Et,Ze,at.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,we,je,at.width,at.height,Et,at.data):L.texSubImage2D(L.TEXTURE_2D,F,we,je,le,me,Et,Ze,at);L.pixelStorei(L.UNPACK_ROW_LENGTH,nn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Dt),F===0&&N.generateMipmaps&&L.generateMipmap(Te),_e.unbindTexture()},this.copyTextureToTexture3D=function(S,N,G=null,V=null,F=0){return S.isTexture!==!0&&(Vi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,S=arguments[2],N=arguments[3],F=arguments[4]||0),Vi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,G,V,F)},this.initRenderTarget=function(S){C.get(S).__webglFramebuffer===void 0&&x.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?x.setTextureCube(S,0):S.isData3DTexture?x.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?x.setTexture2DArray(S,0):x.setTexture2D(S,0),_e.unbindTexture()},this.resetState=function(){A=0,P=0,k=null,_e.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}class wr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new wr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gp extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zt,this.environmentIntensity=1,this.environmentRotation=new Zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Vp extends vt{constructor(e=null,t=1,n=1,s,a,r,o,l,h=Nt,c=Nt,d,p){super(null,r,o,l,h,c,s,a,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class No extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const di=new nt,Fo=new nt,ys=[],ko=new Kn,Wp=new nt,ki=new tt,Oi=new Ai;class Bi extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new No(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,di),ko.copy(e.boundingBox).applyMatrix4(di),this.boundingBox.union(ko)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,di),Oi.copy(e.boundingSphere).applyMatrix4(di),this.boundingSphere.union(Oi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ki.geometry=this.geometry,ki.material=this.material,ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oi.copy(this.boundingSphere),Oi.applyMatrix4(n),e.ray.intersectsSphere(Oi)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,di),Fo.multiplyMatrices(n,di),ki.matrixWorld=Fo,ki.raycast(e,ys);for(let r=0,o=ys.length;r<o;r++){const l=ys[r];l.instanceId=a,l.object=this,t.push(l)}ys.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new No(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vp(new Float32Array(s*this.count),s,this.count,gr,en));const a=this.morphTexture.source.data.data;let r=0;for(let h=0;h<n.length;h++)r+=n[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Rl extends Ci{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ls=new O,Us=new O,Oo=new nt,zi=new xr,xs=new Ai,va=new O,Bo=new O;class qp extends ht{constructor(e=new Ht,t=new Rl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Ls.fromBufferAttribute(t,s-1),Us.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ls.distanceTo(Us);e.setAttribute("lineDistance",new Pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(s),xs.radius+=a,e.ray.intersectsSphere(xs)===!1)return;Oo.copy(s).invert(),zi.copy(e.ray).applyMatrix4(Oo);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,p=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),y=Math.min(c.count,r.start+r.count);for(let M=f,m=y-1;M<m;M+=h){const u=c.getX(M),T=c.getX(M+1),E=Ms(this,e,zi,l,u,T);E&&t.push(E)}if(this.isLineLoop){const M=c.getX(y-1),m=c.getX(f),u=Ms(this,e,zi,l,M,m);u&&t.push(u)}}else{const f=Math.max(0,r.start),y=Math.min(p.count,r.start+r.count);for(let M=f,m=y-1;M<m;M+=h){const u=Ms(this,e,zi,l,M,M+1);u&&t.push(u)}if(this.isLineLoop){const M=Ms(this,e,zi,l,y-1,f);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ms(i,e,t,n,s,a){const r=i.geometry.attributes.position;if(Ls.fromBufferAttribute(r,s),Us.fromBufferAttribute(r,a),t.distanceSqToSegment(Ls,Us,va,Bo)>n)return;va.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(va);if(!(l<e.near||l>e.far))return{distance:l,point:Bo.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Xp extends vt{constructor(e,t,n,s,a,r,o,l,h){super(e,t,n,s,a,r,o,l,h),this.isVideoTexture=!0,this.minFilter=r!==void 0?r:bt,this.magFilter=a!==void 0?a:bt,this.generateMipmaps=!1;const c=this;function d(){c.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class Os extends vt{constructor(e,t,n,s,a,r,o,l,h){super(e,t,n,s,a,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bs extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],h=new O,c=new Ke;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){const f=n+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),r.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(r[p]/e+1)/2,c.y=(r[p+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Er extends Ht{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let h=0;const c=[],d=new O,p=new O,f=[],y=[],M=[],m=[];for(let u=0;u<=n;u++){const T=[],E=u/n;let b=0;u===0&&r===0?b=.5/t:u===n&&l===Math.PI&&(b=-.5/t);for(let B=0;B<=t;B++){const A=B/t;d.x=-e*Math.cos(s+A*a)*Math.sin(r+E*o),d.y=e*Math.cos(r+E*o),d.z=e*Math.sin(s+A*a)*Math.sin(r+E*o),y.push(d.x,d.y,d.z),p.copy(d).normalize(),M.push(p.x,p.y,p.z),m.push(A+b,1-E),T.push(h++)}c.push(T)}for(let u=0;u<n;u++)for(let T=0;T<t;T++){const E=c[u][T+1],b=c[u][T],B=c[u+1][T],A=c[u+1][T+1];(u!==0||r>0)&&f.push(E,b,A),(u!==n-1||l<Math.PI)&&f.push(b,B,A)}this.setIndex(f),this.setAttribute("position",new Pt(y,3)),this.setAttribute("normal",new Pt(M,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $t extends Ci{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=dr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pl extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Yp extends Pl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const _a=new nt,zo=new O,Ho=new O;class $p{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(zo),Ho.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ho),t.updateMatrixWorld(),_a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jp extends $p{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kp extends Pl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new jp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}let Ss;class Zp{static getContext(){return Ss===void 0&&(Ss=new(window.AudioContext||window.webkitAudioContext)),Ss}static setContext(e){Ss=e}}class Dl{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Go(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Go();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Go(){return performance.now()}const On=new O,Vo=new Pn,Jp=new O,Bn=new O;class Qp extends ht{constructor(){super(),this.type="AudioListener",this.context=Zp.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Dl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);const t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(On,Vo,Jp),Bn.set(0,0,-1).applyQuaternion(Vo),t.positionX){const s=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(On.x,s),t.positionY.linearRampToValueAtTime(On.y,s),t.positionZ.linearRampToValueAtTime(On.z,s),t.forwardX.linearRampToValueAtTime(Bn.x,s),t.forwardY.linearRampToValueAtTime(Bn.y,s),t.forwardZ.linearRampToValueAtTime(Bn.z,s),t.upX.linearRampToValueAtTime(n.x,s),t.upY.linearRampToValueAtTime(n.y,s),t.upZ.linearRampToValueAtTime(n.z,s)}else t.setPosition(On.x,On.y,On.z),t.setOrientation(Bn.x,Bn.y,Bn.z,n.x,n.y,n.z)}}class em extends ht{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}const zn=new O,Wo=new Pn,tm=new O,Hn=new O;class qo extends em{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(zn,Wo,tm),Hn.set(0,0,1).applyQuaternion(Wo);const t=this.panner;if(t.positionX){const n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(zn.x,n),t.positionY.linearRampToValueAtTime(zn.y,n),t.positionZ.linearRampToValueAtTime(zn.z,n),t.orientationX.linearRampToValueAtTime(Hn.x,n),t.orientationY.linearRampToValueAtTime(Hn.y,n),t.orientationZ.linearRampToValueAtTime(Hn.z,n)}else t.setPosition(zn.x,zn.y,zn.z),t.setOrientation(Hn.x,Hn.y,Hn.z)}}const Xo=new nt;class nm{constructor(e,t,n=0,s=1/0){this.ray=new xr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xo),this}intersectObject(e,t=!0,n=[]){return or(e,this,n,t),n.sort(Yo),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)or(e[s],this,n,t);return n.sort(Yo),n}}function Yo(i,e){return i.distance-e.distance}function or(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)or(a[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ur}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ur);const im=""+new URL("Inter-Bold-SlGuY_v7.ttf",import.meta.url).href,Me={ink:"#F4F1EA",mut:"#D5DBE2",orange:"#FF6E14",yellow:"#E6C15A"},Ie="IEShowdown, Inter, sans-serif";function hn(i,e,t,n,s,a){const r=Math.max(0,Math.min(a,n/2,s/2));i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function At(i,e,t){const n=String(e||"").split(/\s+/).filter(Boolean),s=[];let a="";for(const r of n){const o=a?`${a} ${r}`:r;i.measureText(o).width>t&&a?(s.push(a),a=r):a=o}return a&&s.push(a),s}function Yt(i,e,t,n){const s=document.createElement("canvas");s.width=i,s.height=e;const a=s.getContext("2d",{alpha:!1}),r=new Os(s);r.colorSpace=gt,r.anisotropy=4,r.minFilter=bt,r.magFilter=bt,r.generateMipmaps=!1;const o=new Ut({map:r,toneMapped:!1,fog:!1}),l=new tt(new gn(t,n),o);return l.userData.kind="panel",l.userData.canvas=s,l.userData.ctx=a,l.userData.tex=r,l.userData.buttons=[],l}function Ot(i){i.userData.tex.needsUpdate=!0}function ya(i,e){if(!e)return null;const t=e.x,n=1-e.y,s=i.userData.buttons||[];for(let a=0;a<s.length;a++){const r=s[a];if(t>=r.u&&t<=r.u+r.w&&n>=r.v&&n<=r.v+r.h)return r}return null}function sm(i){return new Promise((e,t)=>{const n=new Image;n.onload=()=>{const s=new vt(n);s.colorSpace=gt,s.needsUpdate=!0,s.anisotropy=4,e(s)},n.onerror=()=>t(new Error("image failed")),n.src=i})}async function am(){try{const i=new FontFace("IEShowdown",`url(${im})`,{weight:"700",style:"normal"});await i.load(),document.fonts.add(i)}catch{}}function rm(i,e,t,n,s,a,r=0){const o=new St(i,e,t);return r&&o.rotateY(r),o.translate(n,s,a),o}function ot(i,e,t,n,s,a,r,o=0){i.push(rm(e,t,n,s,a,r,o))}function Ps(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,l=new Ht;let h=0;for(let c=0;c<i.length;++c){const d=i[c];let p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(t){let c=0;const d=[];for(let p=0;p<i.length;++p){const f=i[p].index;for(let y=0;y<f.count;++y)d.push(f.getX(y)+c);c+=i[p].attributes.position.count}l.setIndex(d)}for(const c in a){const d=$o(a[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in r){const d=r[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<d;++p){const f=[];for(let M=0;M<r[c].length;++M)f.push(r[c][M][p]);const y=$o(f);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(y)}}return l}function $o(i){let e,t,n,s=-1,a=0;for(let h=0;h<i.length;++h){const c=i[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*t}const r=new e(a),o=new zt(r,t,n);let l=0;for(let h=0;h<i.length;++h){const c=i[h];if(c.isInterleavedBufferAttribute){const d=l/t;for(let p=0,f=c.count;p<f;p++)for(let y=0;y<t;y++){const M=c.getComponent(p,y);o.setComponent(p+d,y,M)}}else r.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}const lr=-12,Il=12,cr=-18,Ll=18,om={opener:{x:0,z:13,yaw:Math.PI,pitch:-.06},hall:{x:1.35,z:6.85,yaw:0,pitch:-.1},academy:{x:-5.85,z:-2,yaw:Math.PI/2,pitch:-.04},podcast:{x:5.85,z:-2,yaw:-Math.PI/2,pitch:-.04},quiz:{x:-5.2,z:-9.05,yaw:0,pitch:-.02},sim:{x:5.2,z:-9.05,yaw:0,pitch:-.02},exit:{x:0,z:-11.35,yaw:0,pitch:0}},qi=[[-6.15,5.4],[6.15,5.4],[-6.15,-8],[6.15,-8]];function Hi(i,e){const t=i>=-8.55&&i<=8.55&&e>=-12.45&&e<=7.9,n=i>=-1.2&&i<=1.2&&e>=7.5&&e<=8.45,s=i>=-4.7&&i<=4.7&&e>=8&&e<=16.15;if(!(t||n||s)||Math.abs(i)<.78&&e>-6.15&&e<6.15)return!1;for(let a=0;a<qi.length;a++){const r=i-qi[a][0],o=e-qi[a][1];if(r*r+o*o<.42*.42)return!1}return!0}function lm(i){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function cm(){const t=document.createElement("canvas");t.width=1024,t.height=1536;const n=t.getContext("2d"),s=c=>(c-lr)/(Il-lr)*1024,a=c=>(c-cr)/(Ll-cr)*1536;n.fillStyle="#1E2228",n.fillRect(0,0,1024,1536);const r=lm(20261210);for(let c=0;c<7e3;c++){const d=8+Math.floor(r()*18);n.fillStyle=`rgba(255,255,255,${.012+r()*.03})`,n.fillRect(r()*1024,r()*1536,2,2),c%4===0&&(n.fillStyle=`rgba(0,0,0,${.04+r()*.05})`,n.fillRect(r()*1024,r()*1536,d,1))}for(const[c,d,p]of[[0,2,220],[-4,-4,140],[4,-4,140],[0,13.5,120]]){const f=n.createRadialGradient(s(c),a(d),10,s(c),a(d),p);f.addColorStop(0,"rgba(255,236,214,0.16)"),f.addColorStop(1,"rgba(255,236,214,0)"),n.fillStyle=f,n.beginPath(),n.arc(s(c),a(d),p,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(255,255,255,0.05)",n.lineWidth=2;for(let c=-12;c<=12;c+=2)n.beginPath(),n.moveTo(s(c),0),n.lineTo(s(c),1536),n.stroke();for(let c=-18;c<=18;c+=2)n.beginPath(),n.moveTo(0,a(c)),n.lineTo(1024,a(c)),n.stroke();const o=(c,d,p,f)=>{n.strokeStyle="#E6C15A",n.lineWidth=6,n.strokeRect(s(c),a(f),s(d)-s(c),a(p)-a(f))};o(-2.15,2.15,-12.2,7.6),o(-1.15,1.15,7.6,12.6),n.strokeStyle="rgba(244,241,234,0.8)",n.lineWidth=3,n.setLineDash([14,16]),n.beginPath(),n.moveTo(s(0),a(7.4)),n.lineTo(s(0),a(-12)),n.stroke(),n.setLineDash([]),n.fillStyle="#FF6E14";for(let c=0;c<4;c++){const d=15.2-c*.85,p=a(d),f=s(0);n.beginPath(),n.moveTo(f,p-16),n.lineTo(f+18,p+10),n.lineTo(f-18,p+10),n.closePath(),n.fill()}const l=(c,d,p)=>{n.fillStyle="rgba(20,22,26,0.55)";const f=150,y=36;n.fillRect(s(c)-f/2,a(d)-y/2,f,y),n.fillStyle="#F4F1EA",n.font="700 22px IEShowdown, Inter, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(p,s(c),a(d))};l(-6.4,-2,"ACADEMY"),l(6.4,-2,"PODCAST"),l(-5.2,-10.6,"QUIZ"),l(5.2,-10.6,"SIMULATOR"),l(0,-13.6,"EXIT"),l(2.5,4.6,"HOST"),n.fillStyle="rgba(0,0,0,0.18)",n.fillRect(s(-4.7),a(16.8),s(4.7)-s(-4.7),a(8.05)-a(16.8));const h=new Os(t);return h.colorSpace=gt,h.anisotropy=8,h.needsUpdate=!0,h}function hm(){const i=document.createElement("canvas");i.width=128,i.height=256;const e=i.getContext("2d");e.fillStyle="#23262c",e.fillRect(0,0,128,256),e.fillStyle="#3a4048";for(let n=0;n<256;n+=32)e.fillRect(8,n+4,112,8);e.fillStyle="#E6C15A",e.fillRect(0,0,6,256),e.fillRect(122,0,6,256);const t=new Os(i);return t.colorSpace=gt,t.wrapS=Xi,t.wrapT=Xi,t.repeat.set(1,6),t.anisotropy=4,t}function um(){const i=[],e=[],t=[];ot(i,23.4,6.05,.22,0,6.05/2,-15.7),ot(i,.22,6.05,23.6,-11.75,6.05/2,-3.9),ot(i,.22,6.05,23.6,11.75,6.05/2,-3.9),ot(i,10.2,6.05,.22,-6.5,6.05/2,8.05),ot(i,10.2,6.05,.22,6.5,6.05/2,8.05),ot(i,.18,6.05,9,-4.85,6.05/2,12.5),ot(i,.18,6.05,9,4.85,6.05/2,12.5),ot(i,9.9,6.05,.18,0,6.05/2,16.95),ot(t,.16,3.15,.28,-1.35,1.55,8.05),ot(t,.16,3.15,.28,1.35,1.55,8.05),ot(t,2.9,.14,.28,0,3.15,8.05),ot(t,22.6,.08,.04,0,.16,-15.55),ot(t,.04,.08,22.8,-11.6,.16,-3.9),ot(t,.04,.08,22.8,11.6,.16,-3.9);for(const c of[-5.4,5.4])ot(e,.14,.16,22,c,5.72,-3.6);for(const c of[6,1,-4,-9,-14])ot(e,22,.1,.12,0,5.78,c);ot(e,1.35,.16,12.2,0,.42,0),ot(e,.12,.4,12.2,-.62,.2,0),ot(e,.12,.4,12.2,.62,.2,0);for(const c of[-5.4,-2.7,0,2.7,5.4])ot(e,.1,.4,.1,-.55,.2,c),ot(e,.1,.4,.1,.55,.2,c);const s=new $t({color:2304048}),a=new $t({color:3949648}),r=new Ut({color:16739860,toneMapped:!1}),o=new tt(Ps(i),s),l=new tt(Ps(e),a),h=new tt(Ps(t),r);return o.userData.mat=r,{wallMesh:o,metalMesh:l,orangeMesh:h,matOrange:r}}function dm(i){const{scene:e}=i;e.background=new Ve(1053464),e.fog=new wr(1053464,16,42);const t=new Yp(14147818,3818060,.95),n=new Kp(16774890,1.35);n.position.set(-8,14,6),e.add(t,n);const s=cm(),a=new tt(new gn(Il-lr,Ll-cr).rotateX(-Math.PI/2),new $t({map:s}));a.userData.floor=!0,e.add(a),i.floors.push(a);const r=new tt(new gn(24,34).rotateX(Math.PI/2),new Ut({color:1185050}));r.position.set(0,6.15,-1),e.add(r);const{wallMesh:o,metalMesh:l,orangeMesh:h,matOrange:c}=um();e.add(o,l,h);const d=new St(.42,5.7,.42),p=new Bi(d,new $t({color:3423046}),qi.length),f=new ht;qi.forEach((re,ve)=>{f.position.set(re[0],2.85,re[1]),f.updateMatrix(),p.setMatrixAt(ve,f.matrix)}),e.add(p);const y=5,M=new Bi(new St(2.4,.05,7.2),new Ut({color:16773596,toneMapped:!1}),y);[-8,-2,4,10,14].forEach((re,ve)=>{f.position.set(0,6.08,re>9?13.2:re),f.scale.set(1,1,re>9?.55:1),f.rotation.set(0,0,0),f.updateMatrix(),M.setMatrixAt(ve,f.matrix)}),e.add(M);const m=hm(),u=new tt(new St(1.05,.05,11.6),new Ut({map:m,toneMapped:!1}));u.position.set(0,.53,0),e.add(u);const T=new $t({color:16777215}),E=new Bi(new St(.46,.32,.46),T,8),b=new Ve;for(let re=0;re<8;re++)E.setColorAt(re,b.set(re%2?12887412:3104646));e.add(E);const B=[];ot(B,1.15,.22,.7,0,.2,0),ot(B,.7,.28,.5,0,.42,-.02),ot(B,.08,.34,.08,0,.7,.12);const A=new tt(Ps(B),new $t({color:2765114})),P=new tt(new St(.12,.08,.12),new Ut({color:4054167,toneMapped:!1}));P.position.set(0,.92,.12),A.add(P),e.add(A);const k=6,w=[[-9.75,-2],[9.75,-2],[-5.2,-12.2],[5.2,-12.2],[-2.2,3.2],[2.2,-3.2]],v=new Bi(new St(.28,.16,.28),new $t({color:1711652}),k),D=new Bi(new St(.18,.1,.18),new Ut({color:16777215,toneMapped:!1}),k);w.forEach((re,ve)=>{f.position.set(re[0],5.35,re[1]),f.scale.set(1,1,1),f.rotation.set(0,0,0),f.updateMatrix(),v.setMatrixAt(ve,f.matrix),f.position.y=5.2,f.updateMatrix(),D.setMatrixAt(ve,f.matrix)}),e.add(v,D);const Y=new fn;Y.position.set(3.05,0,4.85);const W=new tt(new Bs(.48,20).rotateX(-Math.PI/2),new Ut({color:0,transparent:!0,opacity:.35,depthWrite:!1}));W.position.y=.02,Y.add(W);const j=new fn;Y.add(j);const Q=new fn,K=new $t({color:13010498}),se=new $t({color:1916787}),X=new $t({color:16052714}),ce=new tt(new Er(.13,12,10),K);ce.position.y=1.62;const ne=new tt(new St(.42,.48,.2),se);ne.position.y=1.28;const he=new tt(new St(.16,.36,.04),X);he.position.set(0,1.26,.1);const Le=new tt(new St(.34,.7,.18),new $t({color:2371652}));Le.position.y=.4,Q.add(ce,ne,he,Le),j.add(Q);const He=new tt(new gn(.72,1.78),new Ut({transparent:!0,alphaTest:.35,toneMapped:!1,fog:!1,side:vn}));He.position.y=.89,He.visible=!1,j.add(He),e.add(Y),sm("./avatar.webp").then(re=>{He.material.map=re,He.material.needsUpdate=!0,He.visible=!0,Q.visible=!1,i.avatar="cutout"}).catch(()=>{i.avatar="placeholder"});const z=new Ve,ee=new O;function ae(re,ve){m.offset.y=(m.offset.y+re*.35)%1;const Re=-5.2,Xe=4.4;for(let _e=0;_e<8;_e++){const _=(_e/8+i.time*.045)%1;f.position.set(0,.74,Re+(Xe-Re)*_),f.rotation.set(0,_e%3*.15,0),f.scale.set(1,1,1),f.updateMatrix(),E.setMatrixAt(_e,f.matrix)}E.instanceMatrix.needsUpdate=!0;const Ee=2*(6.2+13.2);let Ge=i.time*1.15%Ee,L,$e,Ae;Ge<6.2?(L=-3.1+Ge,$e=-6.6,Ae=Math.PI/2):(Ge-=6.2)<13.2?(L=3.1,$e=-6.6+Ge,Ae=0):(Ge-=13.2)<6.2?(L=3.1-Ge,$e=6.6,Ae=-Math.PI/2):(Ge-=6.2,L=-3.1,$e=6.6-Ge,Ae=Math.PI),A.position.set(L,0,$e),A.rotation.y=Ae,P.material.color.set(Math.sin(i.time*4)>0?4054167:16756768);const Ne=Math.floor(i.time*.12)%k;for(let _e=0;_e<k;_e++){const _=Math.sin(i.time*2.2+_e)>.92;z.set(_?16734798:_e===Ne?16756768:4054167),D.setColorAt(_e,z)}D.instanceColor.needsUpdate=!0,c.color.setHex(16739860),c.color.multiplyScalar(.88+Math.sin(i.time*2.2)*.12),ve&&(ve.getWorldPosition(ee),j.rotation.y=Math.atan2(ee.x-Y.position.x,ee.z-Y.position.z))}return i.world={update:ae,host:Y,matOrange:c},i.world}const fm="https://ieshowdown.com",pm="https://ieshowdown.com/academy/data.json",mm="https://ieshowdown.com/academy/",gm="https://ieshowdown.com/sim/",vm=95.28,hr=[{t:0,name:"The queue"},{t:6.84,name:"Buried vs. waiting"},{t:14.6,name:"IE Showdown Academy"},{t:21.173,name:"Time · Flow · Stuck"},{t:24.76,name:"Start with time — the stopwatch"},{t:29.36,name:"Working · Waiting · Extra steps"},{t:32.96,name:"The spread workstation"},{t:37.04,name:"Watch the flow"},{t:42.48,name:"The bottleneck"},{t:48.24,name:"A bigger pile"},{t:51.28,name:"1 part / minute"},{t:55.44,name:"The cost math"},{t:61.44,name:"Small seconds. Real cost."},{t:63.707,name:"Measure · Find · Fix · Measure again"},{t:72.24,name:"The neat station"},{t:77.44,name:"Start with time"},{t:82.4,name:"Next: Stopwatch Time Study"},{t:87.12,name:"End card"}],bs=[[0,3.4,"Busy isn’t the same as productive."],[3.4,6.84,"The busiest station on the floor is often the one slowing everything down."],[6.84,11,"You’ve seen it: one station buried in parts, the next one waiting,"],[11,14.6,"and everybody working hard while the line still falls behind."],[14.6,17.6,"I’m Arturo, and this is IE Showdown Academy."],[17.6,21.173,"As an industrial engineer, I don’t just look at machines."],[21.173,24.76,"I look at time, flow, and where work gets stuck."],[24.76,29.36,"Start with time. Put a stopwatch on one cycle, and the seconds tell a story:"],[29.36,32.96,"hands working, hands waiting, steps that add nothing."],[32.96,37.04,"I’m not timing people to rush them. I’m looking for the waste around them."],[37.04,42.48,"Then watch the flow. Parts pile up before a slow station, while the next station sits empty."],[42.48,46.2,"That pile is a clue. The slowest step, the bottleneck,"],[46.2,48.24,"sets the pace for the whole line."],[48.24,51.28,"Speed up everything else, and you just build a bigger pile."],[51.28,55.44,"And that pace is money. Say a line should make one part a minute."],[55.44,61.44,"Add just six seconds at the bottleneck, and across an eight-hour shift, that’s about forty-four parts never made."],[61.44,63.707,"Small seconds, real cost."],[63.707,68.2,"So my job is simple to say and hard to do: measure honestly, find the bottleneck,"],[68.2,72.24,"fix the system around the people, then measure again."],[72.24,77.44,"A better layout. Work balanced between stations. A standard everyone can follow."],[77.44,82.4,"That’s industrial engineering. We start where every fix starts: with time."],[82.4,87.12,"Next, in Stopwatch Time Study, I’ll show you how to time a cycle the right way."]],Ul=[{n:35,title:"Closing the Loop: When Quality Inspection Fixes the Process",date:"Dec 4, 2026",dur:"9:19",src:"https://ieshowdown.com/podcast/video/ep35.mp4"},{n:34,title:"The Order of Things",date:"Nov 25, 2026",dur:"8:31",src:"https://ieshowdown.com/podcast/video/ep34.mp4"},{n:33,title:"Line Balancing Isn't a One-Time Job Anymore",date:"Nov 21, 2026",dur:"8:51",src:"https://ieshowdown.com/podcast/video/ep33.mp4"},{n:32,title:"Where AI Actually Earns Its Keep",date:"Nov 21, 2026",dur:"4:28",src:"https://ieshowdown.com/podcast/video/ep32.mp4"}],jo={casting:"Casting",stamping:"Stamping",ie:"IE",ai:"AI",biw:"Body",mw:"Machine",ga:"Assembly",tocs:"TOC"};function xa(i){let e=0;for(let t=0;t<hr.length;t++)i>=hr[t].t&&(e=t);return e}function Ko(i){for(let e=0;e<bs.length;e++)if(i>=bs[e][0]&&i<bs[e][1])return bs[e][2];return""}function _m(i){const e=String(i||"");return/^https?:\/\//.test(e)?e:mm+e.replace(/^\.?\//,"")}const Gi=3;function ym(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function xm(i,e,t,n,s,a,r,o){i.push({id:e,u:t/r,v:n/o,w:s/r,h:a/o})}function Mt(i,e,t,n,s,a,r,o,l,h,c,d={}){xm(e,t,n,s,a,r,l,h);const p=c===t;i.fillStyle=d.fill||(p?"#FF6E14":"#222830"),i.strokeStyle=p?"#FFD2B0":"#FF6E14",i.lineWidth=p?8:5,hn(i,n,s,a,r,18),i.fill(),i.stroke(),i.fillStyle=d.ink||(p?"#1A0E05":Me.ink),i.font=`700 ${d.size||42}px ${Ie}`,i.textAlign="center",i.textBaseline="middle";const f=At(i,o,a-28),y=(d.size||42)*1.15,M=s+r/2-(f.length-1)*y/2;f.slice(0,2).forEach((m,u)=>i.fillText(m,n+a/2,M+u*y))}function Mm(i){const{scene:e}=i,t="./",n=()=>i.hoverId||"",s=Yt(1600,900,4.05,2.278);s.position.set(0,1.84,16.42),s.rotation.y=Math.PI,e.add(s),i.interactives.push(s);const a=Yt(2048,256,5.6,.7);a.position.set(0,2.85,6.35),e.add(a);const r=Yt(1024,280,1.7,.46);r.position.set(0,2.12,0),i.world.host.children[1].add(r);function o(_,C,x){const g=new fn;return g.position.set(_,0,C),g.rotation.y=x,e.add(g),g}const l=o(-9.75,-2,Math.PI/2),h=o(9.75,-2,-Math.PI/2),c=o(-5.2,-12.7,0),d=o(5.2,-12.7,0),p=o(0,-14.9,0),f=Yt(720,1280,1.48,2.63);f.position.set(-1.22,1.78,0),l.add(f);const y=Yt(1200,1500,2.45,3.06);y.position.set(1.14,1.72,0),l.add(y);const M=Yt(720,1280,1.48,2.63);M.position.set(-1.22,1.78,0),h.add(M);const m=Yt(1200,1400,2.4,2.8);m.position.set(1.14,1.68,0),h.add(m);const u=Yt(1600,1500,3.35,3.14);u.position.set(0,1.72,0),c.add(u);const T=Yt(1500,1100,3.25,2.38);T.position.set(0,1.6,0),d.add(T);const E=Yt(1500,1e3,3.3,2.2);E.position.set(0,1.62,0),p.add(E);for(const _ of[y,m,u,T,E])i.interactives.push(_);for(const _ of[f,M])i.interactives.push(_);const b=document.createElement("video");b.crossOrigin="anonymous",b.playsInline=!0,b.setAttribute("playsinline",""),b.preload="none";const B=new Xp(b);B.colorSpace=gt,B.minFilter=bt,B.magFilter=bt;const A=document.createElement("audio");A.preload="none",A.crossOrigin="anonymous";let P=null,k=null,w=!1;const v={lessons:null,shopIds:["casting","stamping","ie","ai","biw","mw","ga","tocs"],shopIndex:0,page:0,currentLesson:null,episodes:Ul.slice(),currentEp:null,quiz:null,bubbleLine:0,playing:""};function D(){if(!i.listener){i.listener=new Qp,i.camera.add(i.listener),P=new qo(i.listener),P.setRefDistance(2.5),P.setRolloffFactor(.85),k=new qo(i.listener),k.setRefDistance(1.7),k.setRolloffFactor(1);try{k.setMediaElementSource(b)}catch{k=null}}}function Y(){D();const _=i.listener.context;_.state!=="running"&&_.resume()}function W(_,C){!_||!C||(_.parent&&_.parent.remove(_),C.add(_))}function j(){if(Y(),!w){A.src=`${t}audio/academy-opener.mp3`;try{P.setMediaElementSource(A),P.setVolume(.95)}catch{}W(P,s),w=!0}b.pause(),v.playing="opener";const _=A.play();_&&_.catch&&_.catch(()=>i.setStatus("Tap Play opener again if the audio stays blocked.")),i.setStatus("Academy opener"),he("opener")}function Q(){A.pause(),v.playing==="opener"&&(v.playing=""),he("opener")}function K(_,C){_.material.map!==_.userData.tex&&(_.material.map=_.userData.tex,_.material.needsUpdate=!0),C(_.userData.ctx,_.userData.canvas.width,_.userData.canvas.height),Ot(_)}function se(_,C,x){Y(),A.pause(),b.pause(),b.src=C,b.load(),_.material.map!==B&&(_.material.map=B,_.material.needsUpdate=!0),W(k,_);const g=b.play();g&&g.catch&&g.catch(()=>i.setStatus("If the picture stays paused, press Play opener before Enter VR, then try again.")),i.setStatus(x)}function X(){if(!v.lessons)return[];const _=v.shopIds[v.shopIndex]||"casting";return v.lessons.videos.filter(C=>C.shop===_)}function ce(){const _=v.lessons?v.lessons.questions.filter(x=>x.o&&x.o.length>=2&&Number.isInteger(x.a)):[],C=ym(_).slice(0,5);v.quiz={items:C,index:0,picked:null,score:0,done:C.length===0},he("quiz")}const ne={opener:!0,sign:!0,bubble:!0,academy:!0,aScreen:!0,podcast:!0,pScreen:!0,quiz:!0,sim:!0,exit:!0};function he(_){ne[_]=!0}function Le(){const _=s.userData.ctx,C=1600,x=900,g=A.currentTime||0,I=hr[xa(g)],q=A.paused&&!A.currentTime?"The Academy opener plays here. Then turn around and walk into the hall.":Ko(g)||"Walk into the hall when you are ready.",Z=[];_.fillStyle="#101318",_.fillRect(0,0,C,x),_.fillStyle=Me.orange,_.fillRect(0,0,C,14),_.fillStyle=Me.ink,_.font=`700 28px ${Ie}`,_.textAlign="left",_.textBaseline="top",_.fillText("IE SHOWDOWN ACADEMY",48,36),_.textAlign="right",_.fillStyle=Me.mut;const H=`${Math.floor(g/60)}:${String(Math.floor(g%60)).padStart(2,"0")}`;_.fillText(v.playing==="opener"&&!A.paused?H:"OPENER",C-48,36),_.fillStyle="#171B21",hn(_,40,100,760,560,24),_.fill(),He(_,40,100,760,560,xa(g)),_.textAlign="left",_.fillStyle=Me.orange,_.font=`700 26px ${Ie}`,_.fillText((I&&I.name||"THE OPENER").toUpperCase(),840,120),_.fillStyle=Me.ink,_.font=`700 48px ${Ie}`,At(_,q,700).slice(0,6).forEach((Pe,te)=>_.fillText(Pe,840,180+te*62));const oe=Math.max(0,Math.min(1,g/vm));_.fillStyle="#2A3038",hn(_,48,690,C-96,14,7),_.fill(),_.fillStyle=Me.orange,hn(_,48,690,Math.max(14,(C-96)*oe),14,7),_.fill();const ue=A.paused?"PLAY OPENER":"PAUSE";Mt(_,Z,"play",48,730,740,130,ue,C,x,n(),{size:40}),Mt(_,Z,"hall",812,730,740,130,"TURN TO THE HALL",C,x,n(),{size:36}),s.userData.buttons=Z,Ot(s)}function He(_,C,x,g,I,q){_.save(),_.translate(C,x),_.fillStyle=Me.ink,_.textAlign="center",_.textBaseline="middle";const Z=(H,ie,oe,ue)=>{_.fillStyle=ue?Me.orange:"#2C333C",hn(_,H,250,150,120,12),_.fill(),_.fillStyle=ue?"#1A0E05":Me.ink,_.font=`700 22px ${Ie}`,_.fillText(ie,H+75,310),_.fillStyle=ue?"#C45100":"#8A5A32";for(let Pe=0;Pe<oe;Pe++)_.fillRect(H+28+Pe%3*34,200-Math.floor(Pe/3)*28,28,22)};q<=1?(Z(70,"IN",2,!1),Z(305,"SLOW",6,!0),Z(540,"NEXT",0,!1),_.fillStyle=Me.yellow,_.fillRect(220,300,80,8),_.fillRect(455,300,80,8)):q===2?(_.fillStyle=Me.orange,_.font=`700 42px ${Ie}`,_.fillText("IE SHOWDOWN",g/2,I/2-20),_.fillStyle=Me.ink,_.font=`700 28px ${Ie}`,_.fillText("ACADEMY",g/2,I/2+36)):q<=6?(_.strokeStyle=Me.orange,_.lineWidth=10,_.beginPath(),_.arc(g/2,250,90,0,Math.PI*2),_.stroke(),_.fillStyle=Me.ink,_.font=`700 32px ${Ie}`,_.fillText("TIME",g/2,250),[["WORKING","#3DDC97"],["WAITING","#E6C15A"],["EXTRA","#FF6E14"]].forEach((ie,oe)=>{_.fillStyle=ie[1],hn(_,80+oe*220,400,190,70,12),_.fill(),_.fillStyle="#1A0E05",_.font=`700 22px ${Ie}`,_.fillText(ie[0],175+oe*220,435)})):q<=9?(Z(70,"FAST",1,!1),Z(305,"BOTTLENECK",7,!0),Z(540,"EMPTY",0,!1),_.fillStyle=Me.mut,_.font=`700 22px ${Ie}`,_.fillText("The pile sits in front of the slow step.",g/2,470)):q<=12?(_.fillStyle=Me.ink,_.font=`700 64px ${Ie}`,_.fillText("1 / min",g/2,220),_.fillStyle=Me.orange,_.font=`700 36px ${Ie}`,_.fillText("+ 6 seconds",g/2,310),_.fillStyle=Me.ink,_.font=`700 32px ${Ie}`,_.fillText("about 44 parts",g/2,400),_.fillStyle=Me.mut,_.font=`700 22px ${Ie}`,_.fillText("never made in an eight-hour shift",g/2,450)):q===13?["MEASURE","FIND","FIX","AGAIN"].forEach((H,ie)=>{_.fillStyle=ie===2?Me.orange:"#2C333C",hn(_,50+ie*175,240,155,90,12),_.fill(),_.fillStyle=ie===2?"#1A0E05":Me.ink,_.font=`700 22px ${Ie}`,_.fillText(H,127+ie*175,285)}):q<17?(Z(120,"SPREAD",4,!1),Z(430,"NEAT",1,!0),_.fillStyle=Me.mut,_.font=`700 24px ${Ie}`,_.fillText("Same work. Less walking. A standard.",g/2,470)):(_.fillStyle=Me.orange,_.font=`700 48px ${Ie}`,_.fillText("ENTER THE HALL",g/2,I/2-10),_.fillStyle=Me.ink,_.font=`700 24px ${Ie}`,_.fillText("The door is behind you.",g/2,I/2+50)),_.restore()}function R(){const _=a.userData.ctx,C=2048,x=256;_.fillStyle="#14181E",_.fillRect(0,0,C,x),_.fillStyle=Me.orange,_.fillRect(0,0,C,12),_.fillStyle=Me.ink,_.font=`700 72px ${Ie}`,_.textAlign="center",_.textBaseline="middle",_.fillText("ACADEMY    ·    PODCAST    ·    QUIZ    ·    SIMULATOR",C/2,x/2+6),Ot(a)}const z=["Arturo. Welcome to the hall.","Academy is on your left. Podcast is on your right.","The quiz uses the Academy’s own questions.","The simulator opens the real line balancer."];function ee(){const _=r.userData.ctx,C=1024,x=280;_.fillStyle="#14181E",_.fillRect(0,0,C,x),_.strokeStyle=Me.orange,_.lineWidth=10,hn(_,8,8,C-16,x-16,28),_.stroke(),_.fillStyle=Me.orange,_.font=`700 28px ${Ie}`,_.textAlign="left",_.textBaseline="top",_.fillText("ARTURO",40,36),_.fillStyle=Me.ink,_.font=`700 40px ${Ie}`,At(_,z[v.bubbleLine%z.length],C-80).slice(0,3).forEach((I,q)=>_.fillText(I,40,90+q*52)),Ot(r)}function ae(){const _=v.currentLesson;v.playing.startsWith("lesson:")&&_||K(f,(C,x,g)=>{C.fillStyle="#101318",C.fillRect(0,0,x,g),C.fillStyle=Me.orange,C.fillRect(0,0,x,16),C.fillStyle=Me.ink,C.textAlign="left",C.textBaseline="top",C.font=`700 42px ${Ie}`;const I=_?_.title:"Pick a lesson";At(C,I,x-64).slice(0,4).forEach((H,ie)=>C.fillText(H,32,48+ie*52)),C.fillStyle=Me.yellow,C.font=`700 28px ${Ie}`;const q=_&&_.formula?_.formula:"124 lessons from Shop Floor Academy";At(C,q,x-64).slice(0,5).forEach((H,ie)=>C.fillText(H,32,320+ie*40)),C.fillStyle=Me.mut,C.font=`700 26px ${Ie}`;const Z=_?_.summary:"Videos stream from ieshowdown.com when you choose one. They are not downloaded up front.";At(C,Z,x-64).slice(0,8).forEach((H,ie)=>C.fillText(H,32,560+ie*38))})}function re(){const _=y.userData.ctx,C=1200,x=1500,g=[];_.fillStyle="#14181E",_.fillRect(0,0,C,x),_.fillStyle=Me.orange,_.fillRect(0,0,C,12),_.fillStyle=Me.ink,_.textAlign="left",_.textBaseline="top",_.font=`700 64px ${Ie}`,_.fillText("ACADEMY",40,36);const I=v.shopIds[v.shopIndex]||"casting",q=v.lessons&&v.lessons.shops.find(te=>te.id===I)?.name||jo[I]||I,Z=jo[I]||q,H=v.lessons?v.lessons.videos.length:"…",ie=v.lessons&&v.lessons.source==="live"?"live from ieshowdown.com":"saved Academy catalog";_.fillStyle=Me.mut,_.font=`700 28px ${Ie}`,_.fillText(`${H} lessons · ${ie}`,40,112),Mt(_,g,"shop-prev",40,170,180,140,"‹",C,x,n(),{size:64}),Mt(_,g,"shop-next",C-220,170,180,140,"›",C,x,n(),{size:64}),_.fillStyle=Me.ink,_.font=`700 42px ${Ie}`,_.textAlign="center",_.textBaseline="middle",_.fillText(Z.toUpperCase(),C/2,240);const oe=X(),ue=Math.max(1,Math.ceil(oe.length/Gi));v.page>=ue&&(v.page=0);const Pe=oe.slice(v.page*Gi,v.page*Gi+Gi);Pe.forEach((te,ye)=>{const Ce=350+ye*290,De=`${Math.floor(te.duration/60)}:${String(Math.round(te.duration%60)).padStart(2,"0")}`,xe=`${te.title}   ${De}`,We=v.currentLesson&&v.currentLesson.id===te.id?"#3A2418":"#222830";Mt(_,g,`lesson:${te.id}`,40,Ce,C-80,260,xe,C,x,n(),{size:36,fill:We})}),Pe.length||(_.fillStyle=Me.mut,_.font=`700 32px ${Ie}`,_.fillText("Lessons are still loading.",C/2,700)),Mt(_,g,"page-prev",40,1260,540,180,"PREVIOUS",C,x,n(),{size:36}),Mt(_,g,"page-next",620,1260,540,180,`NEXT  ${v.page+1}/${ue}`,C,x,n(),{size:36}),y.userData.buttons=g,Ot(y)}function ve(){const _=v.currentEp;v.playing.startsWith("ep:")&&_||K(M,(C,x,g)=>{C.fillStyle="#101318",C.fillRect(0,0,x,g),C.fillStyle=Me.orange,C.fillRect(0,0,x,16),C.fillStyle=Me.ink,C.textAlign="left",C.textBaseline="top",C.font=`700 36px ${Ie}`;const I=_?`Episode ${_.n}`:"IE Showdown Podcast";At(C,I,x-64).forEach((H,ie)=>C.fillText(H,32,48+ie*48)),C.font=`700 32px ${Ie}`;const q=_?_.title:"Only episodes whose video file returns HTTP 200 are listed.";At(C,q,x-64).slice(0,8).forEach((H,ie)=>C.fillText(H,32,220+ie*46)),C.fillStyle=Me.mut,C.font=`700 26px ${Ie}`;const Z=_?`${_.date} · ${_.dur}`:"Episodes 1–31 have no working mp4 on ieshowdown.com.";At(C,Z,x-64).forEach((H,ie)=>C.fillText(H,32,700+ie*40))})}function Re(){const _=m.userData.ctx,C=1200,x=1400,g=[];_.fillStyle="#14181E",_.fillRect(0,0,C,x),_.fillStyle=Me.orange,_.fillRect(0,0,C,12),_.fillStyle=Me.ink,_.font=`700 60px ${Ie}`,_.textAlign="left",_.textBaseline="top",_.fillText("PODCAST",40,36),_.fillStyle=Me.mut,_.font=`700 26px ${Ie}`,_.fillText(`${v.episodes.length} episodes with a video that loads`,40,112),v.episodes.forEach((I,q)=>{const Z=180+q*290,H=v.currentEp&&v.currentEp.n===I.n?"#3A2418":"#222830";Mt(_,g,`ep:${I.n}`,40,Z,C-80,260,`Ep ${I.n} · ${I.dur} — ${I.title}`,C,x,n(),{size:32,fill:H})}),m.userData.buttons=g,Ot(m)}function Xe(){const _=u.userData.ctx,C=1600,x=1500,g=[];_.fillStyle="#14181E",_.fillRect(0,0,C,x),_.fillStyle=Me.orange,_.fillRect(0,0,C,12),_.textAlign="left",_.textBaseline="top",_.fillStyle=Me.ink,_.font=`700 54px ${Ie}`,_.fillText("QUIZ",40,36);const I=v.quiz;if(!I||!I.items.length){_.fillStyle=Me.mut,_.font=`700 36px ${Ie}`;const H=v.lessons?"This catalog has no questions yet.":"Loading questions from the Academy…";At(_,H,C-80).forEach((ie,oe)=>_.fillText(ie,40,180+oe*48)),u.userData.buttons=g,Ot(u);return}if(I.index>=I.items.length){_.font=`700 64px ${Ie}`,_.fillText(`${I.score} of ${I.items.length}`,40,180),_.fillStyle=Me.mut,_.font=`700 32px ${Ie}`,At(_,"Same questions as the Academy lessons. The explanation is the lesson’s own.",C-80).forEach((H,ie)=>_.fillText(H,40,280+ie*44)),Mt(_,g,"quiz-again",40,1100,C-80,280,"ANOTHER 5",C,x,n(),{size:48}),u.userData.buttons=g,Ot(u);return}const q=I.items[I.index];_.fillStyle=Me.mut,_.font=`700 26px ${Ie}`,_.fillText(`Question ${I.index+1} of ${I.items.length}  ·  ${q.lessonTitle}`,40,110),_.fillStyle=Me.ink,_.font=`700 40px ${Ie}`,At(_,q.q,C-80).slice(0,3).forEach((H,ie)=>_.fillText(H,40,160+ie*50)),q.o.forEach((H,ie)=>{const oe=360+ie*200;let ue="#222830",Pe=Me.ink;I.picked!==null&&(ie===q.a?(ue="#1F8A4C",Pe="#F4F1EA"):ie===I.picked&&(ue="#8E2E28",Pe="#F4F1EA")),Mt(_,g,`opt:${ie}`,40,oe,C-80,180,H,C,x,n(),{size:34,fill:ue,ink:Pe})}),I.picked!==null&&(_.fillStyle=Me.yellow,_.font=`700 28px ${Ie}`,At(_,q.why,C-80).slice(0,2).forEach((H,ie)=>_.fillText(H,40,1180+ie*36)),Mt(_,g,"quiz-next",40,1280,C-80,180,I.index+1>=I.items.length?"SEE SCORE":"NEXT",C,x,n(),{size:40})),u.userData.buttons=g,Ot(u)}function Ee(){const _=T.userData.ctx,C=1500,x=1100,g=[];_.fillStyle="#14181E",_.fillRect(0,0,C,x),_.fillStyle=Me.orange,_.fillRect(0,0,C,12),_.fillStyle=Me.ink,_.font=`700 60px ${Ie}`,_.textAlign="left",_.textBaseline="top",_.fillText("SIMULATOR",48,40),_.font=`700 34px ${Ie}`,At(_,"Free line balancing and capacity simulator. Balance the yamazumi under takt, run the shift, handle the andon.",C-96).forEach((I,q)=>_.fillText(I,48,150+q*48)),_.fillStyle=Me.mut,_.font=`700 28px ${Ie}`,_.fillText("ieshowdown.com/sim/",48,420),Mt(_,g,"sim-open",48,520,C-96,240,"OPEN THE SIMULATOR",C,x,n(),{size:46}),Mt(_,g,"hall",48,800,C-96,200,"BACK TO THE AISLE",C,x,n(),{size:40}),T.userData.buttons=g,Ot(T)}function Ge(){const _=E.userData.ctx,C=1500,x=1e3,g=[];_.fillStyle="#14181E",_.fillRect(0,0,C,x),_.fillStyle=Me.orange,_.fillRect(0,0,C,12),_.fillStyle=Me.ink,_.font=`700 60px ${Ie}`,_.textAlign="left",_.textBaseline="top",_.fillText("IE SHOWDOWN",48,40),_.fillStyle=Me.mut,_.font=`700 30px ${Ie}`,_.fillText("Leave VR the same way you came in, or open the site.",48,130),Mt(_,g,"home",48,220,C-96,220,"OPEN IESHOWDOWN.COM",C,x,n(),{size:42}),Mt(_,g,"comfort",48,470,C-96,200,i.comfort?"COMFORT VIGNETTE  ·  ON":"COMFORT VIGNETTE  ·  OFF",C,x,n(),{size:36}),Mt(_,g,"hall",48,700,C-96,200,"BACK TO THE AISLE",C,x,n(),{size:40}),E.userData.buttons=g,Ot(E)}function L(){ne.opener&&(Le(),ne.opener=!1),ne.sign&&(R(),ne.sign=!1),ne.bubble&&(ee(),ne.bubble=!1),ne.aScreen&&(ae(),ne.aScreen=!1),ne.academy&&(re(),ne.academy=!1),ne.pScreen&&(ve(),ne.pScreen=!1),ne.podcast&&(Re(),ne.podcast=!1),ne.quiz&&(Xe(),ne.quiz=!1),ne.sim&&(Ee(),ne.sim=!1),ne.exit&&(Ge(),ne.exit=!1)}function $e(_){if(_){if(_==="play"){A.paused?j():Q();return}if(_==="hall"){i.faceHall(),i.setStatus("The hall is ahead. Walk through the orange door.");return}if(_==="shop-prev"||_==="shop-next"){const C=v.shopIds.length;v.shopIndex=(v.shopIndex+(_==="shop-next"?1:C-1))%C,v.page=0,he("academy");return}if(_==="page-prev"||_==="page-next"){const C=Math.max(1,Math.ceil(X().length/Gi));v.page=(v.page+(_==="page-next"?1:C-1))%C,he("academy");return}if(_.startsWith("lesson:")){const C=v.lessons&&v.lessons.videos.find(x=>x.id===_.slice(7));if(!C)return;v.currentLesson=C,v.playing=`lesson:${C.id}`,he("academy"),he("aScreen"),se(f,C.src,C.title);return}if(_.startsWith("ep:")){const C=Number(_.slice(3)),x=v.episodes.find(g=>g.n===C);if(!x)return;v.currentEp=x,v.playing=`ep:${C}`,he("podcast"),he("pScreen"),se(M,x.src,`Episode ${x.n}: ${x.title}`);return}if(_.startsWith("opt:")){const C=v.quiz;if(!C||C.picked!==null||C.done)return;const x=Number(_.slice(4)),g=C.items[C.index];C.picked=x,x===g.a&&(C.score+=1),he("quiz");return}if(_==="quiz-next"){const C=v.quiz;if(!C||C.picked===null)return;C.index+=1,C.picked=null,C.index>=C.items.length&&(C.done=!0),he("quiz");return}if(_==="quiz-again"){ce();return}if(_==="sim-open"){i.setStatus("Opening ieshowdown.com/sim/"),window.open(gm,"_blank","noopener");return}if(_==="home"){i.setStatus("Opening ieshowdown.com"),window.open(fm+"/","_blank","noopener");return}if(_==="comfort"){i.comfort=!i.comfort;try{localStorage.setItem("xr-bb-comfort",i.comfort?"1":"0")}catch{}he("exit");return}if(_==="screen")if(b.paused){Y();const C=b.play();C&&C.catch&&C.catch(()=>{})}else b.pause()}}f.userData.buttons=[{id:"screen",u:0,v:0,w:1,h:1}],M.userData.buttons=[{id:"screen",u:0,v:0,w:1,h:1}];let Ae=-1,Ne=0;function _e(_){if(v.playing==="opener"){const C=`${xa(A.currentTime)}:${Ko(A.currentTime)}:${Math.floor(A.currentTime)}:${A.paused}`;C!==Ae&&(Ae=C,ne.opener=!0),A.ended&&(v.playing="",ne.opener=!0)}Ne+=_,Ne>7&&(Ne=0,v.bubbleLine+=1,ne.bubble=!0),L()}return i.screens={update:_e,onButton:$e,unlock:Y,playOpener:j,mark:he,setLessons(_){v.lessons=_,v.shopIds=_.shops.length?_.shops.map(C=>C.id):v.shopIds,ce(),he("academy"),he("aScreen"),he("quiz")},setEpisodes(_){v.episodes=_,he("podcast"),he("pScreen")},redraw(_){he(_)}},L(),i.screens}const Sm=1.62,bm=Math.PI/4,wm=new O(0,1,0);function Zo(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Em(){const i=new Ht().setFromPoints([new O(0,0,0),new O(0,0,-8)]),e=new qp(i,new Rl({color:16739860}));return e.frustumCulled=!1,e}function Tm(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d"),t=e.createRadialGradient(128,128,36,128,128,128);t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(.42,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,0.94)"),e.fillStyle=t,e.fillRect(0,0,256,256);const n=new Os(i),s=new tt(new gn(2.3,2.3),new Ut({map:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,opacity:0}));return s.position.set(0,0,-.42),s.renderOrder=1e3,s.visible=!1,s}function Am(){const i=Yt(512,320,.46,.29);i.position.set(-.32,-.32,-.62);const e=i.userData.ctx,t=512,n=320,s=[],a=[["pad-turn-left",16,16,"TURN L"],["pad-forward",176,16,"FORWARD"],["pad-turn-right",336,16,"TURN R"],["pad-back",176,168,"BACK"]];e.fillStyle="rgba(16,19,24,0.92)",e.fillRect(0,0,t,n);for(const[r,o,l,h]of a)s.push({id:r,u:o/t,v:l/n,w:160/t,h:136/n}),e.fillStyle="#222830",e.strokeStyle=Me.orange,e.lineWidth=6,hn(e,o,l,160,136,16),e.fill(),e.stroke(),e.fillStyle=Me.ink,e.font=`700 28px ${Ie}`,e.textAlign="center",e.textBaseline="middle",e.fillText(h,o+80,l+68);return i.userData.buttons=s,Ot(i),i.visible=!1,i}function Cm(i){const{renderer:e,scene:t,camera:n,rig:s,player:a}=i,r=e.domElement,o=new nm;o.far=16;const l=new Ke,h=new O,c=new O,d=new O,p=new O;new O;const f=new Set;let y=!1,M=!1,m=0,u=0;const T=new Pn,E=new O,b=new O(0,1,0);function B(){if(e.xr.isPresenting&&i.baseSpace){s.position.set(0,0,0),s.rotation.set(0,0,0),s.updateMatrixWorld(!0),T.setFromAxisAngle(b,a.yaw),T.invert(),E.set(a.x,0,a.z).applyQuaternion(T).multiplyScalar(-1);const R=new XRRigidTransform({x:E.x,y:0,z:E.z},{x:T.x,y:T.y,z:T.z,w:T.w});e.xr.setReferenceSpace(i.baseSpace.getOffsetReferenceSpace(R))}else s.position.set(a.x,0,a.z),s.rotation.set(0,a.yaw,0),n.position.set(0,Sm,0),n.rotation.set(a.pitch,0,0),s.updateMatrixWorld(!0)}function A(R,z){const ee=a.x+R,ae=a.z+z;if(Hi(ee,ae))a.x=ee,a.z=ae;else if(Hi(ee,a.z))a.x=ee;else if(Hi(a.x,ae))a.z=ae;else return!1;return B(),!0}function P(R){!R||!Hi(R.x,R.z)||(a.x=R.x,a.z=R.z,B(),i.comfort&&(i.vignette=Math.max(i.vignette,.82)),i.setStatus("Teleported"))}function k(R){a.yaw=Zo(a.yaw+R*bm),B(),i.comfort&&(i.vignette=Math.max(i.vignette,.72))}i.applyPose=B,i.faceHall=()=>{const R=new Zt().setFromQuaternion(n.quaternion,"YXZ");a.yaw=Zo(0-R.y),B(),i.comfort&&(i.vignette=Math.max(i.vignette,.6))},i.goto=R=>{const z=om[R];z&&(a.x=z.x,a.z=z.z,a.yaw=z.yaw,a.pitch=z.pitch,i.mode=R,B(),i.comfort&&(i.vignette=.42),i.setStatus(Rm(R)),document.querySelectorAll("[data-zone]").forEach(ee=>{ee.classList.toggle("on",ee.dataset.zone===R)}))};const w=new tt(new Bs(.32,24).rotateX(-Math.PI/2),new Ut({color:16739860,transparent:!0,opacity:.9,depthWrite:!1}));w.position.y=.035,w.visible=!1,t.add(w);const v=[0,1].map(R=>{const z=e.xr.getController(R);return z.add(Em()),z.addEventListener("connected",ee=>{z.userData.input=ee.data,z.visible=!0}),z.addEventListener("disconnected",()=>{z.userData.input=null,z.visible=!1}),z.addEventListener("selectend",()=>he(z)),z.addEventListener("squeezestart",()=>{z.userData.squeezing=!0}),z.addEventListener("squeezeend",()=>Le(z)),t.add(z),z}),D=Tm();n.add(D);const Y=Am();n.add(Y),i.interactives.push(Y),e.xr.addEventListener("sessionstart",()=>{i.presenting=!0,i.baseSpace=e.xr.getReferenceSpace(),B(),i.setPresenting(!0)}),e.xr.addEventListener("sessionend",()=>{i.presenting=!1,i.baseSpace=null,B(),i.setPresenting(!1)}),window.addEventListener("keydown",R=>{f.add(R.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(R.code)&&R.preventDefault();const z={Digit1:"opener",Digit2:"hall",Digit3:"academy",Digit4:"podcast",Digit5:"quiz",Digit6:"sim",Digit7:"exit"};z[R.code]&&i.goto(z[R.code])}),window.addEventListener("keyup",R=>f.delete(R.code)),r.addEventListener("contextmenu",R=>R.preventDefault()),r.addEventListener("pointerdown",R=>{if(R.button===2||R.button===1){M=!0,m=R.clientX,u=R.clientY;try{r.setPointerCapture(R.pointerId)}catch{}}}),r.addEventListener("pointermove",R=>{if(M&&!e.xr.isPresenting){const z=R.clientX-m,ee=R.clientY-u;m=R.clientX,u=R.clientY,a.yaw-=z*.0042,a.pitch=Math.max(-1.05,Math.min(.7,a.pitch-ee*.0032)),B()}e.xr.isPresenting||K(j(R))}),r.addEventListener("pointerup",R=>{(R.button===2||R.button===1)&&(M=!1),R.button===0&&!M&&!e.xr.isPresenting&&se(R)}),r.addEventListener("pointercancel",()=>{M=!1});function W(R){const z=r.getBoundingClientRect();l.x=(R.clientX-z.left)/z.width*2-1,l.y=-((R.clientY-z.top)/z.height)*2+1}function j(R,z=i.interactives){return W(R),o.setFromCamera(l,n),o.intersectObjects(z,!1)[0]||null}function Q(R,z){return d.setFromMatrixPosition(R.matrixWorld),p.set(0,0,-1).transformDirection(R.matrixWorld),o.set(d,p),o.intersectObjects(z,!1)[0]||null}function K(R){let z="";if(R&&R.object.userData.kind==="panel"){const ee=ya(R.object,R.uv);ee&&(z=ee.id)}z!==i.hoverId&&(i.hoverId=z,i.screens.redraw("opener"),i.screens.redraw("academy"),i.screens.redraw("podcast"),i.screens.redraw("quiz"),i.screens.redraw("sim"),i.screens.redraw("exit"))}function se(R){i.screens.unlock();const z=j(R,i.interactives);if(z&&z.object.userData.kind==="panel"){const ae=ya(z.object,z.uv);if(ae){X(ae.id)||i.screens.onButton(ae.id);return}}const ee=j(R,i.floors);ee&&ee.object.userData.floor&&P(ee.point)}function X(R){return R==="pad-forward"?(ce(1,0,.55),!0):R==="pad-back"?(ce(-.7,0,.45),!0):R==="pad-turn-left"?(k(-1),!0):R==="pad-turn-right"?(k(1),!0):!1}function ce(R,z,ee){ne(),A(h.x*R*ee+c.x*z*ee,h.z*R*ee+c.z*z*ee)}function ne(){n.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6?h.set(-Math.sin(a.yaw),0,-Math.cos(a.yaw)):h.normalize(),c.crossVectors(h,wm).normalize()}function he(R){const z=Q(R,i.interactives),ee=R.userData.input,ae=!!(ee&&ee.hand);if(z&&z.object.userData.kind==="panel"){const re=ya(z.object,z.uv);if(re){i.screens.unlock(),X(re.id)||i.screens.onButton(re.id);return}}if(ae){const re=Q(R,i.floors);re&&re.object.userData.floor&&P(re.point)}}function Le(R){R.userData.squeezing=!1;const z=Q(R,i.floors);w.visible=!1,z&&z.object.userData.floor&&P(z.point)}function He(R){const z=e.xr.isPresenting;let ee=0;if(ne(),z){const re=e.xr.getSession();let ve=!1;if(re)for(const Ee of re.inputSources){Ee.hand&&(ve=!0);const Ge=Ee.gamepad;if(!Ge||Ee.hand)continue;const L=Ge.axes||[];let $e=L[2]||0,Ae=L[3]||0;if(Math.hypot(L[0]||0,L[1]||0)>Math.hypot($e,Ae)&&($e=L[0]||0,Ae=L[1]||0),Math.abs($e)<.18&&($e=0),Math.abs(Ae)<.18&&(Ae=0),Ee.handedness==="left"&&($e||Ae)){const _e=h.x*-Ae+c.x*$e,_=h.z*-Ae+c.z*$e;A(_e*1.7*R,_*1.7*R),ee=Math.max(ee,1.7*Math.hypot($e,Ae))}Ee.handedness==="right"&&($e>.65&&!y?(k(1),y=!0):$e<-.65&&!y?(k(-1),y=!0):Math.abs($e)<.3&&(y=!1))}Y.visible=ve;let Re=null;for(const Ee of v)Ee.userData.squeezing&&(Re=Ee);if(Re){const Ee=Q(Re,i.floors);Ee&&Ee.object.userData.floor&&Hi(Ee.point.x,Ee.point.z)?(w.visible=!0,w.position.set(Ee.point.x,.035,Ee.point.z)):w.visible=!1}else w.visible=!1;const Xe=v.map(Ee=>Q(Ee,i.interactives)).find(Boolean);Xe&&K(Xe)}else{let re=0,ve=0;if((f.has("KeyW")||f.has("ArrowUp"))&&(ve-=1),(f.has("KeyS")||f.has("ArrowDown"))&&(ve+=1),f.has("KeyA")&&(re-=1),f.has("KeyD")&&(re+=1),f.has("KeyQ")&&(k(-1),f.delete("KeyQ")),f.has("KeyE")&&(k(1),f.delete("KeyE")),re||ve){const Re=Math.hypot(re,ve);re/=Re,ve/=Re;const Xe=f.has("ShiftLeft")||f.has("ShiftRight")?.9:1.7,Ee=h.x*-ve+c.x*re,Ge=h.z*-ve+c.z*re;A(Ee*Xe*R,Ge*Xe*R),ee=Xe}}i.speed=ee,i.comfort&&ee>.4&&(i.vignette=Math.max(i.vignette,Math.min(.62,ee*.22))),i.vignette=Math.max(0,i.vignette-R*(ee>.4?.35:1.5)),D.material.opacity=i.comfort?i.vignette:0,D.visible=i.comfort&&i.vignette>.03;const ae=e.info.render;i.stats.calls=ae.calls,i.stats.triangles=ae.triangles}B(),i.inputUpdate=He}function Rm(i){return{opener:"Academy opener",hall:"Factory hall",academy:"Academy",podcast:"Podcast",quiz:"Quiz",sim:"Simulator",exit:"Exit"}[i]||i}const Pm="2026-10-11",Dm=[{id:"casting",name:"Casting"},{id:"stamping",name:"Stamping"},{id:"ie",name:"IE Methods"},{id:"ai",name:"AI for IE"},{id:"biw",name:"Body in White"},{id:"mw",name:"Machine Work"},{id:"ga",name:"General Assembly"},{id:"tocs",name:"Theory of Constraints: The Story"}],Im=JSON.parse(`[{"id":"v01","title":"Casting Shop 101: The Process Flow","shop":"casting","level":"All","duration":56.5,"src":"videos/v01.mp4?v=20261121b","summary":"An automotive aluminum die casting shop turns ingot and returns into machined, inspected parts. Each part number has its own routing; routings drive every capacity and labor calculation.","formula":"Routing = ordered operations + cycle time per operation","quiz":[{"q":"What drives every capacity and labor calculation in a casting shop?","o":["The routing of each part number","The paint color","The number of furnaces"],"a":0,"why":"Each part number has its own routing; routings drive capacity and labor math."}]},{"id":"v02","title":"Die Casting Machines (DCMs)","shop":"casting","level":"Tech","duration":64.3,"src":"videos/v02.mp4?v=20261121b","summary":"Hot chamber machines (zinc, small magnesium) keep the injection gooseneck in the melt; aluminum runs on cold chamber machines with a shot sleeve. The cycle runs close, dose, slow shot, fast shot, intensification, solidify, open/extract, spray. Clamp tonnage must resist metal pressure on the projected area.","formula":"Clamp force ≥ projected area × cavity pressure × safety factor","quiz":[{"q":"Which machine type runs aluminum?","o":["Hot chamber","Cold chamber with a shot sleeve","Injection molding"],"a":1,"why":"Aluminum runs on cold chamber machines with a shot sleeve."},{"q":"Clamp tonnage must resist…","o":["Metal pressure on the projected area","The weight of the die","Spray pressure"],"a":0,"why":"Clamp force must exceed metal pressure × projected area."}]},{"id":"v03","title":"Furnaces: Melting, Holding & Metal Quality","shop":"casting","level":"Tech","duration":59.3,"src":"videos/v03.mp4?v=20261121b","summary":"Central melters feed transfer ladles (degassing, drossing) that fill holding furnaces at each DCM. Hold temperature, hydrogen and dross drive quality and cost. Melt capacity must cover full shot weight, including runners, overflows and biscuits, plus melt loss.","formula":"Melt needed (kg/h) = Σ (shots/h × shot weight) ÷ (1 − melt loss)","quiz":[{"q":"Melt capacity must cover…","o":["Only the good part weight","Full shot weight plus melt loss","Only the runners"],"a":1,"why":"Shot weight includes runners, overflows and biscuit, plus melt loss."}]},{"id":"v04","title":"Dies: Cavities, Inserts, Thermal Control & Die Life","shop":"casting","level":"Tech","duration":59,"src":"videos/v04.mp4?v=20261121b","summary":"A die has a fixed cover half and moving ejector half, cavities (parts per shot), replaceable H13-type inserts, slides/cores, runners, gates, overflows and vents. Stable die temperature (cooling lines, die spray) prevents soldering and cracks. Die life is limited mainly by heat checking, erosion and soldering; manage it by shot count.","formula":"Parts per shot = number of cavities","quiz":[{"q":"Which mainly limits die life?","o":["Heat checking, erosion and soldering","Paint wear","Operator height"],"a":0,"why":"Die life is limited mainly by heat checking, erosion and soldering."},{"q":"How should die life be managed?","o":["By shot count","By calendar only","It can't be managed"],"a":0,"why":"Track and plan die maintenance by shot count."}]},{"id":"v05","title":"Die Changes & SMED","shop":"casting","level":"Engineer","duration":61.9,"src":"videos/v05.mp4?v=20261121b","summary":"SMED (Shigeo Shingo) separates internal work (machine stopped) from external work (machine running), converts internal to external, and streamlines the rest. On shared DCMs, shorter changeovers free capacity and allow smaller batches.","formula":"Hours freed = changes/week × minutes saved ÷ 60","quiz":[{"q":"In SMED, internal work is done…","o":["While the machine is stopped","While the machine runs","Outside the plant"],"a":0,"why":"Internal = machine stopped; move as much as possible to external."}]},{"id":"v06","title":"Trimming & Deburring","shop":"casting","level":"Tech","duration":46.6,"src":"videos/v06.mp4?v=20261121b","summary":"Castings leave the die with biscuit, runners, gates, overflows and flash. A trim press with a part-specific trim die shears them off; robots, brushes or operators deburr. Trimmed metal returns to the furnace. The trim step must keep pace with the DCM cycle.","formula":"Trim cycle ≤ DCM cycle (or the cell slows down)","quiz":[{"q":"What happens to trimmed metal (runners, overflows)?","o":["It returns to the furnace","It is sold as parts","It is painted"],"a":0,"why":"Trimmed metal is remelted."},{"q":"The trim step must…","o":["Keep pace with the DCM cycle","Run twice as slow","Happen in another plant"],"a":0,"why":"Otherwise the cell slows down."}]},{"id":"v07","title":"Downstream: Heat Treat, Impregnation, X-ray, Leak Test","shop":"casting","level":"Tech","duration":65.1,"src":"videos/v07.mp4?v=20261121b","summary":"T5 = aging only; T6 = solution treat, quench, age. Conventional HPDC can blister in T6, so T6 is mainly for high-vacuum (HVDC) structural castings; ordinary vacuum-assist parts can still blister. Vacuum impregnation seals porosity in pressure-tight parts. X-ray finds internal defects (ASTM E505 film / ASTM E2973 digital reference images for Al & Mg die castings). Leak testing (air pressure decay, helium) can become the bottleneck.","formula":"Station capacity = available s ÷ test cycle s × fixtures","quiz":[{"q":"What does T6 involve?","o":["Aging only","Solution treat, quench and age","Painting"],"a":1,"why":"T5 = aging only; T6 = solution treat, quench, age."},{"q":"Vacuum impregnation is used to…","o":["Seal porosity in pressure-tight parts","Increase shot speed","Cool the die"],"a":0,"why":"Resin fills and seals pores."}]},{"id":"v08","title":"Casting Defects, Scrap, Remelt & Yield","shop":"casting","level":"Engineer","duration":62.1,"src":"videos/v08.mp4?v=20261121b","summary":"Key defects: gas and shrink porosity, cold shuts, flash, soldering, cracks/hot tears. Casting yield = good casting weight ÷ shot weight. Returns are remelted but cost energy and melt loss. Pareto scrap by defect, cavity, machine and shift, and catch it before machining adds value.","formula":"Yield = good casting kg ÷ shot kg;  Scrap % = rejects ÷ produced","quiz":[{"q":"Casting yield equals…","o":["Good casting weight ÷ shot weight","Scrap ÷ good parts","Shots per hour"],"a":0,"why":"Yield = good casting weight ÷ shot weight."},{"q":"Why catch defects before machining?","o":["Machining adds value that is lost if the part is scrapped","Machines need rest","It doesn't matter"],"a":0,"why":"Scrap after machining wastes machine hours too."}]},{"id":"def1","title":"Gas vs Shrinkage Porosity: Read the Pore","shop":"casting","level":"Tech","duration":57.8,"src":"videos/def1.mp4?v=20261121b","summary":"Porosity is two defects with two different fixes. Gas porosity: usually round, smooth-walled pores (sometimes slightly flattened by pressure), often near the surface, from trapped air, lubricant gases or hydrogen. Shrinkage porosity: rough, irregular, branched (interdendritic) cavities where the solidifying metal contracts and is not fed, typically in thick sections and hot spots. Confirm with X-ray/CT or a metallographic section; mixed gas-shrinkage pores exist and a single random 2D section can mislead. Gas countermeasures: shot profile (controlled slow stage to purge air from the shot sleeve), vents and overflows, vacuum, minimal or less volatile die lubricant. Shrinkage countermeasures: intensification pressure, cooling of hot spots, local pressure pins, avoiding isolated thick sections. Published data point: in Szalva & Orbulov's vacuum study on AlSi9Cu3(Fe), porosity fell from 1.10% (no vacuum) to 0.47% at 70 mbar.","formula":"Round + smooth walls → likely gas;  jagged + branched → likely shrinkage","quiz":[{"q":"Round, smooth-walled pores usually point to…","o":["Gas porosity","Shrinkage porosity","Cold shut"],"a":0,"why":"Gas pores are typically round and smooth-walled."},{"q":"Which countermeasure targets shrinkage porosity?","o":["Intensification pressure","More die lube","Faster spray"],"a":0,"why":"Intensification helps feed solidifying metal."}]},{"id":"def2","title":"Cold Shuts, Soldering, Blisters, Flash & Heat Checking","shop":"casting","level":"Tech","duration":61.4,"src":"videos/def2.mp4?v=20261121b","summary":"Cold shut: two metal fronts that did not fuse; misrun: cavity not completely filled (both from lost fluidity/premature solidification, narrow sections or vent back-pressure). Soldering: casting alloy bonding to the die where the die surface gets too hot, commonly long thin cores and small inserts. Blister: surface eruption from expanding trapped gas, e.g. during heat treatment. Flash: thin fin at die partings, vents and around movable cores, from working pressure versus operating clearances (and clamp). Heat checking: thermal-fatigue crack network on the die surface that prints onto castings. First moves: cold shuts → faster fill/more gate area, metal temperature, venting; soldering → cool the hot spot, PVD coating; blisters → less trapped gas (vacuum, venting, less lube); flash → clamp force vs metal pressure, die fit; heat checking → smaller thermal swings, less spray. Fixes interact: in the published Armillotta et al. study a hotter die reduced cold shuts only with a fast fill.","formula":"Same symptom, many causes: confirm the defect type before changing settings","quiz":[{"q":"A cold shut is…","o":["Two metal fronts that did not fuse","A crack in the die","Flash at the parting line"],"a":0,"why":"Cold shut: two metal fronts that did not fuse."},{"q":"Soldering happens where…","o":["The die surface gets too hot","The metal is too cold","The part is painted"],"a":0,"why":"Casting alloy bonds to an overheated die surface."}]},{"id":"def3","title":"A Structured Troubleshooting Method","shop":"casting","level":"Engineer","duration":57.2,"src":"videos/def3.mp4?v=20261121b","summary":"Six steps: 1) Define the defect (photos, X-ray, location, when it started). 2) Pareto by defect, cavity, machine and shift. 3) Fishbone (Ishikawa) brainstorm of causes by category. 4) 5 Whys on the top suspects, backing each answer with data. 5) Designed experiment (DOE): a full factorial tests every combination of factor levels; replicate, randomize run order, read interaction plots, not just main effects. 6) Confirm at the new settings, then standardize and monitor. Example from a published case (Hossin, Linköping University, 2026): porosity causes grouped under Machine, Process, Lubrication, Mold, Melt, Part and Environment; a team vote picked four controllable, measurable factors for the DOE.","formula":"Define → Pareto → Fishbone → 5 Whys → DOE → Verify & standardize","quiz":[{"q":"What does a Pareto chart help you do?","o":["Find the biggest defect categories","Measure hardness","Set clamp force"],"a":0,"why":"Pareto by defect, cavity, machine and shift."},{"q":"A full factorial DOE tests…","o":["Every combination of factor levels","Only one factor","No factors"],"a":0,"why":"Full factorial = all combinations."}]},{"id":"def4","title":"Published Case Study: DOE vs Porosity in a 14 kg Housing","shop":"casting","level":"Engineer","duration":63.3,"src":"videos/def4.mp4?v=20261121b","summary":"Published case study: Hossin (2026), Linköping University master's thesis at a major Swedish HPDC plant. Symptom: 14 kg AlSi9Cu3 truck flywheel housing, ≈48,000/year, scrap ≈7.2%; porosity ≈16% of scrap at end of line and 29% in post-machining data (pores often appear only after machining). Diagnosis: Pareto, interviews, Ishikawa diagram and voting selected four factors: melt temperature (680/720 °C), first-stage velocity (0.16/0.21 m/s), second-stage velocity (4.0/4.6 m/s), first-stage length (421/461 mm). 2-level full factorial, 2 replicates = 32 randomized runs, X-ray porosity index, Minitab. Root cause finding: interactions (melt temp × first-stage length; first × second-stage velocity) drive porosity. Predicted lowest porosity: 720 °C, 0.16 m/s, 4.6 m/s, 421 mm. Limitation stated by the thesis: production implementation/validation not covered.","formula":"Lowest predicted porosity: high melt temp + low 1st-stage velocity + high 2nd-stage velocity + short 1st stage","quiz":[{"q":"How many runs did the published DOE use?","o":["32 randomized runs","4 runs","1,000 runs"],"a":0,"why":"2-level full factorial, 4 factors, 2 replicates = 32 runs."}]},{"id":"def5","title":"Published Case Study: Cold Shuts on a Cosmetic Zinc Part","shop":"casting","level":"Tech","duration":61.3,"src":"videos/def5.mp4?v=20261121b","summary":"Published case study: Armillotta, Fasoli & Guarinoni (Politecnico di Milano with Bruschi SpA), Int J Adv Manuf Technol. Symptom: frequent cold shuts on an espresso-machine boiler casing (Zamak 5, 3 mm walls, hot-chamber, 420 °C metal, 0.76 m/s fast shot). Diagnosis: simulation outputs such as air backpressure, flow length and air-contact time did not match defect locations; metal temperature at end of fill did (≈405 °C where streams meet and ≈395 °C in high surface-to-volume zones vs ≈420 °C elsewhere). Root cause: premature solidification. Experiments: plunger velocity had the largest effect; a hotter die helped only with a fast fill; keep die spray minimal. Fix (second version of the casing, new die): gate area ≈ +50% without thicker gates, five gates with asymmetric profiles, cooling channels designed to avoid hot spots; gate velocity ≈45 m/s, fill in 14 ms, simulated end-of-fill temps above 415 °C. Result: flow defects nearly absent; authors report a 'negligible rate of rejects' (no percentage given).","formula":"Cold flow risk rises as metal temperature at end of fill falls → shorten fill time first","quiz":[{"q":"What was the root cause of the cold shuts in the zinc case?","o":["Premature solidification","Too much vacuum","Wrong paint"],"a":0,"why":"Metal temperature at end of fill matched defect locations."}]},{"id":"def6","title":"Published Case Study: PVD Coating vs Soldering & Die Spray","shop":"casting","level":"Manager","duration":63.3,"src":"videos/def6.mp4?v=20261121b","summary":"Published case study (vendor co-authored): Bell et al., Die Casting Engineer, Sept 2019; lead author is Phygen's CEO, with co-authors from Mercury Castings and The Midson Group. Symptom/root cause (Part 1): soldering occurs when the die surface gets too hot, commonly on long thin cores and small inserts; heavy spraying, the usual fix, over-cools surrounding die faces. Fix: the whole cavity of a balance shaft housing die (≈1¾ lb part, 700-ton machine) coated with AlCrN PVD. Reported results: die spray time −85% (spray not eliminated), cycle rate +12%, internal quality appeared higher (less entrapped gas), and after 70,000+ shots the coating appeared to be surviving, with significantly less heat checking reported than with previous uncoated dies. Estimated savings over 70,000 shots as % of tool cost: die repair 10%, lubricant 5%, faster cycle 5%, extended die life 25% (estimate) = 45%, minus 20% coating cost = net +25%. These are estimates by the authors; the lead author is the coating supplier's CEO.","formula":"Net benefit = savings (repair + lube + cycle + die life) − coating cost   [estimates]","quiz":[{"q":"What did the PVD coating case report for die spray time?","o":["About −85%","About +85%","No change"],"a":0,"why":"Spray time fell about 85% (not eliminated). Vendor co-authored."}]},{"id":"def7","title":"AI Search Over Your Own Shop Logs (RAG)","shop":"casting","level":"Manager","duration":65.6,"src":"videos/def7.mp4?v=20261121b","summary":"Concept: retrieval-augmented generation (RAG, Lewis et al. 2020) pairs a language model with a searchable index of documents, so answers are grounded in retrieved passages that can be shown as sources. For a plant: index your own maintenance logs, process sheets and troubleshooting reports; ask a question; retrieve the most relevant passages; the model drafts an answer citing them; an engineer verifies and decides. The demo log in the video is EXAMPLE, FICTIONAL DATA. Risks: confabulation (confident wrong answers), data privacy and information security (NIST AI 600-1); prompt injection, sensitive information disclosure and vector/embedding weaknesses (OWASP Top 10 for LLM Applications 2026); shop shorthand that generic NLP tools handle poorly (NIST Technical Language Processing). Controls: decide what may leave the plant (on-prem or contract-controlled cloud), access control, show sources, pilot one line and measure time-to-find, use the NIST AI RMF 1.0 (under revision; Govern, Map, Measure, Manage). No adoption statistics are claimed.","formula":"Answer = model + retrieved passages from YOUR documents (always show the sources)","quiz":[{"q":"In RAG, answers are grounded in…","o":["Retrieved passages from your documents","Random guesses","The machine's PLC"],"a":0,"why":"Retrieval-augmented generation cites retrieved passages."},{"q":"Who should verify an AI answer from shop logs?","o":["An engineer","Nobody","The AI itself"],"a":0,"why":"An engineer verifies and decides."}]},{"id":"v09","title":"CNC Machining of Castings","shop":"casting","level":"Tech","duration":56,"src":"videos/v09.mp4?v=20261121b","summary":"HMCs dominate high-volume casting machining (chip evacuation, rotary B-axis, pallet changers); VMCs suit simpler parts. Fixtures locate on casting datums; each operation needs a fixture and program. Tool-life management and broken-tool detection protect uptime and quality.","formula":"CNC cycle = cutting + tool changes + rapids + pallet swap","quiz":[{"q":"Which machine type dominates high-volume casting machining?","o":["HMC (horizontal machining center)","Lathe only","Manual mill"],"a":0,"why":"HMCs: chip evacuation, B-axis, pallet changers."}]},{"id":"v10","title":"Mikron Machines: Two Different Mikrons","shop":"casting","level":"Tech","duration":62.6,"src":"videos/v10.mp4?v=20261121b","summary":"MIKRON MILL: high-speed/5-axis milling centers (MILL S, X, P) from the former GF Machining Solutions, now part of United Machining Solutions (2025) under a trademark licence from Mikron. Mikron Machining (Mikron Group, Switzerland): Multistep XT-200 and transfer systems for high-volume precision parts.","formula":"Transfer machine output/h = 3600 ÷ slowest station cycle (s) × availability","quiz":[{"q":"MIKRON MILL and Mikron Machining are…","o":["Two different companies/brands","The same company","Both die casting machines"],"a":0,"why":"They are two different Mikrons."}]},{"id":"v11","title":"CMM & Metrology Basics","shop":"casting","level":"Tech","duration":55.9,"src":"videos/v11.mp4?v=20261121b","summary":"CMM types: bridge (most common, accurate), gantry (large parts), cantilever (open access), horizontal arm (large parts, lower accuracy), plus portable arms and 3D scanners. Touch-trigger probes take discrete points; scanning gives dense form data. GD&T (ASME Y14.5-2018 in the US) defines datums and tolerances; casting and machining datums must align.","formula":"Inspection load (min) = parts sampled × CMM minutes per part","quiz":[{"q":"Which CMM type is most common and accurate?","o":["Bridge","Horizontal arm","Portable arm"],"a":0,"why":"Bridge CMMs are the most common and accurate."},{"q":"GD&T defines…","o":["Datums and tolerances","Shot speeds","Furnace temperatures"],"a":0,"why":"GD&T (ASME Y14.5) defines datums and tolerances."}]},{"id":"v12","title":"SPC & Cp/Cpk","shop":"casting","level":"Engineer","duration":51.2,"src":"videos/v12.mp4?v=20261121b","summary":"SPC control charts detect special causes; control limits come from the process, not the drawing. Cp = (USL−LSL)/6σ measures spread only; Cpk uses the nearer spec limit /3σ. 1.33 is a common minimum; AIAG PPAP asks Ppk ≥ 1.67 for initial process studies.","formula":"Cp = (USL − LSL) / 6σ;   Cpk = min(USL − μ, μ − LSL) / 3σ","quiz":[{"q":"Control limits come from…","o":["The process","The drawing","The customer"],"a":0,"why":"Control limits come from the process, not the drawing."},{"q":"A common minimum Cpk is…","o":["1.33","0.5","10"],"a":0,"why":"1.33 is a common minimum."}]},{"id":"v12b","title":"MSA (Gage R&R) & PPAP","shop":"casting","level":"Engineer","duration":33.5,"src":"videos/v12b.mp4?v=20261121b","summary":"Before trusting data, check the gage: Gage R&R splits measurement variation into repeatability and reproducibility (<10% acceptable, 10-30% case by case, >30% not acceptable). PPAP approves new or changed parts. PPAP has 18 elements and five submission levels (AIAG).","formula":"%GRR = gage variation ÷ tolerance (or total variation)","quiz":[{"q":"A Gage R&R under 10% is…","o":["Acceptable","Not acceptable","Case by case"],"a":0,"why":"<10% acceptable, 10-30% case by case, >30% not acceptable."},{"q":"How many submission levels does PPAP have?","o":["Five","Three","Eighteen"],"a":0,"why":"PPAP has 18 elements and five submission levels (AIAG)."}]},{"id":"v13","title":"Capacity Basics: Parts per Shift","shop":"casting","level":"Engineer","duration":51.1,"src":"videos/v13.mp4?v=20261121b","summary":"Good parts = planned time ÷ ideal cycle × cavities × OEE. Use the ideal cycle because OEE already includes downtime, slow cycles and scrap. Then scale by shifts and days and check every downstream step.","formula":"Good parts = (planned s ÷ ideal cycle s) × cavities × OEE","quiz":[{"q":"Why use the ideal cycle in the capacity formula?","o":["OEE already includes downtime and slow cycles","It is faster to type","It ignores scrap"],"a":0,"why":"Using the actual cycle would double-count losses."}]},{"id":"v14","title":"Shared Machines (1): The Hours-Required Method","shop":"casting","level":"Engineer","duration":42.4,"src":"videos/v14.mp4?v=20261121b","summary":"For shared machines, convert weekly demand per part number into machine hours (demand ÷ cavities × cycle ÷ 3600), add changeover hours, and compare with effective available hours (planned hours × OEE). All numbers in the video are examples; part 2 finds the bottleneck.","formula":"Load % = Σ (demand ÷ cav × cycle ÷ 3600 + changeover h) ÷ effective h","quiz":[{"q":"Machine hours per part = demand ÷ cavities × cycle ÷ …","o":["3600","60","100"],"a":0,"why":"Cycle in seconds ÷ 3600 gives hours."}]},{"id":"v14b","title":"Shared Machines (2): Finding & Fixing the Bottleneck","shop":"casting","level":"Engineer","duration":45.7,"src":"videos/v14b.mp4?v=20261121b","summary":"Load % per machine = (run hours of assigned parts + changeover hours) ÷ effective hours. In the example, DCM-2 running A + C is at 101% (bottleneck); moving C to DCM-3 (if die, tonnage and connections fit) balances the shop at 89% / 56% / 89%. Keep a die-to-machine compatibility matrix and re-run when the mix changes.","formula":"Load % = Σ (demand ÷ cav × cycle ÷ 3600 + changeover h) ÷ effective h","quiz":[{"q":"A machine loaded above 100% is…","o":["A bottleneck","Idle","Perfect"],"a":0,"why":"In the example DCM-2 at 101% was the bottleneck."}]},{"id":"v15","title":"Utilization vs Efficiency vs OEE","shop":"casting","level":"All","duration":51.4,"src":"videos/v15.mp4?v=20261121b","summary":"Utilization = run time ÷ scheduled (or calendar) time: how busy. Efficiency = actual output ÷ standard output (same as earned hours ÷ actual hours): speed vs standard. OEE = Availability × Performance × Quality: good parts vs ideal in planned time. Always state the time base.","formula":"Utilization = run ÷ scheduled;  Efficiency = actual output ÷ standard output (same as earned hours ÷ actual hours);  OEE = A × P × Q","quiz":[{"q":"Which metric compares good parts with ideal output in planned time?","o":["OEE","Utilization","Headcount"],"a":0,"why":"OEE = Availability × Performance × Quality."}]},{"id":"v16","title":"OEE Deep Dive & the Six Big Losses","shop":"casting","level":"Engineer","duration":66.4,"src":"videos/v16.mp4?v=20261121b","summary":"OEE = Availability × Performance × Quality. A = run ÷ planned time; P = ideal cycle × total count ÷ run time; Q = good ÷ total. Nakajima's six big losses: breakdowns, setups (availability); minor stops, reduced speed (performance); defects, start-up rejects (quality). 85% is a commonly cited 'world-class' reference.","formula":"OEE = A × P × Q = (good count × ideal cycle) ÷ planned time","quiz":[{"q":"Breakdowns and setups are losses of…","o":["Availability","Quality","Performance"],"a":0,"why":"Nakajima's six big losses: breakdowns and setups hit availability."}]},{"id":"toc1","title":"Theory of Constraints: The Five Focusing Steps","shop":"casting","level":"All","duration":53.5,"src":"videos/toc1.mp4?v=20261121b","summary":"Goldratt's Theory of Constraints (introduced in his 1984 novel The Goal): every system has at least one constraint, and output only rises if more flows through it. In Goldratt's words: \\"An hour lost at a bottleneck is an hour lost for the total system. An hour saved at a non-bottleneck is just a mirage.\\" Five focusing steps: Identify, Exploit, Subordinate, Elevate, then Repeat without letting inertia become the constraint. Constraints can be equipment, people, policy or the market.","formula":"System output = output of the constraint","quiz":[{"q":"Which is the first focusing step?","o":["Identify the constraint","Elevate","Buy machines"],"a":0,"why":"Identify, Exploit, Subordinate, Elevate, Repeat."},{"q":"An hour saved at a non-bottleneck is…","o":["A mirage","Worth double","Lost forever"],"a":0,"why":"Goldratt: 'just a mirage'."}]},{"id":"toc2","title":"Finding the Real Bottleneck","shop":"casting","level":"Tech","duration":63.8,"src":"videos/toc2.mp4?v=20261121b","summary":"Ways to find the bottleneck: load % (required ÷ available hours, the planning view); queues/WIP that often pile up in front of it (only works if there is room to queue); utilization (easy, but research shows it can point at the wrong machine, especially when bottlenecks shift); and Roser's active period method (the machine with the longest active stretch without waiting, counting work, changeovers and repairs, is the bottleneck right now; needs status data for every machine). On the floor, use the bottleneck walk: starved machines and nearly empty buffers point upstream, blocked machines and nearly full buffers point downstream, and the bottleneck is where the arrows meet. A breakdown is a temporary bottleneck, not the TOC constraint.","formula":"Starved / empty buffer → look upstream;  blocked / full buffer → look downstream","quiz":[{"q":"Starved machines and nearly empty buffers point…","o":["Upstream to the bottleneck","Downstream","Nowhere"],"a":0,"why":"The bottleneck walk: starvation points upstream."}]},{"id":"toc3","title":"Worked Example: DCM → Trim → CNC → CMM","shop":"casting","level":"Engineer","duration":64.9,"src":"videos/toc3.mp4?v=20261121b","summary":"Worked example (all numbers are examples). Demand 9,000 good parts/week. 2% scrap after CNC and 5% casting scrap mean 9,184 parts must be machined and 9,667 castings made (≈ 4,834 shots with 2 cavities). With 90 effective h per machine per week: DCM ×2 = 4,834 × 75 s + 4 die changes × 1.5 h + 40 h for shared part C = 146.7 of 180 h (82%); trim = 4,834 × 20 s = 26.9 of 90 h (30%); CNC ×4 = 9,184 × 140 s = 357.2 of 360 h (99%); CMM = 184 samples (1 in 50) × 12 min + 30 h other lines = 66.8 of 90 h (74%). The CNC cell is the constraint, not the DCMs.","formula":"Starts at a step = good demand ÷ yield of all later steps;  Load % = required h ÷ available h","quiz":[{"q":"In the worked example, which step was the constraint?","o":["The CNC cell","The DCMs","Trim"],"a":0,"why":"CNC at 99% load was the constraint."}]},{"id":"toc4","title":"Exploit & Subordinate: Drum-Buffer-Rope","shop":"casting","level":"Engineer","duration":52.4,"src":"videos/toc4.mp4?v=20261121b","summary":"Exploit the constraint (the CNC cell in the example): stagger breaks so it never idles, put a quality check in front so it only processes good castings, move maintenance and tool presetting outside its run time, cut its changeovers, and make it first in line for maintenance. Subordinate with drum-buffer-rope: the drum is the constraint's schedule, the buffer is a time buffer of good castings in front of it, and the rope releases work only as fast as the drum consumes it. Manage the buffer by color (green OK, yellow check, red expedite) and fix the causes of red upstream. Non-constraints need spare (sprint) capacity; don't run them flat out just to look busy. Example: 103 parts/h × 8 h ≈ 824 castings in the buffer, about 8 h of added lead time (Little's law). Example numbers in the video are illustrative.","formula":"Buffer (parts) ≈ constraint rate × buffer time;  Little's law: WIP = throughput × lead time","quiz":[{"q":"In drum-buffer-rope, the drum is…","o":["The constraint's schedule","The furnace","The scrap bin"],"a":0,"why":"The drum is the constraint's schedule."}]},{"id":"toc5","title":"Throughput Accounting: What a Constraint Hour Is Worth","shop":"casting","level":"Manager","duration":69.2,"src":"videos/toc5.mp4?v=20261121b","summary":"Throughput accounting (Goldratt): Throughput T = sales − totally variable cost (in die casting, mostly metal); Investment I = money tied up in inventory, machines and buildings; Operating expense OE = the rest (payroll, maintenance, utilities, rent). Net profit = T − OE; ROI = (T − OE) ÷ I. When a resource is the constraint, compare parts and orders by T per constraint minute, and value a lost constraint hour at the T it would have produced. Scrap after the constraint wastes constraint time; machining can open hidden porosity, so impregnation is usually done after final machining; alternatives are to pre-machine (cube) early and impregnate then, or leak test finished parts and impregnate only the failures (fix-on-fail). In the example, a lost CNC hour ≈ 25.7 parts × 98% good × $28 ≈ $705 of throughput. With several constraints, check decisions with a full model. Example numbers in the video are illustrative.","formula":"T = sales − TVC;  NP = T − OE;  ROI = NP ÷ I;  rank by T ÷ constraint minutes","quiz":[{"q":"Throughput T equals…","o":["Sales − totally variable cost","Sales − payroll","Profit × 2"],"a":0,"why":"T = sales − totally variable cost."}]},{"id":"toc6","title":"Capacity vs Demand: Elevate, Add & the Moving Bottleneck","shop":"casting","level":"Manager","duration":65.8,"src":"videos/toc6.mp4?v=20261121b","summary":"Plan capacity against demand month by month: required hours per resource group (demand ÷ yield × cycle ÷ cavities + changeovers) vs available hours. Don't plan resources near 100%: Kingman's formula (an approximation for a single-server queue) says queue time grows with u ÷ (1 − u), which is 4 at 80%, 9 at 90% and 19 at 95%, multiplied by variability and process time. Elevate, usually cheaper options first: exploit, overtime on the constraint only, offload to an alternate machine or routing, add a shift or people, subcontract, and buy equipment as a last resort. After elevating, the constraint moves: in the example, a 5th HMC drops CNC load to 79%; the DCMs (82%) are now the most loaded resource and become the next constraint as demand grows (until then, the market is the constraint). Product mix and breakdowns make bottlenecks wander, so re-run the load model when the forecast or mix changes.","formula":"Queue time ∝ u ÷ (1 − u)  (Kingman);  Load % = required h ÷ available h","quiz":[{"q":"Per Kingman's approximation, queue time factor u ÷ (1 − u) at 90% is…","o":["9","4","1"],"a":0,"why":"4 at 80%, 9 at 90%, 19 at 95%."}]},{"id":"v17","title":"Labor Planning: Takt, Headcount & Relief","shop":"casting","level":"Manager","duration":60.1,"src":"videos/v17.mp4?v=20261121b","summary":"Takt = available time ÷ demand. Operators = manual work content ÷ takt. Headcount = operators × (1 + relief) ÷ (1 − absenteeism), rounded up. Use man-machine charts to see how many automated cells one operator can tend, and a skill matrix to cover shared machines.","formula":"Takt = available time ÷ demand;  Headcount = ⌈work ÷ takt × (1 + relief) ÷ (1 − absent)⌉","quiz":[{"q":"Takt time equals…","o":["Available time ÷ demand","Demand ÷ cycle","Headcount × hours"],"a":0,"why":"Takt = available time ÷ demand."}]},{"id":"v18","title":"Lean in a Casting Shop","shop":"casting","level":"All","duration":60.4,"src":"videos/v18.mp4?v=20261121b","summary":"Value stream mapping (walk the flow, data boxes, inventory triangles, lead time vs value-added time), 5S (Sort, Set in order, Shine, Standardize, Sustain), standard work (takt, sequence, standard WIP), and kaizen through PDCA.","formula":"Lead time ≫ value-added time  (VSM timeline)","quiz":[{"q":"What are the 5S?","o":["Sort, Set in order, Shine, Standardize, Sustain","Speed, Safety, Scrap, Shift, Stock","None"],"a":0,"why":"5S: Sort, Set in order, Shine, Standardize, Sustain."}]},{"id":"v19","title":"TPM & Maintenance for DCMs and CNCs","shop":"casting","level":"Tech","duration":62.3,"src":"videos/v19.mp4?v=20261121b","summary":"TPM's eight pillars (on a 5S base) include autonomous and planned maintenance. DCM checks: hydraulics, shot end (plunger tip, sleeve), die thermal units, spray, tie bars. CNC checks: spindle, coolant, lube, chip conveyor, pallet changer. Track MTBF and MTTR; use condition monitoring and shot data trends.","formula":"MTBF = run time ÷ failures;  MTTR = repair time ÷ failures;  A ≈ MTBF ÷ (MTBF + MTTR)","quiz":[{"q":"Which pair are TPM maintenance pillars?","o":["Autonomous and planned maintenance","Painting and plating","Sales and marketing"],"a":0,"why":"TPM includes autonomous and planned maintenance."}]},{"id":"v20","title":"KPIs & the Manager View","shop":"casting","level":"Manager","duration":58.9,"src":"videos/v20.mp4?v=20261121b","summary":"Managers run the shop through KPIs: safety, scrap % and customer ppm, OEE (especially the bottleneck), uptime/MTBF/MTTR, labor productivity, cost per good part, on-time delivery. Capex (e.g., a new DCM) only after proving the bottleneck and exhausting cheaper options.","formula":"Cost per good part = total cost ÷ good parts","quiz":[{"q":"When should capex like a new DCM be considered?","o":["After proving the bottleneck and exhausting cheaper options","First","Never"],"a":0,"why":"Prove the bottleneck and try cheaper options first."}]},{"id":"v21","title":"Role Guide: IE Technician vs Engineer vs Manager","shop":"casting","level":"All","duration":53.1,"src":"videos/v21.mp4?v=20261121b","summary":"IE technicians collect data and run time studies, maintain standards and routings, and support kaizen. IE engineers build capacity and labor models, design layouts, launch parts and lead improvement projects. IE managers own capacity strategy, budgets, labor plans and capex, and build the CI culture.","formula":"Same shop, three horizons: shift → quarter → years","quiz":[{"q":"Who typically owns capacity strategy and capex?","o":["IE manager","IE technician","Operator"],"a":0,"why":"IE managers own capacity strategy, budgets and capex."}]},{"id":"v22","title":"How Industrial Engineers Use AI in Casting & Machining","shop":"casting","level":"All","duration":62.9,"src":"videos/v22.mp4?v=20261121b","summary":"AI use cases: predictive maintenance from machine data, vision/X-ray defect detection, shot-data scrap prediction and process optimization, digital twins, shared-machine scheduling, OEE/downtime analytics, and gen-AI for drafting standard work and reports. Start with one painful KPI, clean data, a simple baseline, and a pilot with humans in the loop.","formula":"Start: 1 KPI → clean data → simple baseline → pilot → standardize","quiz":[{"q":"A good way to start with AI is…","o":["One painful KPI and a pilot with humans in the loop","Automate everything at once","Skip data cleaning"],"a":0,"why":"Start small, clean data, simple baseline, pilot."}]},{"id":"st01","title":"Stamping Shop 101: From Coil to Body Panel","shop":"stamping","level":"All","duration":50.8,"src":"videos/st01.mp4?v=20261121b","summary":"A stamping shop turns steel or aluminum coil into body panels and structural parts. Coils are straightened or leveled (to remove coil set and crossbow), cut into blanks (blanking press or laser blanking), then formed in a press line: typically draw, then trim, flange and pierce operations. Finished panels are racked and sent to the body shop, where they are joined into the body in white. Process control matters more with AHSS because the manufacturing window is smaller.","formula":"Coil → straighten/level → blank → draw → trim / flange / pierce → rack → body shop","quiz":[{"q":"What usually happens right after the coil is straightened or leveled?","o":["Painting","Cutting it into blanks","Welding into the body"],"a":1,"why":"Flat coil is cut into blanks (blanking press or laser) before forming."},{"q":"Which operation normally comes first in the press line?","o":["Draw","Trim","Pierce"],"a":0,"why":"The draw die forms the main shape; trim, flange and pierce follow."}]},{"id":"st02","title":"Press Types: Mechanical, Hydraulic & Servo","shop":"stamping","level":"Tech","duration":49.4,"src":"videos/st02.mp4?v=20261121b","summary":"Mechanical presses use an electric motor and a flywheel that stores kinetic energy, released through cranks, knuckle joints or links; they are fast but full tonnage is only near bottom dead center. Hydraulic presses drive the ram with hydraulic cylinders and can deliver force through the stroke. Servo presses (servo-mechanical or servo-hydraulic) give programmable control of slide position, direction and speed: they can slow down just before contact to cut impact and snap-through shock, dwell at the bottom, and keep full tonnage at lower strokes per minute.","formula":"Mechanical: speed + flywheel energy;  Hydraulic: force through stroke;  Servo: programmable motion","quiz":[{"q":"Where does a mechanical press store the energy it uses each stroke?","o":["In a flywheel","In a battery","In the die"],"a":0,"why":"An electric motor spins a large flywheel that stores kinetic energy."},{"q":"What can a servo press do that a conventional mechanical press can't?","o":["Run without a die","Program slide speed and position","Form parts without force"],"a":1,"why":"Servo presses allow programmable slide motion, e.g. slowing just before contact."}]},{"id":"st03","title":"Tandem, Transfer & Progressive Lines","shop":"stamping","level":"Tech","duration":50.8,"src":"videos/st03.mp4?v=20261121b","summary":"Tandem lines are a row of separate presses with handling (robots or dedicated automation) between them; their smaller individual dies are easier to work on and they are flexible, but they sacrifice some output (AIDA's view in Gardner Web). Crossbar transfer presses have an individual slide per forming station and move parts with suction-cup crossbars; Schuler recommends them for large panels like body sides. Transfer speed, not only strokes per minute, limits output. Progressive dies feed a coil strip through several stations in one die, with the part attached to the strip until the last station; they suit smaller parts.","formula":"Line output ≈ min(press SPM, safe transfer speed) × parts per stroke","quiz":[{"q":"In a progressive die, how does the part move between stations?","o":["By crossbar","Attached to the coil strip","By hand"],"a":1,"why":"The strip carries the part through stations until it is cut off at the end."},{"q":"What is a key advantage of a tandem line?","o":["Highest possible output","Flexibility and easier-to-work-on dies","No automation needed"],"a":1,"why":"Tandem lines use smaller individual dies; they trade some output for flexibility."}]},{"id":"st04","title":"Blanking, Cut Edges & Laser Blanking","shop":"stamping","level":"Tech","duration":45.6,"src":"videos/st04.mp4?v=20261121b","summary":"A mechanically sheared edge has four zones: rollover, burnish, fracture and burr. Cutting work-hardens the edge (the affected zone can reach about half the sheet thickness), which is why AHSS edges can split at lower strains. For mild and HSLA steels, typical practice targeted burr height below about 10% of thickness; exceeding it usually triggered sharpening or replacing trim steels. Laser blanking (e.g. Schuler DynamicFlow, vendor data on AHSS Insights) cuts blanks from a moving coil without dies: no die changes, up to 45 parts per minute and OEE up to 80% are claimed; outer body parts typically 12-25 SPM on two heads.","formula":"Burr check (mild/HSLA practice): burr height < ~10% of sheet thickness","quiz":[{"q":"Which is NOT one of the four zones of a sheared edge?","o":["Burnish","Burr","Weld nugget","Rollover"],"a":2,"why":"A sheared edge has rollover, burnish, fracture and burr zones."},{"q":"Why does laser blanking avoid die changes?","o":["It uses no blanking dies","It runs only one part","Dies are changed automatically"],"a":0,"why":"Laser blanking cuts the blank shape with lasers, so there is no blanking die to change."}]},{"id":"st05","title":"Tonnage, Energy & Strokes per Minute","shop":"stamping","level":"Engineer","duration":55.5,"src":"videos/st05.mp4?v=20261121b","summary":"A press needs enough force (tonnage), energy and power. On a mechanical press, available tonnage drops away from bottom dead center: AHSS Insights shows a 600-ton press with only about 250 tons available about 3 in above BDC (de-rated tonnage). Flywheel energy falls with speed: dropping from 24 to 12 SPM cut available energy to 25%. Old rules of thumb (cutting force = perimeter × thickness × shear strength) can mislead with AHSS: only 20-50% of a trim is actual shearing, and shear strength should be measured per grade. Worked example (illustrative numbers): a 25 mm hole in 1.5 mm sheet at an assumed 300 MPa shear strength needs about 35 kN (~3.6 t).","formula":"Cutting force ≈ cut length × thickness × shear strength (rule of thumb; verify for AHSS)","quiz":[{"q":"In the AHSS Insights example, how much of a 600-ton press's rating was available about 3 inches above bottom dead center?","o":["About 600 tons","About 250 tons","About 50 tons"],"a":1,"why":"De-rated tonnage: only about 250 tons were available at that point."},{"q":"Halving speed from 24 to 12 SPM on a flywheel press left how much energy?","o":["25%","50%","100%"],"a":0,"why":"The example shows available energy falling to 25% of rated."}]},{"id":"st06","title":"Dies: Draw, Trim, Flange & Pierce","shop":"stamping","level":"Tech","duration":39.6,"src":"videos/st06.mp4?v=20261121b","summary":"A line of dies makes one panel: the draw die forms the shape while the binder (blankholder) controls metal flow, often with draw beads; trim dies cut off excess; flange dies bend edges; pierce dies punch holes; cams allow cutting or forming at angles. Die radii must be balanced: large radii promote flow and can cause wrinkles, small radii restrict flow and can cause splits. Dies are built from cast iron (e.g. G2500, D6510), cast steel, or tool steels (e.g. D2) depending on wear and strength needs. Nitrogen die cushions must provide enough force to set draw beads in AHSS.","formula":"Large radius → more flow (wrinkle risk);  small radius → less flow (split risk)","quiz":[{"q":"What does the binder (blankholder) control in a draw die?","o":["Paint thickness","Metal flow into the die","Press speed"],"a":1,"why":"The binder holds the blank and controls how metal flows in."},{"q":"A die radius that is too small tends to cause…","o":["Wrinkles","Splits","Burrs"],"a":1,"why":"Small radii restrict metal flow and may lead to splits."}]},{"id":"st07","title":"Quick Die Change: From Hours to Minutes","shop":"stamping","level":"Engineer","duration":46.1,"src":"videos/st07.mp4?v=20261121b","summary":"Quick Die Change (QDC) began at Toyota: Taiichi Ohno saw Danly presses with rapid die change in 1955 and Toyota bought several for its Motomachi plant; Shigeo Shingo later popularized the method as SMED. 'Single minute' means under 10 minutes; OTED targets under 100 seconds. Key techniques: separate internal (press stopped) from external (press running) work, convert internal to external, standardize function, use functional clamps, intermediate jigs, parallel operations, eliminate adjustments, mechanize. The Harbour Report's stamping index included average die changeover time.","formula":"Changeover = internal time (press stopped) → move work to external","quiz":[{"q":"In SMED, what is 'external' setup?","o":["Work done while the press is running","Work done outside the plant","Work done by a supplier"],"a":0,"why":"External setup can be done without stopping the line."},{"q":"What does 'single minute' in SMED mean?","o":["Exactly one minute","Under 10 minutes","Under one hour"],"a":1,"why":"Single-digit minutes: less than 10 minutes."}]},{"id":"st08","title":"Press Automation: Destackers, Crossbars & Robots","shop":"stamping","level":"Tech","duration":38.6,"src":"videos/st08.mp4?v=20261121b","summary":"Automation feeds and moves parts: destackers lift single blanks from the stack (magnetic pickups can be used for steel, aluminum requires suction cups, per Schuler in Gardner Web); blank feeding devices can sense and correct double-blank misfeeds; crossbars with suction cups move panels between stations; tandem lines use dedicated between-press automation or robots; programmable 3-axis transfers set transfer pitch, clamp and lift. Transfer motion can be tuned to part shape; large flexible panels limit how fast parts can be moved safely.","formula":"Feed → destack → (wash/oil) → press → transfer → end-of-line racking","quiz":[{"q":"For aluminum blanks, the destacker needs…","o":["Magnetic pickups","Suction cups","No pickup"],"a":1,"why":"Aluminum isn't magnetic, so destackers use suction cups."},{"q":"What does a double-blank detector prevent?","o":["Two blanks entering the die at once","Painting defects","Overheating"],"a":0,"why":"Blank feeding devices can sense and correct double-blank misfeeds."}]},{"id":"st09","title":"Sheet Steels: Mild, HSLA & AHSS","shop":"stamping","level":"Engineer","duration":41.6,"src":"videos/st09.mp4?v=20261121b","summary":"Automotive sheet ranges from mild and HSLA steels to Advanced High-Strength Steels (AHSS) such as dual-phase (DP) and TRIP, and press-hardening steels. Higher strength lets designers save weight but makes stamping harder: higher forming loads and press tonnage/energy, more springback, more die wear, and edges or tight bends that can fail below the forming limit curve. The manufacturing window is smaller, so process control and die maintenance become more critical; old rules of thumb for tonnage no longer apply.","formula":"Higher strength → more load, more springback, more die wear, smaller process window","quiz":[{"q":"Compared with mild steel, AHSS usually means…","o":["Less springback","More springback and higher loads","No change in tooling"],"a":1,"why":"Higher strength raises forming loads and springback."},{"q":"Why is process control more critical with AHSS?","o":["The manufacturing window is smaller","The parts are painted","Presses run faster"],"a":0,"why":"AHSS has a significantly smaller manufacturing window."}]},{"id":"st10","title":"Aluminum Sheet: 5xxx vs 6xxx","shop":"stamping","level":"Engineer","duration":45.8,"src":"videos/st10.mp4?v=20261121b","summary":"Per the European Aluminium Automotive Manual: two families dominate automotive sheet. AA5xxx (Al-Mg) alloys are highly formable, usually supplied fully annealed (O temper), used for inner and structural parts; stress-strain markings are possible, so they are avoided on outer surfaces. AA6xxx (Al-Mg-Si) alloys are the standard for outer body panels: supplied in formable T4 temper, they strengthen through forming plus paint baking. Versus steel, aluminum sheet shows similar uniform elongation but lower total elongation, higher n-values and lower r-values. Low yield stress helps control springback. Destackers need suction cups (aluminum is not magnetic).","formula":"Outer panels → 6xxx (T4, paint-bake hardening);  inner/structural → 5xxx (O temper)","quiz":[{"q":"Which aluminum family is standard for outer body panels?","o":["5xxx","6xxx","1xxx"],"a":1,"why":"6xxx (Al-Mg-Si) is the standard for outer body applications."},{"q":"How do 6xxx panels gain strength after stamping?","o":["Paint baking","Freezing","Re-rolling"],"a":0,"why":"They are formed in T4 and strengthen through forming plus paint baking."}]},{"id":"st11","title":"Hot Stamping (Press Hardening)","shop":"stamping","level":"Engineer","duration":44.1,"src":"videos/st11.mp4?v=20261121b","summary":"Press-hardening steels like 22MnB5 (PHS1500) reach a typical tensile strength of about 1,500 MPa after quenching. In the direct process, cut blanks are heated (roller-hearth or multi-chamber furnace) above 900 °C to austenite, transferred to the press in about 6-10 s (cooling to ~700 °C), formed before they drop below ~420 °C, and quenched in the die; above ~27 °C/s cooling, 22MnB5 becomes almost 100% martensite. Typical direct-process cycle times are 10-20 s depending on thickness. Bare or AlSi-coated steels are used; Zn-coated blanks are not suitable for the direct process. Indirect: form cold, then heat and quench.","formula":"Heat > 900 °C → transfer 6-10 s → form before ~420 °C → quench in die (> 27 °C/s)","quiz":[{"q":"In direct hot stamping, where is the part quenched?","o":["In a water tank later","In the forming die","In the paint shop"],"a":1,"why":"Blanks are formed hot and quenched in the same die."},{"q":"Typical tensile strength of PHS1500 (22MnB5) after quenching?","o":["About 300 MPa","About 1,500 MPa","About 5,000 MPa"],"a":1,"why":"PHS1500 grades have a typical tensile strength around 1,500 MPa."}]},{"id":"st12","title":"Formability: FLC, Strain & Circle Grids","shop":"stamping","level":"Engineer","duration":42.6,"src":"videos/st12.mp4?v=20261121b","summary":"A Forming Limit Curve (FLC) maps the major/minor strain combinations at which through-thickness necking starts; the strains below it are the useful deformation and safety margins are calculated from it. Circle Grid Strain Analysis: etch circles of known diameter on a blank; after forming they become ellipses whose axes give major and minor strains, plotted on the forming limit diagram. Conventional FLCs characterize necking only: cut edges and tight bends can fracture at lower strains. The cup test's Limiting Draw Ratio (largest blank diameter ÷ punch diameter) measures drawability. Process changes (radii, lube, beads, blank size) change the strain picture.","formula":"Safety margin = distance of measured strain below the FLC;  LDR = max blank Ø ÷ punch Ø","quiz":[{"q":"In circle grid analysis, what do the circles turn into after forming?","o":["Squares","Ellipses","Lines"],"a":1,"why":"Circles become ellipses whose axes give major and minor strains."},{"q":"What failure does a conventional FLC describe?","o":["Necking","Corrosion","Paint defects"],"a":0,"why":"Conventional FLCs characterize necking only, not edge or bend fractures."}]},{"id":"st13","title":"Stamping Defects: A Field Guide","shop":"stamping","level":"Tech","duration":43.6,"src":"videos/st13.mp4?v=20261121b","summary":"Common stamping defects: splits/necks (strain beyond the forming limit, small radii, too much restraint); wrinkles (too little restraint, large radii, low binder force); excessive thinning; galling and scoring (adhesive wear: sheet material transfers to the tool and drags on the panel); springback (angular change, sidewall curl, twist); surface lows/sink marks on Class A panels; edge cracks and burrs from worn cutting steels. Many surface defects only become clearly visible after painting, so check them before the panel leaves the shop.","formula":"Too much restraint → splits;  too little → wrinkles","quiz":[{"q":"Too little restraint on the binder tends to cause…","o":["Wrinkles","Splits","Burrs"],"a":0,"why":"Low restraint or large radii let metal flow too freely, causing wrinkles."},{"q":"What is galling?","o":["A paint defect","Adhesive wear: material transfers to the tool","A crack from welding"],"a":1,"why":"Galling is wear caused by adhesion between sliding surfaces."}]},{"id":"st14","title":"Springback: Why It Happens & How to Fix It","shop":"stamping","level":"Engineer","duration":41.5,"src":"videos/st14.mp4?v=20261121b","summary":"Springback is the elastic recovery when the part leaves the die; its magnitude is proportional to elastic modulus, yield strength and work hardening, plus part design. Three modes in channels and underbody parts: angular change, sidewall curl, twist. Corrections: change the elastic strains to a less damaging form (post-stretch with stake beads, about 2% minimum tensile strain in the sidewall to reduce curl), over-forming so the part springs back to print, process changes (binder force, bead restraint, restrike/calibration), and simulation-driven geometric compensation of tool surfaces. Hot-formed PHS has little springback.","formula":"Springback ∝ yield strength & work hardening ÷ modulus (and part design)","quiz":[{"q":"Which is one of the three springback modes?","o":["Sidewall curl","Galling","Burr"],"a":0,"why":"The three modes are angular change, sidewall curl and twist."},{"q":"What is 'over-forming'?","o":["Forming past the target so it springs back to print","Running the press faster","Adding extra lubricant"],"a":0,"why":"Over-forming makes the release of elastic strain bring the part back to print."}]},{"id":"st15","title":"Troubleshooting a Stamping Problem, Step by Step","shop":"stamping","level":"Engineer","duration":38.7,"src":"videos/st15.mp4?v=20261121b","summary":"A structured approach: define the defect (location, frequency, which die and operation); contain it; compare the current panel and process with the reference panel (a draw shell documenting input settings and outputs such as strains, draw-in lines and trim scrap); check the inputs one by one (coil and material certificate, lubrication, die condition and wear, press settings like tonnage, cushion force and shut height, automation); confirm root cause; fix; then standardize the recipe and update die maintenance.","formula":"Define → contain → compare to reference → check inputs → root cause → fix → standardize","quiz":[{"q":"What is a reference panel?","o":["A good draw shell that documents settings and outputs","A painted show car","A blank coil"],"a":0,"why":"A reference panel records inputs and outputs (strains, draw-in lines) when the process was good."},{"q":"After fixing a stamping problem, what's the last step?","o":["Standardize the recipe","Speed up the press","Change the material supplier"],"a":0,"why":"Standardizing locks in the fix so it doesn't come back."}]},{"id":"st16","title":"Case: When D2 Tooling Broke on AHSS","shop":"stamping","level":"Engineer","duration":46.1,"src":"videos/st16.mp4?v=20261121b","summary":"Published case (AHSS Insights blog, contributed by a tool-steel producer): a curl tool for a control arm made from D2 broke prematurely when forming AHSS. Tougher alternatives A2 and DC53 at 58-60 HRC showed similar failures. Metallurgical analysis traced it to insufficient impact strength, due to the cross-cut load the work-hardened AHSS exerted on the curl. A powder-metallurgy (PM) cold-work tool steel with 58-60 HRC, about 2,200-2,400 MPa tensile strength and high toughness gave a 10x increase in tool life. Separate published test (1180 MPa sheet, improved SKD11): coatings made over 10x difference, from ~100 hits (TRD) to 2,000 (CVD), 3,000 (PVD) and 5,000 (PVD + nitrided layer).","formula":"Failure mode first: wear → harder / coated;  breakage → tougher (e.g. PM steel)","quiz":[{"q":"In the case, what finally fixed the broken D2 curl tool?","o":["A powder-metallurgy (PM) tool steel","More lubricant","A slower press"],"a":0,"why":"Switching to a tougher PM tool steel gave about 10x tool life."},{"q":"What was the root cause of the breakage?","o":["Insufficient impact strength of the tool steel","Wrong paint","Low press speed"],"a":0,"why":"Metallurgical analysis found insufficient impact strength."}]},{"id":"st17","title":"Case: Faster Die Spotting at SAIC-GM-Wuling","shop":"stamping","level":"Engineer","duration":45.8,"src":"videos/st17.mp4?v=20261121b","summary":"Die spotting makes sure the die gap matches the formed sheet, which is not uniformly thick. Blue paste/colour shows contact: per toolmaker CT Franci, a minimum spotted area (usually 80%) is needed before tool buy-off, and spotting accounts for 70-80% of tryout, while tryout is about 30% of the cost and ~40% of the time of tool engineering and manufacturing. Published case (SGMW, on AutoForm's FormingWorld blog): using simulated thinning to plan the spotting areas, a new project reached a 58% spotting rate in 140 working hours vs 40% in 224 hours on an older project.","formula":"Spotting rate ↑, hours ↓: 40% / 224 h → 58% / 140 h (published case)","quiz":[{"q":"Why do dies need spotting?","o":["The formed sheet isn't uniformly thick","To paint the die","To cool the die"],"a":0,"why":"The die gap must match a sheet whose thickness changes during forming."},{"q":"In the SGMW case, what happened with the new method?","o":["Higher spotting rate in fewer hours","Lower rate, more hours","No change"],"a":0,"why":"58% in 140 hours vs 40% in 224 hours."}]},{"id":"st18","title":"Simulation, Die Tryout & Buy-off","shop":"stamping","level":"Engineer","duration":36.7,"src":"videos/st18.mp4?v=20261121b","summary":"Forming simulation (computerized die tryout) predicts blank movement, strains, thinning, wrinkles, buckles and necking severity before tools are built; what-if scenarios in software are faster than grinding and welding real tools, and mistakes leave no permanent mark. For AHSS, use simulation-driven springback compensation, optimize binder force and drawbeads, and add restrike/calibration if needed. Physical tryout then validates: spotting, draw-in, strains, dimensions (CMM / scanning) and surface quality, with the process run at production-like settings before buy-off.","formula":"Virtual tryout → build → physical tryout (spot, measure, correct) → buy-off at production settings","quiz":[{"q":"Where is the cheapest place to find a split?","o":["In simulation software","On the production press","At the body shop"],"a":0,"why":"The video: the cheapest place to find a split is in software."},{"q":"Simulation can predict which of these?","o":["Thinning and wrinkles","Paint color","Labor costs"],"a":0,"why":"Programs predict blank movement, strains, thinning, wrinkles and necking."}]},{"id":"st19","title":"Die Maintenance & Lubrication","shop":"stamping","level":"Tech","duration":42.5,"src":"videos/st19.mp4?v=20261121b","summary":"Die wear comes from friction between sheet and tool; it depends on die material, sheet strength, contact pressure, surface finish, sliding speed, temperature and lubrication. Galling (adhesive wear) transfers sheet material to the tool. Coatings: PVD, CVD and thermal diffusion (TD); CVD/TD are applied around 1,000 °C and can soften or distort the die, so several automakers specify only PVD. In one test, die surface temperature reached 65 °C after 10 cycles with galvannealed DP590 and zinc powdering occurred; die coolant reduced it. Lubricants control metal flow, redistribute strain and reduce galling; mill oil and prelubes are applied at the mill. With AHSS, die PM intervals should be more frequent.","formula":"Shot/hit counter → planned die PM;  burr or galling found → sharpen, polish, re-coat","quiz":[{"q":"Why do several automakers specify only PVD die coatings?","o":["CVD/TD are applied around 1,000 °C and can soften or distort the die","PVD is always cheapest","PVD needs no tool steel"],"a":0,"why":"High-temperature CVD/TD can soften the die and cause distortion."},{"q":"Which is a function of stamping lubricant?","o":["Control metal flow and reduce galling","Increase springback","Color the part"],"a":0,"why":"Lubricants control flow from the binder and reduce adhesive wear."}]},{"id":"st20","title":"Stamping Quality: Fixtures, CMM, Scanning & PPAP","shop":"stamping","level":"Tech","duration":38.5,"src":"videos/st20.mp4?v=20261121b","summary":"Stamped parts are checked on part-specific checking fixtures, on CMMs (mechanical or laser probes measuring XYZ points), and increasingly by optical/blue-light 3D scanning against CAD (vendors cite hole position, trim lines, springback and overall deviation). Class A outer panels are also checked for surface lows by stoning, highlight light or simulation-based virtual stoning. New or changed parts are approved via PPAP. PPAP has 18 elements and five submission levels (AIAG). Reference panels support daily process control.","formula":"Dimensions (fixture / CMM / scan) + surface (stoning) + approval (PPAP)","quiz":[{"q":"How many elements does a full PPAP have?","o":["5","18","100"],"a":1,"why":"PPAP lists 18 elements."},{"q":"Stoning is used to find…","o":["Surface lows on Class A panels","Coil weight","Press tonnage"],"a":0,"why":"A stone rubbed across the panel reveals lows and dips."}]},{"id":"st21","title":"Engineered Scrap & Material Yield","shop":"stamping","level":"Engineer","duration":48.9,"src":"videos/st21.mp4?v=20261121b","summary":"In stamping, material is often the largest cost, and some scrap is engineered: the binder area, addendum and trim offal needed to form the part. Material yield (utilization) = part weight ÷ blank (or coil) weight. Levers: blank size and shape, nesting (laser blanking allows flexible nesting and suppliers cite better material utilization), two-out dies, reuse of large offal for small parts where grade and thickness fit. Separate engineered scrap from process scrap (rejected parts, setup parts), and track both. Example numbers in the video are illustrative.","formula":"Material yield = part weight ÷ blank weight;  scrap kg = blank kg − part kg","quiz":[{"q":"Material yield is…","o":["Part weight ÷ blank weight","Blank weight ÷ part weight","Scrap ÷ labor hours"],"a":0,"why":"Yield compares the finished part weight to the blank it came from."},{"q":"Which is 'engineered' scrap?","o":["The planned binder and trim offal","A part dropped on the floor","A split panel"],"a":0,"why":"Engineered scrap is designed in: the material needed to form, then trimmed off."}]},{"id":"st22","title":"OEE for Press Lines","shop":"stamping","level":"Engineer","duration":47.6,"src":"videos/st22.mp4?v=20261121b","summary":"OEE = Availability × Performance × Quality. For a press line: availability loses come from breakdowns and die changes; performance compares actual strokes to ideal strokes (ideal SPM per die, including parts per stroke); quality counts good parts after scrap and rework. The Harbour Report's stamping index weighed parts per hour, parts per labor hour, average die changeover time, parts per line and operating hours per die change. Wikipedia notes that '85% is world class' is a myth to use with care.","formula":"OEE = Availability × Performance × Quality","quiz":[{"q":"OEE multiplies availability, performance and…","o":["Quality","Cost","Safety"],"a":0,"why":"OEE = Availability × Performance × Quality."},{"q":"On a press line, die changes mainly reduce…","o":["Availability","Quality","Material yield"],"a":0,"why":"Time stopped for die change is lost run time."}]},{"id":"st23","title":"Press Capacity with Shared Dies","shop":"stamping","level":"Engineer","duration":46.3,"src":"videos/st23.mp4?v=20261121b","summary":"Most press lines run many dies. Capacity check: for each part, hours = demand ÷ parts per stroke ÷ SPM ÷ 60, plus die-change hours (changes × changeover time); sum per line and compare with effective available hours (planned hours × OEE excluding the changeover losses already counted). Load above 100% means overtime, rebalancing to another line (if die fits bolster, shut height, tonnage and automation), or reducing changeover time. All numbers in the video are examples.","formula":"Line load % = Σ(run h + change h) ÷ effective available h","quiz":[{"q":"If a press line's load is above 100%, which is a valid response?","o":["Move a die to another compatible line","Ignore it","Increase the blank size"],"a":0,"why":"Rebalancing, overtime, or faster changeovers resolve overload."},{"q":"Run hours for a part depend on demand, parts per stroke and…","o":["Strokes per minute","Paint color","Coil supplier"],"a":0,"why":"Hours = demand ÷ parts per stroke ÷ SPM ÷ 60."}]},{"id":"st24","title":"Batch Size, Changeovers & Inventory (EOQ)","shop":"stamping","level":"Manager","duration":42.7,"src":"videos/st24.mp4?v=20261121b","summary":"Press shops run parts in batches because of die changes. Bigger batches mean fewer changes but more inventory (cash, floor space, racks, damage risk); smaller batches mean more changes. The classic economic order quantity (Harris, 1913) balances setup cost and holding cost: Q* = √(2DK/h), where D = annual demand, K = cost per setup, h = annual holding cost per unit. EOQ assumes steady demand. Cutting setup time (SMED) lowers K, so the economic batch shrinks; this is how Toyota supported small lots and leveled production. Numbers in the video are examples.","formula":"Q* = √(2 D K ÷ h)","quiz":[{"q":"If changeover cost (K) falls, the economic batch size…","o":["Gets smaller","Gets bigger","Stays the same"],"a":0,"why":"Q* = √(2DK/h): lower K means smaller Q*."},{"q":"What is a cost of big batches?","o":["More inventory and racks","More die changes","Less floor space"],"a":0,"why":"Bigger batches mean fewer changes but more inventory."}]},{"id":"st25","title":"Labor: Crews, Parts per Labor Hour & HPV","shop":"stamping","level":"Manager","duration":47.2,"src":"videos/st25.mp4?v=20261121b","summary":"Labor productivity in stamping: parts per labor hour = good parts ÷ paid labor hours (operators, die setters, quality, material handling, maintenance as you define it). The Harbour Report measured hours per vehicle (HPV): total hours worked by plant personnel (salaried, direct and indirect hourly) ÷ units produced, and a stamping index of parts per hour, parts per labor hour, die changeover time, parts per line and operating hours per die change. Published Harbour figures: Toyota's stamping labor was 1.42 hours per vehicle in 2005 (Harbour 2006). Define consistently: what hours count and what is outsourced. Example numbers in the video are illustrative.","formula":"Parts per labor hour = good parts ÷ labor hours;  HPV = total hours ÷ vehicles","quiz":[{"q":"HPV stands for…","o":["Hours per vehicle","High-pressure valve","Hits per volume"],"a":0,"why":"Harbour's HPV = total labor hours ÷ vehicles produced."},{"q":"Why must labor metrics be defined carefully?","o":["Which hours and outsourced work count changes the result","Because presses are loud","They never change"],"a":0,"why":"HPV comparisons depend on consistent rules for counted hours."}]},{"id":"st26","title":"Cost per Part & Cost per Stroke","shop":"stamping","level":"Manager","duration":44.2,"src":"videos/st26.mp4?v=20261121b","summary":"A simple cost model (illustrative): cost per part = material (blank kg × price − offal credit) + press line cost per hour ÷ good parts per hour + die cost per part (die maintenance and amortization ÷ volume) + packaging/logistics. Line cost per hour includes labor, energy, maintenance, depreciation and overhead; dividing it by strokes per hour gives a cost per stroke. Activity-based costing assigns overheads by activities (e.g. die changes) rather than by volume. All numbers in the video are examples, not industry data.","formula":"Cost/part = material − offal credit + line $/h ÷ good parts/h + die $/part","quiz":[{"q":"Dividing the press line's hourly cost by strokes per hour gives…","o":["Cost per stroke","Material yield","OEE"],"a":0,"why":"Line $/h ÷ strokes/h = cost per stroke."},{"q":"How does better OEE lower cost per part?","o":["More good parts share the same hourly cost","It lowers steel prices","It removes die costs"],"a":0,"why":"Line cost is spread over more good parts per hour."}]},{"id":"st27","title":"Takt, Leveling & Kanban for Stamped Parts","shop":"stamping","level":"Manager","duration":44.5,"src":"videos/st27.mp4?v=20261121b","summary":"Takt time = available time ÷ customer demand; the body shop pulls panels at takt, while press lines run much faster in batches, so a buffer (store or 'supermarket') decouples them. Kanban signals replenishment as parts are consumed; Toyota adapted the idea from supermarkets, where shelves are restocked as customers take what they need. Production leveling (heijunka) smooths volume and mix; Toyota's final assembly aims to mix models on the line rather than build them in batches. Faster die changes (QDC/SMED) let the press shop run smaller batches and hold less inventory. Numbers in the video are examples.","formula":"Takt = available time ÷ demand;  press runs in batches → supermarket → body shop pulls at takt","quiz":[{"q":"Takt time equals…","o":["Available time ÷ customer demand","Cycle time × OEE","Strokes per minute ÷ 60"],"a":0,"why":"Takt is based on customer demand."},{"q":"What does a kanban do?","o":["Signals replenishment as parts are used","Measures tonnage","Cleans dies"],"a":0,"why":"A signal is sent to produce and deliver as material is consumed."}]},{"id":"st28","title":"World Class Manufacturing: Cost Deployment, AM & PM","shop":"stamping","level":"Manager","duration":49.4,"src":"videos/st28.mp4?v=20261121b","summary":"WCM, developed with Prof. Hajime Yamashina and deployed at Fiat Group from 2005 (later Chrysler), has ten technical pillars: Safety, Cost Deployment, Focused Improvement, Autonomous Maintenance & Workplace Organization, Professional Maintenance, Quality Control, Logistics & Customer Service, Early Equipment/Product Management, People Development, Environment (and Energy), plus ten managerial pillars. Cost Deployment is a seven-step method that assigns actual costs to each loss so the biggest-cost losses are attacked first. Change starts in a model area: often the worst machine is restored to basic condition, then lessons are spread.","formula":"Cost Deployment: losses → costs → rank → attack the biggest €/$ first","quiz":[{"q":"What does WCM's Cost Deployment pillar do?","o":["Assigns costs to losses to set priorities","Sets paint colors","Buys new presses"],"a":0,"why":"It puts a cost on each loss so improvement is prioritized economically."},{"q":"Where does WCM usually start change?","o":["In a model area","Everywhere at once","Only in the office"],"a":0,"why":"A model area, often the worst machine, is restored first, then lessons spread."}]},{"id":"st29","title":"TPM for Presses","shop":"stamping","level":"Tech","duration":38.8,"src":"videos/st29.mp4?v=20261121b","summary":"Total Productive Maintenance (developed by Seiichi Nakajima; first PM award to Nippondenso in 1971) spreads responsibility for equipment: its pillars include autonomous maintenance (operators use their senses to spot causes of losses), focused improvement, planned maintenance, quality maintenance, early equipment management, training, office TPM, and safety/health/environment. For presses: daily operator checks (leaks, lube, noises, air pressure, clutch/brake indications per the manufacturer), planned maintenance by hours or strokes, and never exceeding rated capacity, which can break press components such as connecting rods.","formula":"Operator checks daily + planned maintenance + fix root causes = fewer breakdowns","quiz":[{"q":"In TPM, what is autonomous maintenance?","o":["Operators doing basic checks and care of their equipment","Robots doing all maintenance","Outsourcing maintenance"],"a":0,"why":"Operators use their senses to spot losses and keep basic condition."},{"q":"What can happen if a mechanical press exceeds its rated capacity?","o":["Components like the connecting rod can break","It runs faster","Nothing"],"a":0,"why":"AHSS Insights shows a broken connecting rod from overload."}]},{"id":"st30","title":"Press Safety Basics (OSHA 1910.217)","shop":"stamping","level":"All","duration":44.9,"src":"videos/st30.mp4?v=20261121b","summary":"In the US, 29 CFR 1910.217 (mechanical power presses) makes the employer responsible for providing and ensuring use of point-of-operation guards or properly applied devices on every operation (OSHA clarifies this applies when the die opening is more than 1/4 inch). Guards must prevent hands or fingers reaching through, over, under or around them; meet the Table O-10 opening limits; create no pinch points; use fasteners not readily removable by the operator. Interlocked barrier guards stop the clutch from activating unless closed; adjustable guards are adjusted only by authorized personnel; presence-sensing devices must stop slide motion if a body part is in the sensing field on the downstroke. This is an overview, not legal advice; follow your site's rules.","formula":"Every operation: a guard or a properly applied device. Hands never in the die.","quiz":[{"q":"Under 1910.217, who must provide and ensure use of point-of-operation guards?","o":["The employer","The steel supplier","The customer"],"a":0,"why":"The standard puts that responsibility on the employer."},{"q":"A presence-sensing device must…","o":["Stop slide motion if a hand is in the field on the downstroke","Count parts","Lubricate the die"],"a":0,"why":"It is interlocked to prevent or stop slide motion."}]},{"id":"st31","title":"KPIs for Stamping Managers","shop":"stamping","level":"Manager","duration":41,"src":"videos/st31.mp4?v=20261121b","summary":"A compact stamping scorecard: safety (incidents, near misses, guard audits); quality (scrap %, internal and customer rejects, surface audits); delivery (schedule attainment, supermarket stock vs min/max); productivity (OEE per line, strokes or parts per hour, parts per labor hour); changeover (average die change time, changes per day); cost (material yield, cost per part); maintenance (unplanned downtime, die PM on time). The Harbour stamping index combined parts per hour, parts per labor hour, die changeover time, parts per line and operating hours per die change. Pick few KPIs, define them clearly, and review trends.","formula":"Safety → Quality → Delivery → Productivity → Cost (in that order)","quiz":[{"q":"Which KPI measures how fast dies are changed?","o":["Average die change time","Material yield","Takt time"],"a":0,"why":"Die change time is a key stamping KPI (also in the Harbour index)."},{"q":"Which comes first in the scorecard order?","o":["Safety","Cost","Productivity"],"a":0,"why":"The scorecard order starts with safety."}]},{"id":"st32","title":"Role Guide: Your Path Through Stamping","shop":"stamping","level":"All","duration":35.4,"src":"videos/st32.mp4?v=20261121b","summary":"Suggested paths. Technicians: Stamping 101, press types, lines, blanking, dies, automation, defects field guide, die maintenance, quality, TPM, safety. Engineers: add tonnage and energy, materials (steel, aluminum, hot stamping), formability, springback, troubleshooting, case studies, simulation and tryout, scrap, OEE, capacity. Managers: add QDC, EOQ batch sizing, labor/HPV, cost per part, lean, WCM and KPIs. Use the level and topic chips to filter, and try the quiz after each video.","formula":"Tech → Engineer → Manager: same shop, wider view","quiz":[{"q":"How can you filter videos for your role in this app?","o":["Use the level chips","Change the video speed","You can't"],"a":0,"why":"Level chips (Tech, Engineer, Manager) filter the feed."}]},{"id":"im01","title":"Stopwatch Time Study: Elements, Sample Size & Rating","shop":"ie","level":"Engineer","duration":49.3,"src":"videos/im01.mp4?v=20261121b","summary":"A stopwatch time study sets a standard for one defined method. The analyst splits the job into elements, times enough cycles, rates the operator's pace, and adds allowances. Sample size: n = (z·s ÷ (k·x̄))², where z is the confidence factor, s the standard deviation, k the accuracy (e.g. ±5%) and x̄ the mean. Normal time = observed time × rating ÷ 100. The standard is valid only for the method that was studied.","formula":"n = (z·s ÷ (k·x̄))²;  Normal = observed × rating ÷ 100","quiz":[{"q":"Normal time equals…","o":["Observed time times the rating","Observed time divided by allowances","Takt × demand"],"a":0,"why":"Normal time is observed time times the performance rating."},{"q":"A time standard is valid only for…","o":["The method that was studied","Every operator on any method","One shift"],"a":0,"why":"Change the method and the standard must be restudied."}]},{"id":"im02","title":"Time Study Worked Example: Allowances & Standard Time","shop":"ie","level":"Engineer","duration":54.5,"src":"videos/im02.mp4?v=20261121b","summary":"Standard time = normal time × (1 + A), where A is the allowance for personal needs, fatigue and delay (PF&D), typically 10–20%; the ILO cites 5% personal plus 4% basic fatigue as a base. Example numbers: E1 load 12.0 s at 110% = 13.2 s; E2 clamp & position 20.0 s at 95% = 19.0 s; E3 unload & inspect 8.0 s at 100% = 8.0 s. Normal 40.2 s × 1.15 = 46.2 s, about 78 parts per hour.","formula":"Standard = Normal × (1 + A)","quiz":[{"q":"Normal time 40 s with a 15% allowance gives a standard of…","o":["Forty-six seconds","Forty seconds","Fifty-five seconds"],"a":0,"why":"40 s × 1.15 = 46 s."},{"q":"PF&D allowances are typically…","o":["Ten to twenty percent","Fifty percent","Zero"],"a":0,"why":"Personal, fatigue and delay allowances are typically ten to twenty percent."}]},{"id":"im03","title":"Predetermined Time Systems: MTM, MOST & MODAPTS","shop":"ie","level":"Engineer","duration":50.6,"src":"videos/im03.mp4?v=20261121b","summary":"Predetermined time systems (PTS) set a standard time without a stopwatch: break the task into basic motions, give each a time from the system, and add them up. MTM (Maynard, Stegemerten & Schwab, 1948) and MOST (BasicMOST, Sweden 1972) measure in TMU: 1 TMU = 0.00001 h = 0.036 s. MODAPTS (G.C. Heyde, Unilever Australia, commonly dated 1966) measures in MODs: 1 MOD = 0.129 s. Detailed systems suit short, repetitive cycles; coarser ones suit long, varied work. The PTS total is a normal time; allowances are added with × (1 + A). Licensed data-card values are not shown; numbers in the video are examples.","formula":"Standard = Σ motion times (TMU × 0.036 s, or MOD × 0.129 s) × (1 + A)","quiz":[{"q":"1 TMU equals…","o":["0.036 seconds","0.129 seconds","1 second"],"a":0,"why":"1 TMU = 0.00001 h = 0.036 s."},{"q":"Which system measures time in MODs?","o":["MODAPTS","MOST","MTM-1"],"a":0,"why":"MODAPTS uses the MOD; MTM and MOST use TMU."}]},{"id":"im04","title":"Line Balancing: Takt, Precedence & Minimum Stations","shop":"ie","level":"Engineer","duration":47.8,"src":"videos/im04.mp4?v=20261121b","summary":"Takt = available time ÷ demand. A precedence diagram shows which tasks must come first; a task can be assigned only after all its predecessors. Minimum stations = sum of task times ÷ takt, always rounded up. No station may exceed takt; split, parallelize or automate any task longer than takt. Example numbers: 480 min ÷ 400 units = 1.2 min takt; six tasks total 2.8 min, so 2.8 ÷ 1.2 = 2.33, round up to 3 stations.","formula":"Takt = available time ÷ demand;  N min = ⌈Σ task times ÷ takt⌉","quiz":[{"q":"Task times total 2.8 min and takt is 1.2 min. Minimum stations?","o":["Three stations","Two stations","Four stations"],"a":0,"why":"2.8 ÷ 1.2 = 2.33, always round up: 3."},{"q":"A task can be assigned only after…","o":["All its predecessors","The longest task","The last station"],"a":0,"why":"The precedence diagram must be respected."}]},{"id":"im05","title":"Line Balancing Worked Example: Efficiency & Balance Delay","shop":"ie","level":"Engineer","duration":51.5,"src":"videos/im05.mp4?v=20261121b","summary":"Largest Candidate Rule (Groover): list tasks by time, longest first, and assign the longest task whose predecessors are done and that still fits within takt. Other heuristics: Kilbridge & Wester, and ranked positional weights (Helgeson & Birnie, 1961). Efficiency = Σ task times ÷ (n × takt); balance delay = 1 − efficiency. Example numbers: S1 A+B+D = 1.2, S2 C = 0.8, S3 E+F = 0.8 min; 2.8 ÷ (3 × 1.2) = 77.8%, delay 22.2%. Common mistakes: rounding down, ignoring precedence, a station over takt, confusing takt with cycle time, and leaving out walk, handling and allowances.","formula":"Efficiency = Σt ÷ (n × takt);  Balance delay = 1 − efficiency","quiz":[{"q":"Balance delay equals…","o":["One minus efficiency","Takt minus cycle time","Stations × takt"],"a":0,"why":"Balance delay is one minus efficiency."},{"q":"The Largest Candidate Rule assigns first…","o":["The longest task whose predecessors are done","The shortest task","Tasks in alphabetical order"],"a":0,"why":"Longest eligible task that still fits within takt."}]},{"id":"im06","title":"TPM Deeper: Six Big Losses, MTBF & Autonomous Maintenance","shop":"ie","level":"Tech","duration":57.6,"src":"videos/im06.mp4?v=20261121b","summary":"Nakajima (1988) grouped equipment losses into six big losses: availability (breakdowns; setup and adjustment), performance (idling and minor stops; reduced speed) and quality (defects and rework; startup yield). OEE = A × P × Q = good parts × ideal cycle time ÷ planned time; 85% 'world class' is a rule of thumb. MTBF = run time ÷ failures; MTTR = repair time ÷ repairs; inherent availability = MTBF ÷ (MTBF + MTTR). JIPM's 7 steps of autonomous maintenance: initial cleaning; contamination sources and hard-to-reach areas; tentative cleaning, lubrication and inspection standards; general inspection; autonomous inspection; standardization; full autonomous management. Example numbers: OEE 77.1%; MTBF 140 min, MTTR 15 min, inherent availability 90.3%.","formula":"OEE = good × ideal CT ÷ planned time;  A_inh = MTBF ÷ (MTBF + MTTR)","quiz":[{"q":"Minor stops and reduced speed are which kind of loss?","o":["Performance","Availability","Quality"],"a":0,"why":"Minor stops and reduced speed are performance losses."},{"q":"Step 1 of autonomous maintenance is…","o":["Initial cleaning","Autonomous management","Standardization"],"a":0,"why":"Step one is initial cleaning: cleaning is inspection."}]},{"id":"im07","title":"WCM Cost Deployment: The 7 Steps","shop":"ie","level":"Manager","duration":56.9,"src":"videos/im07.mp4?v=20261121b","summary":"Manufacturing Cost Deployment (Yamashina & Kubo, 2002) is a seven-step method for choosing improvement projects by attacking the root (causal) losses: (1) quantify total conversion cost and set targets; (2) identify and quantify losses; (3) separate causal from resultant losses; (4) calculate the cost of each loss; (5) find methods to recover losses; (6) estimate the cost of the reduction; (7) set up and run the improvement plan, then repeat steps 4–7. Matrices: A quantifies losses, B maps cause and effect, C links losses to costs, D links causal losses to techniques, E sets benefit vs cost. Projects typically last about three months. Example numbers: an oil-leak AM project returns 6.8:1, ahead of SMED at 2.5:1.","formula":"Priority = expected yearly saving ÷ project cost","quiz":[{"q":"In Cost Deployment, what is done right after identifying losses?","o":["Separate causal from resultant losses","Buy new equipment","Skip to implementation"],"a":0,"why":"Step 3 separates causal losses from resultant losses."},{"q":"Matrix C links losses to…","o":["Costs","Operators","Suppliers"],"a":0,"why":"Matrix C links losses to costs."}]},{"id":"im08","title":"Simulation Basics: Discrete-Event Models & Queues","shop":"ie","level":"Engineer","duration":51,"src":"videos/im08.mp4?v=20261121b","summary":"Discrete-event simulation (DES) moves an event-driven clock from event to event, tracking entities, resources and queues. Run several replications with different random seeds and report confidence intervals; discard the warm-up period. Use DES when there is variability, queues, shared resources, or a change to test before building it. Kingman's VUT formula is an approximation for waiting time; it is exact only for the M/M/1 case. Little's law: L = λW (Little, 1961). Tools (alphabetical): AnyLogic, Arena, FlexSim, Plant Simulation, ProModel. Example numbers: arrivals every 5 min, 4 min process (80% utilization) gives a 16 min average wait; at 4.5 min (90%) the wait is 40.5 min.","formula":"Kingman (M/M/1, exact):  Wq = (u ÷ (1 − u)) × process time;  L = λW","quiz":[{"q":"In a simulation, the warm-up period is…","o":["The early stretch when the model starts empty","The fastest replication","The first part made"],"a":0,"why":"Warm-up data is discarded so start-up effects don't bias results."},{"q":"A station is 80% utilized with variability. What happens?","o":["A queue still forms","There is never a queue","Output drops to zero"],"a":0,"why":"Below 100% utilization, variability still creates waiting."}]},{"id":"ai01","title":"What AI Is for an IE (and the Options Today)","shop":"ai","level":"All","duration":48.5,"src":"videos/ai01.mp4?v=20261121b","summary":"For an IE, AI means two things: machine learning that finds patterns in plant data, and chat assistants (large language models) that read and write text, formulas and code. Start from a measured loss, use the simplest tool that works, and remember the IE stays responsible for the answer. Common chat assistants today, in alphabetical order: ChatGPT, Claude, DeepSeek, Gemini, Grok, Microsoft Copilot, Perplexity. No ranking: try them on your own practice tasks. Personal learning only.","formula":"Value of AI = loss it removes − cost and risk it adds","quiz":[{"q":"NIST's first question before using AI is…","o":["Why is AI needed for this problem?","Which tool is the newest?","How fast is the computer?"],"a":0,"why":"NIST's first of ten questions: why is AI needed for this problem?"},{"q":"Who stays responsible for the answer?","o":["the engineer","the chatbot","the vendor"],"a":0,"why":"AI drafts; the engineer checks and signs off."}]},{"id":"ai02","title":"Prompt, Skill & Connection (MCP)","shop":"ai","level":"All","duration":50.3,"src":"videos/ai02.mp4?v=20261121b","summary":"A prompt is the instruction you type: role, task, data, output format. A skill is a saved, reusable set of instructions (in the open Agent Skills format, a folder with a SKILL.md file) that an agent loads when a task matches. A connection, or connector, links the assistant to other systems; the open Model Context Protocol (MCP) works like a USB-C port for AI apps. Data privacy: never paste or connect proprietary plant data to public tools; use only company-approved tools.","formula":"Prompt = role + task + data + output format","quiz":[{"q":"You repeat the same 10-line time-study instructions every week. What should you turn them into?","o":["a skill","a connection","a longer prompt"],"a":0,"why":"A skill is a saved, reusable set of instructions."},{"q":"You want the assistant to read your calendar or a shared drive. What do you need?","o":["a connection (connector)","a better prompt","a reasoning model"],"a":0,"why":"Connections, such as MCP connectors, link the assistant to other systems. Use only company-approved ones."}]},{"id":"ai03","title":"Floor Prompts: Time Study, Line Balancing, OEE, Root Cause","shop":"ai","level":"Tech","duration":49,"src":"videos/ai03.mp4?v=20261121b","summary":"Four practice prompts with made-up data: time study (normal and standard time), line balancing (assign elements to stations against takt), OEE (availability × performance × quality), and root cause (5 Whys and a fishbone draft). Hallucinations: AI can state wrong numbers or invent sources with confidence; NIST calls this confabulation. Always ask for the formula, recompute one number by hand, and open every source. Example numbers: 90% × 95% × 98% ≈ 84% OEE.","formula":"OEE = Availability × Performance × Quality","quiz":[{"q":"An assistant gives an OEE of 95% and cites a report you can't find. What do you do?","o":["recompute by hand and open the source","trust it, it sounded sure","ask it to repeat the answer"],"a":0,"why":"Confident but false output (NIST: confabulation) includes invented citations."},{"q":"OEE = availability × performance × quality. Quality drops while availability and performance stay the same. What happens to OEE?","o":["it goes down","it goes up","it stays the same"],"a":0,"why":"OEE multiplies the three factors, so if one falls, OEE falls."}]},{"id":"ai04","title":"How IEs Use AI Today: Public Examples","shop":"ai","level":"Engineer","duration":52.1,"src":"videos/ai04.mp4?v=20261121b","summary":"Only public, cited examples. A NIST MEP blog (webinar recap with an AI vendor) lists five areas where AI creates financial impact in manufacturing: predictive maintenance, predictive quality, scrap reduction, yield/throughput, and demand and inventory forecasting, and advises piloting on one line before scaling. Published study result (Disselhoff & Martin, 2025, one HPDC part at one foundry): a random forest on machine data flagged 43 of 50 scrap castings (86%) versus 6 for the machine's tolerance limits, while wrongly flagging 0.8% of good parts.","formula":"Pilot one line → measure vs baseline → scale","quiz":[{"q":"NIST MEP advice for a first AI project is to pilot on…","o":["one production line","every plant at once","the office printer"],"a":0,"why":"NIST MEP: start with a pilot such as one production line, then scale."},{"q":"In the published die casting study, the model flagged…","o":["43 of 50 scrap castings","all good parts","6 of 50 scrap castings"],"a":0,"why":"The model caught 43 of 50; tolerance limits caught 6."}]},{"id":"ai05","title":"Reasoning Models vs Fast Models","shop":"ai","level":"All","duration":43.5,"src":"videos/ai05.mp4?v=20261121b","summary":"Reasoning models spend extra internal reasoning tokens to plan and check multi-step problems before answering; they are slower and use more tokens. Fast models answer quickly and cheaply and suit summaries, rewording and simple lookups. Many tools offer a reasoning-effort setting. Match the model to the task: fast for drafting, reasoning for multi-step capacity math or root cause, and verify either way. Example: a shift-notes summary vs a loading plan for 3 machines and 12 part numbers (example numbers).","formula":"Harder, multi-step task → more reasoning; simple task → fast model","quiz":[{"q":"Which task is worth a slower reasoning model?","o":["loading 3 machines across 12 part numbers","summarizing shift notes","rewording a work instruction"],"a":0,"why":"Multi-step planning benefits from more reasoning. (Example numbers.)"},{"q":"A fast model suits…","o":["summarizing shift notes","a full capacity plan","a capex decision"],"a":0,"why":"Fast models fit simple, quick tasks."}]},{"id":"ai06","title":"Tokens: How AI Counts Your Words","shop":"ai","level":"Tech","duration":50.3,"src":"videos/ai06.mp4?v=20261121b","summary":"Tokens are the pieces of text a model reads and writes: a whole word, part of a word, or punctuation. Rough rule for English: 100 tokens ≈ 75 words. Input and output tokens both count; reasoning tokens count as output. Tokens drive cost and fill the context window (the model's working memory). Example numbers: a 3,000-word time-study report ≈ 4,000 tokens. Keep prompts tight: send only the columns you need, and summarize long files first.","formula":"Tokens ≈ words ÷ 0.75   (100 tokens ≈ 75 words)","quiz":[{"q":"A rough rule for English text is…","o":["100 tokens is about 75 words","1 token is 10 words","tokens equal letters"],"a":0,"why":"100 tokens ≈ 75 words."},{"q":"A long chat starts forgetting what you said early on. What helps most?","o":["send only the needed columns and summarize long files","paste the files again in full","switch to a bigger font"],"a":0,"why":"Remove unnecessary or repeated context, and summarize long files."}]},{"id":"ai07","title":"Grok Bot Agent Teams + My 30-Day Starter Plan","shop":"ai","level":"All","duration":47.9,"src":"videos/ai07.mp4?v=20261121b","summary":"First-hand personal learning, not a vendor claim (there is no public Grok Bot source to cite). In this series, several Grok Bot agents worked as a team: each expert drafted its own module, a research agent fact-checked claims and links, and a lead agent assembled the app; I approved the outline and every outbound step. Benefits I saw: parallel drafting, a built-in second check, and one place to review. Limits: agents still make mistakes, and a human approves. Capstone: a 30-day starter plan, one small practice task per week, with made-up data. Sources cover the general principles (human oversight; start simple), not Grok Bot itself.","formula":"Week 1 prompts → Week 2 check math → Week 3 one skill → Week 4 one-line pilot plan","quiz":[{"q":"An AI agent team drafts a supplier email. Before it is sent, who should approve it?","o":["a human","the research agent","nobody, it's automated"],"a":0,"why":"Agents make mistakes; a person approves anything that leaves the team."},{"q":"You just started using AI and got your first floor prompts working. What's the best next practice step?","o":["check the AI's math by hand","buy software","pilot on every line"],"a":0,"why":"Verify before you build on it."}]},{"id":"biw01","title":"BIW 101: From Stamped Panels to a Body","shop":"biw","level":"All","duration":48.7,"src":"videos/biw01.mp4?v=20261121b","summary":"Body in white (BIW) is the joined sheet-metal body before paint and trim; 'white' means bare metal, not a color. It usually excludes the moving hang-on parts (doors, hood, decklid, fenders), although some OEMs still count them in a finished BIW. Flow: stamping makes panels, the body shop locates and joins them, then paint and general assembly. Much of the car's structure and geometry is set here, and paint cannot correct it.","formula":"Stamping → Body shop (BIW) → Paint → General assembly","quiz":[{"q":"A body leaves the body shop with a dimensional error. Why won't the paint shop fix it?","o":["Paint coats the structure but doesn't change its geometry","Paint ovens straighten panels","Paint adds strength that corrects it"],"a":0,"why":"Geometry is set in BIW; paint only coats it."},{"q":"A plant makes the panels in-house. Which step feeds the body shop?","o":["Stamping","Paint","General assembly"],"a":0,"why":"The body shop joins stamped panels."}]},{"id":"biw02","title":"Body Shop Layout: Underbody, Framing, Closures","shop":"biw","level":"Tech","duration":48.4,"src":"videos/biw02.mp4?v=20261121b","summary":"A generic body shop (not any real plant): underbody and body-side subassemblies are built in parallel and merge at framing. Framing, also called a geo station, joins body sides, roof and underbody in one fixture and locks the geometry with geometry-setting welds. Respot lines add the remaining welds off the fixture. Closures are hung and fitted for gap and flush. Because framing is the merge point, a framing stop starves everything downstream.","formula":"Underbody + body sides → Framing (geo) → Respot → Closures → Final check","quiz":[{"q":"Why does framing add only some welds and leave the rest for respot?","o":["Framing welds lock the geometry; the rest can be added without changing it","Respot robots are cheaper","Framing can't weld steel"],"a":0,"why":"Geometry is set at framing; strength welds follow off-fixture."},{"q":"The underbody line stops for 10 minutes (example). What happens at framing?","o":["It starves, because it needs underbodies to continue","It speeds up","Nothing; framing doesn't need the underbody"],"a":0,"why":"Framing is the merge point."}]},{"id":"biw03","title":"Resistance Spot Welding Basics","shop":"biw","level":"Tech","duration":46.8,"src":"videos/biw03.mp4?v=20261121b","summary":"Resistance spot welding clamps the sheets between two water-cooled copper electrodes and passes a current. Heat is proportional to I²·R·t, and the highest resistance is at the faying interface between the sheets, so the nugget forms there. Main parameters: weld current, weld time and electrode force, run as squeeze, weld and hold. It's fast, needs no filler and is easy to automate, so a car body typically carries thousands of spot welds: about 4,500 is typical, and more than 6,000 on some lines.","formula":"Heat ∝ I² × R × t","quiz":[{"q":"Weld current goes up a little, everything else the same. What happens to the heat?","o":["It rises faster than the current, because current is squared","It rises by the same share as the current","It stays the same"],"a":0,"why":"Heat grows with current squared, so a small change in current makes a big change in heat."},{"q":"Why does the nugget form between the sheets, not at the electrode faces?","o":["The faying interface has the highest resistance, and cooled copper electrodes pull heat away","The electrodes are insulated","The sheets melt from the outside in"],"a":0,"why":"Heat concentrates where resistance is highest."}]},{"id":"biw04","title":"Spot Weld Quality: Nugget, Expulsion, Teardown & Ultrasonic","shop":"biw","level":"Engineer","duration":46.1,"src":"videos/biw04.mp4?v=20261121b","summary":"Nugget diameter is the main measure of spot weld quality. ISO 14373:2015 gives a common reference size dw = 5√t mm, where t is the thinner sheet in mm; example: t = 1.0 mm gives 5.0 mm. (I-CAR's '5× thickness' is a collision-repair rule and is not used here.) Too little heat gives a small or stick weld; too much gives expulsion, molten metal thrown out as spatter. The weld lobe is the current and time window between the two. Teardown, chisel and peel tests are definitive but scrap the part; ultrasonic testing checks without scrapping.","formula":"dw = 5 √t  mm  (t = thinner sheet, mm; ISO 14373)","quiz":[{"q":"A cell shows heavy spatter and the welds are getting weaker. Which way should current go?","o":["Down: spatter means expulsion from too much heat","Up, to melt more metal","Leave it; spatter is cosmetic"],"a":0,"why":"Expulsion comes from too much heat."},{"q":"Why not teardown-test every body?","o":["Teardown destroys the part, so use it for sampling and NDT in between","It's too accurate","Ultrasonic is illegal on cars"],"a":0,"why":"Destructive tests scrap what they check."}]},{"id":"biw05","title":"Fixtures, Locators & the 3-2-1 Principle","shop":"biw","level":"Tech","duration":48.2,"src":"videos/biw05.mp4?v=20261121b","summary":"A rigid part has six degrees of freedom. The 3-2-1 principle fixes them with 3 points on the primary plane, 2 on the secondary and 1 on the tertiary. Locators set position; clamps hold it. Flexible sheet metal sags, so body-shop fixtures use N-2-1 (Cai, Hu & Yuan, 1996): more than 3 supports on the primary plane, while the 2 + 1 still fix in-plane position. Rigid parts stay on 3-2-1, where a 4th primary point over-constrains. A worn locator shifts every part it builds the same way.","formula":"Rigid: 3-2-1 = 6 constraints · Flexible sheet: N-2-1 (N > 3)","quiz":[{"q":"A fixture puts 4 locators on the primary plane of a rigid part. What's the risk?","o":["Over-constraint: 3 points define a plane, so the 4th can rock or distort it","None; more is always better","It frees a degree of freedom"],"a":0,"why":"Rigid parts stay on 3-2-1; N-2-1 is for flexible sheet."},{"q":"Every body from one fixture is shifted 1 mm the same way (example). Likely cause?","o":["A worn locator","Random weld variation","Paint thickness"],"a":0,"why":"A worn locator moves every part it builds in the same direction."}]},{"id":"biw06","title":"Dimensional Control: Inline Measurement, CMM, Gap & Flush","shop":"biw","level":"Engineer","duration":44.9,"src":"videos/biw06.mp4?v=20261121b","summary":"Gap is the space between two panels; flush is the height difference across them. Inline optical stations measure selected points on every body; an offline CMM measures many points accurately on sampled bodies. Use both: inline catches a shift fast and CMM confirms it in depth. Trend the data, and act on drift before it reaches a limit (example data only). Root causes can start in stamping or in the body shop; troubleshooting comes in a later wave.","formula":"Inline: every body, few points · CMM: sampled bodies, many points","quiz":[{"q":"You need to catch a sudden shift on any body within the shift. Which check?","o":["Inline, because it measures every body","CMM, because it's more accurate","A monthly audit"],"a":0,"why":"CMM only samples, and slowly."},{"q":"Gap is rising steadily but is still inside tolerance (example). What do you do?","o":["Investigate now; the trend shows drift","Wait until it's out of tolerance","Widen the tolerance"],"a":0,"why":"Act on drift before parts fail."}]},{"id":"biw07","title":"Line Rate, Takt & Jobs per Hour","shop":"biw","level":"Engineer","duration":50.2,"src":"videos/biw07.mp4?v=20261121b","summary":"Takt = available production time ÷ customer demand. Example numbers: 2 shifts × 7.5 h = 54,000 s; demand 900 bodies per day → takt 60 s. Jobs per hour = 3,600 ÷ cycle in seconds: a 60 s cycle gives 60 JPH, 55 s gives about 65 (3,600 ÷ 55 = 65.45). The slowest station sets the line rate: stations at 50, 52, 58 and 54 s run at 58 s, about 62 JPH. Cycle must be at or below takt, with margin for downtime. Improve the bottleneck first.","formula":"Takt = available time ÷ demand;  JPH = 3,600 ÷ cycle (s)","quiz":[{"q":"Stations run 50, 52, 58 and 54 s (example). Cutting which one raises output?","o":["The 58 s station","The 50 s station","Any of them equally"],"a":0,"why":"The bottleneck sets the line rate."},{"q":"Takt is 60 s and a station's cycle is 63 s (example). What happens?","o":["The line can't meet demand without overtime","Nothing; 3 s is noise","Output rises"],"a":0,"why":"Cycle must be at or below takt."}]},{"id":"biw08","title":"Role Guide: Your Path Through BIW","shop":"biw","level":"All","duration":51.7,"src":"videos/biw08.mp4?v=20261121b","summary":"A personal-learning map through wave 1, with no salary or employer claims. Technician: layout, spot welding, fixtures, then tip dressing next. Industrial engineer: layout and line rate, then balancing, buffers and OEE. Weld or quality engineer: weld quality and dimensional control, then advanced joining. Manager: BIW 101 and line rate, then KPIs and labor. To raise output, check the bottleneck first; for recurring gap and flush problems, look at locators and measurement.","formula":"Basics → your role's path → wave 2","quiz":[{"q":"An IE wants to raise body shop output. What should they check first?","o":["Which station is the bottleneck, and its cycle vs takt","Every weld schedule","Every CMM point"],"a":0,"why":"The slowest station sets the line rate."},{"q":"A gap and flush problem keeps coming back. Which two areas apply most directly?","o":["Fixture locators and dimensional measurement","Paint and trim","Takt and JPH"],"a":0,"why":"Geometry comes from fixtures and is caught by measurement."}]},{"id":"mw01","title":"Where Does the Cycle Really Go?","shop":"mw","level":"Tech","duration":87.4,"src":"videos/mw01.mp4?v=20261121b","summary":"Split the whole machine cycle into four buckets, not just program time: cutting, non-cutting (air cuts, rapids, tool changes), load/unload with the machine stopped, and handling (gauging, deburring, chip clearing). Time several cycles in a row, not the fastest one. Internal work happens while the machine is stopped; external work happens while it runs, so gauge, deburr and stage the next blank during the cut. Shorten what must stay internal with quick clamps, locating pins or a second fixture loaded off-machine. Pareto the buckets, but change the cut last because it is the riskiest (quality, tool life). Example numbers: a 10.0 min bracket cycle (cut 5.0 + non-cutting 2.0 + load/unload 2.0 + gauging 1.0) drops to 7.4 min, 26% shorter (about 35% more parts per hour), with the cut unchanged. For comparison, 10% more feed on the 5.0 min cut (5.0 ÷ 1.1) saves only about 0.45 min.","formula":"Cycle = cutting + non-cutting + load/unload + handling","quiz":[{"q":"An operator gauges each finished part while the machine stands open and empty. What's the best improvement?","o":["Load the next part, start the cycle, then gauge the previous part while the machine cuts","Gauge faster","Skip gauging","Gauge only at shift end"],"a":0,"why":"Gauging becomes external work done during the cut, so the machine stops for less time."},{"q":"A cycle breaks down as cutting 50%, non-cutting 20%, load/unload 20%, gauging 10%. The team wants a saving that puts the least risk on part quality and tool life. Where should it look first?","o":["The non-cutting, load/unload and gauging time, because changing the cut itself risks quality and tool life","Raise spindle speed first","Buy a faster machine","Add a finishing pass"],"a":0,"why":"Changing the cut is the riskiest lever (quality, tool life), so it comes last."},{"q":"You time one cycle and it's the fastest of the shift. What's wrong with using it as the baseline?","o":["One cycle hides normal variation, so time several in a row","Nothing; it shows the machine's true capability","Use the slowest cycle instead","Use the fastest cycle of the week instead"],"a":0,"why":"Several cycles in a row show the normal variation."}]},{"id":"mw02","title":"Kill the Non-Cutting Time and Manage Tool Life","shop":"mw","level":"Tech","duration":91.7,"src":"videos/mw02.mp4?v=20261121b","summary":"A CNC cycle = cutting + rapids + air cuts + tool changes + dwells. To see the split, dry-run the program twice with no part in the machine: feed-rate override 100%, then 200%, with rapid override left at 100%. Feed moves, including air cuts at programmed feed, halve; rapids, dwells and tool changes do not scale with feed override. Air cut is found separately by watching the dry run or simulation. Fixes: lower clearance planes, local retracts, linked features, cut prove-out dwells, peck only where needed, call each tool once, combination tools. Manage tool life by part count with sister tools; an unplanned failure costs far more than a planned change. Prove every edit (simulation, single block) and standardize it. Example numbers: 65 s = 40 cutting + 8 rapids + 5 air cut + 12 tool changes; program fixes bring it to 56 s (−14% time, about +16% output), 830 → 964 parts/day (whole parts, 15 h run time = 2 shifts × 7.5 h). A planned drill change (2 min every 1,500 parts) costs about 0.08 s/part.","formula":"CNC cycle = cutting + rapids + air cut + tool changes + dwells","quiz":[{"q":"A CNC program has a lot of air cutting and high retract planes. What do you normally try first?","o":["Shorten non-cutting motion (lower clearances, air moves to rapids) after a collision check","+20% feed override on all cuts","Buy a faster machine","Add a finishing pass"],"a":0,"why":"Non-cutting motion is the low-risk saving; prove the edit with a collision check."},{"q":"A program makes 12 tool calls, and 3 of them call a tool that was already used. Best fix?","o":["Resequence so each tool is called once","Add sister tools","Buy a faster spindle","+30% cutting speed"],"a":0,"why":"Each repeated call adds a tool change that cuts nothing."},{"q":"A drill is run until it breaks, then replaced. Why switch to a planned change by part count?","o":["An unplanned failure costs far more (scrap, damaged parts, downtime) than a planned change","Drills last forever","Planned changes are free","It raises cutting speed"],"a":0,"why":"Planned changes are cheap; breakage scraps parts and can damage the machine."}]},{"id":"mw03","title":"Speeds and Feeds: The Three-Way Trade-off","shop":"mw","level":"Engineer","duration":92.6,"src":"videos/mw03.mp4?v=20261121b","summary":"Spindle speed n = vc × 1000 ÷ (π × D) and table feed vf = fz × z × n (formulas shown as concepts). Taylor's tool life equation V·T^n = C, with n ≈ 0.2–0.25 for carbide (it varies by grade): T is minutes in the cut, and a small speed increase cuts tool life a lot. Feed drives finish and cutting force; when there is finish margin, push feed before speed. Aluminum castings: silicon is abrasive, so PCD tools are standard in volume production, and the first passes over the cast skin are interrupted cuts. Example numbers: D = 10 mm, 3 flutes, vc = 300 m/min → n = 9,549 rpm; fz = 0.08 mm/tooth → vf = 2,292 mm/min; 400 mm of cut → 10.5 s. +20% vc gives 8.7 s, but tool life in minutes of cutting drops to about half (×0.48), so parts per edge fall from 2,000 to about 1,160. +20% fz gives the same 8.7 s with much less wear.","formula":"n = vc × 1000 ÷ (π × D) · vf = fz × z × n · V·T^n = C","quiz":[{"q":"On a carbide tool, you raise cutting speed a little (example numbers: +20%). Compared with that speed change, how does tool life move?","o":["It drops by a much bigger share than the speed went up","It drops by about the same share as the speed rise","It stays the same","It rises"],"a":0,"why":"Tool life is very sensitive to speed (Taylor), so a small speed gain costs a much bigger share of tool life."},{"q":"You need a faster cycle and the surface finish has margin. Which lever do you try first?","o":["Raise feed per tooth","Raise cutting speed","Lower the feed","Add a pass"],"a":0,"why":"Feed cuts the time with much less tool wear than speed, as long as finish allows."},{"q":"Same cutting speed, but you switch from a 20 mm cutter to a 10 mm cutter. What happens to spindle rpm?","o":["About doubles","Halves","Stays the same","About ×4"],"a":0,"why":"At the same cutting speed, rpm goes up as the diameter goes down."}]},{"id":"mw04","title":"How Many Machines Can One Operator Run?","shop":"mw","level":"Engineer","duration":108.4,"src":"videos/mw04.mp4?v=20261121b","summary":"A man-machine chart shows the operator and each machine on one time scale; blank space is idle time and shows who waits on whom. Fix machine waiting first by moving manual work into run time, then fill the operator's leftover idle time, for example with a second machine. With several machines, the pace is set by the longer of the machine cycle and the operator's full loop. Synchronous servicing: n = (l + m) ÷ (l + w); compare n₁ with n₁ + 1 on total cost per piece, not on utilization. Expensive machines favor fewer machines per operator. Example numbers (chart): load 1.0 + unload 0.5 min, run 4.0, deburr/inspect 1.5, walk 0.25 per machine visit. One machine: 7.0 min/part; deburr/inspect moved into run time: 5.5; two machines: loop 2 × (1.0 + 0.5 + 1.5 + 0.25) = 6.5 min, so the operator sets the pace at 3.25 min/part. Each machine is not cutting 2.5 of every 6.5 min: 1.5 load/unload + 1.0 waiting for the operator. Cost (a different machine): l = 1, m = 4, w = 0.5 → n = 3.33; operator K1 = $0.50/min, machine K2 = $1.00/min; 3 machines $5.83/piece vs 4 machines $6.75/piece, so 3 is the minimum cost.","formula":"n = (l + m) ÷ (l + w) · cost/piece = (K1 + n·K2) × cycle ÷ n","quiz":[{"q":"An operator runs 3 machines and you add a 4th. What usually changes?","o":["Operator idle time drops, but machines may start waiting","Machines wait less","Nothing changes","Operator idle time rises"],"a":0,"why":"More machines fill the operator's idle time, until the operator's loop becomes the pace and machines wait."},{"q":"The machines are very expensive compared with labor. Which assignment usually wins?","o":["Fewer machines per operator, accepting some operator idle time","More machines per operator, accepting machine waiting","As many machines as fit in the cell","Always one machine per operator"],"a":0,"why":"When machine cost dominates, idle machines cost more than an idle operator."},{"q":"The walk between machines gets longer. What's the effect on how many machines one operator should run?","o":["Fewer","More","No change","Twice as many"],"a":0,"why":"A longer walk makes the operator's loop longer, so fewer machines fit."},{"q":"One operator runs two machines, and each machine's cycle is shorter than the operator's loop. Which change raises output most?","o":["Cut the operator's loop (shorter walk, inspection off the loop, quicker clamping)","Speed up the cutting","Add a third machine","Change nothing"],"a":0,"why":"The operator's loop sets the pace, so machine speed doesn't help."}]},{"id":"mw05","title":"When Machines Stop at Random: Interference","shop":"mw","level":"Engineer","duration":64.2,"src":"videos/mw05.mp4?v=20261121b","summary":"Random servicing: machines stop at unpredictable times, not on a fixed loop. When two machines need the operator at once, one waits; that waiting is machine interference (IISE Z94.17). 'About 55% busy does not mean zero waiting': random stops overlap even at moderate operator load. Shorter walks and quicker service (tools and material staged before the stop) reduce the overlap. Staggering start times helps only where stops are partly predictable, such as end-of-cycle unloads. Don't size an assignment as if the operator could be close to 100% busy. Example numbers: 6 machines, 20 min run, 2 min service each; operator load ≈ 6 × 2 ÷ 22 ≈ 55%, yet machines still wait when their stops overlap.","formula":"Operator load ≈ machines × service ÷ (run + service)","quiz":[{"q":"The operator is only about 55% loaded, yet machines still wait for service. What's the most likely reason?","o":["Random stops overlap, so two machines need the operator at the same time","The operator is slacking","The machines are too fast","The load is miscalculated"],"a":0,"why":"Random stops collide even at moderate load: that's machine interference."},{"q":"Which change usually cuts interference without adding people?","o":["Shorten walks and service time (stage tools and material before the stop)","Start all machines at once","Spread the machines farther apart","Raise spindle speeds"],"a":0,"why":"Shorter walks and quicker service shrink the time each stop blocks the operator."},{"q":"A planner wants to assign machines until the operator is 95% busy. What's the risk?","o":["Machine waiting rises sharply, because random stops overlap more often","No risk","The operator gets bored","Tool life drops"],"a":0,"why":"Waiting climbs steeply as the operator nears full load."}]},{"id":"mw06","title":"The Six Big Losses on One Machine","shop":"mw","level":"Tech","duration":74.2,"src":"videos/mw06.mp4?v=20261121b","summary":"Nakajima's six big losses (Nakajima, Introduction to TPM, 1988): availability covers breakdowns and setup/changeover; performance covers minor stops and reduced speed; quality covers startup rejects and production rejects. OEE = A × P × Q = good parts × ideal cycle time ÷ planned time. '85% world class' is a rule of thumb, not a law; compare a machine with itself over time, and attack the biggest loss first. Example numbers (one 480-min shift, ideal cycle 1.0 min): 30 min breakdown + 40 min changeover → A 85.4%; 360 parts, 20 min minor stops + 30 min reduced speed → P 87.8%; 8 startup + 10 production rejects → Q 95.0%; 342 good parts. OEE ≈ 71.3% (exact 342 ÷ 480 = 71.25%); the rounded A × P × Q gives about 71%. The six losses add to 138 min = 480 − 342; the changeover (40 min) is the biggest.","formula":"OEE = A × P × Q = good parts × ideal cycle ÷ planned time","quiz":[{"q":"The operator keeps stopping briefly to clear chip wraps. Which loss is it?","o":["Minor stops (performance)","Breakdowns (availability)","Startup rejects (quality)","Reduced speed (performance)"],"a":0,"why":"Short, frequent stops are minor stops, a performance loss."},{"q":"The machine runs all shift with feed override at 80%. Which loss is it?","o":["Reduced speed (performance)","Minor stops (performance)","Setup and changeover (availability)","Production rejects (quality)"],"a":0,"why":"Running below the ideal rate is reduced speed."},{"q":"The first 5 parts after each changeover are bad. Which loss is it, and what's a good fix?","o":["Startup rejects (quality); preset tools and use fixed locators","Breakdowns (availability); call maintenance","Minor stops (performance); slow the machine","Production rejects (quality); inspect at shift end"],"a":0,"why":"Bad parts right after setup are startup rejects; presetting and fixed locators get part one right."}]},{"id":"mw07","title":"SMED on a Machine Changeover","shop":"mw","level":"Tech","duration":72.7,"src":"videos/mw07.mp4?v=20261121b","summary":"Changeover time runs from the last good part A to the first good part B at normal production speed. SMED (single-minute exchange of die) targets single-digit minutes, under 10. Steps: separate internal from external work, convert internal to external, streamline what is left, and standardize it (same idea as mw01, applied to the changeover instead of each cycle). Fetch tools and fixtures before the stop; measure tools offline on a presetter. Spend the time saved on capacity or on smaller batches. Example numbers (same machine and 480-min shift as mw06): a 40 min changeover; 12 min of fetching moves to external work; 8 min of tool measuring moves to an offline presetter; the remaining 20 min of internal work is streamlined to 12. 40 → 12 min is a first SMED pass, on the way to single-digit minutes. Availability rises from 85.4% to 91.3% (about +6 points). That's up to 28 more parts per shift at the ideal rate, about 23 good parts at this machine's speed and quality, and OEE from about 71% to about 76%, or smaller batches.","formula":"Changeover = last good A → first good B at normal speed","quiz":[{"q":"12 minutes of each changeover is walking to the tool crib. What's the first move?","o":["Make it external: stage tools before the machine stops","Walk faster","Skip some tools","Do changeovers less often and never fix the walk"],"a":0,"why":"Fetching tools is work that can happen while the machine still runs."},{"q":"When does changeover time end?","o":["At the first good part B made at normal production speed","When the old fixture is off","When the new program loads","When the first part B is cut"],"a":0,"why":"Changeover runs from the last good A to the first good B at normal speed."},{"q":"Tools are measured on the machine after the stop. What converts this to external work?","o":["Measure them offline on a presetter before the stop","Measure faster","Skip measuring","Measure at shift end"],"a":0,"why":"A presetter moves measuring off the machine, into run time."}]},{"id":"ie-3m01","title":"The Three Ms: Muda, Mura, Muri","shop":"ie","level":"All","duration":65.7,"src":"videos/ie-3m01.mp4?v=20261121b","summary":"Toyota’s Three Ms are complementary lenses: muda (waste), mura (unevenness), muri (overburden). Fixing only muda leaves the uneven schedules and overloads that regenerate waste.","formula":"3M = muda (waste) + mura (unevenness) + muri (overburden)","quiz":[{"q":"In the Three Ms, what is muri?","o":["Overburdening people or equipment beyond reasonable capacity","Inventory between processes","A leveled schedule"],"a":0,"why":"Narration defines muri as overburden."},{"q":"Why does LEI’s truck example reject one six-ton trip on a three-ton truck?","o":["It is muri (overburden)","It is the only muda-free option","It maximizes value-added time"],"a":0,"why":"This follows the lesson narration."},{"q":"What often regenerates muda if you only chase visible waste?","o":["Remaining mura and muri","Faster takt alone","More inspection"],"a":0,"why":"This follows the lesson narration."}]},{"id":"ie-va01","title":"VA, NVABN, and NVA (how to classify work)","shop":"ie","level":"All","duration":71.3,"src":"videos/ie-va01.mp4?v=20261121b","summary":"Classify every observed second as value-added, necessary non-value-added (NVABN / essential but nonvalue-added), or pure non-value-added waste. Customers pay for VA; minimize NVABN; eliminate NVA.","formula":"Observe → VA | NVABN (necessary) | NVA (waste)","quiz":[{"q":"What is NVABN in this Academy’s taxonomy?","o":["Necessary today but not customer value","Pure waste to delete this shift","Any machining cut"],"a":0,"why":"This follows the lesson narration."},{"q":"Which is the best first label for an operator waiting on a blocked conveyor?","o":["NVA","VA","Always NVABN"],"a":0,"why":"This follows the lesson narration."},{"q":"Why isn’t every inspection automatically VA?","o":["Customers pay for a conforming product, not for measuring itself","Inspection never finds defects","LEI forbids inspection"],"a":0,"why":"This follows the lesson narration."}]},{"id":"ie-cap01","title":"Capacity analysis: the production capacity sheet idea","shop":"ie","level":"Engineer","duration":73.9,"src":"videos/ie-cap01.mp4?v=20261121b","summary":"Capacity analysis separates manual time, machine-only time, and changeover amortized by lot size, then compares process time to target cycle / takt. If a process exceeds target, you need a faster method or more resources — not wishful utilization.","formula":"Process capacity ≈ Operating time ÷ (manual + machine + changeover÷lot)  \\n*(Toyota-style production capacity sheet logic; AllAboutLean exposition)*","quiz":[{"q":"Why split manual time from machine-only time?","o":["So you can see who waits on whom and whether people or machines limit output","Because machines never wait","Because manual time is always VA"],"a":0,"why":"This follows the lesson narration."},{"q":"In the capacity-sheet style formula, how does changeover enter?","o":["Amortized by dividing changeover by lot size","Ignored if OEE is high","Always added in full to every piece"],"a":0,"why":"This follows the lesson narration."},{"q":"If one process’s time exceeds target cycle, what must you do?","o":["Speed that process or add capacity","Speed a non-bottleneck first","Reduce takt on paper only"],"a":0,"why":"This follows the lesson narration."}]},{"id":"hc-labor01","title":"Direct, indirect, associates, and team leads","shop":"ie","level":"Manager","duration":63.2,"src":"videos/hc-labor01.mp4?v=20261121b","summary":"“Direct” and “indirect” are accounting/policy labels. Public BLS “production workers” include fabricating, assembling, maintenance, materials handling, and production-related recordkeeping, and can include working group leaders whose supervision is only incidental. Your plant’s payroll codes may differ — always state the rule you are using before comparing headcount.","formula":"Headcount comparisons are only valid under one written labor definition","quiz":[{"q":"Why can’t you compare two plants’ “direct headcount” without a definition?","o":["Direct/indirect coding is policy-dependent","All plants use BLS codes identically","Team leads are never labor"],"a":0,"why":"This follows the lesson narration."},{"q":"Under BLS manufacturing production-worker guidance, a working group leader whose supervision is incidental to regular work is…","o":["Included with production workers","Always excluded as a manager","Always indirect only"],"a":0,"why":"This follows the lesson narration."}]},{"id":"hc-st01","title":"Stamping rebalance: it depends on the press line","shop":"stamping","level":"Manager","duration":71.9,"src":"videos/hc-st01.mp4?v=20261121b","summary":"Stamping headcount is driven by line architecture — progressive vs transfer vs tandem/line dies — plus automation for destack, transfer, and racking, not by a single “press operators per press” rule.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"Why might progressive stamping need fewer attendants than tandem line dies?","o":["Parts stay on a strip/carrier in one die set, often with less manual transfer","Progressive always uses more robots","Tandem never needs people"],"a":0,"why":"This follows the lesson narration."},{"q":"What should you re-check first when stamping headcount “feels wrong”?","o":["Line architecture and automation coverage","Only the plant’s average HPV","Paint shop takt"],"a":0,"why":"This follows the lesson narration."}]},{"id":"hc-biw01","title":"BIW rebalance: multi-cell loading and interference","shop":"biw","level":"Engineer","duration":58.8,"src":"videos/hc-biw01.mp4?v=20261121b","summary":"In body shops, one associate may load or tend multiple cells when machine time covers walk and load. Random stops create machine interference — waiting that grows nonlinearly with the number of machines.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"What makes multi-cell loading feasible in BIW?","o":["Automatic process time long enough to cover the associate’s loop","Ignoring faults","Removing takt"],"a":0,"why":"This follows the lesson narration."},{"q":"Machine interference means…","o":["A machine waits because the operator is already busy on another","Two robots welding the same spot","Extra inventory"],"a":0,"why":"This follows the lesson narration."}]},{"id":"hc-ga01","title":"GA rebalance: movable work — if space, parts, and tools allow","shop":"ga","level":"Engineer","duration":55.6,"src":"videos/hc-ga01.mp4?v=20261121b","summary":"On trim and final lines, many work elements can move across stations if precedence allows — but real lines add zoning: fixed equipment, reach envelopes, part presentation space, and tool utilities. Moving a task without moving its parts and tools just creates walking waste.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"Why can’t every GA task move freely to any open seconds on the line?","o":["Zoning, fixed equipment, parts presentation, and tools constrain stations","Takt forbids all moves","Precedence never exists"],"a":0,"why":"This follows the lesson narration."},{"q":"Moving a task but leaving its parts two stations away usually creates…","o":["Extra walking / NVA motion","Instant VA","Lower takt automatically"],"a":0,"why":"This follows the lesson narration."}]},{"id":"hc-good01","title":"What “good balance” means per shop (compare)","shop":"ie","level":"All","duration":36.9,"src":"videos/hc-good01.mp4?v=20261121b","summary":"“Good balance” is not one KPI.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"A flat yamazumi that ignores an overloaded shoulder angle is missing which lens?","o":["Muri","Only muda of inventory","Paint color balance"],"a":0,"why":"This follows the lesson narration."}]},{"id":"ga01","title":"General Assembly 101: After the painted body","shop":"ga","level":"All","duration":49.7,"src":"videos/ga01.mp4?v=20261121b","summary":"After body-in-white and paint, general assembly installs interiors, chassis modules, glass, seats, fluids, and wheels, then commissions and tests the vehicle. It is usually more labor-dense and less robot-dense than the body shop.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"Where does this Academy’s GA track begin?","o":["After paint, with trim/chassis/final work","At the first stamping press","Only at the dealership"],"a":0,"why":"This follows the lesson narration."}]},{"id":"ga02","title":"Door-off, trim, and ergonomic carriers","shop":"ga","level":"Tech","duration":30.6,"src":"videos/ga02.mp4?v=20261121b","summary":"Many plants remove doors for parallel door-line work while the body receives interior trim on height-adjustable or rotating carriers for ergonomics.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"Why remove doors during trim?","o":["Improve access for interior work while doors build in parallel","Doors are scrapped","Paint is not dry"],"a":0,"why":"This follows the lesson narration."}]},{"id":"ga03","title":"Chassis line and marriage","shop":"ga","level":"Tech","duration":39.1,"src":"videos/ga03.mp4?v=20261121b","summary":"Chassis modules — powertrain, suspension, brakes, exhaust or EV drive units — are prepared and joined to the body at marriage, often highly automated. Fixed joining equipment makes marriage a common unmovable zone.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"Why is marriage often treated as a fixed zone in line balance?","o":["Heavy automated joining equipment and safety constraints","It has no cycle time","It is always manual"],"a":0,"why":"This follows the lesson narration."}]},{"id":"ga04","title":"Fluids, wheels, commissioning, test","shop":"ga","level":"Tech","duration":32.2,"src":"videos/ga04.mp4?v=20261121b","summary":"Final assembly fills fuels/fluids as applicable, fits wheels, commissions electronics, runs tests and leak checks, then audit sampling before shipment.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"Fluid fill and leak test are often best first-labeled as…","o":["NVABN or quality-required work to minimize, not romanticize as VA","Pure muda of overproduction","Optional decoration"],"a":0,"why":"This follows the lesson narration."}]},{"id":"ga05","title":"Mixed-model GA and option content","shop":"ga","level":"Engineer","duration":30.5,"src":"videos/ga05.mp4?v=20261121b","summary":"Option content changes work content per vehicle. Balance to expected mix; sequence separately; common tasks stay on shared stations.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"If average mix fits takt but Monday’s high-option run overloads Station 12, which M is showing?","o":["Mura (unevenness) driving peak muri","Perfect heijunka","Only inventory muda"],"a":0,"why":"This follows the lesson narration."}]},{"id":"mw08","title":"Gear Basics: What You’re Trying to Make","shop":"mw","level":"Tech","duration":40.2,"src":"videos/mw08.mp4?v=20261121b","summary":"Gears transmit power through meshing teeth based on an involute form. Key terms: pitch circle, base circle, addendum/dedendum. Machining is the most common high-precision manufacturing route.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"The involute form mainly helps gear teeth…","o":["Roll rather than purely scrape, for smoother transmission","Stick with more friction on purpose","Only work on plastic gears"],"a":0,"why":"This follows the lesson narration."},{"q":"Hobbing (next lesson) is a type of…","o":["Gear generating machining","Injection molding","Paint curing"],"a":0,"why":"This follows the lesson narration."}]},{"id":"mw09","title":"Gear Hobbing: Generating External Teeth","shop":"mw","level":"Tech","duration":45.7,"src":"videos/mw09.mp4?v=20261121b","summary":"Hobbing uses a helical multi-tooth hob; hob and blank rotate in timed relationship while the hob feeds axially, generating external spur or helical teeth. Stacking blanks can raise output. Internal teeth need other processes (shaping, skiving, broaching).","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"Hobbing is primarily used to produce…","o":["External spur and helical teeth","Only internal ring gears","Paint textures"],"a":0,"why":"This follows the lesson narration."},{"q":"Soft machining hobbing usually happens…","o":["Before heat treatment","Only after final grind","Instead of all inspection"],"a":0,"why":"This follows the lesson narration."}]},{"id":"mw10","title":"Gear Grinding: Hard Finishing After Heat Treat","shop":"mw","level":"Engineer","duration":34.4,"src":"videos/mw10.mp4?v=20261121b","summary":"After heat treatment, grinding (form or generating) corrects distortion and delivers finish and accuracy. Shaving is typically a soft finishing step before heat treat; honing can polish and correct minor errors.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"Why grind many automotive gears after heat treatment?","o":["Correct heat-treat distortion and achieve final accuracy/finish","Soften the steel","Replace carburizing"],"a":0,"why":"This follows the lesson narration."},{"q":"Shaving is typically performed…","o":["Before heat treatment","Only under water","Instead of hobbing forever"],"a":0,"why":"This follows the lesson narration."}]},{"id":"mw11","title":"Ultrasonic Cleaning for Machined Parts","shop":"mw","level":"Tech","duration":49.6,"src":"videos/mw11.mp4?v=20261121b","summary":"Ultrasonic cleaning uses high-frequency sound in a liquid to create cavitation; implosions help dissolve and displace soils, including in complex geometries. Not the same as ultrasonic weld inspection in BIW.","formula":"See the narration. Example numbers are illustrative.","quiz":[{"q":"Ultrasonic cleaning’s key mechanism in the bath is…","o":["Cavitation bubble growth and implosion in the liquid","X-ray of the weld nugget","Dry compressed air only"],"a":0,"why":"This follows the lesson narration."},{"q":"How does this differ from BIW “ultrasonic” in Academy biw04?","o":["Cleaning soils vs nondestructive weld inspection","They are identical processes","Both are painting steps"],"a":0,"why":"This follows the lesson narration."}]},{"id":"hc-ca01","title":"Casting headcount rebalance","shop":"casting","level":"Manager","duration":108.9,"src":"videos/hc-ca01.mp4?v=20261121b","summary":"Casting headcount rebalance starts from each part’s routing and the people loop (operators covering cells), then applies takt → manual content → relief/absenteeism. Shared DCMs/CNCs and mix shifts move both machine load and who must be present. Good balance means the bottleneck is fed without idle people beside starved machines, and labor charts use one written definition.","formula":"Rebalance when takt, mix, or cell coverage changes — always under one labor definition","quiz":[{"q":"In casting, what should you re-check first when headcount “feels wrong” after a mix change?","o":["Bottleneck load and manual work content under the new mix","Only the number of furnaces","Paint booth staffing","A universal operators-per-DCM ratio"],"a":0,"why":"This follows the reviewed lesson narration."},{"q":"Why are idle operators beside a starved CNC not “good balance”?","o":["The constraint is starved — people idle while output is stuck","Idle people always mean overstaffing is solved","CNC idle is VA","Headcount formulas ignore bottlenecks"],"a":0,"why":"This follows the reviewed lesson narration."},{"q":"Before comparing casting “direct headcount” across charts, what must you do?","o":["Write one labor definition on the chart (payroll-direct vs BLS-production vs operators-on-standard)","Assume all plants match","Drop team leads always","Use HPV as the only definition"],"a":0,"why":"This follows the reviewed lesson narration."}]},{"id":"hc-mw01","title":"Machine Work headcount rebalance","shop":"mw","level":"Engineer","duration":110,"src":"videos/hc-mw01.mp4?v=20261121b","summary":"Machine Work rebalance decides how many machines one associate should tend and when to add people — using man-machine charts for predictable loops and interference caution for random stops — then applies one written labor definition for associates vs team leads / direct vs indirect.","formula":"Pace = max(machine cycle, operator loop); interference waiting rises sharply (not linearly) as operator load climbs","quiz":[{"q":"After a Machine Work rebalance, the operator looks ~55% busy but machines still wait. What should you suspect first?","o":["Machine interference from overlapping random stops","Proof you need 95% operator busyness","Proof machines are too slow","Delete man-machine charts"],"a":0,"why":"This follows the reviewed lesson narration."},{"q":"Machines are far more expensive than labor. Which assignment direction does mw04 argue usually wins?","o":["Fewer machines per operator, accepting some operator idle","Max machines until operator is 95% busy","Ignore cost per piece","Always one machine only"],"a":0,"why":"This follows the reviewed lesson narration."},{"q":"What must a Machine Work headcount chart state before anyone compares it to another plant?","o":["The labor definition in use (and whether team leads are included)","Only the spindle brand","Only OEE","A universal N machines/operator law"],"a":0,"why":"This follows the reviewed lesson narration."}]},{"id":"toc01","title":"The Goal: 90 Days to Save a Plant","shop":"tocs","level":"All","duration":123.7,"src":"videos/toc01.mp4?v=20261121b","summary":"Goldratt's 1984 novel in one story: a busy plant that ships late, a mentor who only asks questions, and the one question that changes everything — what is the goal?","formula":"The goal = make money, now and in the future","quiz":[{"q":"Who co-wrote The Goal with Eliyahu Goldratt?","o":["Jeff Cox","Bill Peach","Jonah","Taiichi Ohno"],"a":0,"why":"The Goal (1984) is by Eliyahu Goldratt and Jeff Cox."},{"q":"How long does division VP Bill Peach give Alex Rogo to turn the plant around before it closes?","o":["30 days","Three months","Six months","One year"],"a":1,"why":"Peach gives Alex three months to turn the plant around or it closes."}]},{"id":"toc02","title":"Herbie's Hike: The Slowest Scout Sets the Pace","shop":"tocs","level":"All","duration":118.6,"src":"videos/toc02.mp4?v=20261121b","summary":"On a ten-mile scout hike, Alex Rogo watches a line of boys stretch out behind one slow walker — and finally sees his factory clearly.","formula":"System speed = speed of the constraint (Herbie)","quiz":[{"q":"In The Goal, who is Herbie?","o":["The slowest scout on the hike","Alex's production manager","The plant's oldest machine","Jonah's nickname for Bill Peach"],"a":0,"why":"Herbie is the slowest boy in the scout troop, carrying a heavy pack."},{"q":"How long is the scout hike in the story, and where is it headed?","o":["Five miles, to a lake","Ten miles, to Devil's Gulch","Fifteen miles, to the river","Twenty miles, to the summit"],"a":1,"why":"The troop hikes ten miles to a campsite at Devil's Gulch."}]},{"id":"toc03","title":"The Dice Game: Why Averages Lie on a Balanced Line","shop":"tocs","level":"All","duration":117.4,"src":"videos/toc03.mp4?v=20261121b","summary":"Bowls, matches, and one die prove that on a chain of dependent steps, delays accumulate and speed-ups vanish — so a perfectly balanced plant falls behind.","formula":"Dependent events + statistical fluctuations: delays accumulate, gains vanish","quiz":[{"q":"In the dice game, what limits how many matches a boy can pass to the next bowl?","o":["Only the die roll","Only the matches actually in his bowl","The die roll, but never more than the matches he actually has","A fixed quota of four per round"],"a":2,"why":"He passes the die roll — but only if he has that many matches. You can only pass what you have."},{"q":"In the dice game, what does a single die average over many rolls?","o":["3.0","3.5","4.0","4.5"],"a":1,"why":"A die averages 3.5 — which is why the balanced line looks fine on paper."}]},{"id":"toc04","title":"Jonah's Three Numbers: Throughput, Inventory, Operating Expense","shop":"tocs","level":"All","duration":113.8,"src":"videos/toc04.mp4?v=20261121b","summary":"T, I, and OE in plain words — the three measures Jonah gives Alex, the two formulas built on them, and the robot cell that fails the test.","formula":"Net profit = T − OE;  ROI = (T − OE) ÷ I","quiz":[{"q":"Throughput is the rate at which the system generates money through…","o":["Production","Shipments to the warehouse","Sales","Cost savings"],"a":2,"why":"Throughput is money generated through sales — not production."},{"q":"A finished part sits in the warehouse, unsold. In TOC terms it counts as…","o":["Throughput","Operating expense","Inventory","Profit"],"a":2,"why":"Unsold product is inventory — money tied up — not throughput."}]},{"id":"toc05","title":"Two Famous Fixes: Ford's Line and Toyota's Pull","shop":"tocs","level":"All","duration":124.7,"src":"videos/toc05.mp4?v=20261121b","summary":"Highland Park 1913 cut chassis assembly from 12 hours 28 minutes to 1 hour 33 — and Toyota answered a different constraint with pull. Plus the Fremont plant that proved the system was the constraint.","formula":"Highland Park 1913: chassis 12 h 28 min → 1 h 33 min","quiz":[{"q":"Ford's first moving assembly line experiments in 1913 were at which plant?","o":["River Rouge, Dearborn","Highland Park, Michigan","Willow Run, Michigan","Fremont, California"],"a":1,"why":"Highland Park, Michigan — where the Model T line first moved in 1913."},{"q":"By Henry Ford's own account, how much labor did it take to assemble one Model T chassis standing still?","o":["1 hour 33 minutes","5 hours 50 minutes","12 hours 28 minutes","24 hours exactly"],"a":2,"why":"Stationary chassis assembly averaged 12 hours 28 minutes of labor."}]},{"id":"toc06","title":"The Constraint Always Moves: What Alex Did Next","shop":"tocs","level":"All","duration":119.8,"src":"videos/toc06.mp4?v=20261121b","summary":"Saving the plant is not the end of the story — the constraint moves to the market, old policies become the new problem, and improvement becomes a process, not a project.","formula":"Step 5: the constraint moved? Go back to step 1, and do not let inertia become the constraint","quiz":[{"q":"Once the NCX-10 and heat-treat stop limiting Alex's plant, what becomes the constraint?","o":["The warehouse","The market — the plant can make more than it can sell","The night shift","Raw material supply"],"a":1,"why":"The constraint moves to the market: throughput is capped by orders, not machines."},{"q":"What is the fifth focusing step?","o":["Elevate the constraint","Write the new standard work","Repeat — go back and find the new constraint","Subordinate the market"],"a":2,"why":"Step 5 is repeat: once a constraint breaks, a different one limits you — start again."}]}]`),Lm={generated:Pm,shops:Dm,videos:Im};function Jo(i){const e=(i.videos||[]).map(s=>({id:s.id,title:s.title,shop:s.shop||"casting",duration:Number(s.duration)||0,src:_m(s.src),summary:s.summary||"",formula:s.formula||"",quiz:(s.quiz||[]).map(a=>({q:a.q,o:a.o||[],a:a.a,why:a.why||"",lessonId:s.id,lessonTitle:s.title,shop:s.shop||"casting"}))})),t=(i.shops||[]).map(s=>({id:s.id,name:s.name,count:e.filter(a=>a.shop===s.id).length})),n=[];for(const s of e)for(const a of s.quiz)n.push(a);return{shops:t,videos:e,questions:n,source:i.source||"bundle"}}async function Um(){const i=Jo({...Lm,source:"bundle"});try{const e=new AbortController,t=setTimeout(()=>e.abort(),5e3),n=await fetch(pm,{signal:e.signal});if(clearTimeout(t),!n.ok)return i;const s=await n.json();if(!s||!Array.isArray(s.videos)||s.videos.length<10)return i;const a=Jo(s);return a.source="live",a}catch{return i}}async function Nm(i=Ul){const e=await Promise.all(i.map(async n=>{try{return(await fetch(n.src,{method:"HEAD"})).ok}catch{return!0}})),t=i.filter((n,s)=>e[s]);return t.length?t:i.slice()}const Fm=document.getElementById("app"),km=document.getElementById("status"),pi=document.getElementById("btn-vr"),Om=document.getElementById("dock"),dt=new Hp({antialias:!/Quest|OculusBrowser/i.test(navigator.userAgent),alpha:!1,powerPreference:"high-performance",stencil:!1});dt.outputColorSpace=gt;dt.toneMapping=pn;dt.shadowMap.enabled=!1;dt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));dt.setSize(window.innerWidth,window.innerHeight);dt.xr.enabled=!0;dt.xr.setReferenceSpaceType("local-floor");dt.xr.setFoveation(1);Fm.appendChild(dt.domElement);const Tr=new Gp,wi=new Bt(68,window.innerWidth/window.innerHeight,.08,80),Ar=new fn;Ar.add(wi);Tr.add(Ar);const Bm={x:0,z:13,yaw:Math.PI,pitch:-.06},qe={scene:Tr,camera:wi,renderer:dt,rig:Ar,player:Bm,interactives:[],floors:[],mode:"opener",comfort:!0,vignette:0,speed:0,presenting:!1,baseSpace:null,hoverId:"",time:0,avatar:"loading",listener:null,stats:{calls:0,triangles:0},setStatus(i){km.textContent=i},setPresenting(i){document.body.classList.toggle("in-vr",i),pi.textContent=i?"Exit VR":"Enter VR"}};try{qe.comfort=localStorage.getItem("xr-bb-comfort")!=="0"}catch{}const zm=new Dl;let Nl;const Fl=new Promise(i=>{Nl=i});function Hm(){dt.xr.isPresenting||(wi.aspect=window.innerWidth/Math.max(1,window.innerHeight),wi.updateProjectionMatrix(),dt.setSize(window.innerWidth,window.innerHeight))}window.addEventListener("resize",Hm);function Gm(){if(qe.screens.unlock(),dt.xr.isPresenting){const i=dt.xr.getSession();i&&i.end();return}if(!navigator.xr||!navigator.xr.requestSession){qe.setStatus("This browser has no WebXR. Desktop mode is ready.");return}qe.screens.playOpener(),navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]}).then(i=>dt.xr.setSession(i)).catch(i=>{qe.setStatus(i&&i.name==="SecurityError"?"Enter VR needs a secure page.":"Enter VR was cancelled. Desktop mode stays on.")})}function Qo(){dm(qe),Mm(qe),Cm(qe),qe.goto("opener"),qe.vignette=0,document.getElementById("btn-play").addEventListener("click",()=>{qe.screens.playOpener()}),pi.addEventListener("click",()=>{Gm()}),Om.addEventListener("click",n=>{const s=n.target.closest("[data-zone]");s&&(qe.screens.unlock(),qe.goto(s.dataset.zone))});const i=new URLSearchParams(location.search);i.get("hud")==="0"&&document.body.classList.add("hud-off");const e=i.get("shot");e&&qe.goto(e);let t=!1;dt.setAnimationLoop(()=>{const n=Math.min(.05,zm.getDelta());qe.time+=n,qe.inputUpdate&&qe.inputUpdate(n),qe.world&&qe.world.update(n,wi),qe.screens&&qe.screens.update(n),dt.render(Tr,wi),qe.stats.calls=dt.info.render.calls,qe.stats.triangles=dt.info.render.triangles,!t&&qe.stats.calls>0&&(t=!0,Nl())}),qe.setStatus("Desktop mode. Right-drag to look. WASD to walk. Click the floor to teleport.")}const Vm={ready:Fl,get mode(){return qe.mode},get avatar(){return qe.avatar},get comfort(){return qe.comfort},stats(){return{calls:qe.stats.calls,triangles:qe.stats.triangles,mode:qe.mode,avatar:qe.avatar}},goto(i){qe.goto(i)}};window.__XRBB=Vm;am().then(Qo).catch(Qo);Fl.then(()=>{Um().then(i=>{qe.screens.setLessons(i),qe.setStatus(i.source==="live"?`Academy catalog live · ${i.videos.length} lessons`:`Academy catalog saved · ${i.videos.length} lessons`)}),Nm().then(i=>{qe.screens.setEpisodes(i)})});navigator.xr&&navigator.xr.isSessionSupported&&navigator.xr.isSessionSupported("immersive-vr").then(i=>{pi.hidden=!1,pi.textContent="Enter VR",i||(pi.title="WebXR immersive session is not available in this browser")}).catch(()=>{pi.hidden=!1});
