var ps="160",lc=0,Wo=1,hc=2,Xo=1,uc=2,Hr=3,br=0,Jt=1,Vt=2,ti=0,Fi=1,on=2,jo=3,qo=4,cc=5,mi=100,dc=101,pc=102,Jo=103,Yo=104,fc=200,mc=201,gc=202,_c=203,fs=204,ms=205,vc=206,xc=207,yc=208,Mc=209,Sc=210,Ec=211,bc=212,wc=213,Tc=214,Ac=0,Rc=1,Cc=2,ln=3,Pc=4,Lc=5,Ic=6,Uc=7,Zo=0,Dc=1,Nc=2,ri=0,Oc=1,Fc=2,Bc=3,gs=4,zc=5,Hc=6,Ko=300,Bi=301,zi=302,_s=303,vs=304,hn=306,gi=1e3,wr=1001,xs=1002,rr=1003,Qo=1004,ys=1005,xr=1006,Vc=1007,Ea=1008,ii=1009,kc=1010,Gc=1011,Ms=1012,$o=1013,ai=1014,ni=1015,ba=1016,el=1017,tl=1018,_i=1020,Wc=1021,Tr=1023,Xc=1024,jc=1025,vi=1026,Hi=1027,qc=1028,rl=1029,Jc=1030,il=1031,al=1033,Ss=33776,Es=33777,bs=33778,ws=33779,nl=35840,sl=35841,ol=35842,ll=35843,hl=36196,ul=37492,cl=37496,dl=37808,pl=37809,fl=37810,ml=37811,gl=37812,_l=37813,vl=37814,xl=37815,yl=37816,Ml=37817,Sl=37818,El=37819,bl=37820,wl=37821,Ts=36492,Tl=36494,Al=36495,Yc=36283,Rl=36284,Cl=36285,Pl=36286,un=2300,cn=2301,As=2302,Ll=2400,Il=2401,Ul=2402,Dl=3e3,xi=3001,Zc=3200,Kc=3201,Nl=0,Qc=1,dr="",Pt="srgb",Vr="srgb-linear",Rs="display-p3",dn="display-p3-linear",pn="linear",yt="srgb",fn="rec709",mn="p3",Vi=7680,Ol=519,$c=512,ed=513,td=514,Fl=515,rd=516,id=517,ad=518,nd=519,Cs=35044,Bl="300 es",Ps=1035,kr=2e3,gn=2001,ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let i=r.indexOf(t);i!==-1&&r.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let r=t.slice(0);for(let i=0,a=r.length;i<a;i++)r[i].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ls=Math.PI/180,Is=180/Math.PI;function Gr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[e&255]+Kt[e>>8&255]+Kt[e>>16&255]+Kt[e>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[r&63|128]+Kt[r>>8&255]+"-"+Kt[r>>16&255]+Kt[r>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function Xt(e,t,r){return Math.max(t,Math.min(r,e))}function sd(e,t){return(e%t+t)%t}function Us(e,t,r){return(1-r)*e+r*t}function zl(e){return(e&e-1)===0&&e!==0}function Ds(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Wr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function vt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var ce=class Hu{constructor(t=0,r=0){Hu.prototype.isVector2=!0,this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6],this.y=a[1]*r+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),a=Math.sin(r),n=this.x-t.x,o=this.y-t.y;return this.x=n*i-o*a+t.x,this.y=n*a+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class Vu{constructor(t,r,i,a,n,o,s,l,h){Vu.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,o,s,l,h)}set(t,r,i,a,n,o,s,l,h){let u=this.elements;return u[0]=t,u[1]=a,u[2]=s,u[3]=r,u[4]=n,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,o=i[0],s=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],p=i[5],g=i[8],_=a[0],f=a[3],m=a[6],v=a[1],x=a[4],M=a[7],C=a[2],R=a[5],U=a[8];return n[0]=o*_+s*v+l*C,n[3]=o*f+s*x+l*R,n[6]=o*m+s*M+l*U,n[1]=h*_+u*v+c*C,n[4]=h*f+u*x+c*R,n[7]=h*m+u*M+c*U,n[2]=d*_+p*v+g*C,n[5]=d*f+p*x+g*R,n[8]=d*m+p*M+g*U,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],u=t[8];return r*o*u-r*s*h-i*n*u+i*s*l+a*n*h-a*o*l}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],u=t[8],c=u*o-s*h,d=s*l-u*n,p=h*n-o*l,g=r*c+i*d+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=c*_,t[1]=(a*h-u*i)*_,t[2]=(s*i-a*o)*_,t[3]=d*_,t[4]=(u*r-a*l)*_,t[5]=(a*n-s*r)*_,t[6]=p*_,t[7]=(i*l-h*r)*_,t[8]=(o*r-i*n)*_,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,a,n,o,s){let l=Math.cos(n),h=Math.sin(n);return this.set(i*l,i*h,-i*(l*o+h*s)+o+t,-a*h,a*l,-a*(-h*o+l*s)+s+r,0,0,1),this}scale(t,r){return this.premultiply(Ns.makeScale(t,r)),this}rotate(t){return this.premultiply(Ns.makeRotation(-t)),this}translate(t,r){return this.premultiply(Ns.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<9;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ns=new at;function Hl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _n(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function od(){let e=_n("canvas");return e.style.display="block",e}var Vl={};function wa(e){e in Vl||(Vl[e]=!0,console.warn(e))}var kl=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gl=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vn={[Vr]:{transfer:pn,primaries:fn,toReference:e=>e,fromReference:e=>e},[Pt]:{transfer:yt,primaries:fn,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[dn]:{transfer:pn,primaries:mn,toReference:e=>e.applyMatrix3(Gl),fromReference:e=>e.applyMatrix3(kl)},[Rs]:{transfer:yt,primaries:mn,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Gl),fromReference:e=>e.applyMatrix3(kl).convertLinearToSRGB()}},ld=new Set([Vr,dn]),gt={enabled:!0,_workingColorSpace:Vr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!ld.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,r){if(this.enabled===!1||t===r||!t||!r)return e;let i=vn[t].toReference,a=vn[r].fromReference;return a(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return vn[e].primaries},getTransfer:function(e){return e===dr?pn:vn[e].transfer}};function Gi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Os(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Wi,Wl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Wi===void 0&&(Wi=_n("canvas")),Wi.width=e.width,Wi.height=e.height;let r=Wi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Wi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_n("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=Gi(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Gi(t[r]/255)*255):t[r]=Gi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hd=0,Xl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Gr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,o=i.length;n<o;n++)i[n].isDataTexture?a.push(Fs(i[n].image)):a.push(Fs(i[n]))}else a=Fs(i);r.url=a}return t||(e.images[this.uuid]=r),r}};function Fs(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Wl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ud=0,Ar=class ns extends ki{constructor(t=ns.DEFAULT_IMAGE,r=ns.DEFAULT_MAPPING,i=wr,a=wr,n=xr,o=Ea,s=Tr,l=ii,h=ns.DEFAULT_ANISOTROPY,u=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Gr(),this.name="",this.source=new Xl(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=o,this.anisotropy=h,this.format=s,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(wa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===xi?Pt:dr),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ko)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case wr:t.x=t.x<0?0:1;break;case xs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case wr:t.y=t.y<0?0:1;break;case xs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return wa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Pt?xi:Dl}set encoding(t){wa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===xi?Pt:dr}};Ar.DEFAULT_IMAGE=null,Ar.DEFAULT_MAPPING=Ko,Ar.DEFAULT_ANISOTROPY=1;var Lt=class ku{constructor(t=0,r=0,i=0,a=1){ku.prototype.isVector4=!0,this.x=t,this.y=r,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,a){return this.x=t,this.y=r,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=this.w,o=t.elements;return this.x=o[0]*r+o[4]*i+o[8]*a+o[12]*n,this.y=o[1]*r+o[5]*i+o[9]*a+o[13]*n,this.z=o[2]*r+o[6]*i+o[10]*a+o[14]*n,this.w=o[3]*r+o[7]*i+o[11]*a+o[15]*n,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,a,n,o=t.elements,s=o[0],l=o[4],h=o[8],u=o[1],c=o[5],d=o[9],p=o[2],g=o[6],_=o[10];if(Math.abs(l-u)<.01&&Math.abs(h-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(s+c+_-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let m=(s+1)/2,v=(c+1)/2,x=(_+1)/2,M=(l+u)/4,C=(h+p)/4,R=(d+g)/4;return m>v&&m>x?m<.01?(i=0,a=.707106781,n=.707106781):(i=Math.sqrt(m),a=M/i,n=C/i):v>x?v<.01?(i=.707106781,a=0,n=.707106781):(a=Math.sqrt(v),i=M/a,n=R/a):x<.01?(i=.707106781,a=.707106781,n=0):(n=Math.sqrt(x),i=C/n,a=R/n),this.set(i,a,n,r),this}let f=Math.sqrt((g-d)*(g-d)+(h-p)*(h-p)+(u-l)*(u-l));return Math.abs(f)<.001&&(f=1),this.x=(g-d)/f,this.y=(h-p)/f,this.z=(u-l)/f,this.w=Math.acos((s+c+_-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this.w=Math.max(t.w,Math.min(r.w,this.w)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this.w=Math.max(t,Math.min(r,this.w)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cd=class extends ki{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let i={width:e,height:t,depth:1};r.encoding!==void 0&&(wa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===xi?Pt:dr),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xr,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new Ar(i,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(e,t,r=1){(this.width!==e||this.height!==t||this.depth!==r)&&(this.width=e,this.height=t,this.depth=r,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Xl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends cd{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},jl=class extends Ar{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=rr,this.minFilter=rr,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dd=class extends Ar{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=rr,this.minFilter=rr,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rr=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,o){let s=r[i+0],l=r[i+1],h=r[i+2],u=r[i+3],c=a[n+0],d=a[n+1],p=a[n+2],g=a[n+3];if(o===0){e[t+0]=s,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=c,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(u!==g||s!==c||l!==d||h!==p){let _=1-o,f=s*c+l*d+h*p+u*g,m=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let M=Math.sqrt(v),C=Math.atan2(M,f*m);_=Math.sin(_*C)/M,o=Math.sin(o*C)/M}let x=o*m;if(s=s*_+c*x,l=l*_+d*x,h=h*_+p*x,u=u*_+g*x,_===1-o){let M=1/Math.sqrt(s*s+l*l+h*h+u*u);s*=M,l*=M,h*=M,u*=M}}e[t]=s,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,r,i,a,n){let o=r[i],s=r[i+1],l=r[i+2],h=r[i+3],u=a[n],c=a[n+1],d=a[n+2],p=a[n+3];return e[t]=o*p+h*u+s*d-l*c,e[t+1]=s*p+h*c+l*u-o*d,e[t+2]=l*p+h*d+o*c-s*u,e[t+3]=h*p-o*u-s*c-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,o=Math.cos,s=Math.sin,l=o(r/2),h=o(i/2),u=o(a/2),c=s(r/2),d=s(i/2),p=s(a/2);switch(n){case"XYZ":this._x=c*h*u+l*d*p,this._y=l*d*u-c*h*p,this._z=l*h*p+c*d*u,this._w=l*h*u-c*d*p;break;case"YXZ":this._x=c*h*u+l*d*p,this._y=l*d*u-c*h*p,this._z=l*h*p-c*d*u,this._w=l*h*u+c*d*p;break;case"ZXY":this._x=c*h*u-l*d*p,this._y=l*d*u+c*h*p,this._z=l*h*p+c*d*u,this._w=l*h*u-c*d*p;break;case"ZYX":this._x=c*h*u-l*d*p,this._y=l*d*u+c*h*p,this._z=l*h*p-c*d*u,this._w=l*h*u+c*d*p;break;case"YZX":this._x=c*h*u+l*d*p,this._y=l*d*u+c*h*p,this._z=l*h*p-c*d*u,this._w=l*h*u-c*d*p;break;case"XZY":this._x=c*h*u-l*d*p,this._y=l*d*u-c*h*p,this._z=l*h*p+c*d*u,this._w=l*h*u+c*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],o=t[5],s=t[9],l=t[2],h=t[6],u=t[10],c=r+o+u;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-s)*d,this._y=(a-l)*d,this._z=(n-i)*d}else if(r>o&&r>u){let d=2*Math.sqrt(1+r-o-u);this._w=(h-s)/d,this._x=.25*d,this._y=(i+n)/d,this._z=(a+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-r-u);this._w=(a-l)/d,this._x=(i+n)/d,this._y=.25*d,this._z=(s+h)/d}else{let d=2*Math.sqrt(1+u-r-o);this._w=(n-i)/d,this._x=(a+l)/d,this._y=(s+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,o=t._x,s=t._y,l=t._z,h=t._w;return this._x=r*h+n*o+i*l-a*s,this._y=i*h+n*s+a*o-r*l,this._z=a*h+n*l+r*s-i*o,this._w=n*h-r*o-i*s-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let r=this._x,i=this._y,a=this._z,n=this._w,o=n*e._w+r*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=n,this._x=r,this._y=i,this._z=a,this;let s=1-o*o;if(s<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*r+t*this._x,this._y=d*i+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(s),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,c=Math.sin(t*h)/l;return this._w=n*u+this._w*c,this._x=r*u+this._x*c,this._y=i*u+this._y*c,this._z=a*u+this._z*c,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=Math.random(),t=Math.sqrt(1-e),r=Math.sqrt(e),i=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(i),r*Math.sin(a),r*Math.cos(a),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class Gu{constructor(t=0,r=0,i=0){Gu.prototype.isVector3=!0,this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(ql.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6]*a,this.y=n[1]*r+n[4]*i+n[7]*a,this.z=n[2]*r+n[5]*i+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=t.elements,o=1/(n[3]*r+n[7]*i+n[11]*a+n[15]);return this.x=(n[0]*r+n[4]*i+n[8]*a+n[12])*o,this.y=(n[1]*r+n[5]*i+n[9]*a+n[13])*o,this.z=(n[2]*r+n[6]*i+n[10]*a+n[14])*o,this}applyQuaternion(t){let r=this.x,i=this.y,a=this.z,n=t.x,o=t.y,s=t.z,l=t.w,h=2*(o*a-s*i),u=2*(s*r-n*a),c=2*(n*i-o*r);return this.x=r+l*h+o*c-s*u,this.y=i+l*u+s*h-n*c,this.z=a+l*c+n*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[4]*i+n[8]*a,this.y=n[1]*r+n[5]*i+n[9]*a,this.z=n[2]*r+n[6]*i+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,a=t.y,n=t.z,o=r.x,s=r.y,l=r.z;return this.x=a*l-n*s,this.y=n*o-i*l,this.z=i*s-a*o,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bs.copy(this).projectOnVector(t),this.sub(Bs)}reflect(t){return this.sub(Bs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return r*r+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let a=Math.sin(r)*t;return this.x=a*Math.sin(i),this.y=Math.cos(r)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=a,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,r=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(r),this.y=i*Math.sin(r),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bs=new L,ql=new Rr,Mi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,o=a.count;n<o;n++)e.isMesh===!0?e.getVertexPosition(n,Cr):Cr.fromBufferAttribute(a,n),Cr.applyMatrix4(e.matrixWorld),this.expandByPoint(Cr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xn.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),xn.copy(r.boundingBox)),xn.applyMatrix4(e.matrixWorld),this.union(xn)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Cr),Cr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),yn.subVectors(this.max,Ta),Xi.subVectors(e.a,Ta),ji.subVectors(e.b,Ta),qi.subVectors(e.c,Ta),si.subVectors(ji,Xi),oi.subVectors(qi,ji),Si.subVectors(Xi,qi);let t=[0,-si.z,si.y,0,-oi.z,oi.y,0,-Si.z,Si.y,si.z,0,-si.x,oi.z,0,-oi.x,Si.z,0,-Si.x,-si.y,si.x,0,-oi.y,oi.x,0,-Si.y,Si.x,0];return!zs(t,Xi,ji,qi,yn)||(t=[1,0,0,0,1,0,0,0,1],!zs(t,Xi,ji,qi,yn))?!1:(Mn.crossVectors(si,oi),t=[Mn.x,Mn.y,Mn.z],zs(t,Xi,ji,qi,yn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xr=[new L,new L,new L,new L,new L,new L,new L,new L],Cr=new L,xn=new Mi,Xi=new L,ji=new L,qi=new L,si=new L,oi=new L,Si=new L,Ta=new L,yn=new L,Mn=new L,Ei=new L;function zs(e,t,r,i,a){for(let n=0,o=e.length-3;n<=o;n+=3){Ei.fromArray(e,n);let s=a.x*Math.abs(Ei.x)+a.y*Math.abs(Ei.y)+a.z*Math.abs(Ei.z),l=t.dot(Ei),h=r.dot(Ei),u=i.dot(Ei);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>s)return!1}return!0}var pd=new Mi,Aa=new L,Hs=new L,Ji=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):pd.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);let t=Aa.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(Aa,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(Hs)),this.expandByPoint(Aa.copy(e.center).sub(Hs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},jr=new L,Vs=new L,Sn=new L,li=new L,ks=new L,En=new L,Gs=new L,Jl=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jr.copy(this.origin).addScaledVector(this.direction,t),jr.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Vs.copy(e).add(t).multiplyScalar(.5),Sn.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Vs);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Sn),o=li.dot(this.direction),s=-li.dot(Sn),l=li.lengthSq(),h=Math.abs(1-n*n),u,c,d,p;if(h>0)if(u=n*s-o,c=n*o-s,p=a*h,u>=0)if(c>=-p)if(c<=p){let g=1/h;u*=g,c*=g,d=u*(u+n*c+2*o)+c*(n*u+c+2*s)+l}else c=a,u=Math.max(0,-(n*c+o)),d=-u*u+c*(c+2*s)+l;else c=-a,u=Math.max(0,-(n*c+o)),d=-u*u+c*(c+2*s)+l;else c<=-p?(u=Math.max(0,-(-n*a+o)),c=u>0?-a:Math.min(Math.max(-a,-s),a),d=-u*u+c*(c+2*s)+l):c<=p?(u=0,c=Math.min(Math.max(-a,-s),a),d=c*(c+2*s)+l):(u=Math.max(0,-(n*a+o)),c=u>0?a:Math.min(Math.max(-a,-s),a),d=-u*u+c*(c+2*s)+l);else c=n>0?-a:a,u=Math.max(0,-(n*c+o)),d=-u*u+c*(c+2*s)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Vs).addScaledVector(Sn,c),d}intersectSphere(e,t){jr.subVectors(e.center,this.origin);let r=jr.dot(this.direction),i=jr.dot(jr)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),o=r-n,s=r+n;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,o,s,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,c=this.origin;return l>=0?(r=(e.min.x-c.x)*l,i=(e.max.x-c.x)*l):(r=(e.max.x-c.x)*l,i=(e.min.x-c.x)*l),h>=0?(a=(e.min.y-c.y)*h,n=(e.max.y-c.y)*h):(a=(e.max.y-c.y)*h,n=(e.min.y-c.y)*h),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),u>=0?(o=(e.min.z-c.z)*u,s=(e.max.z-c.z)*u):(o=(e.max.z-c.z)*u,s=(e.min.z-c.z)*u),r>s||o>i)||((o>r||r!==r)&&(r=o),(s<i||i!==i)&&(i=s),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,jr)!==null}intersectTriangle(e,t,r,i,a){ks.subVectors(t,e),En.subVectors(r,e),Gs.crossVectors(ks,En);let n=this.direction.dot(Gs),o;if(n>0){if(i)return null;o=1}else if(n<0)o=-1,n=-n;else return null;li.subVectors(this.origin,e);let s=o*this.direction.dot(En.crossVectors(li,En));if(s<0)return null;let l=o*this.direction.dot(ks.cross(li));if(l<0||s+l>n)return null;let h=-o*li.dot(Gs);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class Oo{constructor(t,r,i,a,n,o,s,l,h,u,c,d,p,g,_,f){Oo.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,o,s,l,h,u,c,d,p,g,_,f)}set(t,r,i,a,n,o,s,l,h,u,c,d,p,g,_,f){let m=this.elements;return m[0]=t,m[4]=r,m[8]=i,m[12]=a,m[1]=n,m[5]=o,m[9]=s,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oo().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){let r=this.elements,i=t.elements,a=1/Yi.setFromMatrixColumn(t,0).length(),n=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*o,r[9]=i[9]*o,r[10]=i[10]*o,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,o=Math.cos(i),s=Math.sin(i),l=Math.cos(a),h=Math.sin(a),u=Math.cos(n),c=Math.sin(n);if(t.order==="XYZ"){let d=o*u,p=o*c,g=s*u,_=s*c;r[0]=l*u,r[4]=-l*c,r[8]=h,r[1]=p+g*h,r[5]=d-_*h,r[9]=-s*l,r[2]=_-d*h,r[6]=g+p*h,r[10]=o*l}else if(t.order==="YXZ"){let d=l*u,p=l*c,g=h*u,_=h*c;r[0]=d+_*s,r[4]=g*s-p,r[8]=o*h,r[1]=o*c,r[5]=o*u,r[9]=-s,r[2]=p*s-g,r[6]=_+d*s,r[10]=o*l}else if(t.order==="ZXY"){let d=l*u,p=l*c,g=h*u,_=h*c;r[0]=d-_*s,r[4]=-o*c,r[8]=g+p*s,r[1]=p+g*s,r[5]=o*u,r[9]=_-d*s,r[2]=-o*h,r[6]=s,r[10]=o*l}else if(t.order==="ZYX"){let d=o*u,p=o*c,g=s*u,_=s*c;r[0]=l*u,r[4]=g*h-p,r[8]=d*h+_,r[1]=l*c,r[5]=_*h+d,r[9]=p*h-g,r[2]=-h,r[6]=s*l,r[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*h,g=s*l,_=s*h;r[0]=l*u,r[4]=_-d*c,r[8]=g*c+p,r[1]=c,r[5]=o*u,r[9]=-s*u,r[2]=-h*u,r[6]=p*c+g,r[10]=d-_*c}else if(t.order==="XZY"){let d=o*l,p=o*h,g=s*l,_=s*h;r[0]=l*u,r[4]=-c,r[8]=h*u,r[1]=d*c+_,r[5]=o*u,r[9]=p*c-g,r[2]=g*c-p,r[6]=s*u,r[10]=_*c+d}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,md)}lookAt(t,r,i){let a=this.elements;return pr.subVectors(t,r),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),hi.crossVectors(i,pr),hi.lengthSq()===0&&(Math.abs(i.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),hi.crossVectors(i,pr)),hi.normalize(),bn.crossVectors(pr,hi),a[0]=hi.x,a[4]=bn.x,a[8]=pr.x,a[1]=hi.y,a[5]=bn.y,a[9]=pr.y,a[2]=hi.z,a[6]=bn.z,a[10]=pr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,o=i[0],s=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],p=i[13],g=i[2],_=i[6],f=i[10],m=i[14],v=i[3],x=i[7],M=i[11],C=i[15],R=a[0],U=a[4],F=a[8],S=a[12],A=a[1],z=a[5],j=a[9],se=a[13],I=a[2],P=a[6],B=a[10],Q=a[14],J=a[3],Y=a[7],D=a[11],H=a[15];return n[0]=o*R+s*A+l*I+h*J,n[4]=o*U+s*z+l*P+h*Y,n[8]=o*F+s*j+l*B+h*D,n[12]=o*S+s*se+l*Q+h*H,n[1]=u*R+c*A+d*I+p*J,n[5]=u*U+c*z+d*P+p*Y,n[9]=u*F+c*j+d*B+p*D,n[13]=u*S+c*se+d*Q+p*H,n[2]=g*R+_*A+f*I+m*J,n[6]=g*U+_*z+f*P+m*Y,n[10]=g*F+_*j+f*B+m*D,n[14]=g*S+_*se+f*Q+m*H,n[3]=v*R+x*A+M*I+C*J,n[7]=v*U+x*z+M*P+C*Y,n[11]=v*F+x*j+M*B+C*D,n[15]=v*S+x*se+M*Q+C*H,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],o=t[1],s=t[5],l=t[9],h=t[13],u=t[2],c=t[6],d=t[10],p=t[14],g=t[3],_=t[7],f=t[11],m=t[15];return g*(+n*l*c-a*h*c-n*s*d+i*h*d+a*s*p-i*l*p)+_*(+r*l*p-r*h*d+n*o*d-a*o*p+a*h*u-n*l*u)+f*(+r*h*c-r*s*p-n*o*c+i*o*p+n*s*u-i*h*u)+m*(-a*s*u-r*l*c+r*s*d+a*o*c-i*o*d+i*l*u)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],o=t[4],s=t[5],l=t[6],h=t[7],u=t[8],c=t[9],d=t[10],p=t[11],g=t[12],_=t[13],f=t[14],m=t[15],v=c*f*h-_*d*h+_*l*p-s*f*p-c*l*m+s*d*m,x=g*d*h-u*f*h-g*l*p+o*f*p+u*l*m-o*d*m,M=u*_*h-g*c*h+g*s*p-o*_*p-u*s*m+o*c*m,C=g*c*l-u*_*l-g*s*d+o*_*d+u*s*f-o*c*f,R=r*v+i*x+a*M+n*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=v*U,t[1]=(_*d*n-c*f*n-_*a*p+i*f*p+c*a*m-i*d*m)*U,t[2]=(s*f*n-_*l*n+_*a*h-i*f*h-s*a*m+i*l*m)*U,t[3]=(c*l*n-s*d*n-c*a*h+i*d*h+s*a*p-i*l*p)*U,t[4]=x*U,t[5]=(u*f*n-g*d*n+g*a*p-r*f*p-u*a*m+r*d*m)*U,t[6]=(g*l*n-o*f*n-g*a*h+r*f*h+o*a*m-r*l*m)*U,t[7]=(o*d*n-u*l*n+u*a*h-r*d*h-o*a*p+r*l*p)*U,t[8]=M*U,t[9]=(g*c*n-u*_*n-g*i*p+r*_*p+u*i*m-r*c*m)*U,t[10]=(o*_*n-g*s*n+g*i*h-r*_*h-o*i*m+r*s*m)*U,t[11]=(u*s*n-o*c*n-u*i*h+r*c*h+o*i*p-r*s*p)*U,t[12]=C*U,t[13]=(u*_*a-g*c*a+g*i*d-r*_*d-u*i*f+r*c*f)*U,t[14]=(g*s*a-o*_*a-g*i*l+r*_*l+o*i*f-r*s*f)*U,t[15]=(o*c*a-u*s*a+u*i*l-r*c*l-o*i*d+r*s*d)*U,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,o=t.x,s=t.y,l=t.z,h=n*o,u=n*s;return this.set(h*o+i,h*s-a*l,h*l+a*s,0,h*s+a*l,u*s+i,u*l-a*o,0,h*l-a*s,u*l+a*o,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,o){return this.set(1,i,n,0,t,1,o,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,o=r._y,s=r._z,l=r._w,h=n+n,u=o+o,c=s+s,d=n*h,p=n*u,g=n*c,_=o*u,f=o*c,m=s*c,v=l*h,x=l*u,M=l*c,C=i.x,R=i.y,U=i.z;return a[0]=(1-(_+m))*C,a[1]=(p+M)*C,a[2]=(g-x)*C,a[3]=0,a[4]=(p-M)*R,a[5]=(1-(d+m))*R,a[6]=(f+v)*R,a[7]=0,a[8]=(g+x)*U,a[9]=(f-v)*U,a[10]=(1-(d+_))*U,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements,n=Yi.set(a[0],a[1],a[2]).length(),o=Yi.set(a[4],a[5],a[6]).length(),s=Yi.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Pr.copy(this);let l=1/n,h=1/o,u=1/s;return Pr.elements[0]*=l,Pr.elements[1]*=l,Pr.elements[2]*=l,Pr.elements[4]*=h,Pr.elements[5]*=h,Pr.elements[6]*=h,Pr.elements[8]*=u,Pr.elements[9]*=u,Pr.elements[10]*=u,r.setFromRotationMatrix(Pr),i.x=n,i.y=o,i.z=s,this}makePerspective(t,r,i,a,n,o,s=kr){let l=this.elements,h=2*n/(r-t),u=2*n/(i-a),c=(r+t)/(r-t),d=(i+a)/(i-a),p,g;if(s===kr)p=-(o+n)/(o-n),g=-2*o*n/(o-n);else if(s===gn)p=-o/(o-n),g=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,r,i,a,n,o,s=kr){let l=this.elements,h=1/(r-t),u=1/(i-a),c=1/(o-n),d=(r+t)*h,p=(i+a)*u,g,_;if(s===kr)g=(o+n)*c,_=-2*c;else if(s===gn)g=n*c,_=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Yi=new L,Pr=new Mt,fd=new L(0,0,0),md=new L(1,1,1),hi=new L,bn=new L,pr=new L,Yl=new Mt,Zl=new Rr,Ws=class Wu{constructor(t=0,r=0,i=0,a=Wu.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],o=a[4],s=a[8],l=a[1],h=a[5],u=a[9],c=a[2],d=a[6],p=a[10];switch(r){case"XYZ":this._y=Math.asin(Xt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,n),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,n)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(s,n)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return Yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yl,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ws.DEFAULT_ORDER="XYZ";var Kl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gd=0,Ql=new L,Zi=new Rr,qr=new Mt,wn=new L,Ra=new L,_d=new L,vd=new Rr,$l=new L(1,0,0),eh=new L(0,1,0),th=new L(0,0,1),xd={type:"added"},yd={type:"removed"},ir=class ss extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ss.DEFAULT_UP.clone();let t=new L,r=new Ws,i=new Rr,a=new L(1,1,1);function n(){i.setFromEuler(r,!1)}function o(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Mt},normalMatrix:{value:new at}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=ss.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ss.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Zi.setFromAxisAngle(t,r),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,r){return Zi.setFromAxisAngle(t,r),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(th,t)}translateOnAxis(t,r){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qr.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?wn.copy(t):wn.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qr.lookAt(Ra,wn,this.up):qr.lookAt(wn,Ra,this.up),this.quaternion.setFromRotationMatrix(qr),a&&(qr.extractRotation(a.matrixWorld),Zi.setFromRotationMatrix(qr),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(xd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(yd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qr.multiply(t.parent.matrixWorld)),t.applyMatrix4(qr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++){let n=r[i];(n.matrixWorldAutoUpdate===!0||t===!0)&&n.updateMatrixWorld(t)}}updateWorldMatrix(t,r){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),r===!0){let a=this.children;for(let n=0,o=a.length;n<o;n++){let s=a[n];s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!1,!0)}}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),a.maxGeometryCount=this._maxGeometryCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];n(t.shapes,c)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,h=this.material.length;l<h;l++)s.push(n(t.materials,this.material[l]));a.material=s}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(n(t.animations,l))}}if(r){let s=o(t.geometries),l=o(t.materials),h=o(t.textures),u=o(t.images),c=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=a,i;function o(s){let l=[];for(let h in s){let u=s[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}};ir.DEFAULT_UP=new L(0,1,0),ir.DEFAULT_MATRIX_AUTO_UPDATE=!0,ir.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Lr=new L,Jr=new L,Xs=new L,Yr=new L,Ki=new L,Qi=new L,rh=new L,js=new L,qs=new L,Js=new L,Tn=!1,Ca=class Ui{constructor(t=new L,r=new L,i=new L){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),Lr.subVectors(t,r),a.cross(Lr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){Lr.subVectors(a,r),Jr.subVectors(i,r),Xs.subVectors(t,r);let o=Lr.dot(Lr),s=Lr.dot(Jr),l=Lr.dot(Xs),h=Jr.dot(Jr),u=Jr.dot(Xs),c=o*h-s*s;if(c===0)return n.set(0,0,0),null;let d=1/c,p=(h*l-s*u)*d,g=(o*u-s*l)*d;return n.set(1-p-g,g,p)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,Yr)===null?!1:Yr.x>=0&&Yr.y>=0&&Yr.x+Yr.y<=1}static getUV(t,r,i,a,n,o,s,l){return Tn===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Tn=!0),this.getInterpolation(t,r,i,a,n,o,s,l)}static getInterpolation(t,r,i,a,n,o,s,l){return this.getBarycoord(t,r,i,a,Yr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Yr.x),l.addScaledVector(o,Yr.y),l.addScaledVector(s,Yr.z),l)}static isFrontFacing(t,r,i,a){return Lr.subVectors(i,r),Jr.subVectors(t,r),Lr.cross(Jr).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Lr.subVectors(this.c,this.b),Jr.subVectors(this.a,this.b),Lr.cross(Jr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Ui.getBarycoord(t,this.a,this.b,this.c,r)}getUV(t,r,i,a,n){return Tn===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Tn=!0),Ui.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}getInterpolation(t,r,i,a,n){return Ui.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return Ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,o,s;Ki.subVectors(a,i),Qi.subVectors(n,i),js.subVectors(t,i);let l=Ki.dot(js),h=Qi.dot(js);if(l<=0&&h<=0)return r.copy(i);qs.subVectors(t,a);let u=Ki.dot(qs),c=Qi.dot(qs);if(u>=0&&c<=u)return r.copy(a);let d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),r.copy(i).addScaledVector(Ki,o);Js.subVectors(t,n);let p=Ki.dot(Js),g=Qi.dot(Js);if(g>=0&&p<=g)return r.copy(n);let _=p*h-l*g;if(_<=0&&h>=0&&g<=0)return s=h/(h-g),r.copy(i).addScaledVector(Qi,s);let f=u*g-p*c;if(f<=0&&c-u>=0&&p-g>=0)return rh.subVectors(n,a),s=(c-u)/(c-u+(p-g)),r.copy(a).addScaledVector(rh,s);let m=1/(f+_+d);return o=_*m,s=d*m,r.copy(i).addScaledVector(Ki,o).addScaledVector(Qi,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},An={h:0,s:0,l:0};function Ys(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var Xe=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=r,gt.toWorkingColorSpace(this,i),this}setHSL(e,t,r,i=gt.workingColorSpace){if(e=sd(e,1),t=Xt(t,0,1),r=Xt(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=Ys(n,a,e+1/3),this.g=Ys(n,a,e),this.b=Ys(n,a,e-1/3)}return gt.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],o=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let r=ih[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return gt.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Xt(Qt.r*255,0,255))*65536+Math.round(Xt(Qt.g*255,0,255))*256+Math.round(Xt(Qt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(Qt.copy(this),t);let r=Qt.r,i=Qt.g,a=Qt.b,n=Math.max(r,i,a),o=Math.min(r,i,a),s,l,h=(o+n)/2;if(o===n)s=0,l=0;else{let u=n-o;switch(l=h<=.5?u/(n+o):u/(2-n-o),n){case r:s=(i-a)/u+(i<a?6:0);break;case i:s=(a-r)/u+2;break;case a:s=(r-i)/u+4;break}s/=6}return e.h=s,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Pt){gt.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,r=Qt.g,i=Qt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(An);let r=Us(ui.h,An.h,t),i=Us(ui.s,An.s,t),a=Us(ui.l,An.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Xe;Xe.NAMES=ih;var Md=0,bi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Fi,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fs,this.blendDst=ms,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ln,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(r.blending=this.blending),this.side!==br&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==fs&&(r.blendSrc=this.blendSrc),this.blendDst!==ms&&(r.blendDst=this.blendDst),this.blendEquation!==mi&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ln&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let o in a){let s=a[o];delete s.metadata,n.push(s)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yr=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ot=new L,Rn=new ce,Mr=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Cs,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXY(t,Rn.x,Rn.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Wr(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=vt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),r=vt(r,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),r=vt(r,this.array),i=vt(i,this.array),a=vt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cs&&(e.usage=this.usage),e}},ah=class extends Mr{constructor(e,t,r){super(new Uint16Array(e),t,r)}},nh=class extends Mr{constructor(e,t,r){super(new Uint32Array(e),t,r)}},We=class extends Mr{constructor(e,t,r){super(new Float32Array(e),t,r)}},Sd=0,Sr=new Mt,Zs=new ir,$i=new L,fr=new Mi,Pa=new Mi,jt=new L,wt=class Xu extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hl(t)?nh:ah)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new at().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sr.makeRotationFromQuaternion(t),this.applyMatrix4(Sr),this}rotateX(t){return Sr.makeRotationX(t),this.applyMatrix4(Sr),this}rotateY(t){return Sr.makeRotationY(t),this.applyMatrix4(Sr),this}rotateZ(t){return Sr.makeRotationZ(t),this.applyMatrix4(Sr),this}translate(t,r,i){return Sr.makeTranslation(t,r,i),this.applyMatrix4(Sr),this}scale(t,r,i){return Sr.makeScale(t,r,i),this.applyMatrix4(Sr),this}lookAt(t){return Zs.lookAt(t),Zs.updateMatrix(),this.applyMatrix4(Zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){let r=[];for(let i=0,a=t.length;i<a;i++){let n=t[i];r.push(n.x,n.y,n.z||0)}return this.setAttribute("position",new We(r,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];fr.setFromBufferAttribute(n),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,fr.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,fr.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(fr.min),this.boundingBox.expandByPoint(fr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(fr.setFromBufferAttribute(t),r)for(let n=0,o=r.length;n<o;n++){let s=r[n];Pa.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(fr.min,Pa.min),fr.expandByPoint(jt),jt.addVectors(fr.max,Pa.max),fr.expandByPoint(jt)):(fr.expandByPoint(Pa.min),fr.expandByPoint(Pa.max))}fr.getCenter(i);let a=0;for(let n=0,o=t.count;n<o;n++)jt.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(jt));if(r)for(let n=0,o=r.length;n<o;n++){let s=r[n],l=this.morphTargetsRelative;for(let h=0,u=s.count;h<u;h++)jt.fromBufferAttribute(s,h),l&&($i.fromBufferAttribute(t,h),jt.add($i)),a=Math.max(a,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,a=r.position.array,n=r.normal.array,o=r.uv.array,s=a.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mr(new Float32Array(4*s),4));let l=this.getAttribute("tangent").array,h=[],u=[];for(let A=0;A<s;A++)h[A]=new L,u[A]=new L;let c=new L,d=new L,p=new L,g=new ce,_=new ce,f=new ce,m=new L,v=new L;function x(A,z,j){c.fromArray(a,A*3),d.fromArray(a,z*3),p.fromArray(a,j*3),g.fromArray(o,A*2),_.fromArray(o,z*2),f.fromArray(o,j*2),d.sub(c),p.sub(c),_.sub(g),f.sub(g);let se=1/(_.x*f.y-f.x*_.y);isFinite(se)&&(m.copy(d).multiplyScalar(f.y).addScaledVector(p,-_.y).multiplyScalar(se),v.copy(p).multiplyScalar(_.x).addScaledVector(d,-f.x).multiplyScalar(se),h[A].add(m),h[z].add(m),h[j].add(m),u[A].add(v),u[z].add(v),u[j].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let A=0,z=M.length;A<z;++A){let j=M[A],se=j.start,I=j.count;for(let P=se,B=se+I;P<B;P+=3)x(i[P+0],i[P+1],i[P+2])}let C=new L,R=new L,U=new L,F=new L;function S(A){U.fromArray(n,A*3),F.copy(U);let z=h[A];C.copy(z),C.sub(U.multiplyScalar(U.dot(z))).normalize(),R.crossVectors(F,z);let j=R.dot(u[A])<0?-1:1;l[A*4]=C.x,l[A*4+1]=C.y,l[A*4+2]=C.z,l[A*4+3]=j}for(let A=0,z=M.length;A<z;++A){let j=M[A],se=j.start,I=j.count;for(let P=se,B=se+I;P<B;P+=3)S(i[P+0]),S(i[P+1]),S(i[P+2])}}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mr(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let a=new L,n=new L,o=new L,s=new L,l=new L,h=new L,u=new L,c=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);a.fromBufferAttribute(r,g),n.fromBufferAttribute(r,_),o.fromBufferAttribute(r,f),u.subVectors(o,n),c.subVectors(a,n),u.cross(c),s.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,f),s.add(u),l.add(u),h.add(u),i.setXYZ(g,s.x,s.y,s.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,p=r.count;d<p;d+=3)a.fromBufferAttribute(r,d+0),n.fromBufferAttribute(r,d+1),o.fromBufferAttribute(r,d+2),u.subVectors(o,n),c.subVectors(a,n),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)jt.fromBufferAttribute(t,r),jt.normalize(),t.setXYZ(r,jt.x,jt.y,jt.z)}toNonIndexed(){function t(s,l){let h=s.array,u=s.itemSize,c=s.normalized,d=new h.constructor(l.length*u),p=0,g=0;for(let _=0,f=l.length;_<f;_++){s.isInterleavedBufferAttribute?p=l[_]*s.data.stride+s.offset:p=l[_]*u;for(let m=0;m<u;m++)d[g++]=h[p++]}return new Mr(d,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Xu,i=this.index.array,a=this.attributes;for(let s in a){let l=a[s],h=t(l,i);r.setAttribute(s,h)}let n=this.morphAttributes;for(let s in n){let l=[],h=n[s];for(let u=0,c=h.length;u<c;u++){let d=h[u],p=t(d,i);l.push(p)}r.morphAttributes[s]=l}r.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let h=o[s];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){let p=h[c];u.push(p.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(t.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(r));let a=t.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(r))}let n=t.morphAttributes;for(let h in n){let u=[],c=n[h];for(let d=0,p=c.length;d<p;d++)u.push(c[d].clone(r));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let c=o[h];this.addGroup(c.start,c.count,c.materialIndex)}let s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new Mt,wi=new Jl,Cn=new Ji,oh=new L,ea=new L,ta=new L,ra=new L,Ks=new L,Pn=new L,Ln=new ce,In=new ce,Un=new ce,lh=new L,hh=new L,uh=new L,Dn=new L,Nn=new L,re=class extends ir{constructor(e=new wt,t=new yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,n=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(a&&o){Pn.set(0,0,0);for(let s=0,l=a.length;s<l;s++){let h=o[s],u=a[s];h!==0&&(Ks.fromBufferAttribute(u,e),n?Pn.addScaledVector(Ks,h):Pn.addScaledVector(Ks.sub(t),h))}t.add(Pn)}return t}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Cn.copy(r.boundingSphere),Cn.applyMatrix4(a),wi.copy(e.ray).recast(e.near),!(Cn.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Cn,oh)===null||wi.origin.distanceToSquared(oh)>(e.far-e.near)**2))&&(sh.copy(a).invert(),wi.copy(e.ray).applyMatrix4(sh),!(r.boundingBox!==null&&wi.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,o=a.index,s=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,c=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(n))for(let p=0,g=c.length;p<g;p++){let _=c[p],f=n[_.materialIndex],m=Math.max(_.start,d.start),v=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let x=m,M=v;x<M;x+=3){let C=o.getX(x),R=o.getX(x+1),U=o.getX(x+2);i=On(this,f,e,r,l,h,u,C,R,U),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let _=p,f=g;_<f;_+=3){let m=o.getX(_),v=o.getX(_+1),x=o.getX(_+2);i=On(this,n,e,r,l,h,u,m,v,x),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(s!==void 0)if(Array.isArray(n))for(let p=0,g=c.length;p<g;p++){let _=c[p],f=n[_.materialIndex],m=Math.max(_.start,d.start),v=Math.min(s.count,Math.min(_.start+_.count,d.start+d.count));for(let x=m,M=v;x<M;x+=3){let C=x,R=x+1,U=x+2;i=On(this,f,e,r,l,h,u,C,R,U),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let _=p,f=g;_<f;_+=3){let m=_,v=_+1,x=_+2;i=On(this,n,e,r,l,h,u,m,v,x),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}};function Ed(e,t,r,i,a,n,o,s){let l;if(t.side===Jt?l=i.intersectTriangle(o,n,a,!0,s):l=i.intersectTriangle(a,n,o,t.side===br,s),l===null)return null;Nn.copy(s),Nn.applyMatrix4(e.matrixWorld);let h=r.ray.origin.distanceTo(Nn);return h<r.near||h>r.far?null:{distance:h,point:Nn.clone(),object:e}}function On(e,t,r,i,a,n,o,s,l,h){e.getVertexPosition(s,ea),e.getVertexPosition(l,ta),e.getVertexPosition(h,ra);let u=Ed(e,t,r,i,ea,ta,ra,Dn);if(u){a&&(Ln.fromBufferAttribute(a,s),In.fromBufferAttribute(a,l),Un.fromBufferAttribute(a,h),u.uv=Ca.getInterpolation(Dn,ea,ta,ra,Ln,In,Un,new ce)),n&&(Ln.fromBufferAttribute(n,s),In.fromBufferAttribute(n,l),Un.fromBufferAttribute(n,h),u.uv1=Ca.getInterpolation(Dn,ea,ta,ra,Ln,In,Un,new ce),u.uv2=u.uv1),o&&(lh.fromBufferAttribute(o,s),hh.fromBufferAttribute(o,l),uh.fromBufferAttribute(o,h),u.normal=Ca.getInterpolation(Dn,ea,ta,ra,lh,hh,uh,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let c={a:s,b:l,c:h,normal:new L,materialIndex:0};Ca.getNormal(ea,ta,ra,c.normal),u.face=c}return u}var qe=class ju extends wt{constructor(t=1,r=1,i=1,a=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:o};let s=this;a=Math.floor(a),n=Math.floor(n),o=Math.floor(o);let l=[],h=[],u=[],c=[],d=0,p=0;g("z","y","x",-1,-1,i,r,t,o,n,0),g("z","y","x",1,-1,i,r,-t,o,n,1),g("x","z","y",1,1,t,i,r,a,o,2),g("x","z","y",1,-1,t,i,-r,a,o,3),g("x","y","z",1,-1,t,r,i,a,n,4),g("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(c,2));function g(_,f,m,v,x,M,C,R,U,F,S){let A=M/U,z=C/F,j=M/2,se=C/2,I=R/2,P=U+1,B=F+1,Q=0,J=0,Y=new L;for(let D=0;D<B;D++){let H=D*z-se;for(let O=0;O<P;O++){let G=O*A-j;Y[_]=G*v,Y[f]=H*x,Y[m]=I,h.push(Y.x,Y.y,Y.z),Y[_]=0,Y[f]=0,Y[m]=R>0?1:-1,u.push(Y.x,Y.y,Y.z),c.push(O/U),c.push(1-D/F),Q+=1}}for(let D=0;D<F;D++)for(let H=0;H<U;H++){let O=d+H+P*D,G=d+H+P*(D+1),oe=d+(H+1)+P*(D+1),he=d+(H+1)+P*D;l.push(O,G,he),l.push(G,oe,he),J+=6}s.addGroup(p,J,S),p+=J,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ju(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ia(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone():Array.isArray(a)?t[r][i]=a.slice():t[r][i]=a}}return t}function ar(e){let t={};for(let r=0;r<e.length;r++){let i=ia(e[r]);for(let a in i)t[a]=i[a]}return t}function bd(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function ch(e){return e.getRenderTarget()===null?e.outputColorSpace:gt.workingColorSpace}var wd={clone:ia,merge:ar},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}},dh=class extends ir{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=kr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hr=class extends dh{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ls*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let s=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/s,t-=n.offsetY*r/l,i*=n.width/s,r*=n.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},aa=-90,na=1,Rd=class extends ir{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hr(aa,na,e,t);i.layers=this.layers,this.add(i);let a=new hr(aa,na,e,t);a.layers=this.layers,this.add(a);let n=new hr(aa,na,e,t);n.layers=this.layers,this.add(n);let o=new hr(aa,na,e,t);o.layers=this.layers,this.add(o);let s=new hr(aa,na,e,t);s.layers=this.layers,this.add(s);let l=new hr(aa,na,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,o,s]=t;for(let l of t)this.remove(l);if(e===kr)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===gn)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,o,s,l,h]=this.children,u=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(t,a),e.setRenderTarget(r,1,i),e.render(t,n),e.setRenderTarget(r,2,i),e.render(t,o),e.setRenderTarget(r,3,i),e.render(t,s),e.setRenderTarget(r,4,i),e.render(t,l),r.texture.generateMipmaps=g,e.setRenderTarget(r,5,i),e.render(t,h),e.setRenderTarget(u,c,d),e.xr.enabled=p,r.texture.needsPMREMUpdate=!0}},ph=class extends Ar{constructor(e,t,r,i,a,n,o,s,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Bi,super(e,t,r,i,a,n,o,s,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cd=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];t.encoding!==void 0&&(wa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===xi?Pt:dr),this.texture=new ph(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xr}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qe(5,5,5),a=new Ti({name:"CubemapFromEquirect",uniforms:ia(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Jt,blending:ti});a.uniforms.tEquirect.value=t;let n=new re(i,a),o=t.minFilter;return t.minFilter===Ea&&(t.minFilter=xr),new Rd(1,10,this).update(e,n),t.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,r,i){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},Qs=new L,Pd=new L,Ld=new at,Ai=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=Qs.subVectors(r,t).cross(Pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(Qs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Ld.getNormalMatrix(e),i=this.coplanarPoint(Qs).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new Ji,Fn=new L,$s=class{constructor(e=new Ai,t=new Ai,r=new Ai,i=new Ai,a=new Ai,n=new Ai){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(r),o[3].copy(i),o[4].copy(a),o[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=kr){let r=this.planes,i=e.elements,a=i[0],n=i[1],o=i[2],s=i[3],l=i[4],h=i[5],u=i[6],c=i[7],d=i[8],p=i[9],g=i[10],_=i[11],f=i[12],m=i[13],v=i[14],x=i[15];if(r[0].setComponents(s-a,c-l,_-d,x-f).normalize(),r[1].setComponents(s+a,c+l,_+d,x+f).normalize(),r[2].setComponents(s+n,c+h,_+p,x+m).normalize(),r[3].setComponents(s-n,c-h,_-p,x-m).normalize(),r[4].setComponents(s-o,c-u,_-g,x-v).normalize(),t===kr)r[5].setComponents(s+o,c+u,_+g,x+v).normalize();else if(t===gn)r[5].setComponents(o,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(Fn.x=i.normal.x>0?e.max.x:e.min.x,Fn.y=i.normal.y>0?e.max.y:e.min.y,Fn.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fh(){let e=null,t=!1,r=null,i=null;function a(n,o){r(n,o),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&r!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function Id(e,t){let r=t.isWebGL2,i=new WeakMap;function a(h,u){let c=h.array,d=h.usage,p=c.byteLength,g=e.createBuffer();e.bindBuffer(u,g),e.bufferData(u,c,d),h.onUploadCallback();let _;if(c instanceof Float32Array)_=e.FLOAT;else if(c instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(r)_=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=e.SHORT;else if(c instanceof Uint32Array)_=e.UNSIGNED_INT;else if(c instanceof Int32Array)_=e.INT;else if(c instanceof Int8Array)_=e.BYTE;else if(c instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:p}}function n(h,u,c){let d=u.array,p=u._updateRange,g=u.updateRanges;if(e.bindBuffer(c,h),p.count===-1&&g.length===0&&e.bufferSubData(c,0,d),g.length!==0){for(let _=0,f=g.length;_<f;_++){let m=g[_];r?e.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):e.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}p.count!==-1&&(r?e.bufferSubData(c,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):e.bufferSubData(c,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function s(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);u&&(e.deleteBuffer(u.buffer),i.delete(h))}function l(h,u){if(h.isGLBufferAttribute){let d=i.get(h);(!d||d.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);if(c===void 0)i.set(h,a(h,u));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,h,u),c.version=h.version}}return{get:o,remove:s,update:l}}var Ft=class qu extends wt{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,o=r/2,s=Math.floor(i),l=Math.floor(a),h=s+1,u=l+1,c=t/s,d=r/l,p=[],g=[],_=[],f=[];for(let m=0;m<u;m++){let v=m*d-o;for(let x=0;x<h;x++){let M=x*c-n;g.push(M,-v,0),_.push(0,0,1),f.push(x/s),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<s;v++){let x=v+h*m,M=v+h*(m+1),C=v+1+h*(m+1),R=v+1+h*m;p.push(x,M,R),p.push(M,C,R)}this.setIndex(p),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qu(t.width,t.height,t.widthSegments,t.heightSegments)}},Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jd=`#ifdef USE_IRIDESCENCE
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
#endif`,qd=`#ifdef USE_BUMPMAP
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,rp=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,cp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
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
}`,Mp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Tp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Ip=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Up=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tf=`#ifdef USE_NORMALMAP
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
#endif`,rf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,gf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,Mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,Ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tf=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Af=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rf=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Df=`uniform sampler2D t2D;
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Of=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`#include <common>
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
}`,Hf=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Vf=`#define DISTANCE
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
}`,kf=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qf=`#include <common>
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
}`,Jf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Yf=`#define LAMBERT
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
}`,Zf=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kf=`#define MATCAP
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
}`,Qf=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$f=`#define NORMAL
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
}`,em=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tm=`#define PHONG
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
}`,rm=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,im=`#define STANDARD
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
}`,am=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,nm=`#define TOON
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
}`,sm=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,om=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,um=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,dm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tt={alphahash_fragment:Ud,alphahash_pars_fragment:Dd,alphamap_fragment:Nd,alphamap_pars_fragment:Od,alphatest_fragment:Fd,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:Hd,batching_pars_vertex:Vd,batching_vertex:kd,begin_vertex:Gd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:jd,bumpmap_pars_fragment:qd,clipping_planes_fragment:Jd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Kd,color_fragment:Qd,color_pars_fragment:$d,color_pars_vertex:ep,color_vertex:tp,common:rp,cube_uv_reflection_fragment:ip,defaultnormal_vertex:ap,displacementmap_pars_vertex:np,displacementmap_vertex:sp,emissivemap_fragment:op,emissivemap_pars_fragment:lp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:cp,envmap_common_pars_fragment:dp,envmap_pars_fragment:pp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Tp,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:_p,fog_fragment:vp,fog_pars_fragment:xp,gradientmap_pars_fragment:yp,lightmap_fragment:Mp,lightmap_pars_fragment:Sp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:bp,lights_pars_begin:wp,lights_toon_fragment:Ap,lights_toon_pars_fragment:Rp,lights_phong_fragment:Cp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Lp,lights_physical_pars_fragment:Ip,lights_fragment_begin:Up,lights_fragment_maps:Dp,lights_fragment_end:Np,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:zp,map_fragment:Hp,map_pars_fragment:Vp,map_particle_fragment:kp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Xp,morphcolor_vertex:jp,morphnormal_vertex:qp,morphtarget_pars_vertex:Jp,morphtarget_vertex:Yp,normal_fragment_begin:Zp,normal_fragment_maps:Kp,normal_pars_fragment:Qp,normal_pars_vertex:$p,normal_vertex:ef,normalmap_pars_fragment:tf,clearcoat_normal_fragment_begin:rf,clearcoat_normal_fragment_maps:af,clearcoat_pars_fragment:nf,iridescence_pars_fragment:sf,opaque_fragment:of,packing:lf,premultiplied_alpha_fragment:hf,project_vertex:uf,dithering_fragment:cf,dithering_pars_fragment:df,roughnessmap_fragment:pf,roughnessmap_pars_fragment:ff,shadowmap_pars_fragment:mf,shadowmap_pars_vertex:gf,shadowmap_vertex:_f,shadowmask_pars_fragment:vf,skinbase_vertex:xf,skinning_pars_vertex:yf,skinning_vertex:Mf,skinnormal_vertex:Sf,specularmap_fragment:Ef,specularmap_pars_fragment:bf,tonemapping_fragment:wf,tonemapping_pars_fragment:Tf,transmission_fragment:Af,transmission_pars_fragment:Rf,uv_pars_fragment:Cf,uv_pars_vertex:Pf,uv_vertex:Lf,worldpos_vertex:If,background_vert:Uf,background_frag:Df,backgroundCube_vert:Nf,backgroundCube_frag:Of,cube_vert:Ff,cube_frag:Bf,depth_vert:zf,depth_frag:Hf,distanceRGBA_vert:Vf,distanceRGBA_frag:kf,equirect_vert:Gf,equirect_frag:Wf,linedashed_vert:Xf,linedashed_frag:jf,meshbasic_vert:qf,meshbasic_frag:Jf,meshlambert_vert:Yf,meshlambert_frag:Zf,meshmatcap_vert:Kf,meshmatcap_frag:Qf,meshnormal_vert:$f,meshnormal_frag:em,meshphong_vert:tm,meshphong_frag:rm,meshphysical_vert:im,meshphysical_frag:am,meshtoon_vert:nm,meshtoon_frag:sm,points_vert:om,points_frag:lm,shadow_vert:hm,shadow_frag:um,sprite_vert:cm,sprite_frag:dm},Me={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Dr={basic:{uniforms:ar([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:ar([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:ar([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:ar([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:ar([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:ar([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:ar([Me.points,Me.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:ar([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:ar([Me.common,Me.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:ar([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:ar([Me.sprite,Me.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:ar([Me.common,Me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:ar([Me.lights,Me.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Dr.physical={uniforms:ar([Dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Bn={r:0,b:0,g:0};function pm(e,t,r,i,a,n,o){let s=new Xe(0),l=n===!0?0:1,h,u,c=null,d=0,p=null;function g(f,m){let v=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?r:t).get(x)),x===null?_(s,l):x&&x.isColor&&(_(x,1),v=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||v)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),x&&(x.isCubeTexture||x.mapping===hn)?(u===void 0&&(u=new re(new qe(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:ia(Dr.backgroundCube.uniforms),vertexShader:Dr.backgroundCube.vertexShader,fragmentShader:Dr.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=gt.getTransfer(x.colorSpace)!==yt,(c!==x||d!==x.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,c=x,d=x.version,p=e.toneMapping),u.layers.enableAll(),f.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new re(new Ft(2,2),new Ti({name:"BackgroundMaterial",uniforms:ia(Dr.background.uniforms),vertexShader:Dr.background.vertexShader,fragmentShader:Dr.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=gt.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||d!==x.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,c=x,d=x.version,p=e.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null))}function _(f,m){f.getRGB(Bn,ch(e)),i.buffers.color.setClear(Bn.r,Bn.g,Bn.b,m,o)}return{getClearColor:function(){return s},setClearColor:function(f,m=1){s.set(f),l=m,_(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,_(s,l)},render:g}}function fm(e,t,r,i){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),n=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||n!==null,s={},l=f(null),h=l,u=!1;function c(I,P,B,Q,J){let Y=!1;if(o){let D=_(Q,B,P);h!==D&&(h=D,p(h.object)),Y=m(I,Q,B,J),Y&&v(I,Q,B,J)}else{let D=P.wireframe===!0;(h.geometry!==Q.id||h.program!==B.id||h.wireframe!==D)&&(h.geometry=Q.id,h.program=B.id,h.wireframe=D,Y=!0)}J!==null&&r.update(J,e.ELEMENT_ARRAY_BUFFER),(Y||u)&&(u=!1,F(I,P,B,Q),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,r.get(J).buffer))}function d(){return i.isWebGL2?e.createVertexArray():n.createVertexArrayOES()}function p(I){return i.isWebGL2?e.bindVertexArray(I):n.bindVertexArrayOES(I)}function g(I){return i.isWebGL2?e.deleteVertexArray(I):n.deleteVertexArrayOES(I)}function _(I,P,B){let Q=B.wireframe===!0,J=s[I.id];J===void 0&&(J={},s[I.id]=J);let Y=J[P.id];Y===void 0&&(Y={},J[P.id]=Y);let D=Y[Q];return D===void 0&&(D=f(d()),Y[Q]=D),D}function f(I){let P=[],B=[],Q=[];for(let J=0;J<a;J++)P[J]=0,B[J]=0,Q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:Q,object:I,attributes:{},index:null}}function m(I,P,B,Q){let J=h.attributes,Y=P.attributes,D=0,H=B.getAttributes();for(let O in H)if(H[O].location>=0){let G=J[O],oe=Y[O];if(oe===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor)),G===void 0||G.attribute!==oe||oe&&G.data!==oe.data)return!0;D++}return h.attributesNum!==D||h.index!==Q}function v(I,P,B,Q){let J={},Y=P.attributes,D=0,H=B.getAttributes();for(let O in H)if(H[O].location>=0){let G=Y[O];G===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(G=I.instanceColor));let oe={};oe.attribute=G,G&&G.data&&(oe.data=G.data),J[O]=oe,D++}h.attributes=J,h.attributesNum=D,h.index=Q}function x(){let I=h.newAttributes;for(let P=0,B=I.length;P<B;P++)I[P]=0}function M(I){C(I,0)}function C(I,P){let B=h.newAttributes,Q=h.enabledAttributes,J=h.attributeDivisors;B[I]=1,Q[I]===0&&(e.enableVertexAttribArray(I),Q[I]=1),J[I]!==P&&((i.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,P),J[I]=P)}function R(){let I=h.newAttributes,P=h.enabledAttributes;for(let B=0,Q=P.length;B<Q;B++)P[B]!==I[B]&&(e.disableVertexAttribArray(B),P[B]=0)}function U(I,P,B,Q,J,Y,D){D===!0?e.vertexAttribIPointer(I,P,B,J,Y):e.vertexAttribPointer(I,P,B,Q,J,Y)}function F(I,P,B,Q){if(i.isWebGL2===!1&&(I.isInstancedMesh||Q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let J=Q.attributes,Y=B.getAttributes(),D=P.defaultAttributeValues;for(let H in Y){let O=Y[H];if(O.location>=0){let G=J[H];if(G===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){let oe=G.normalized,he=G.itemSize,_e=r.get(G);if(_e===void 0)continue;let Re=_e.buffer,De=_e.type,Ee=_e.bytesPerElement,ae=i.isWebGL2===!0&&(De===e.INT||De===e.UNSIGNED_INT||G.gpuType===$o);if(G.isInterleavedBufferAttribute){let b=G.data,Z=b.stride,q=G.offset;if(b.isInstancedInterleavedBuffer){for(let te=0;te<O.locationSize;te++)C(O.location+te,b.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let te=0;te<O.locationSize;te++)M(O.location+te);e.bindBuffer(e.ARRAY_BUFFER,Re);for(let te=0;te<O.locationSize;te++)U(O.location+te,he/O.locationSize,De,oe,Z*Ee,(q+he/O.locationSize*te)*Ee,ae)}else{if(G.isInstancedBufferAttribute){for(let b=0;b<O.locationSize;b++)C(O.location+b,G.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let b=0;b<O.locationSize;b++)M(O.location+b);e.bindBuffer(e.ARRAY_BUFFER,Re);for(let b=0;b<O.locationSize;b++)U(O.location+b,he/O.locationSize,De,oe,he*Ee,he/O.locationSize*b*Ee,ae)}}else if(D!==void 0){let oe=D[H];if(oe!==void 0)switch(oe.length){case 2:e.vertexAttrib2fv(O.location,oe);break;case 3:e.vertexAttrib3fv(O.location,oe);break;case 4:e.vertexAttrib4fv(O.location,oe);break;default:e.vertexAttrib1fv(O.location,oe)}}}}R()}function S(){j();for(let I in s){let P=s[I];for(let B in P){let Q=P[B];for(let J in Q)g(Q[J].object),delete Q[J];delete P[B]}delete s[I]}}function A(I){if(s[I.id]===void 0)return;let P=s[I.id];for(let B in P){let Q=P[B];for(let J in Q)g(Q[J].object),delete Q[J];delete P[B]}delete s[I.id]}function z(I){for(let P in s){let B=s[P];if(B[I.id]===void 0)continue;let Q=B[I.id];for(let J in Q)g(Q[J].object),delete Q[J];delete B[I.id]}}function j(){se(),u=!0,h!==l&&(h=l,p(h.object))}function se(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:c,reset:j,resetDefaultState:se,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:z,initAttributes:x,enableAttribute:M,disableUnusedAttributes:R}}function mm(e,t,r,i){let a=i.isWebGL2,n;function o(u){n=u}function s(u,c){e.drawArrays(n,u,c),r.update(c,n,1)}function l(u,c,d){if(d===0)return;let p,g;if(a)p=e,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](n,u,c,d),r.update(c,n,d)}function h(u,c,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(u[g],c[g]);else{p.multiDrawArraysWEBGL(n,u,0,c,0,d);let g=0;for(let _=0;_<d;_++)g+=c[_];r.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=l,this.renderMultiDraw=h}function gm(e,t,r){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function n(U){if(U==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",s=r.precision!==void 0?r.precision:"highp",l=n(s);l!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let h=o||t.has("WEBGL_draw_buffers"),u=r.logarithmicDepthBuffer===!0,c=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),f=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),m=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,M=o||t.has("OES_texture_float"),C=x&&M,R=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:a,getMaxPrecision:n,precision:s,logarithmicDepthBuffer:u,maxTextures:c,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:f,maxVaryings:m,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:C,maxSamples:R}}function _m(e){let t=this,r=null,i=0,a=!1,n=!1,o=new Ai,s=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let p=c.length!==0||d||i!==0||a;return a=d,i=c.length,p},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(c,d){r=u(c,d,0)},this.setState=function(c,d,p){let g=c.clippingPlanes,_=c.clipIntersection,f=c.clipShadows,m=e.get(c);if(!a||g===null||g.length===0||n&&!f)n?u(null):h();else{let v=n?0:i,x=v*4,M=m.clippingState||null;l.value=M,M=u(g,d,x,p);for(let C=0;C!==x;++C)M[C]=r[C];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(c,d,p,g){let _=c!==null?c.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let m=p+_*4,v=d.matrixWorldInverse;s.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let x=0,M=p;x!==_;++x,M+=4)o.copy(c[x]).applyMatrix4(v,s),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function vm(e){let t=new WeakMap;function r(o,s){return s===_s?o.mapping=Bi:s===vs&&(o.mapping=zi),o}function i(o){if(o&&o.isTexture){let s=o.mapping;if(s===_s||s===vs)if(t.has(o)){let l=t.get(o).texture;return r(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Cd(l.height/2);return h.fromEquirectangularTexture(e,o),t.set(o,h),o.addEventListener("dispose",a),r(h.texture,o.mapping)}else return null}}return o}function a(o){let s=o.target;s.removeEventListener("dispose",a);let l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function n(){t=new WeakMap}return{get:i,dispose:n}}var mh=class extends dh{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,o=i+t,s=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,o-=h*this.view.offsetY,s=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sa=4,gh=[.125,.215,.35,.446,.526,.582],Ci=20,eo=new mh,_h=new Xe,to=null,ro=0,io=0,Pi=(1+Math.sqrt(5))/2,oa=1/Pi,vh=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Pi,oa),new L(0,Pi,-oa),new L(oa,0,Pi),new L(-oa,0,Pi),new L(Pi,oa,0),new L(-Pi,oa,0)],ao=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,i=100){to=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,r,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(to,ro,io),e.scissorTest=!1,zn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),to=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel();let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:xr,minFilter:xr,generateMipmaps:!1,type:ba,format:Tr,colorSpace:Vr,depthBuffer:!1},i=xh(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xh(e,t,r);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xm(a)),this._blurMaterial=ym(a,e,t)}return i}_compileMaterial(e){let t=new re(this._lodPlanes[0],e);this._renderer.compile(t,eo)}_sceneToCubeUV(e,t,r,i){let a=new hr(90,1,t,r),n=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,l=s.autoClear,h=s.toneMapping;s.getClearColor(_h),s.toneMapping=ri,s.autoClear=!1;let u=new yr({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),c=new re(new qe,u),d=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,d=!0):(u.color.copy(_h),d=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(a.up.set(0,n[g],0),a.lookAt(o[g],0,0)):_===1?(a.up.set(0,0,n[g]),a.lookAt(0,o[g],0)):(a.up.set(0,n[g],0),a.lookAt(0,0,o[g]));let f=this._cubeSize;zn(i,_*f,g>2?f:0,f,f),s.setRenderTarget(i),d&&s.render(c,a),s.render(e,a)}c.geometry.dispose(),c.material.dispose(),s.toneMapping=h,s.autoClear=l,e.background=p}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===Bi||e.mapping===zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());let a=i?this._cubemapMaterial:this._equirectMaterial,n=new re(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let s=this._cubeSize;zn(t,0,0,3*s,2*s),r.setRenderTarget(t),r.render(n,eo)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let a=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),n=vh[(i-1)%vh.length];this._blur(e,i-1,i,a,n)}t.autoClear=r}_blur(e,t,r,i,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,r,i,"latitudinal",a),this._halfBlur(n,e,r,r,i,"longitudinal",a)}_halfBlur(e,t,r,i,a,n,o){let s=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[i],l),c=l.uniforms,d=this._sizeLods[r]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),g=a/p,_=isFinite(a)?1+Math.floor(h*g):Ci;_>Ci&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Ci}`);let f=[],m=0;for(let R=0;R<Ci;++R){let U=R/g,F=Math.exp(-U*U/2);f.push(F),R===0?m+=F:R<_&&(m+=2*F)}for(let R=0;R<f.length;R++)f[R]=f[R]/m;c.envMap.value=e.texture,c.samples.value=_,c.weights.value=f,c.latitudinal.value=n==="latitudinal",o&&(c.poleAxis.value=o);let{_lodMax:v}=this;c.dTheta.value=p,c.mipInt.value=v-r;let x=this._sizeLods[i],M=3*x*(i>v-sa?i-v+sa:0),C=4*(this._cubeSize-x);zn(t,M,C,3*x,2*x),s.setRenderTarget(t),s.render(u,eo)}};function xm(e){let t=[],r=[],i=[],a=e,n=e-sa+1+gh.length;for(let o=0;o<n;o++){let s=Math.pow(2,a);r.push(s);let l=1/s;o>e-sa?l=gh[o-e+sa-1]:o===0&&(l=0),i.push(l);let h=1/(s-2),u=-h,c=1+h,d=[u,u,c,u,c,c,u,u,c,c,u,c],p=6,g=6,_=3,f=2,m=1,v=new Float32Array(_*g*p),x=new Float32Array(f*g*p),M=new Float32Array(m*g*p);for(let R=0;R<p;R++){let U=R%3*2/3-1,F=R>2?0:-1,S=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];v.set(S,_*g*R),x.set(d,f*g*R);let A=[R,R,R,R,R,R];M.set(A,m*g*R)}let C=new wt;C.setAttribute("position",new Mr(v,_)),C.setAttribute("uv",new Mr(x,f)),C.setAttribute("faceIndex",new Mr(M,m)),t.push(C),a>sa&&a--}return{lodPlanes:t,sizeLods:r,sigmas:i}}function xh(e,t,r){let i=new yi(e,t,r);return i.texture.mapping=hn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zn(e,t,r,i,a){e.viewport.set(t,r,i,a),e.scissor.set(t,r,i,a)}function ym(e,t,r){let i=new Float32Array(Ci),a=new L(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:no(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function yh(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:no(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Mh(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:no(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function no(){return`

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
	`}function Mm(e){let t=new WeakMap,r=null;function i(s){if(s&&s.isTexture){let l=s.mapping,h=l===_s||l===vs,u=l===Bi||l===zi;if(h||u)if(s.isRenderTargetTexture&&s.needsPMREMUpdate===!0){s.needsPMREMUpdate=!1;let c=t.get(s);return r===null&&(r=new ao(e)),c=h?r.fromEquirectangular(s,c):r.fromCubemap(s,c),t.set(s,c),c.texture}else{if(t.has(s))return t.get(s).texture;{let c=s.image;if(h&&c&&c.height>0||u&&c&&a(c)){r===null&&(r=new ao(e));let d=h?r.fromEquirectangular(s):r.fromCubemap(s);return t.set(s,d),s.addEventListener("dispose",n),d.texture}else return null}}}return s}function a(s){let l=0,h=6;for(let u=0;u<h;u++)s[u]!==void 0&&l++;return l===h}function n(s){let l=s.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:o}}function Sm(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(i){i.isWebGL2?(r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance")):(r("WEBGL_depth_texture"),r("OES_texture_float"),r("OES_texture_half_float"),r("OES_texture_half_float_linear"),r("OES_standard_derivatives"),r("OES_element_index_uint"),r("OES_vertex_array_object"),r("ANGLE_instanced_arrays")),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture")},get:function(i){let a=r(i);return a===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Em(e,t,r,i){let a={},n=new WeakMap;function o(c){let d=c.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let f=0,m=_.length;f<m;f++)t.remove(_[f])}d.removeEventListener("dispose",o),delete a[d.id];let p=n.get(d);p&&(t.remove(p),n.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,r.memory.geometries--}function s(c,d){return a[d.id]===!0||(d.addEventListener("dispose",o),a[d.id]=!0,r.memory.geometries++),d}function l(c){let d=c.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let p=c.morphAttributes;for(let g in p){let _=p[g];for(let f=0,m=_.length;f<m;f++)t.update(_[f],e.ARRAY_BUFFER)}}function h(c){let d=[],p=c.index,g=c.attributes.position,_=0;if(p!==null){let v=p.array;_=p.version;for(let x=0,M=v.length;x<M;x+=3){let C=v[x+0],R=v[x+1],U=v[x+2];d.push(C,R,R,U,U,C)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){let C=x+0,R=x+1,U=x+2;d.push(C,R,R,U,U,C)}}else return;let f=new(Hl(d)?nh:ah)(d,1);f.version=_;let m=n.get(c);m&&t.remove(m),n.set(c,f)}function u(c){let d=n.get(c);if(d){let p=c.index;p!==null&&d.version<p.version&&h(c)}else h(c);return n.get(c)}return{get:s,update:l,getWireframeAttribute:u}}function bm(e,t,r,i){let a=i.isWebGL2,n;function o(p){n=p}let s,l;function h(p){s=p.type,l=p.bytesPerElement}function u(p,g){e.drawElements(n,g,s,p*l),r.update(g,n,1)}function c(p,g,_){if(_===0)return;let f,m;if(a)f=e,m="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](n,g,s,p*l,_),r.update(g,n,_)}function d(p,g,_){if(_===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<_;m++)this.render(p[m]/l,g[m]);else{f.multiDrawElementsWEBGL(n,g,0,s,p,0,_);let m=0;for(let v=0;v<_;v++)m+=g[v];r.update(m,n,1)}}this.setMode=o,this.setIndex=h,this.render=u,this.renderInstances=c,this.renderMultiDraw=d}function wm(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,o,s){switch(r.calls++,o){case e.TRIANGLES:r.triangles+=s*(n/3);break;case e.LINES:r.lines+=s*(n/2);break;case e.LINE_STRIP:r.lines+=s*(n-1);break;case e.LINE_LOOP:r.lines+=s*n;break;case e.POINTS:r.points+=s*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function Tm(e,t){return e[0]-t[0]}function Am(e,t){return Math.abs(t[1])-Math.abs(e[1])}function Rm(e,t,r){let i={},a=new Float32Array(8),n=new WeakMap,o=new Lt,s=[];for(let h=0;h<8;h++)s[h]=[h,0];function l(h,u,c){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0,_=n.get(u);if(_===void 0||_.count!==g){let v=function(){se.dispose(),n.delete(u),u.removeEventListener("dispose",v)};_!==void 0&&_.texture.dispose();let x=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,R=u.morphAttributes.position||[],U=u.morphAttributes.normal||[],F=u.morphAttributes.color||[],S=0;x===!0&&(S=1),M===!0&&(S=2),C===!0&&(S=3);let A=u.attributes.position.count*S,z=1;A>t.maxTextureSize&&(z=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let j=new Float32Array(A*z*4*g),se=new jl(j,A,z,g);se.type=ni,se.needsUpdate=!0;let I=S*4;for(let P=0;P<g;P++){let B=R[P],Q=U[P],J=F[P],Y=A*z*4*P;for(let D=0;D<B.count;D++){let H=D*I;x===!0&&(o.fromBufferAttribute(B,D),j[Y+H+0]=o.x,j[Y+H+1]=o.y,j[Y+H+2]=o.z,j[Y+H+3]=0),M===!0&&(o.fromBufferAttribute(Q,D),j[Y+H+4]=o.x,j[Y+H+5]=o.y,j[Y+H+6]=o.z,j[Y+H+7]=0),C===!0&&(o.fromBufferAttribute(J,D),j[Y+H+8]=o.x,j[Y+H+9]=o.y,j[Y+H+10]=o.z,j[Y+H+11]=J.itemSize===4?o.w:1)}}_={count:g,texture:se,size:new ce(A,z)},n.set(u,_),u.addEventListener("dispose",v)}let f=0;for(let v=0;v<d.length;v++)f+=d[v];let m=u.morphTargetsRelative?1:1-f;c.getUniforms().setValue(e,"morphTargetBaseInfluence",m),c.getUniforms().setValue(e,"morphTargetInfluences",d),c.getUniforms().setValue(e,"morphTargetsTexture",_.texture,r),c.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}else{let p=d===void 0?0:d.length,g=i[u.id];if(g===void 0||g.length!==p){g=[];for(let x=0;x<p;x++)g[x]=[x,0];i[u.id]=g}for(let x=0;x<p;x++){let M=g[x];M[0]=x,M[1]=d[x]}g.sort(Am);for(let x=0;x<8;x++)x<p&&g[x][1]?(s[x][0]=g[x][0],s[x][1]=g[x][1]):(s[x][0]=Number.MAX_SAFE_INTEGER,s[x][1]=0);s.sort(Tm);let _=u.morphAttributes.position,f=u.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let M=s[x],C=M[0],R=M[1];C!==Number.MAX_SAFE_INTEGER&&R?(_&&u.getAttribute("morphTarget"+x)!==_[C]&&u.setAttribute("morphTarget"+x,_[C]),f&&u.getAttribute("morphNormal"+x)!==f[C]&&u.setAttribute("morphNormal"+x,f[C]),a[x]=R,m+=R):(_&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),f&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),a[x]=0)}let v=u.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",v),c.getUniforms().setValue(e,"morphTargetInfluences",a)}}return{update:l}}function Cm(e,t,r,i){let a=new WeakMap;function n(l){let h=i.render.frame,u=l.geometry,c=t.get(l,u);if(a.get(c)!==h&&(t.update(c),a.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==h&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return c}function o(){a=new WeakMap}function s(l){let h=l.target;h.removeEventListener("dispose",s),r.remove(h.instanceMatrix),h.instanceColor!==null&&r.remove(h.instanceColor)}return{update:n,dispose:o}}var Sh=class extends Ar{constructor(e,t,r,i,a,n,o,s,l,h){if(h=h!==void 0?h:vi,h!==vi&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&h===vi&&(r=ai),r===void 0&&h===Hi&&(r=_i),super(null,i,a,n,o,s,h,r,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rr,this.minFilter=s!==void 0?s:rr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eh=new Ar,bh=new Sh(1,1);bh.compareFunction=Fl;var wh=new jl,Th=new dd,Ah=new ph,Rh=[],Ch=[],Ph=new Float32Array(16),Lh=new Float32Array(9),Ih=new Float32Array(4);function la(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=Rh[a];if(n===void 0&&(n=new Float32Array(a),Rh[a]=n),t!==0){i.toArray(n,0);for(let o=1,s=0;o!==t;++o)s+=r,e[o].toArray(n,s)}return n}function kt(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function Gt(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Hn(e,t){let r=Ch[t];r===void 0&&(r=new Int32Array(t),Ch[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function Pm(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function Lm(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(kt(r,t))return;e.uniform2fv(this.addr,t),Gt(r,t)}}function Im(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(kt(r,t))return;e.uniform3fv(this.addr,t),Gt(r,t)}}function Um(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(kt(r,t))return;e.uniform4fv(this.addr,t),Gt(r,t)}}function Dm(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(kt(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gt(r,t)}else{if(kt(r,i))return;Ih.set(i),e.uniformMatrix2fv(this.addr,!1,Ih),Gt(r,i)}}function Nm(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(kt(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gt(r,t)}else{if(kt(r,i))return;Lh.set(i),e.uniformMatrix3fv(this.addr,!1,Lh),Gt(r,i)}}function Om(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(kt(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gt(r,t)}else{if(kt(r,i))return;Ph.set(i),e.uniformMatrix4fv(this.addr,!1,Ph),Gt(r,i)}}function Fm(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Bm(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(kt(r,t))return;e.uniform2iv(this.addr,t),Gt(r,t)}}function zm(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(kt(r,t))return;e.uniform3iv(this.addr,t),Gt(r,t)}}function Hm(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(kt(r,t))return;e.uniform4iv(this.addr,t),Gt(r,t)}}function Vm(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function km(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(kt(r,t))return;e.uniform2uiv(this.addr,t),Gt(r,t)}}function Gm(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(kt(r,t))return;e.uniform3uiv(this.addr,t),Gt(r,t)}}function Wm(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(kt(r,t))return;e.uniform4uiv(this.addr,t),Gt(r,t)}}function Xm(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n=this.type===e.SAMPLER_2D_SHADOW?bh:Eh;r.setTexture2D(t||n,a)}function jm(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||Th,a)}function qm(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTextureCube(t||Ah,a)}function Jm(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||wh,a)}function Ym(e){switch(e){case 5126:return Pm;case 35664:return Lm;case 35665:return Im;case 35666:return Um;case 35674:return Dm;case 35675:return Nm;case 35676:return Om;case 5124:case 35670:return Fm;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return Hm;case 5125:return Vm;case 36294:return km;case 36295:return Gm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Jm}}function Zm(e,t){e.uniform1fv(this.addr,t)}function Km(e,t){let r=la(t,this.size,2);e.uniform2fv(this.addr,r)}function Qm(e,t){let r=la(t,this.size,3);e.uniform3fv(this.addr,r)}function $m(e,t){let r=la(t,this.size,4);e.uniform4fv(this.addr,r)}function e0(e,t){let r=la(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function t0(e,t){let r=la(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function r0(e,t){let r=la(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function i0(e,t){e.uniform1iv(this.addr,t)}function a0(e,t){e.uniform2iv(this.addr,t)}function n0(e,t){e.uniform3iv(this.addr,t)}function s0(e,t){e.uniform4iv(this.addr,t)}function o0(e,t){e.uniform1uiv(this.addr,t)}function l0(e,t){e.uniform2uiv(this.addr,t)}function h0(e,t){e.uniform3uiv(this.addr,t)}function u0(e,t){e.uniform4uiv(this.addr,t)}function c0(e,t,r){let i=this.cache,a=t.length,n=Hn(r,a);kt(i,n)||(e.uniform1iv(this.addr,n),Gt(i,n));for(let o=0;o!==a;++o)r.setTexture2D(t[o]||Eh,n[o])}function d0(e,t,r){let i=this.cache,a=t.length,n=Hn(r,a);kt(i,n)||(e.uniform1iv(this.addr,n),Gt(i,n));for(let o=0;o!==a;++o)r.setTexture3D(t[o]||Th,n[o])}function p0(e,t,r){let i=this.cache,a=t.length,n=Hn(r,a);kt(i,n)||(e.uniform1iv(this.addr,n),Gt(i,n));for(let o=0;o!==a;++o)r.setTextureCube(t[o]||Ah,n[o])}function f0(e,t,r){let i=this.cache,a=t.length,n=Hn(r,a);kt(i,n)||(e.uniform1iv(this.addr,n),Gt(i,n));for(let o=0;o!==a;++o)r.setTexture2DArray(t[o]||wh,n[o])}function m0(e){switch(e){case 5126:return Zm;case 35664:return Km;case 35665:return Qm;case 35666:return $m;case 35674:return e0;case 35675:return t0;case 35676:return r0;case 5124:case 35670:return i0;case 35667:case 35671:return a0;case 35668:case 35672:return n0;case 35669:case 35673:return s0;case 5125:return o0;case 36294:return l0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return f0}}var g0=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Ym(t.type)}},_0=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m0(t.type)}},v0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let o=i[a];o.setValue(e,t[o.id],r)}}},so=/(\w+)(\])?(\[|\.)?/g;function Uh(e,t){e.seq.push(t),e.map[t.id]=t}function x0(e,t,r){let i=e.name,a=i.length;for(so.lastIndex=0;;){let n=so.exec(i),o=so.lastIndex,s=n[1],l=n[2]==="]",h=n[3];if(l&&(s=s|0),h===void 0||h==="["&&o+2===a){Uh(r,h===void 0?new g0(s,e,t):new _0(s,e,t));break}else{let u=r.map[s];u===void 0&&(u=new v0(s),Uh(r,u)),r=u}}}var Vn=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let a=e.getActiveUniform(t,i),n=e.getUniformLocation(t,a.name);x0(a,n,this)}}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let o=t[a],s=r[o.id];s.needsUpdate!==!1&&o.setValue(e,s.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}};function Dh(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var y0=37297,M0=0;function S0(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let o=a;o<n;o++){let s=o+1;i.push(`${s===t?">":" "} ${s}: ${r[o]}`)}return i.join(`
`)}function E0(e){let t=gt.getPrimaries(gt.workingColorSpace),r=gt.getPrimaries(e),i;switch(t===r?i="":t===mn&&r===fn?i="LinearDisplayP3ToLinearSRGB":t===fn&&r===mn&&(i="LinearSRGBToLinearDisplayP3"),e){case Vr:case dn:return[i,"LinearTransferOETF"];case Pt:case Rs:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function Nh(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let o=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+S0(e.getShaderSource(t),o)}else return a}function b0(e,t){let r=E0(t);return`vec4 ${e}( vec4 value ) { return ${r[0]}( ${r[1]}( value ) ); }`}function w0(e,t){let r;switch(t){case Oc:r="Linear";break;case Fc:r="Reinhard";break;case Bc:r="OptimizedCineon";break;case gs:r="ACESFilmic";break;case Hc:r="AgX";break;case zc:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}function T0(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ha).join(`
`)}function A0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ha).join(`
`)}function R0(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function C0(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),o=n.name,s=1;n.type===e.FLOAT_MAT2&&(s=2),n.type===e.FLOAT_MAT3&&(s=3),n.type===e.FLOAT_MAT4&&(s=4),r[o]={type:n.type,location:e.getAttribLocation(t,o),locationSize:s}}return r}function ha(e){return e!==""}function Oh(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(e){return e.replace(P0,I0)}var L0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function I0(e,t){let r=tt[t];if(r===void 0){let i=L0.get(t);if(i!==void 0)r=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return oo(r)}var U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(e){return e.replace(U0,D0)}function D0(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function zh(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N0(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Xo?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Hr&&(t="SHADOWMAP_TYPE_VSM"),t}function O0(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Bi:case zi:t="ENVMAP_TYPE_CUBE";break;case hn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F0(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case zi:t="ENVMAP_MODE_REFRACTION";break}return t}function B0(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Zo:t="ENVMAP_BLENDING_MULTIPLY";break;case Dc:t="ENVMAP_BLENDING_MIX";break;case Nc:t="ENVMAP_BLENDING_ADD";break}return t}function z0(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:i,maxMip:r}}function H0(e,t,r,i){let a=e.getContext(),n=r.defines,o=r.vertexShader,s=r.fragmentShader,l=N0(r),h=O0(r),u=F0(r),c=B0(r),d=z0(r),p=r.isWebGL2?"":T0(r),g=A0(r),_=R0(n),f=a.createProgram(),m,v,x=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(m=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_].filter(ha).join(`
`),m.length>0&&(m+=`
`),v=[p,"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_].filter(ha).join(`
`),v.length>0&&(v+=`
`)):(m=[zh(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+u:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors&&r.isWebGL2?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0&&r.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",r.morphTargetsCount>0&&r.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0&&r.isWebGL2?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.useLegacyLights?"#define LEGACY_LIGHTS":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.logarithmicDepthBuffer&&r.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),v=[p,zh(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.envMap?"#define "+u:"",r.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.useLegacyLights?"#define LEGACY_LIGHTS":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.logarithmicDepthBuffer&&r.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==ri?"#define TONE_MAPPING":"",r.toneMapping!==ri?tt.tonemapping_pars_fragment:"",r.toneMapping!==ri?w0("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,b0("linearToOutputTexel",r.outputColorSpace),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(ha).join(`
`)),o=oo(o),o=Oh(o,r),o=Fh(o,r),s=oo(s),s=Oh(s,r),s=Fh(s,r),o=Bh(o),s=Bh(s),r.isWebGL2&&r.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["precision mediump sampler2DArray;","#define varying in",r.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=x+m+o,C=x+v+s,R=Dh(a,a.VERTEX_SHADER,M),U=Dh(a,a.FRAGMENT_SHADER,C);a.attachShader(f,R),a.attachShader(f,U),r.index0AttributeName!==void 0?a.bindAttribLocation(f,0,r.index0AttributeName):r.morphTargets===!0&&a.bindAttribLocation(f,0,"position"),a.linkProgram(f);function F(j){if(e.debug.checkShaderErrors){let se=a.getProgramInfoLog(f).trim(),I=a.getShaderInfoLog(R).trim(),P=a.getShaderInfoLog(U).trim(),B=!0,Q=!0;if(a.getProgramParameter(f,a.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,f,R,U);else{let J=Nh(a,R,"vertex"),Y=Nh(a,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(f,a.VALIDATE_STATUS)+`

Program Info Log: `+se+`
`+J+`
`+Y)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(I===""||P==="")&&(Q=!1);Q&&(j.diagnostics={runnable:B,programLog:se,vertexShader:{log:I,prefix:m},fragmentShader:{log:P,prefix:v}})}a.deleteShader(R),a.deleteShader(U),S=new Vn(a,f),A=C0(a,f)}let S;this.getUniforms=function(){return S===void 0&&F(this),S};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let z=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=a.getProgramParameter(f,y0)),z},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(f),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=M0++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=R,this.fragmentShader=U,this}var V0=0,k0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(r),n=this._getShaderCacheForMaterial(e);return n.has(i)===!1&&(n.add(i),i.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new G0(e),t.set(e,r)),r}},G0=class{constructor(e){this.id=V0++,this.code=e,this.usedTimes=0}};function W0(e,t,r,i,a,n,o){let s=new Kl,l=new k0,h=[],u=a.isWebGL2,c=a.logarithmicDepthBuffer,d=a.vertexTextures,p=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return S===0?"uv":`uv${S}`}function f(S,A,z,j,se){let I=j.fog,P=se.geometry,B=S.isMeshStandardMaterial?j.environment:null,Q=(S.isMeshStandardMaterial?r:t).get(S.envMap||B),J=Q&&Q.mapping===hn?Q.image.height:null,Y=g[S.type];S.precision!==null&&(p=a.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let D=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=D!==void 0?D.length:0,O=0;P.morphAttributes.position!==void 0&&(O=1),P.morphAttributes.normal!==void 0&&(O=2),P.morphAttributes.color!==void 0&&(O=3);let G,oe,he,_e;if(Y){let St=Dr[Y];G=St.vertexShader,oe=St.fragmentShader}else G=S.vertexShader,oe=S.fragmentShader,l.update(S),he=l.getVertexShaderID(S),_e=l.getFragmentShaderID(S);let Re=e.getRenderTarget(),De=se.isInstancedMesh===!0,Ee=se.isBatchedMesh===!0,ae=!!S.map,b=!!S.matcap,Z=!!Q,q=!!S.aoMap,te=!!S.lightMap,$=!!S.bumpMap,pe=!!S.normalMap,ie=!!S.displacementMap,de=!!S.emissiveMap,w=!!S.metalnessMap,y=!!S.roughnessMap,k=S.anisotropy>0,ge=S.clearcoat>0,ne=S.iridescence>0,me=S.sheen>0,Ne=S.transmission>0,fe=k&&!!S.anisotropyMap,we=ge&&!!S.clearcoatMap,Ae=ge&&!!S.clearcoatNormalMap,Oe=ge&&!!S.clearcoatRoughnessMap,ue=ne&&!!S.iridescenceMap,lt=ne&&!!S.iridescenceThicknessMap,ke=me&&!!S.sheenColorMap,Pe=me&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,Ue=!!S.specularColorMap,Ze=!!S.specularIntensityMap,ut=Ne&&!!S.transmissionMap,nt=Ne&&!!S.thicknessMap,ft=!!S.gradientMap,ye=!!S.alphaMap,N=S.alphaTest>0,ve=!!S.alphaHash,Ce=!!S.extensions,Je=!!P.attributes.uv1,Be=!!P.attributes.uv2,mt=!!P.attributes.uv3,it=ri;return S.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(it=e.toneMapping),{isWebGL2:u,shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:G,fragmentShader:oe,defines:S.defines,customVertexShaderID:he,customFragmentShaderID:_e,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ee,instancing:De,instancingColor:De&&se.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Vr,map:ae,matcap:b,envMap:Z,envMapMode:Z&&Q.mapping,envMapCubeUVHeight:J,aoMap:q,lightMap:te,bumpMap:$,normalMap:pe,displacementMap:d&&ie,emissiveMap:de,normalMapObjectSpace:pe&&S.normalMapType===Qc,normalMapTangentSpace:pe&&S.normalMapType===Nl,metalnessMap:w,roughnessMap:y,anisotropy:k,anisotropyMap:fe,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Oe,iridescence:ne,iridescenceMap:ue,iridescenceThicknessMap:lt,sheen:me,sheenColorMap:ke,sheenRoughnessMap:Pe,specularMap:Ie,specularColorMap:Ue,specularIntensityMap:Ze,transmission:Ne,transmissionMap:ut,thicknessMap:nt,gradientMap:ft,opaque:S.transparent===!1&&S.blending===Fi,alphaMap:ye,alphaTest:N,alphaHash:ve,combine:S.combine,mapUv:ae&&_(S.map.channel),aoMapUv:q&&_(S.aoMap.channel),lightMapUv:te&&_(S.lightMap.channel),bumpMapUv:$&&_(S.bumpMap.channel),normalMapUv:pe&&_(S.normalMap.channel),displacementMapUv:ie&&_(S.displacementMap.channel),emissiveMapUv:de&&_(S.emissiveMap.channel),metalnessMapUv:w&&_(S.metalnessMap.channel),roughnessMapUv:y&&_(S.roughnessMap.channel),anisotropyMapUv:fe&&_(S.anisotropyMap.channel),clearcoatMapUv:we&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(S.sheenRoughnessMap.channel),specularMapUv:Ie&&_(S.specularMap.channel),specularColorMapUv:Ue&&_(S.specularColorMap.channel),specularIntensityMapUv:Ze&&_(S.specularIntensityMap.channel),transmissionMapUv:ut&&_(S.transmissionMap.channel),thicknessMapUv:nt&&_(S.thicknessMap.channel),alphaMapUv:ye&&_(S.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pe||k),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:Je,vertexUv2s:Be,vertexUv3s:mt,pointsUvs:se.isPoints===!0&&!!P.attributes.uv&&(ae||ye),fog:!!I,useFog:S.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:c,skinning:se.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:O,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&z.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,useLegacyLights:e._useLegacyLights,decodeVideoTexture:ae&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===yt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Vt,flipSided:S.side===Jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:Ce&&S.extensions.derivatives===!0,extensionFragDepth:Ce&&S.extensions.fragDepth===!0,extensionDrawBuffers:Ce&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ce&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ce&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function m(S){let A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)A.push(z),A.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(v(A,S),x(A,S),A.push(e.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function v(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function x(S,A){s.disableAll(),A.isWebGL2&&s.enable(0),A.supportsVertexTextures&&s.enable(1),A.instancing&&s.enable(2),A.instancingColor&&s.enable(3),A.matcap&&s.enable(4),A.envMap&&s.enable(5),A.normalMapObjectSpace&&s.enable(6),A.normalMapTangentSpace&&s.enable(7),A.clearcoat&&s.enable(8),A.iridescence&&s.enable(9),A.alphaTest&&s.enable(10),A.vertexColors&&s.enable(11),A.vertexAlphas&&s.enable(12),A.vertexUv1s&&s.enable(13),A.vertexUv2s&&s.enable(14),A.vertexUv3s&&s.enable(15),A.vertexTangents&&s.enable(16),A.anisotropy&&s.enable(17),A.alphaHash&&s.enable(18),A.batching&&s.enable(19),S.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.skinning&&s.enable(4),A.morphTargets&&s.enable(5),A.morphNormals&&s.enable(6),A.morphColors&&s.enable(7),A.premultipliedAlpha&&s.enable(8),A.shadowMapEnabled&&s.enable(9),A.useLegacyLights&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),S.push(s.mask)}function M(S){let A=g[S.type],z;if(A){let j=Dr[A];z=wd.clone(j.uniforms)}else z=S.uniforms;return z}function C(S,A){let z;for(let j=0,se=h.length;j<se;j++){let I=h[j];if(I.cacheKey===A){z=I,++z.usedTimes;break}}return z===void 0&&(z=new H0(e,A,S,n),h.push(z)),z}function R(S){if(--S.usedTimes===0){let A=h.indexOf(S);h[A]=h[h.length-1],h.pop(),S.destroy()}}function U(S){l.remove(S)}function F(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:M,acquireProgram:C,releaseProgram:R,releaseShaderCache:U,programs:h,dispose:F}}function X0(){let e=new WeakMap;function t(n){let o=e.get(n);return o===void 0&&(o={},e.set(n,o)),o}function r(n){e.delete(n)}function i(n,o,s){e.get(n)[o]=s}function a(){e=new WeakMap}return{get:t,remove:r,update:i,dispose:a}}function j0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Hh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Vh(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function o(c,d,p,g,_,f){let m=e[t];return m===void 0?(m={id:c.id,object:c,geometry:d,material:p,groupOrder:g,renderOrder:c.renderOrder,z:_,group:f},e[t]=m):(m.id=c.id,m.object=c,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=c.renderOrder,m.z=_,m.group=f),t++,m}function s(c,d,p,g,_,f){let m=o(c,d,p,g,_,f);p.transmission>0?i.push(m):p.transparent===!0?a.push(m):r.push(m)}function l(c,d,p,g,_,f){let m=o(c,d,p,g,_,f);p.transmission>0?i.unshift(m):p.transparent===!0?a.unshift(m):r.unshift(m)}function h(c,d){r.length>1&&r.sort(c||j0),i.length>1&&i.sort(d||Hh),a.length>1&&a.sort(d||Hh)}function u(){for(let c=t,d=e.length;c<d;c++){let p=e[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:s,unshift:l,finish:u,sort:h}}function q0(){let e=new WeakMap;function t(i,a){let n=e.get(i),o;return n===void 0?(o=new Vh,e.set(i,[o])):a>=n.length?(o=new Vh,n.push(o)):o=n[a],o}function r(){e=new WeakMap}return{get:t,dispose:r}}function J0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={direction:new L,color:new Xe};break;case"SpotLight":r={position:new L,direction:new L,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new L,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":r={direction:new L,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":r={color:new Xe,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=r,r}}}function Y0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":r={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":r={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var Z0=0;function K0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Q0(e,t){let r=new J0,i=Y0(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)a.probe.push(new L);let n=new L,o=new Mt,s=new Mt;function l(u,c){let d=0,p=0,g=0;for(let j=0;j<9;j++)a.probe[j].set(0,0,0);let _=0,f=0,m=0,v=0,x=0,M=0,C=0,R=0,U=0,F=0,S=0;u.sort(K0);let A=c===!0?Math.PI:1;for(let j=0,se=u.length;j<se;j++){let I=u[j],P=I.color,B=I.intensity,Q=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=P.r*B*A,p+=P.g*B*A,g+=P.b*B*A;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)a.probe[Y].addScaledVector(I.sh.coefficients[Y],B);S++}else if(I.isDirectionalLight){let Y=r.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity*A),I.castShadow){let D=I.shadow,H=i.get(I);H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,a.directionalShadow[_]=H,a.directionalShadowMap[_]=J,a.directionalShadowMatrix[_]=I.shadow.matrix,M++}a.directional[_]=Y,_++}else if(I.isSpotLight){let Y=r.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(P).multiplyScalar(B*A),Y.distance=Q,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,a.spot[m]=Y;let D=I.shadow;if(I.map&&(a.spotLightMap[U]=I.map,U++,D.updateMatrices(I),I.castShadow&&F++),a.spotLightMatrix[m]=D.matrix,I.castShadow){let H=i.get(I);H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,a.spotShadow[m]=H,a.spotShadowMap[m]=J,R++}m++}else if(I.isRectAreaLight){let Y=r.get(I);Y.color.copy(P).multiplyScalar(B),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),a.rectArea[v]=Y,v++}else if(I.isPointLight){let Y=r.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity*A),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let D=I.shadow,H=i.get(I);H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,H.shadowCameraNear=D.camera.near,H.shadowCameraFar=D.camera.far,a.pointShadow[f]=H,a.pointShadowMap[f]=J,a.pointShadowMatrix[f]=I.shadow.matrix,C++}a.point[f]=Y,f++}else if(I.isHemisphereLight){let Y=r.get(I);Y.skyColor.copy(I.color).multiplyScalar(B*A),Y.groundColor.copy(I.groundColor).multiplyScalar(B*A),a.hemi[x]=Y,x++}}v>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Me.LTC_FLOAT_1,a.rectAreaLTC2=Me.LTC_FLOAT_2):(a.rectAreaLTC1=Me.LTC_HALF_1,a.rectAreaLTC2=Me.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Me.LTC_FLOAT_1,a.rectAreaLTC2=Me.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(a.rectAreaLTC1=Me.LTC_HALF_1,a.rectAreaLTC2=Me.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=d,a.ambient[1]=p,a.ambient[2]=g;let z=a.hash;(z.directionalLength!==_||z.pointLength!==f||z.spotLength!==m||z.rectAreaLength!==v||z.hemiLength!==x||z.numDirectionalShadows!==M||z.numPointShadows!==C||z.numSpotShadows!==R||z.numSpotMaps!==U||z.numLightProbes!==S)&&(a.directional.length=_,a.spot.length=m,a.rectArea.length=v,a.point.length=f,a.hemi.length=x,a.directionalShadow.length=M,a.directionalShadowMap.length=M,a.pointShadow.length=C,a.pointShadowMap.length=C,a.spotShadow.length=R,a.spotShadowMap.length=R,a.directionalShadowMatrix.length=M,a.pointShadowMatrix.length=C,a.spotLightMatrix.length=R+U-F,a.spotLightMap.length=U,a.numSpotLightShadowsWithMaps=F,a.numLightProbes=S,z.directionalLength=_,z.pointLength=f,z.spotLength=m,z.rectAreaLength=v,z.hemiLength=x,z.numDirectionalShadows=M,z.numPointShadows=C,z.numSpotShadows=R,z.numSpotMaps=U,z.numLightProbes=S,a.version=Z0++)}function h(u,c){let d=0,p=0,g=0,_=0,f=0,m=c.matrixWorldInverse;for(let v=0,x=u.length;v<x;v++){let M=u[v];if(M.isDirectionalLight){let C=a.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(m),d++}else if(M.isSpotLight){let C=a.spot[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let C=a.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),s.identity(),o.copy(M.matrixWorld),o.premultiply(m),s.extractRotation(o),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(s),C.halfHeight.applyMatrix4(s),_++}else if(M.isPointLight){let C=a.point[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let C=a.hemi[f];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),f++}}}return{setup:l,setupView:h,state:a}}function kh(e,t){let r=new Q0(e,t),i=[],a=[];function n(){i.length=0,a.length=0}function o(u){i.push(u)}function s(u){a.push(u)}function l(u){r.setup(i,u)}function h(u){r.setupView(i,u)}return{init:n,state:{lightsArray:i,shadowsArray:a,lights:r},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:s}}function $0(e,t){let r=new WeakMap;function i(n,o=0){let s=r.get(n),l;return s===void 0?(l=new kh(e,t),r.set(n,[l])):o>=s.length?(l=new kh(e,t),s.push(l)):l=s[o],l}function a(){r=new WeakMap}return{get:i,dispose:a}}var eg=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tg=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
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
}`;function ag(e,t,r){let i=new $s,a=new ce,n=new ce,o=new Lt,s=new eg({depthPacking:Kc}),l=new tg,h={},u=r.maxTextureSize,c={[br]:Jt,[Jt]:br,[Vt]:Vt},d=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:rg,fragmentShader:ig}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new Mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new re(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let m=this.type;this.render=function(R,U,F){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;let S=e.getRenderTarget(),A=e.getActiveCubeFace(),z=e.getActiveMipmapLevel(),j=e.state;j.setBlending(ti),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let se=m!==Hr&&this.type===Hr,I=m===Hr&&this.type!==Hr;for(let P=0,B=R.length;P<B;P++){let Q=R[P],J=Q.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;a.copy(J.mapSize);let Y=J.getFrameExtents();if(a.multiply(Y),n.copy(J.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/Y.x),a.x=n.x*Y.x,J.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/Y.y),a.y=n.y*Y.y,J.mapSize.y=n.y)),J.map===null||se===!0||I===!0){let H=this.type!==Hr?{minFilter:rr,magFilter:rr}:{};J.map!==null&&J.map.dispose(),J.map=new yi(a.x,a.y,H),J.map.texture.name=Q.name+".shadowMap",J.camera.updateProjectionMatrix()}e.setRenderTarget(J.map),e.clear();let D=J.getViewportCount();for(let H=0;H<D;H++){let O=J.getViewport(H);o.set(n.x*O.x,n.y*O.y,n.x*O.z,n.y*O.w),j.viewport(o),J.updateMatrices(Q,H),i=J.getFrustum(),M(U,F,J.camera,Q,this.type)}J.isPointLightShadow!==!0&&this.type===Hr&&v(J,F),J.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(S,A,z)};function v(R,U){let F=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new yi(a.x,a.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(U,null,F,d,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(U,null,F,p,_,null)}function x(R,U,F,S){let A=null,z=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)A=z;else if(A=F.isPointLight===!0?l:s,e.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let j=A.uuid,se=U.uuid,I=h[j];I===void 0&&(I={},h[j]=I);let P=I[se];P===void 0&&(P=A.clone(),I[se]=P,U.addEventListener("dispose",C)),A=P}if(A.visible=U.visible,A.wireframe=U.wireframe,S===Hr?A.side=U.shadowSide!==null?U.shadowSide:U.side:A.side=U.shadowSide!==null?U.shadowSide:c[U.side],A.alphaMap=U.alphaMap,A.alphaTest=U.alphaTest,A.map=U.map,A.clipShadows=U.clipShadows,A.clippingPlanes=U.clippingPlanes,A.clipIntersection=U.clipIntersection,A.displacementMap=U.displacementMap,A.displacementScale=U.displacementScale,A.displacementBias=U.displacementBias,A.wireframeLinewidth=U.wireframeLinewidth,A.linewidth=U.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let j=e.properties.get(A);j.light=F}return A}function M(R,U,F,S,A){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&A===Hr)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);let j=t.update(R),se=R.material;if(Array.isArray(se)){let I=j.groups;for(let P=0,B=I.length;P<B;P++){let Q=I[P],J=se[Q.materialIndex];if(J&&J.visible){let Y=x(R,J,S,A);R.onBeforeShadow(e,R,U,F,j,Y,Q),e.renderBufferDirect(F,null,j,Y,R,Q),R.onAfterShadow(e,R,U,F,j,Y,Q)}}}else if(se.visible){let I=x(R,se,S,A);R.onBeforeShadow(e,R,U,F,j,I,null),e.renderBufferDirect(F,null,j,I,R,null),R.onAfterShadow(e,R,U,F,j,I,null)}}let z=R.children;for(let j=0,se=z.length;j<se;j++)M(z[j],U,F,S,A)}function C(R){R.target.removeEventListener("dispose",C);for(let U in h){let F=h[U],S=R.target.uuid;S in F&&(F[S].dispose(),delete F[S])}}}function ng(e,t,r){let i=r.isWebGL2;function a(){let N=!1,ve=new Lt,Ce=null,Je=new Lt(0,0,0,0);return{setMask:function(Be){Ce!==Be&&!N&&(e.colorMask(Be,Be,Be,Be),Ce=Be)},setLocked:function(Be){N=Be},setClear:function(Be,mt,it,St,Dt){Dt===!0&&(Be*=St,mt*=St,it*=St),ve.set(Be,mt,it,St),Je.equals(ve)===!1&&(e.clearColor(Be,mt,it,St),Je.copy(ve))},reset:function(){N=!1,Ce=null,Je.set(-1,0,0,0)}}}function n(){let N=!1,ve=null,Ce=null,Je=null;return{setTest:function(Be){Be?Ee(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(Be){ve!==Be&&!N&&(e.depthMask(Be),ve=Be)},setFunc:function(Be){if(Ce!==Be){switch(Be){case Ac:e.depthFunc(e.NEVER);break;case Rc:e.depthFunc(e.ALWAYS);break;case Cc:e.depthFunc(e.LESS);break;case ln:e.depthFunc(e.LEQUAL);break;case Pc:e.depthFunc(e.EQUAL);break;case Lc:e.depthFunc(e.GEQUAL);break;case Ic:e.depthFunc(e.GREATER);break;case Uc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ce=Be}},setLocked:function(Be){N=Be},setClear:function(Be){Je!==Be&&(e.clearDepth(Be),Je=Be)},reset:function(){N=!1,ve=null,Ce=null,Je=null}}}function o(){let N=!1,ve=null,Ce=null,Je=null,Be=null,mt=null,it=null,St=null,Dt=null;return{setTest:function(ze){N||(ze?Ee(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(ze){ve!==ze&&!N&&(e.stencilMask(ze),ve=ze)},setFunc:function(ze,ot,gr){(Ce!==ze||Je!==ot||Be!==gr)&&(e.stencilFunc(ze,ot,gr),Ce=ze,Je=ot,Be=gr)},setOp:function(ze,ot,gr){(mt!==ze||it!==ot||St!==gr)&&(e.stencilOp(ze,ot,gr),mt=ze,it=ot,St=gr)},setLocked:function(ze){N=ze},setClear:function(ze){Dt!==ze&&(e.clearStencil(ze),Dt=ze)},reset:function(){N=!1,ve=null,Ce=null,Je=null,Be=null,mt=null,it=null,St=null,Dt=null}}}let s=new a,l=new n,h=new o,u=new WeakMap,c=new WeakMap,d={},p={},g=new WeakMap,_=[],f=null,m=!1,v=null,x=null,M=null,C=null,R=null,U=null,F=null,S=new Xe(0,0,0),A=0,z=!1,j=null,se=null,I=null,P=null,B=null,Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,Y=0,D=e.getParameter(e.VERSION);D.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(D)[1]),J=Y>=1):D.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),J=Y>=2);let H=null,O={},G=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),he=new Lt().fromArray(G),_e=new Lt().fromArray(oe);function Re(N,ve,Ce,Je){let Be=new Uint8Array(4),mt=e.createTexture();e.bindTexture(N,mt),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let it=0;it<Ce;it++)i&&(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)?e.texImage3D(ve,0,e.RGBA,1,1,Je,0,e.RGBA,e.UNSIGNED_BYTE,Be):e.texImage2D(ve+it,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Be);return mt}let De={};De[e.TEXTURE_2D]=Re(e.TEXTURE_2D,e.TEXTURE_2D,1),De[e.TEXTURE_CUBE_MAP]=Re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(De[e.TEXTURE_2D_ARRAY]=Re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),De[e.TEXTURE_3D]=Re(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),s.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Ee(e.DEPTH_TEST),l.setFunc(ln),de(!1),w(Wo),Ee(e.CULL_FACE),pe(ti);function Ee(N){d[N]!==!0&&(e.enable(N),d[N]=!0)}function ae(N){d[N]!==!1&&(e.disable(N),d[N]=!1)}function b(N,ve){return p[N]!==ve?(e.bindFramebuffer(N,ve),p[N]=ve,i&&(N===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=ve),N===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=ve)),!0):!1}function Z(N,ve){let Ce=_,Je=!1;if(N)if(Ce=g.get(ve),Ce===void 0&&(Ce=[],g.set(ve,Ce)),N.isWebGLMultipleRenderTargets){let Be=N.texture;if(Ce.length!==Be.length||Ce[0]!==e.COLOR_ATTACHMENT0){for(let mt=0,it=Be.length;mt<it;mt++)Ce[mt]=e.COLOR_ATTACHMENT0+mt;Ce.length=Be.length,Je=!0}}else Ce[0]!==e.COLOR_ATTACHMENT0&&(Ce[0]=e.COLOR_ATTACHMENT0,Je=!0);else Ce[0]!==e.BACK&&(Ce[0]=e.BACK,Je=!0);Je&&(r.isWebGL2?e.drawBuffers(Ce):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ce))}function q(N){return f!==N?(e.useProgram(N),f=N,!0):!1}let te={[mi]:e.FUNC_ADD,[dc]:e.FUNC_SUBTRACT,[pc]:e.FUNC_REVERSE_SUBTRACT};if(i)te[Jo]=e.MIN,te[Yo]=e.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(te[Jo]=N.MIN_EXT,te[Yo]=N.MAX_EXT)}let $={[fc]:e.ZERO,[mc]:e.ONE,[gc]:e.SRC_COLOR,[fs]:e.SRC_ALPHA,[Sc]:e.SRC_ALPHA_SATURATE,[yc]:e.DST_COLOR,[vc]:e.DST_ALPHA,[_c]:e.ONE_MINUS_SRC_COLOR,[ms]:e.ONE_MINUS_SRC_ALPHA,[Mc]:e.ONE_MINUS_DST_COLOR,[xc]:e.ONE_MINUS_DST_ALPHA,[Ec]:e.CONSTANT_COLOR,[bc]:e.ONE_MINUS_CONSTANT_COLOR,[wc]:e.CONSTANT_ALPHA,[Tc]:e.ONE_MINUS_CONSTANT_ALPHA};function pe(N,ve,Ce,Je,Be,mt,it,St,Dt,ze){if(N===ti){m===!0&&(ae(e.BLEND),m=!1);return}if(m===!1&&(Ee(e.BLEND),m=!0),N!==cc){if(N!==v||ze!==z){if((x!==mi||R!==mi)&&(e.blendEquation(e.FUNC_ADD),x=mi,R=mi),ze)switch(N){case Fi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case on:e.blendFunc(e.ONE,e.ONE);break;case jo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case qo:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case on:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case jo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case qo:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,C=null,U=null,F=null,S.set(0,0,0),A=0,v=N,z=ze}return}Be=Be||ve,mt=mt||Ce,it=it||Je,(ve!==x||Be!==R)&&(e.blendEquationSeparate(te[ve],te[Be]),x=ve,R=Be),(Ce!==M||Je!==C||mt!==U||it!==F)&&(e.blendFuncSeparate($[Ce],$[Je],$[mt],$[it]),M=Ce,C=Je,U=mt,F=it),(St.equals(S)===!1||Dt!==A)&&(e.blendColor(St.r,St.g,St.b,Dt),S.copy(St),A=Dt),v=N,z=!1}function ie(N,ve){N.side===Vt?ae(e.CULL_FACE):Ee(e.CULL_FACE);let Ce=N.side===Jt;ve&&(Ce=!Ce),de(Ce),N.blending===Fi&&N.transparent===!1?pe(ti):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),s.setMask(N.colorWrite);let Je=N.stencilWrite;h.setTest(Je),Je&&(h.setMask(N.stencilWriteMask),h.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),h.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),k(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ee(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function de(N){j!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),j=N)}function w(N){N!==lc?(Ee(e.CULL_FACE),N!==se&&(N===Wo?e.cullFace(e.BACK):N===hc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ae(e.CULL_FACE),se=N}function y(N){N!==I&&(J&&e.lineWidth(N),I=N)}function k(N,ve,Ce){N?(Ee(e.POLYGON_OFFSET_FILL),(P!==ve||B!==Ce)&&(e.polygonOffset(ve,Ce),P=ve,B=Ce)):ae(e.POLYGON_OFFSET_FILL)}function ge(N){N?Ee(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function ne(N){N===void 0&&(N=e.TEXTURE0+Q-1),H!==N&&(e.activeTexture(N),H=N)}function me(N,ve,Ce){Ce===void 0&&(H===null?Ce=e.TEXTURE0+Q-1:Ce=H);let Je=O[Ce];Je===void 0&&(Je={type:void 0,texture:void 0},O[Ce]=Je),(Je.type!==N||Je.texture!==ve)&&(H!==Ce&&(e.activeTexture(Ce),H=Ce),e.bindTexture(N,ve||De[N]),Je.type=N,Je.texture=ve)}function Ne(){let N=O[H];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fe(){try{e.compressedTexImage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{e.compressedTexImage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{e.texSubImage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(){try{e.texSubImage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(){try{e.texStorage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{e.texStorage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{e.texImage2D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(){try{e.texImage3D.apply(e,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ze(N){he.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),he.copy(N))}function ut(N){_e.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),_e.copy(N))}function nt(N,ve){let Ce=c.get(ve);Ce===void 0&&(Ce=new WeakMap,c.set(ve,Ce));let Je=Ce.get(N);Je===void 0&&(Je=e.getUniformBlockIndex(ve,N.name),Ce.set(N,Je))}function ft(N,ve){let Ce=c.get(ve).get(N);u.get(ve)!==Ce&&(e.uniformBlockBinding(ve,Ce,N.__bindingPointIndex),u.set(ve,Ce))}function ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),i===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},H=null,O={},p={},g=new WeakMap,_=[],f=null,m=!1,v=null,x=null,M=null,C=null,R=null,U=null,F=null,S=new Xe(0,0,0),A=0,z=!1,j=null,se=null,I=null,P=null,B=null,he.set(0,0,e.canvas.width,e.canvas.height),_e.set(0,0,e.canvas.width,e.canvas.height),s.reset(),l.reset(),h.reset()}return{buffers:{color:s,depth:l,stencil:h},enable:Ee,disable:ae,bindFramebuffer:b,drawBuffers:Z,useProgram:q,setBlending:pe,setMaterial:ie,setFlipSided:de,setCullFace:w,setLineWidth:y,setPolygonOffset:k,setScissorTest:ge,activeTexture:ne,bindTexture:me,unbindTexture:Ne,compressedTexImage2D:fe,compressedTexImage3D:we,texImage2D:Ie,texImage3D:Ue,updateUBOMapping:nt,uniformBlockBinding:ft,texStorage2D:ke,texStorage3D:Pe,texSubImage2D:Ae,texSubImage3D:Oe,compressedTexSubImage2D:ue,compressedTexSubImage3D:lt,scissor:Ze,viewport:ut,reset:ye}}function sg(e,t,r,i,a,n,o){let s=a.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,c,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return p?new OffscreenCanvas(w,y):_n("canvas")}function _(w,y,k,ge){let ne=1;if((w.width>ge||w.height>ge)&&(ne=ge/Math.max(w.width,w.height)),ne<1||y===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let me=y?Ds:Math.floor,Ne=me(ne*w.width),fe=me(ne*w.height);c===void 0&&(c=g(Ne,fe));let we=k?g(Ne,fe):c;return we.width=Ne,we.height=fe,we.getContext("2d").drawImage(w,0,0,Ne,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+Ne+"x"+fe+")."),we}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function f(w){return zl(w.width)&&zl(w.height)}function m(w){return s?!1:w.wrapS!==wr||w.wrapT!==wr||w.minFilter!==rr&&w.minFilter!==xr}function v(w,y){return w.generateMipmaps&&y&&w.minFilter!==rr&&w.minFilter!==xr}function x(w){e.generateMipmap(w)}function M(w,y,k,ge,ne=!1){if(s===!1)return y;if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let me=y;if(y===e.RED&&(k===e.FLOAT&&(me=e.R32F),k===e.HALF_FLOAT&&(me=e.R16F),k===e.UNSIGNED_BYTE&&(me=e.R8)),y===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(me=e.R8UI),k===e.UNSIGNED_SHORT&&(me=e.R16UI),k===e.UNSIGNED_INT&&(me=e.R32UI),k===e.BYTE&&(me=e.R8I),k===e.SHORT&&(me=e.R16I),k===e.INT&&(me=e.R32I)),y===e.RG&&(k===e.FLOAT&&(me=e.RG32F),k===e.HALF_FLOAT&&(me=e.RG16F),k===e.UNSIGNED_BYTE&&(me=e.RG8)),y===e.RGBA){let Ne=ne?pn:gt.getTransfer(ge);k===e.FLOAT&&(me=e.RGBA32F),k===e.HALF_FLOAT&&(me=e.RGBA16F),k===e.UNSIGNED_BYTE&&(me=Ne===yt?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&(me=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(me=e.RGB5_A1)}return(me===e.R16F||me===e.R32F||me===e.RG16F||me===e.RG32F||me===e.RGBA16F||me===e.RGBA32F)&&t.get("EXT_color_buffer_float"),me}function C(w,y,k){return v(w,k)===!0||w.isFramebufferTexture&&w.minFilter!==rr&&w.minFilter!==xr?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){return w===rr||w===Qo||w===ys?e.NEAREST:e.LINEAR}function U(w){let y=w.target;y.removeEventListener("dispose",U),S(y),y.isVideoTexture&&u.delete(y)}function F(w){let y=w.target;y.removeEventListener("dispose",F),z(y)}function S(w){let y=i.get(w);if(y.__webglInit===void 0)return;let k=w.source,ge=d.get(k);if(ge){let ne=ge[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&A(w),Object.keys(ge).length===0&&d.delete(k)}i.remove(w)}function A(w){let y=i.get(w);e.deleteTexture(y.__webglTexture);let k=w.source,ge=d.get(k);delete ge[y.__cacheKey],o.memory.textures--}function z(w){let y=w.texture,k=i.get(w),ge=i.get(y);if(ge.__webglTexture!==void 0&&(e.deleteTexture(ge.__webglTexture),o.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(k.__webglFramebuffer[ne]))for(let me=0;me<k.__webglFramebuffer[ne].length;me++)e.deleteFramebuffer(k.__webglFramebuffer[ne][me]);else e.deleteFramebuffer(k.__webglFramebuffer[ne]);k.__webglDepthbuffer&&e.deleteRenderbuffer(k.__webglDepthbuffer[ne])}else{if(Array.isArray(k.__webglFramebuffer))for(let ne=0;ne<k.__webglFramebuffer.length;ne++)e.deleteFramebuffer(k.__webglFramebuffer[ne]);else e.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&e.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&e.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let ne=0;ne<k.__webglColorRenderbuffer.length;ne++)k.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(k.__webglColorRenderbuffer[ne]);k.__webglDepthRenderbuffer&&e.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let ne=0,me=y.length;ne<me;ne++){let Ne=i.get(y[ne]);Ne.__webglTexture&&(e.deleteTexture(Ne.__webglTexture),o.memory.textures--),i.remove(y[ne])}i.remove(y),i.remove(w)}let j=0;function se(){j=0}function I(){let w=j;return w>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+a.maxTextures),j+=1,w}function P(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function B(w,y){let k=i.get(w);if(w.isVideoTexture&&ie(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let ge=w.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(k,w,y);return}}r.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+y)}function Q(w,y){let k=i.get(w);if(w.version>0&&k.__version!==w.version){he(k,w,y);return}r.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+y)}function J(w,y){let k=i.get(w);if(w.version>0&&k.__version!==w.version){he(k,w,y);return}r.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+y)}function Y(w,y){let k=i.get(w);if(w.version>0&&k.__version!==w.version){_e(k,w,y);return}r.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+y)}let D={[gi]:e.REPEAT,[wr]:e.CLAMP_TO_EDGE,[xs]:e.MIRRORED_REPEAT},H={[rr]:e.NEAREST,[Qo]:e.NEAREST_MIPMAP_NEAREST,[ys]:e.NEAREST_MIPMAP_LINEAR,[xr]:e.LINEAR,[Vc]:e.LINEAR_MIPMAP_NEAREST,[Ea]:e.LINEAR_MIPMAP_LINEAR},O={[$c]:e.NEVER,[nd]:e.ALWAYS,[ed]:e.LESS,[Fl]:e.LEQUAL,[td]:e.EQUAL,[ad]:e.GEQUAL,[rd]:e.GREATER,[id]:e.NOTEQUAL};function G(w,y,k){if(k?(e.texParameteri(w,e.TEXTURE_WRAP_S,D[y.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,D[y.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,D[y.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,H[y.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,H[y.minFilter])):(e.texParameteri(w,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(w,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(y.wrapS!==wr||y.wrapT!==wr)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(w,e.TEXTURE_MAG_FILTER,R(y.magFilter)),e.texParameteri(w,e.TEXTURE_MIN_FILTER,R(y.minFilter)),y.minFilter!==rr&&y.minFilter!==xr&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,O[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ge=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===rr||y.minFilter!==ys&&y.minFilter!==Ea||y.type===ni&&t.has("OES_texture_float_linear")===!1||s===!1&&y.type===ba&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||i.get(y).__currentAnisotropy)&&(e.texParameterf(w,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy)}}function oe(w,y){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",U));let ge=y.source,ne=d.get(ge);ne===void 0&&(ne={},d.set(ge,ne));let me=P(y);if(me!==w.__cacheKey){ne[me]===void 0&&(ne[me]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ne[me].usedTimes++;let Ne=ne[w.__cacheKey];Ne!==void 0&&(ne[w.__cacheKey].usedTimes--,Ne.usedTimes===0&&A(y)),w.__cacheKey=me,w.__webglTexture=ne[me].texture}return k}function he(w,y,k){let ge=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ge=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ge=e.TEXTURE_3D);let ne=oe(w,y),me=y.source;r.bindTexture(ge,w.__webglTexture,e.TEXTURE0+k);let Ne=i.get(me);if(me.version!==Ne.__version||ne===!0){r.activeTexture(e.TEXTURE0+k);let fe=gt.getPrimaries(gt.workingColorSpace),we=y.colorSpace===dr?null:gt.getPrimaries(y.colorSpace),Ae=y.colorSpace===dr||fe===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Oe=m(y)&&f(y.image)===!1,ue=_(y.image,Oe,!1,a.maxTextureSize);ue=de(y,ue);let lt=f(ue)||s,ke=n.convert(y.format,y.colorSpace),Pe=n.convert(y.type),Ie=M(y.internalFormat,ke,Pe,y.colorSpace,y.isVideoTexture);G(ge,y,lt);let Ue,Ze=y.mipmaps,ut=s&&y.isVideoTexture!==!0&&Ie!==hl,nt=Ne.__version===void 0||ne===!0,ft=C(y,ue,lt);if(y.isDepthTexture)Ie=e.DEPTH_COMPONENT,s?y.type===ni?Ie=e.DEPTH_COMPONENT32F:y.type===ai?Ie=e.DEPTH_COMPONENT24:y.type===_i?Ie=e.DEPTH24_STENCIL8:Ie=e.DEPTH_COMPONENT16:y.type===ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===vi&&Ie===e.DEPTH_COMPONENT&&y.type!==Ms&&y.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=ai,Pe=n.convert(y.type)),y.format===Hi&&Ie===e.DEPTH_COMPONENT&&(Ie=e.DEPTH_STENCIL,y.type!==_i&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=_i,Pe=n.convert(y.type))),nt&&(ut?r.texStorage2D(e.TEXTURE_2D,1,Ie,ue.width,ue.height):r.texImage2D(e.TEXTURE_2D,0,Ie,ue.width,ue.height,0,ke,Pe,null));else if(y.isDataTexture)if(Ze.length>0&&lt){ut&&nt&&r.texStorage2D(e.TEXTURE_2D,ft,Ie,Ze[0].width,Ze[0].height);for(let ye=0,N=Ze.length;ye<N;ye++)Ue=Ze[ye],ut?r.texSubImage2D(e.TEXTURE_2D,ye,0,0,Ue.width,Ue.height,ke,Pe,Ue.data):r.texImage2D(e.TEXTURE_2D,ye,Ie,Ue.width,Ue.height,0,ke,Pe,Ue.data);y.generateMipmaps=!1}else ut?(nt&&r.texStorage2D(e.TEXTURE_2D,ft,Ie,ue.width,ue.height),r.texSubImage2D(e.TEXTURE_2D,0,0,0,ue.width,ue.height,ke,Pe,ue.data)):r.texImage2D(e.TEXTURE_2D,0,Ie,ue.width,ue.height,0,ke,Pe,ue.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ut&&nt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ft,Ie,Ze[0].width,Ze[0].height,ue.depth);for(let ye=0,N=Ze.length;ye<N;ye++)Ue=Ze[ye],y.format!==Tr?ke!==null?ut?r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,Ue.width,Ue.height,ue.depth,ke,Ue.data,0,0):r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ye,Ie,Ue.width,Ue.height,ue.depth,0,Ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?r.texSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,Ue.width,Ue.height,ue.depth,ke,Pe,Ue.data):r.texImage3D(e.TEXTURE_2D_ARRAY,ye,Ie,Ue.width,Ue.height,ue.depth,0,ke,Pe,Ue.data)}else{ut&&nt&&r.texStorage2D(e.TEXTURE_2D,ft,Ie,Ze[0].width,Ze[0].height);for(let ye=0,N=Ze.length;ye<N;ye++)Ue=Ze[ye],y.format!==Tr?ke!==null?ut?r.compressedTexSubImage2D(e.TEXTURE_2D,ye,0,0,Ue.width,Ue.height,ke,Ue.data):r.compressedTexImage2D(e.TEXTURE_2D,ye,Ie,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?r.texSubImage2D(e.TEXTURE_2D,ye,0,0,Ue.width,Ue.height,ke,Pe,Ue.data):r.texImage2D(e.TEXTURE_2D,ye,Ie,Ue.width,Ue.height,0,ke,Pe,Ue.data)}else if(y.isDataArrayTexture)ut?(nt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ft,Ie,ue.width,ue.height,ue.depth),r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ke,Pe,ue.data)):r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ie,ue.width,ue.height,ue.depth,0,ke,Pe,ue.data);else if(y.isData3DTexture)ut?(nt&&r.texStorage3D(e.TEXTURE_3D,ft,Ie,ue.width,ue.height,ue.depth),r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ke,Pe,ue.data)):r.texImage3D(e.TEXTURE_3D,0,Ie,ue.width,ue.height,ue.depth,0,ke,Pe,ue.data);else if(y.isFramebufferTexture){if(nt)if(ut)r.texStorage2D(e.TEXTURE_2D,ft,Ie,ue.width,ue.height);else{let ye=ue.width,N=ue.height;for(let ve=0;ve<ft;ve++)r.texImage2D(e.TEXTURE_2D,ve,Ie,ye,N,0,ke,Pe,null),ye>>=1,N>>=1}}else if(Ze.length>0&&lt){ut&&nt&&r.texStorage2D(e.TEXTURE_2D,ft,Ie,Ze[0].width,Ze[0].height);for(let ye=0,N=Ze.length;ye<N;ye++)Ue=Ze[ye],ut?r.texSubImage2D(e.TEXTURE_2D,ye,0,0,ke,Pe,Ue):r.texImage2D(e.TEXTURE_2D,ye,Ie,ke,Pe,Ue);y.generateMipmaps=!1}else ut?(nt&&r.texStorage2D(e.TEXTURE_2D,ft,Ie,ue.width,ue.height),r.texSubImage2D(e.TEXTURE_2D,0,0,0,ke,Pe,ue)):r.texImage2D(e.TEXTURE_2D,0,Ie,ke,Pe,ue);v(y,lt)&&x(ge),Ne.__version=me.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function _e(w,y,k){if(y.image.length!==6)return;let ge=oe(w,y),ne=y.source;r.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+k);let me=i.get(ne);if(ne.version!==me.__version||ge===!0){r.activeTexture(e.TEXTURE0+k);let Ne=gt.getPrimaries(gt.workingColorSpace),fe=y.colorSpace===dr?null:gt.getPrimaries(y.colorSpace),we=y.colorSpace===dr||Ne===fe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,Oe=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let ye=0;ye<6;ye++)!Ae&&!Oe?ue[ye]=_(y.image[ye],!1,!0,a.maxCubemapSize):ue[ye]=Oe?y.image[ye].image:y.image[ye],ue[ye]=de(y,ue[ye]);let lt=ue[0],ke=f(lt)||s,Pe=n.convert(y.format,y.colorSpace),Ie=n.convert(y.type),Ue=M(y.internalFormat,Pe,Ie,y.colorSpace),Ze=s&&y.isVideoTexture!==!0,ut=me.__version===void 0||ge===!0,nt=C(y,lt,ke);G(e.TEXTURE_CUBE_MAP,y,ke);let ft;if(Ae){Ze&&ut&&r.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Ue,lt.width,lt.height);for(let ye=0;ye<6;ye++){ft=ue[ye].mipmaps;for(let N=0;N<ft.length;N++){let ve=ft[N];y.format!==Tr?Pe!==null?Ze?r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N,0,0,ve.width,ve.height,Pe,ve.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N,Ue,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N,0,0,ve.width,ve.height,Pe,Ie,ve.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N,Ue,ve.width,ve.height,0,Pe,Ie,ve.data)}}}else{ft=y.mipmaps,Ze&&ut&&(ft.length>0&&nt++,r.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Ue,ue[0].width,ue[0].height));for(let ye=0;ye<6;ye++)if(Oe){Ze?r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ue[ye].width,ue[ye].height,Pe,Ie,ue[ye].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ue,ue[ye].width,ue[ye].height,0,Pe,Ie,ue[ye].data);for(let N=0;N<ft.length;N++){let ve=ft[N].image[ye].image;Ze?r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N+1,0,0,ve.width,ve.height,Pe,Ie,ve.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N+1,Ue,ve.width,ve.height,0,Pe,Ie,ve.data)}}else{Ze?r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Pe,Ie,ue[ye]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ue,Pe,Ie,ue[ye]);for(let N=0;N<ft.length;N++){let ve=ft[N];Ze?r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N+1,0,0,Pe,Ie,ve.image[ye]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N+1,Ue,Pe,Ie,ve.image[ye])}}}v(y,ke)&&x(e.TEXTURE_CUBE_MAP),me.__version=ne.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Re(w,y,k,ge,ne,me){let Ne=n.convert(k.format,k.colorSpace),fe=n.convert(k.type),we=M(k.internalFormat,Ne,fe,k.colorSpace);if(!i.get(y).__hasExternalTextures){let Ae=Math.max(1,y.width>>me),Oe=Math.max(1,y.height>>me);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?r.texImage3D(ne,me,we,Ae,Oe,y.depth,0,Ne,fe,null):r.texImage2D(ne,me,we,Ae,Oe,0,Ne,fe,null)}r.bindFramebuffer(e.FRAMEBUFFER,w),pe(y)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,ne,i.get(k).__webglTexture,0,$(y)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ge,ne,i.get(k).__webglTexture,me),r.bindFramebuffer(e.FRAMEBUFFER,null)}function De(w,y,k){if(e.bindRenderbuffer(e.RENDERBUFFER,w),y.depthBuffer&&!y.stencilBuffer){let ge=s===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(k||pe(y)){let ne=y.depthTexture;ne&&ne.isDepthTexture&&(ne.type===ni?ge=e.DEPTH_COMPONENT32F:ne.type===ai&&(ge=e.DEPTH_COMPONENT24));let me=$(y);pe(y)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me,ge,y.width,y.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,me,ge,y.width,y.height)}else e.renderbufferStorage(e.RENDERBUFFER,ge,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,w)}else if(y.depthBuffer&&y.stencilBuffer){let ge=$(y);k&&pe(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge,e.DEPTH24_STENCIL8,y.width,y.height):pe(y)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge,e.DEPTH24_STENCIL8,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,w)}else{let ge=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let ne=0;ne<ge.length;ne++){let me=ge[ne],Ne=n.convert(me.format,me.colorSpace),fe=n.convert(me.type),we=M(me.internalFormat,Ne,fe,me.colorSpace),Ae=$(y);k&&pe(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae,we,y.width,y.height):pe(y)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae,we,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,we,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),B(y.depthTexture,0);let k=i.get(y.depthTexture).__webglTexture,ge=$(y);if(y.depthTexture.format===vi)pe(y)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,k,0,ge):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,k,0);else if(y.depthTexture.format===Hi)pe(y)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,k,0,ge):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function ae(w){let y=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ee(y.__webglFramebuffer,w)}else if(k){y.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[ge]),y.__webglDepthbuffer[ge]=e.createRenderbuffer(),De(y.__webglDepthbuffer[ge],w,!1)}else r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=e.createRenderbuffer(),De(y.__webglDepthbuffer,w,!1);r.bindFramebuffer(e.FRAMEBUFFER,null)}function b(w,y,k){let ge=i.get(w);y!==void 0&&Re(ge.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&ae(w)}function Z(w){let y=w.texture,k=i.get(w),ge=i.get(y);w.addEventListener("dispose",F),w.isWebGLMultipleRenderTargets!==!0&&(ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture()),ge.__version=y.version,o.memory.textures++);let ne=w.isWebGLCubeRenderTarget===!0,me=w.isWebGLMultipleRenderTargets===!0,Ne=f(w)||s;if(ne){k.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(s&&y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[fe]=[];for(let we=0;we<y.mipmaps.length;we++)k.__webglFramebuffer[fe][we]=e.createFramebuffer()}else k.__webglFramebuffer[fe]=e.createFramebuffer()}else{if(s&&y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let fe=0;fe<y.mipmaps.length;fe++)k.__webglFramebuffer[fe]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(me)if(a.drawBuffers){let fe=w.texture;for(let we=0,Ae=fe.length;we<Ae;we++){let Oe=i.get(fe[we]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(s&&w.samples>0&&pe(w)===!1){let fe=me?y:[y];k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let we=0;we<fe.length;we++){let Ae=fe[we];k.__webglColorRenderbuffer[we]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[we]);let Oe=n.convert(Ae.format,Ae.colorSpace),ue=n.convert(Ae.type),lt=M(Ae.internalFormat,Oe,ue,Ae.colorSpace,w.isXRRenderTarget===!0),ke=$(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,ke,lt,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+we,e.RENDERBUFFER,k.__webglColorRenderbuffer[we])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),De(k.__webglDepthRenderbuffer,w,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){r.bindTexture(e.TEXTURE_CUBE_MAP,ge.__webglTexture),G(e.TEXTURE_CUBE_MAP,y,Ne);for(let fe=0;fe<6;fe++)if(s&&y.mipmaps&&y.mipmaps.length>0)for(let we=0;we<y.mipmaps.length;we++)Re(k.__webglFramebuffer[fe][we],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we);else Re(k.__webglFramebuffer[fe],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);v(y,Ne)&&x(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(me){let fe=w.texture;for(let we=0,Ae=fe.length;we<Ae;we++){let Oe=fe[we],ue=i.get(Oe);r.bindTexture(e.TEXTURE_2D,ue.__webglTexture),G(e.TEXTURE_2D,Oe,Ne),Re(k.__webglFramebuffer,w,Oe,e.COLOR_ATTACHMENT0+we,e.TEXTURE_2D,0),v(Oe,Ne)&&x(e.TEXTURE_2D)}r.unbindTexture()}else{let fe=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(s?fe=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),r.bindTexture(fe,ge.__webglTexture),G(fe,y,Ne),s&&y.mipmaps&&y.mipmaps.length>0)for(let we=0;we<y.mipmaps.length;we++)Re(k.__webglFramebuffer[we],w,y,e.COLOR_ATTACHMENT0,fe,we);else Re(k.__webglFramebuffer,w,y,e.COLOR_ATTACHMENT0,fe,0);v(y,Ne)&&x(fe),r.unbindTexture()}w.depthBuffer&&ae(w)}function q(w){let y=f(w)||s,k=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ge=0,ne=k.length;ge<ne;ge++){let me=k[ge];if(v(me,y)){let Ne=w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,fe=i.get(me).__webglTexture;r.bindTexture(Ne,fe),x(Ne),r.unbindTexture()}}}function te(w){if(s&&w.samples>0&&pe(w)===!1){let y=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],k=w.width,ge=w.height,ne=e.COLOR_BUFFER_BIT,me=[],Ne=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=i.get(w),we=w.isWebGLMultipleRenderTargets===!0;if(we)for(let Ae=0;Ae<y.length;Ae++)r.bindFramebuffer(e.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ae,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ae,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){me.push(e.COLOR_ATTACHMENT0+Ae),w.depthBuffer&&me.push(Ne);let Oe=fe.__ignoreDepthValues!==void 0?fe.__ignoreDepthValues:!1;if(Oe===!1&&(w.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),we&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,fe.__webglColorRenderbuffer[Ae]),Oe===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[Ne]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[Ne])),we){let ue=i.get(y[Ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ue,0)}e.blitFramebuffer(0,0,k,ge,0,0,k,ge,ne,e.NEAREST),h&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me)}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),we)for(let Ae=0;Ae<y.length;Ae++){r.bindFramebuffer(e.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ae,e.RENDERBUFFER,fe.__webglColorRenderbuffer[Ae]);let Oe=i.get(y[Ae]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ae,e.TEXTURE_2D,Oe,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}}function $(w){return Math.min(a.maxSamples,w.samples)}function pe(w){let y=i.get(w);return s&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ie(w){let y=o.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function de(w,y){let k=w.colorSpace,ge=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Ps||k!==Vr&&k!==dr&&(gt.getTransfer(k)===yt?s===!1?t.has("EXT_sRGB")===!0&&ge===Tr?(w.format=Ps,w.minFilter=xr,w.generateMipmaps=!1):y=Wl.sRGBToLinear(y):(ge!==Tr||ne!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}this.allocateTextureUnit=I,this.resetTextureUnits=se,this.setTexture2D=B,this.setTexture2DArray=Q,this.setTexture3D=J,this.setTextureCube=Y,this.rebindTextures=b,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=pe}function og(e,t,r){let i=r.isWebGL2;function a(n,o=dr){let s,l=gt.getTransfer(o);if(n===ii)return e.UNSIGNED_BYTE;if(n===el)return e.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return e.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return e.BYTE;if(n===Gc)return e.SHORT;if(n===Ms)return e.UNSIGNED_SHORT;if(n===$o)return e.INT;if(n===ai)return e.UNSIGNED_INT;if(n===ni)return e.FLOAT;if(n===ba)return i?e.HALF_FLOAT:(s=t.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(n===Wc)return e.ALPHA;if(n===Tr)return e.RGBA;if(n===Xc)return e.LUMINANCE;if(n===jc)return e.LUMINANCE_ALPHA;if(n===vi)return e.DEPTH_COMPONENT;if(n===Hi)return e.DEPTH_STENCIL;if(n===Ps)return s=t.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(n===qc)return e.RED;if(n===rl)return e.RED_INTEGER;if(n===Jc)return e.RG;if(n===il)return e.RG_INTEGER;if(n===al)return e.RGBA_INTEGER;if(n===Ss||n===Es||n===bs||n===ws)if(l===yt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ss)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ss)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Es)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ws)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===sl||n===ol||n===ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===nl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl)return s=t.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===ul||n===cl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ul)return l===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===pl||n===fl||n===ml||n===gl||n===_l||n===vl||n===xl||n===yl||n===Ml||n===Sl||n===El||n===bl||n===wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===dl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return l===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ts||n===Tl||n===Al)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ts)return l===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Rl||n===Cl||n===Pl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ts)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_i?i?e.UNSIGNED_INT_24_8:(s=t.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):e[n]!==void 0?e[n]:null}return{convert:a}}var lg=class extends hr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ye=class extends ir{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,o=this._targetRay,s=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,r),f=this._getHandJoint(l,g);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],c=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&c>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return o!==null&&(o.visible=i!==null),s!==null&&(s.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Ye;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},ug=class extends ki{constructor(e,t){super();let r=this,i=null,a=1,n=null,o="local-floor",s=1,l=null,h=null,u=null,c=null,d=null,p=null,g=t.getContextAttributes(),_=null,f=null,m=[],v=[],x=new ce,M=null,C=new hr;C.layers.enable(1),C.viewport=new Lt;let R=new hr;R.layers.enable(2),R.viewport=new Lt;let U=[C,R],F=new lg;F.layers.enable(1),F.layers.enable(2);let S=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let G=m[O];return G===void 0&&(G=new lo,m[O]=G),G.getTargetRaySpace()},this.getControllerGrip=function(O){let G=m[O];return G===void 0&&(G=new lo,m[O]=G),G.getGripSpace()},this.getHand=function(O){let G=m[O];return G===void 0&&(G=new lo,m[O]=G),G.getHandSpace()};function z(O){let G=v.indexOf(O.inputSource);if(G===-1)return;let oe=m[G];oe!==void 0&&(oe.update(O.inputSource,O.frame,l||n),oe.dispatchEvent({type:O.type,data:O.inputSource}))}function j(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",se);for(let O=0;O<m.length;O++){let G=v[O];G!==null&&(v[O]=null,m[O].disconnect(G))}S=null,A=null,e.setRenderTarget(_),d=null,c=null,u=null,i=null,f=null,H.stop(),r.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){a=O,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",j),i.addEventListener("inputsourceschange",se),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let G={antialias:i.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,t,G),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new yi(d.framebufferWidth,d.framebufferHeight,{format:Tr,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let G=null,oe=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=g.stencil?Hi:vi,oe=g.stencil?_i:ai);let _e={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};u=new XRWebGLBinding(i,t),c=u.createProjectionLayer(_e),i.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),f=new yi(c.textureWidth,c.textureHeight,{format:Tr,type:ii,depthTexture:new Sh(c.textureWidth,c.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let Re=e.properties.get(f);Re.__ignoreDepthValues=c.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(s),l=null,n=await i.requestReferenceSpace(o),H.setContext(i),H.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function se(O){for(let G=0;G<O.removed.length;G++){let oe=O.removed[G],he=v.indexOf(oe);he>=0&&(v[he]=null,m[he].disconnect(oe))}for(let G=0;G<O.added.length;G++){let oe=O.added[G],he=v.indexOf(oe);if(he===-1){for(let Re=0;Re<m.length;Re++)if(Re>=v.length){v.push(oe),he=Re;break}else if(v[Re]===null){v[Re]=oe,he=Re;break}if(he===-1)break}let _e=m[he];_e&&_e.connect(oe)}}let I=new L,P=new L;function B(O,G,oe){I.setFromMatrixPosition(G.matrixWorld),P.setFromMatrixPosition(oe.matrixWorld);let he=I.distanceTo(P),_e=G.projectionMatrix.elements,Re=oe.projectionMatrix.elements,De=_e[14]/(_e[10]-1),Ee=_e[14]/(_e[10]+1),ae=(_e[9]+1)/_e[5],b=(_e[9]-1)/_e[5],Z=(_e[8]-1)/_e[0],q=(Re[8]+1)/Re[0],te=De*Z,$=De*q,pe=he/(-Z+q),ie=pe*-Z;G.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ie),O.translateZ(pe),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();let de=De+pe,w=Ee+pe,y=te-ie,k=$+(he-ie),ge=ae*Ee/w*de,ne=b*Ee/w*de;O.projectionMatrix.makePerspective(y,k,ge,ne,de,w),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function Q(O,G){G===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(G.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;F.near=R.near=C.near=O.near,F.far=R.far=C.far=O.far,(S!==F.near||A!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),S=F.near,A=F.far);let G=O.parent,oe=F.cameras;Q(F,G);for(let he=0;he<oe.length;he++)Q(oe[he],G);oe.length===2?B(F,C,R):F.projectionMatrix.copy(C.projectionMatrix),J(O,F,G)};function J(O,G,oe){oe===null?O.matrix.copy(G.matrixWorld):(O.matrix.copy(oe.matrixWorld),O.matrix.invert(),O.matrix.multiply(G.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Is*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(c===null&&d===null))return s},this.setFoveation=function(O){s=O,c!==null&&(c.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)};let Y=null;function D(O,G){if(h=G.getViewerPose(l||n),p=G,h!==null){let oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let he=!1;oe.length!==F.cameras.length&&(F.cameras.length=0,he=!0);for(let _e=0;_e<oe.length;_e++){let Re=oe[_e],De=null;if(d!==null)De=d.getViewport(Re);else{let ae=u.getViewSubImage(c,Re);De=ae.viewport,_e===0&&(e.setRenderTargetTextures(f,ae.colorTexture,c.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(f))}let Ee=U[_e];Ee===void 0&&(Ee=new hr,Ee.layers.enable(_e),Ee.viewport=new Lt,U[_e]=Ee),Ee.matrix.fromArray(Re.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Re.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(De.x,De.y,De.width,De.height),_e===0&&(F.matrix.copy(Ee.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),he===!0&&F.cameras.push(Ee)}}for(let oe=0;oe<m.length;oe++){let he=v[oe],_e=m[oe];he!==null&&_e!==void 0&&_e.update(he,G,l||n)}Y&&Y(O,G),G.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:G}),p=null}let H=new fh;H.setAnimationLoop(D),this.setAnimationLoop=function(O){Y=O},this.dispose=function(){}}};function cg(e,t){function r(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,ch(e)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,v,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?n(f,m):m.isMeshToonMaterial?(n(f,m),c(f,m)):m.isMeshPhongMaterial?(n(f,m),u(f,m)):m.isMeshStandardMaterial?(n(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(n(f,m),g(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),_(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&s(f,m)):m.isPointsMaterial?l(f,m,v,x):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,r(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,r(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,r(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Jt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,r(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Jt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,r(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,r(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,r(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=t.get(m).envMap;if(v&&(f.envMap.value=v,f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap){f.lightMap.value=m.lightMap;let x=e._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=m.lightMapIntensity*x,r(m.lightMap,f.lightMapTransform)}m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,r(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,r(m.map,f.mapTransform))}function s(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,x){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=x*.5,m.map&&(f.map.value=m.map,r(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,r(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,r(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,r(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function c(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,r(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,r(m.roughnessMap,f.roughnessMapTransform)),t.get(m).envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,r(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,r(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,r(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,r(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,r(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&f.clearcoatNormalScale.value.negate())),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,r(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,r(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,r(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,r(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,r(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,r(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,r(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let v=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function dg(e,t,r,i){let a={},n={},o=[],s=r.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,x){let M=x.program;i.uniformBlockBinding(v,M)}function h(v,x){let M=a[v.id];M===void 0&&(g(v),M=u(v),a[v.id]=M,v.addEventListener("dispose",f));let C=x.program;i.updateUBOMapping(v,C);let R=t.render.frame;n[v.id]!==R&&(d(v),n[v.id]=R)}function u(v){let x=c();v.__bindingPointIndex=x;let M=e.createBuffer(),C=v.__size,R=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,C,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,M),M}function c(){for(let v=0;v<s;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=a[v.id],M=v.uniforms,C=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let R=0,U=M.length;R<U;R++){let F=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,A=F.length;S<A;S++){let z=F[S];if(p(z,R,S,C)===!0){let j=z.__offset,se=Array.isArray(z.value)?z.value:[z.value],I=0;for(let P=0;P<se.length;P++){let B=se[P],Q=_(B);typeof B=="number"||typeof B=="boolean"?(z.__data[0]=B,e.bufferSubData(e.UNIFORM_BUFFER,j+I,z.__data)):B.isMatrix3?(z.__data[0]=B.elements[0],z.__data[1]=B.elements[1],z.__data[2]=B.elements[2],z.__data[3]=0,z.__data[4]=B.elements[3],z.__data[5]=B.elements[4],z.__data[6]=B.elements[5],z.__data[7]=0,z.__data[8]=B.elements[6],z.__data[9]=B.elements[7],z.__data[10]=B.elements[8],z.__data[11]=0):(B.toArray(z.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,j,z.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(v,x,M,C){let R=v.value,U=x+"_"+M;if(C[U]===void 0)return typeof R=="number"||typeof R=="boolean"?C[U]=R:C[U]=R.clone(),!0;{let F=C[U];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return C[U]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function g(v){let x=v.uniforms,M=0,C=16;for(let U=0,F=x.length;U<F;U++){let S=Array.isArray(x[U])?x[U]:[x[U]];for(let A=0,z=S.length;A<z;A++){let j=S[A],se=Array.isArray(j.value)?j.value:[j.value];for(let I=0,P=se.length;I<P;I++){let B=se[I],Q=_(B),J=M%C;J!==0&&C-J<Q.boundary&&(M+=C-J),j.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=M,M+=Q.storage}}}let R=M%C;return R>0&&(M+=C-R),v.__size=M,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function f(v){let x=v.target;x.removeEventListener("dispose",f);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),e.deleteBuffer(a[x.id]),delete a[x.id],delete n[x.id]}function m(){for(let v in a)e.deleteBuffer(a[v]);o=[],a={},n={}}return{bind:l,update:h,dispose:m}}var ho=class{constructor(e={}){let{canvas:t=od(),context:r=null,depth:i=!0,stencil:a=!0,alpha:n=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let c;r!==null?c=r.getContextAttributes().alpha:c=n;let d=new Uint32Array(4),p=new Int32Array(4),g=null,_=null,f=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this._useLegacyLights=!1,this.toneMapping=ri,this.toneMappingExposure=1;let v=this,x=!1,M=0,C=0,R=null,U=-1,F=null,S=new Lt,A=new Lt,z=null,j=new Xe(0),se=0,I=t.width,P=t.height,B=1,Q=null,J=null,Y=new Lt(0,0,I,P),D=new Lt(0,0,I,P),H=!1,O=new $s,G=!1,oe=!1,he=null,_e=new Mt,Re=new ce,De=new L,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ae(){return R===null?B:1}let b=r;function Z(E,V){for(let K=0;K<E.length;K++){let ee=E[K],W=t.getContext(ee,V);if(W!==null)return W}return null}try{let E={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ps}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",N,!1),b===null){let V=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&V.shift(),b=Z(V,E),b===null)throw Z(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&b instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),b.getShaderPrecisionFormat===void 0&&(b.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let q,te,$,pe,ie,de,w,y,k,ge,ne,me,Ne,fe,we,Ae,Oe,ue,lt,ke,Pe,Ie,Ue,Ze;function ut(){q=new Sm(b),te=new gm(b,q,e),q.init(te),Ie=new og(b,q,te),$=new ng(b,q,te),pe=new wm(b),ie=new X0,de=new sg(b,q,$,ie,te,Ie,pe),w=new vm(v),y=new Mm(v),k=new Id(b,te),Ue=new fm(b,q,k,te),ge=new Em(b,k,pe,Ue),ne=new Cm(b,ge,k,pe),lt=new Rm(b,te,de),Ae=new _m(ie),me=new W0(v,w,y,q,te,Ue,Ae),Ne=new cg(v,ie),fe=new q0,we=new $0(q,te),ue=new pm(v,w,y,$,ne,c,s),Oe=new ag(v,ne,te),Ze=new dg(b,pe,te,$),ke=new mm(b,q,pe,te),Pe=new bm(b,q,pe,te),pe.programs=me.programs,v.capabilities=te,v.extensions=q,v.properties=ie,v.renderLists=fe,v.shadowMap=Oe,v.state=$,v.info=pe}ut();let nt=new ug(v,b);this.xr=nt,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let E=q.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=q.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(I,P,!1))},this.getSize=function(E){return E.set(I,P)},this.setSize=function(E,V,K=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=E,P=V,t.width=Math.floor(E*B),t.height=Math.floor(V*B),K===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(I*B,P*B).floor()},this.setDrawingBufferSize=function(E,V,K){I=E,P=V,B=K,t.width=Math.floor(E*K),t.height=Math.floor(V*K),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(S)},this.getViewport=function(E){return E.copy(Y)},this.setViewport=function(E,V,K,ee){E.isVector4?Y.set(E.x,E.y,E.z,E.w):Y.set(E,V,K,ee),$.viewport(S.copy(Y).multiplyScalar(B).floor())},this.getScissor=function(E){return E.copy(D)},this.setScissor=function(E,V,K,ee){E.isVector4?D.set(E.x,E.y,E.z,E.w):D.set(E,V,K,ee),$.scissor(A.copy(D).multiplyScalar(B).floor())},this.getScissorTest=function(){return H},this.setScissorTest=function(E){$.setScissorTest(H=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){J=E},this.getClearColor=function(E){return E.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor.apply(ue,arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha.apply(ue,arguments)},this.clear=function(E=!0,V=!0,K=!0){let ee=0;if(E){let W=!1;if(R!==null){let Se=R.texture.format;W=Se===al||Se===il||Se===rl}if(W){let Se=R.texture.type,Le=Se===ii||Se===ai||Se===Ms||Se===_i||Se===el||Se===tl,He=ue.getClearColor(),Ve=ue.getClearAlpha(),rt=He.r,et=He.g,Ke=He.b;Le?(d[0]=rt,d[1]=et,d[2]=Ke,d[3]=Ve,b.clearBufferuiv(b.COLOR,0,d)):(p[0]=rt,p[1]=et,p[2]=Ke,p[3]=Ve,b.clearBufferiv(b.COLOR,0,p))}else ee|=b.COLOR_BUFFER_BIT}V&&(ee|=b.DEPTH_BUFFER_BIT),K&&(ee|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",N,!1),fe.dispose(),we.dispose(),ie.dispose(),w.dispose(),y.dispose(),ne.dispose(),Ue.dispose(),Ze.dispose(),me.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",St),nt.removeEventListener("sessionend",Dt),he&&(he.dispose(),he=null),ze.stop()};function ft(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let E=pe.autoReset,V=Oe.enabled,K=Oe.autoUpdate,ee=Oe.needsUpdate,W=Oe.type;ut(),pe.autoReset=E,Oe.enabled=V,Oe.autoUpdate=K,Oe.needsUpdate=ee,Oe.type=W}function N(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ve(E){let V=E.target;V.removeEventListener("dispose",ve),Ce(V)}function Ce(E){Je(E),ie.remove(E)}function Je(E){let V=ie.get(E).programs;V!==void 0&&(V.forEach(function(K){me.releaseProgram(K)}),E.isShaderMaterial&&me.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,K,ee,W,Se){V===null&&(V=Ee);let Le=W.isMesh&&W.matrixWorld.determinant()<0,He=ls(E,V,K,ee,W);$.setMaterial(ee,Le);let Ve=K.index,rt=1;if(ee.wireframe===!0){if(Ve=ge.getWireframeAttribute(K),Ve===void 0)return;rt=2}let et=K.drawRange,Ke=K.attributes.position,Ut=et.start*rt,Et=(et.start+et.count)*rt;Se!==null&&(Ut=Math.max(Ut,Se.start*rt),Et=Math.min(Et,(Se.start+Se.count)*rt)),Ve!==null?(Ut=Math.max(Ut,0),Et=Math.min(Et,Ve.count)):Ke!=null&&(Ut=Math.max(Ut,0),Et=Math.min(Et,Ke.count));let Yt=Et-Ut;if(Yt<0||Yt===1/0)return;Ue.setup(W,ee,He,K,Ve);let ur,ct=ke;if(Ve!==null&&(ur=k.get(Ve),ct=Pe,ct.setIndex(ur)),W.isMesh)ee.wireframe===!0?($.setLineWidth(ee.wireframeLinewidth*ae()),ct.setMode(b.LINES)):ct.setMode(b.TRIANGLES);else if(W.isLine){let je=ee.linewidth;je===void 0&&(je=1),$.setLineWidth(je*ae()),W.isLineSegments?ct.setMode(b.LINES):W.isLineLoop?ct.setMode(b.LINE_LOOP):ct.setMode(b.LINE_STRIP)}else W.isPoints?ct.setMode(b.POINTS):W.isSprite&&ct.setMode(b.TRIANGLES);if(W.isBatchedMesh)ct.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)ct.renderInstances(Ut,Yt,W.count);else if(K.isInstancedBufferGeometry){let je=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Qr=Math.min(K.instanceCount,je);ct.renderInstances(Ut,Yt,Qr)}else ct.render(Ut,Yt)};function Be(E,V,K){E.transparent===!0&&E.side===Vt&&E.forceSinglePass===!1?(E.side=Jt,E.needsUpdate=!0,Di(E,V,K),E.side=br,E.needsUpdate=!0,Di(E,V,K),E.side=Vt):Di(E,V,K)}this.compile=function(E,V,K=null){K===null&&(K=E),_=we.get(K),_.init(),m.push(_),K.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),E!==K&&E.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights(v._useLegacyLights);let ee=new Set;return E.traverse(function(W){let Se=W.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){let He=Se[Le];Be(He,K,W),ee.add(He)}else Be(Se,K,W),ee.add(Se)}),m.pop(),_=null,ee},this.compileAsync=function(E,V,K=null){let ee=this.compile(E,V,K);return new Promise(W=>{function Se(){if(ee.forEach(function(Le){ie.get(Le).currentProgram.isReady()&&ee.delete(Le)}),ee.size===0){W(E);return}setTimeout(Se,10)}q.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let mt=null;function it(E){mt&&mt(E)}function St(){ze.stop()}function Dt(){ze.start()}let ze=new fh;ze.setAnimationLoop(it),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(E){mt=E,nt.setAnimationLoop(E),E===null?ze.stop():ze.start()},nt.addEventListener("sessionstart",St),nt.addEventListener("sessionend",Dt),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(V),V=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,V,R),_=we.get(E,m.length),_.init(),m.push(_),_e.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),O.setFromProjectionMatrix(_e),oe=this.localClippingEnabled,G=Ae.init(this.clippingPlanes,oe),g=fe.get(E,f.length),g.init(),f.push(g),ot(E,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Q,J),this.info.render.frame++,G===!0&&Ae.beginShadows();let K=_.state.shadowsArray;if(Oe.render(K,E,V),G===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),ue.render(g,E),_.setupLights(v._useLegacyLights),V.isArrayCamera){let ee=V.cameras;for(let W=0,Se=ee.length;W<Se;W++){let Le=ee[W];gr(g,E,Le,Le.viewport)}}else gr(g,E,V);R!==null&&(de.updateMultisampleRenderTarget(R),de.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,V),Ue.resetDefaultState(),U=-1,F=null,m.pop(),m.length>0?_=m[m.length-1]:_=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function ot(E,V,K,ee){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||O.intersectsSprite(E)){ee&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);let Se=ne.update(E),Le=E.material;Le.visible&&g.push(E,Se,Le,K,De.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||O.intersectsObject(E))){let Se=ne.update(E),Le=E.material;if(ee&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),De.copy(Se.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(Le)){let He=Se.groups;for(let Ve=0,rt=He.length;Ve<rt;Ve++){let et=He[Ve],Ke=Le[et.materialIndex];Ke&&Ke.visible&&g.push(E,Se,Ke,K,De.z,et)}}else Le.visible&&g.push(E,Se,Le,K,De.z,null)}}let W=E.children;for(let Se=0,Le=W.length;Se<Le;Se++)ot(W[Se],V,K,ee)}function gr(E,V,K,ee){let W=E.opaque,Se=E.transmissive,Le=E.transparent;_.setupLightsView(K),G===!0&&Ae.setGlobalState(v.clippingPlanes,K),Se.length>0&&os(W,Se,V,K),ee&&$.viewport(S.copy(ee)),W.length>0&&Br(W,V,K),Se.length>0&&Br(Se,V,K),Le.length>0&&Br(Le,V,K),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function os(E,V,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;let W=te.isWebGL2;he===null&&(he=new yi(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")?ba:ii,minFilter:Ea,samples:W?4:0})),v.getDrawingBufferSize(Re),W?he.setSize(Re.x,Re.y):he.setSize(Ds(Re.x),Ds(Re.y));let Se=v.getRenderTarget();v.setRenderTarget(he),v.getClearColor(j),se=v.getClearAlpha(),se<1&&v.setClearColor(16777215,.5),v.clear();let Le=v.toneMapping;v.toneMapping=ri,Br(E,K,ee),de.updateMultisampleRenderTarget(he),de.updateRenderTargetMipmap(he);let He=!1;for(let Ve=0,rt=V.length;Ve<rt;Ve++){let et=V[Ve],Ke=et.object,Ut=et.geometry,Et=et.material,Yt=et.group;if(Et.side===Vt&&Ke.layers.test(ee.layers)){let ur=Et.side;Et.side=Jt,Et.needsUpdate=!0,Ka(Ke,K,ee,Ut,Et,Yt),Et.side=ur,Et.needsUpdate=!0,He=!0}}He===!0&&(de.updateMultisampleRenderTarget(he),de.updateRenderTargetMipmap(he)),v.setRenderTarget(Se),v.setClearColor(j,se),v.toneMapping=Le}function Br(E,V,K){let ee=V.isScene===!0?V.overrideMaterial:null;for(let W=0,Se=E.length;W<Se;W++){let Le=E[W],He=Le.object,Ve=Le.geometry,rt=ee===null?Le.material:ee,et=Le.group;He.layers.test(K.layers)&&Ka(He,V,K,Ve,rt,et)}}function Ka(E,V,K,ee,W,Se){E.onBeforeRender(v,V,K,ee,W,Se),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(v,V,K,ee,E,Se),W.transparent===!0&&W.side===Vt&&W.forceSinglePass===!1?(W.side=Jt,W.needsUpdate=!0,v.renderBufferDirect(K,V,ee,W,E,Se),W.side=br,W.needsUpdate=!0,v.renderBufferDirect(K,V,ee,W,E,Se),W.side=Vt):v.renderBufferDirect(K,V,ee,W,E,Se),E.onAfterRender(v,V,K,ee,W,Se)}function Di(E,V,K){V.isScene!==!0&&(V=Ee);let ee=ie.get(E),W=_.state.lights,Se=_.state.shadowsArray,Le=W.state.version,He=me.getParameters(E,W.state,Se,V,K),Ve=me.getProgramCacheKey(He),rt=ee.programs;ee.environment=E.isMeshStandardMaterial?V.environment:null,ee.fog=V.fog,ee.envMap=(E.isMeshStandardMaterial?y:w).get(E.envMap||ee.environment),rt===void 0&&(E.addEventListener("dispose",ve),rt=new Map,ee.programs=rt);let et=rt.get(Ve);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Le)return _r(E,He),et}else He.uniforms=me.getUniforms(E),E.onBuild(K,He,v),E.onBeforeCompile(He,v),et=me.acquireProgram(He,Ve),rt.set(Ve,et),ee.uniforms=He.uniforms;let Ke=ee.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ke.clippingPlanes=Ae.uniform),_r(E,He),ee.needsLights=en(E),ee.lightsStateVersion=Le,ee.needsLights&&(Ke.ambientLightColor.value=W.state.ambient,Ke.lightProbe.value=W.state.probe,Ke.directionalLights.value=W.state.directional,Ke.directionalLightShadows.value=W.state.directionalShadow,Ke.spotLights.value=W.state.spot,Ke.spotLightShadows.value=W.state.spotShadow,Ke.rectAreaLights.value=W.state.rectArea,Ke.ltc_1.value=W.state.rectAreaLTC1,Ke.ltc_2.value=W.state.rectAreaLTC2,Ke.pointLights.value=W.state.point,Ke.pointLightShadows.value=W.state.pointShadow,Ke.hemisphereLights.value=W.state.hemi,Ke.directionalShadowMap.value=W.state.directionalShadowMap,Ke.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ke.spotShadowMap.value=W.state.spotShadowMap,Ke.spotLightMatrix.value=W.state.spotLightMatrix,Ke.spotLightMap.value=W.state.spotLightMap,Ke.pointShadowMap.value=W.state.pointShadowMap,Ke.pointShadowMatrix.value=W.state.pointShadowMatrix),ee.currentProgram=et,ee.uniformsList=null,et}function Qa(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=Vn.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function _r(E,V){let K=ie.get(E);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function ls(E,V,K,ee,W){V.isScene!==!0&&(V=Ee),de.resetTextureUnits();let Se=V.fog,Le=ee.isMeshStandardMaterial?V.environment:null,He=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vr,Ve=(ee.isMeshStandardMaterial?y:w).get(ee.envMap||Le),rt=ee.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ke=!!K.morphAttributes.position,Ut=!!K.morphAttributes.normal,Et=!!K.morphAttributes.color,Yt=ri;ee.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Yt=v.toneMapping);let ur=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ct=ur!==void 0?ur.length:0,je=ie.get(ee),Qr=_.state.lights;if(G===!0&&(oe===!0||E!==F)){let Nt=E===F&&ee.id===U;Ae.setState(ee,E,Nt)}let pi=!1;ee.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Qr.state.version||je.outputColorSpace!==He||W.isBatchedMesh&&je.batching===!1||!W.isBatchedMesh&&je.batching===!0||W.isInstancedMesh&&je.instancing===!1||!W.isInstancedMesh&&je.instancing===!0||W.isSkinnedMesh&&je.skinning===!1||!W.isSkinnedMesh&&je.skinning===!0||W.isInstancedMesh&&je.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&je.instancingColor===!1&&W.instanceColor!==null||je.envMap!==Ve||ee.fog===!0&&je.fog!==Se||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Ae.numPlanes||je.numIntersection!==Ae.numIntersection)||je.vertexAlphas!==rt||je.vertexTangents!==et||je.morphTargets!==Ke||je.morphNormals!==Ut||je.morphColors!==Et||je.toneMapping!==Yt||te.isWebGL2===!0&&je.morphTargetsCount!==ct)&&(pi=!0):(pi=!0,je.__version=ee.version);let sr=je.currentProgram;pi===!0&&(sr=Di(ee,V,W));let Ma=!1,Er=!1,$r=!1,zt=sr.getUniforms(),Ur=je.uniforms;if($.useProgram(sr.program)&&(Ma=!0,Er=!0,$r=!0),ee.id!==U&&(U=ee.id,Er=!0),Ma||F!==E){zt.setValue(b,"projectionMatrix",E.projectionMatrix),zt.setValue(b,"viewMatrix",E.matrixWorldInverse);let Nt=zt.map.cameraPosition;Nt!==void 0&&Nt.setValue(b,De.setFromMatrixPosition(E.matrixWorld)),te.logarithmicDepthBuffer&&zt.setValue(b,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&zt.setValue(b,"isOrthographic",E.isOrthographicCamera===!0),F!==E&&(F=E,Er=!0,$r=!0)}if(W.isSkinnedMesh){zt.setOptional(b,W,"bindMatrix"),zt.setOptional(b,W,"bindMatrixInverse");let Nt=W.skeleton;Nt&&(te.floatVertexTextures?(Nt.boneTexture===null&&Nt.computeBoneTexture(),zt.setValue(b,"boneTexture",Nt.boneTexture,de)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(zt.setOptional(b,W,"batchingTexture"),zt.setValue(b,"batchingTexture",W._matricesTexture,de));let zr=K.morphAttributes;if((zr.position!==void 0||zr.normal!==void 0||zr.color!==void 0&&te.isWebGL2===!0)&&lt.update(W,K,sr),(Er||je.receiveShadow!==W.receiveShadow)&&(je.receiveShadow=W.receiveShadow,zt.setValue(b,"receiveShadow",W.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Ur.envMap.value=Ve,Ur.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),Er&&(zt.setValue(b,"toneMappingExposure",v.toneMappingExposure),je.needsLights&&$a(Ur,$r),Se&&ee.fog===!0&&Ne.refreshFogUniforms(Ur,Se),Ne.refreshMaterialUniforms(Ur,ee,B,P,he),Vn.upload(b,Qa(je),Ur,de)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Vn.upload(b,Qa(je),Ur,de),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&zt.setValue(b,"center",W.center),zt.setValue(b,"modelViewMatrix",W.modelViewMatrix),zt.setValue(b,"normalMatrix",W.normalMatrix),zt.setValue(b,"modelMatrix",W.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Nt=ee.uniformsGroups;for(let ei=0,Sa=Nt.length;ei<Sa;ei++)if(te.isWebGL2){let tn=Nt[ei];Ze.update(tn,sr),Ze.bind(tn,sr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return sr}function $a(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function en(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,V,K){ie.get(E.texture).__webglTexture=V,ie.get(E.depthTexture).__webglTexture=K;let ee=ie.get(E);ee.__hasExternalTextures=!0,ee.__hasExternalTextures&&(ee.__autoAllocateDepthBuffer=K===void 0,ee.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,V){let K=ie.get(E);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,K=0){R=E,M=V,C=K;let ee=!0,W=null,Se=!1,Le=!1;if(E){let He=ie.get(E);He.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(b.FRAMEBUFFER,null),ee=!1):He.__webglFramebuffer===void 0?de.setupRenderTarget(E):He.__hasExternalTextures&&de.rebindTextures(E,ie.get(E.texture).__webglTexture,ie.get(E.depthTexture).__webglTexture);let Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Le=!0);let rt=ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(rt[V])?W=rt[V][K]:W=rt[V],Se=!0):te.isWebGL2&&E.samples>0&&de.useMultisampledRTT(E)===!1?W=ie.get(E).__webglMultisampledFramebuffer:Array.isArray(rt)?W=rt[K]:W=rt,S.copy(E.viewport),A.copy(E.scissor),z=E.scissorTest}else S.copy(Y).multiplyScalar(B).floor(),A.copy(D).multiplyScalar(B).floor(),z=H;if($.bindFramebuffer(b.FRAMEBUFFER,W)&&te.drawBuffers&&ee&&$.drawBuffers(E,W),$.viewport(S),$.scissor(A),$.setScissorTest(z),Se){let He=ie.get(E.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+V,He.__webglTexture,K)}else if(Le){let He=ie.get(E.texture),Ve=V||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,He.__webglTexture,K||0,Ve)}U=-1},this.readRenderTargetPixels=function(E,V,K,ee,W,Se,Le){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(He=He[Le]),He){$.bindFramebuffer(b.FRAMEBUFFER,He);try{let Ve=E.texture,rt=Ve.format,et=Ve.type;if(rt!==Tr&&Ie.convert(rt)!==b.getParameter(b.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ke=et===ba&&(q.has("EXT_color_buffer_half_float")||te.isWebGL2&&q.has("EXT_color_buffer_float"));if(et!==ii&&Ie.convert(et)!==b.getParameter(b.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===ni&&(te.isWebGL2||q.has("OES_texture_float")||q.has("WEBGL_color_buffer_float")))&&!Ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-ee&&K>=0&&K<=E.height-W&&b.readPixels(V,K,ee,W,Ie.convert(rt),Ie.convert(et),Se)}finally{let Ve=R!==null?ie.get(R).__webglFramebuffer:null;$.bindFramebuffer(b.FRAMEBUFFER,Ve)}}},this.copyFramebufferToTexture=function(E,V,K=0){let ee=Math.pow(2,-K),W=Math.floor(V.image.width*ee),Se=Math.floor(V.image.height*ee);de.setTexture2D(V,0),b.copyTexSubImage2D(b.TEXTURE_2D,K,0,0,E.x,E.y,W,Se),$.unbindTexture()},this.copyTextureToTexture=function(E,V,K,ee=0){let W=V.image.width,Se=V.image.height,Le=Ie.convert(K.format),He=Ie.convert(K.type);de.setTexture2D(K,0),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,K.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,K.unpackAlignment),V.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,ee,E.x,E.y,W,Se,Le,He,V.image.data):V.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,ee,E.x,E.y,V.mipmaps[0].width,V.mipmaps[0].height,Le,V.mipmaps[0].data):b.texSubImage2D(b.TEXTURE_2D,ee,E.x,E.y,Le,He,V.image),ee===0&&K.generateMipmaps&&b.generateMipmap(b.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(E,V,K,ee,W=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Se=E.max.x-E.min.x+1,Le=E.max.y-E.min.y+1,He=E.max.z-E.min.z+1,Ve=Ie.convert(ee.format),rt=Ie.convert(ee.type),et;if(ee.isData3DTexture)de.setTexture3D(ee,0),et=b.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)de.setTexture2DArray(ee,0),et=b.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,ee.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,ee.unpackAlignment);let Ke=b.getParameter(b.UNPACK_ROW_LENGTH),Ut=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Et=b.getParameter(b.UNPACK_SKIP_PIXELS),Yt=b.getParameter(b.UNPACK_SKIP_ROWS),ur=b.getParameter(b.UNPACK_SKIP_IMAGES),ct=K.isCompressedTexture?K.mipmaps[W]:K.image;b.pixelStorei(b.UNPACK_ROW_LENGTH,ct.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ct.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,E.min.x),b.pixelStorei(b.UNPACK_SKIP_ROWS,E.min.y),b.pixelStorei(b.UNPACK_SKIP_IMAGES,E.min.z),K.isDataTexture||K.isData3DTexture?b.texSubImage3D(et,W,V.x,V.y,V.z,Se,Le,He,Ve,rt,ct.data):K.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),b.compressedTexSubImage3D(et,W,V.x,V.y,V.z,Se,Le,He,Ve,ct.data)):b.texSubImage3D(et,W,V.x,V.y,V.z,Se,Le,He,Ve,rt,ct),b.pixelStorei(b.UNPACK_ROW_LENGTH,Ke),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Ut),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Et),b.pixelStorei(b.UNPACK_SKIP_ROWS,Yt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,ur),W===0&&ee.generateMipmaps&&b.generateMipmap(et),$.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?de.setTextureCube(E,0):E.isData3DTexture?de.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?de.setTexture2DArray(E,0):de.setTexture2D(E,0),$.unbindTexture()},this.resetState=function(){M=0,C=0,R=null,$.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Rs?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===dn?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Pt?xi:Dl}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===xi?Pt:Vr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},pg=class extends ho{};pg.prototype.isWebGL1Renderer=!0;var fg=class Ju{constructor(t,r=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(t),this.near=r,this.far=i}clone(){return new Ju(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kn=class extends ir{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},mg=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cs,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Gr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nr=new L,Gh=class Yu{constructor(t,r,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)nr.fromBufferAttribute(this,r),nr.applyMatrix4(t),this.setXYZ(r,nr.x,nr.y,nr.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)nr.fromBufferAttribute(this,r),nr.applyNormalMatrix(t),this.setXYZ(r,nr.x,nr.y,nr.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)nr.fromBufferAttribute(this,r),nr.transformDirection(t),this.setXYZ(r,nr.x,nr.y,nr.z);return this}setX(t,r){return this.normalized&&(r=vt(r,this.array)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=vt(r,this.array)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=vt(r,this.array)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=vt(r,this.array)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=Wr(r,this.array)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=Wr(r,this.array)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=Wr(r,this.array)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=Wr(r,this.array)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=vt(r,this.array),i=vt(i,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=vt(r,this.array),i=vt(i,this.array),a=vt(a,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,r,i,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=vt(r,this.array),i=vt(i,this.array),a=vt(a,this.array),n=vt(n,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return new Mr(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yu(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},uo=class extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ua,La=new L,ca=new L,da=new L,pa=new ce,Ia=new ce,Wh=new Mt,Gn=new L,Ua=new L,Wn=new L,Xh=new ce,co=new ce,jh=new ce,qh=class extends ir{constructor(e=new uo){if(super(),this.isSprite=!0,this.type="Sprite",ua===void 0){ua=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new mg(t,5);ua.setIndex([0,1,2,0,2,3]),ua.setAttribute("position",new Gh(r,3,0,!1)),ua.setAttribute("uv",new Gh(r,2,3,!1))}this.geometry=ua,this.material=e,this.center=new ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ca.setFromMatrixScale(this.matrixWorld),Wh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),da.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ca.multiplyScalar(-da.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let n=this.center;Xn(Gn.set(-.5,-.5,0),da,n,ca,i,a),Xn(Ua.set(.5,-.5,0),da,n,ca,i,a),Xn(Wn.set(.5,.5,0),da,n,ca,i,a),Xh.set(0,0),co.set(1,0),jh.set(1,1);let o=e.ray.intersectTriangle(Gn,Ua,Wn,!1,La);if(o===null&&(Xn(Ua.set(-.5,.5,0),da,n,ca,i,a),co.set(0,1),o=e.ray.intersectTriangle(Gn,Wn,Ua,!1,La),o===null))return;let s=e.ray.origin.distanceTo(La);s<e.near||s>e.far||t.push({distance:s,point:La.clone(),uv:Ca.getInterpolation(La,Gn,Ua,Wn,Xh,co,jh,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Xn(e,t,r,i,a,n){pa.subVectors(e,r).addScalar(.5).multiply(i),a!==void 0?(Ia.x=n*pa.x-a*pa.y,Ia.y=a*pa.x+n*pa.y):Ia.copy(pa),e.copy(t),e.x+=Ia.x,e.y+=Ia.y,e.applyMatrix4(Wh)}var Jh=class extends Mr{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fa=new Mt,Yh=new Mt,jn=[],Zh=new Mi,gg=new Mt,Da=new re,Na=new Ji,po=class extends re{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jh(new Float32Array(r*16),16),this.instanceColor=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,gg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,fa),Zh.copy(e.boundingBox).applyMatrix4(fa),this.boundingBox.union(Zh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,fa),Na.copy(e.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let r=this.matrixWorld,i=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(r),e.ray.intersectsSphere(Na)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,fa),Yh.multiplyMatrices(r,fa),Da.matrixWorld=Yh,Da.raycast(e,jn);for(let n=0,o=jn.length;n<o;n++){let s=jn[n];s.instanceId=a,s.object=this,t.push(s)}jn.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jh(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=class extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qh=new L,$h=new L,eu=new Mt,fo=new Jl,qn=new Ji,_g=class extends ir{constructor(e=new wt,t=new Kh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let i=1,a=t.count;i<a;i++)Qh.fromBufferAttribute(t,i-1),$h.fromBufferAttribute(t,i),r[i]=r[i-1],r[i]+=Qh.distanceTo($h);e.setAttribute("lineDistance",new We(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let r=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,n=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),qn.copy(r.boundingSphere),qn.applyMatrix4(i),qn.radius+=a,e.ray.intersectsSphere(qn)===!1)return;eu.copy(i).invert(),fo.copy(e.ray).applyMatrix4(eu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,l=new L,h=new L,u=new L,c=new L,d=this.isLineSegments?2:1,p=r.index,g=r.attributes.position;if(p!==null){let _=Math.max(0,n.start),f=Math.min(p.count,n.start+n.count);for(let m=_,v=f-1;m<v;m+=d){let x=p.getX(m),M=p.getX(m+1);if(l.fromBufferAttribute(g,x),h.fromBufferAttribute(g,M),fo.distanceSqToSegment(l,h,c,u)>s)continue;c.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(c);C<e.near||C>e.far||t.push({distance:C,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}else{let _=Math.max(0,n.start),f=Math.min(g.count,n.start+n.count);for(let m=_,v=f-1;m<v;m+=d){if(l.fromBufferAttribute(g,m),h.fromBufferAttribute(g,m+1),fo.distanceSqToSegment(l,h,c,u)>s)continue;c.applyMatrix4(this.matrixWorld);let x=e.ray.origin.distanceTo(c);x<e.near||x>e.far||t.push({distance:x,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}},Jn=class extends Ar{constructor(e,t,r,i,a,n,o,s,l){super(e,t,r,i,a,n,o,s,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let o=0,s=a-1,l;for(;o<=s;)if(i=Math.floor(o+(s-o)/2),l=r[i]-n,l<0)o=i+1;else if(l>0)s=i-1;else{s=i;break}if(i=s,r[i]===n)return i/(a-1);let h=r[i],u=r[i+1]-h,c=(n-h)/u;return(i+c)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),o=t||(a.isVector2?new ce:new L);return o.copy(n).sub(a).normalize(),o}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){let r=new L,i=[],a=[],n=[],o=new L,s=new Mt;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new L)}a[0]=new L,n[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),c=Math.abs(i[0].z);h<=l&&(l=h,r.set(1,0,0)),u<=l&&(l=u,r.set(0,1,0)),c<=l&&r.set(0,0,1),o.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],o),n[0].crossVectors(i[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Xt(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(s.makeRotationAxis(o,p))}n[d].crossVectors(i[d],a[d])}if(t===!0){let d=Math.acos(Xt(a[0].dot(a[e]),-1,1));d/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(s.makeRotationAxis(i[p],d*p)),n[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mo=class extends Nr{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=o,this.aRotation=s}getPoint(e,t){let r=t||new ce,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let o=this.aStartAngle+e*a,s=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=s-this.aX,d=l-this.aY;s=c*h-d*u+this.aX,l=c*u+d*h+this.aY}return r.set(s,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vg=class extends mo{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function go(){let e=0,t=0,r=0,i=0;function a(n,o,s,l){e=n,t=s,r=-3*n+3*o-2*s-l,i=2*n-2*o+s+l}return{initCatmullRom:function(n,o,s,l,h){a(o,s,h*(s-n),h*(l-o))},initNonuniformCatmullRom:function(n,o,s,l,h,u,c){let d=(o-n)/h-(s-n)/(h+u)+(s-o)/u,p=(s-o)/u-(l-o)/(u+c)+(l-s)/c;d*=u,p*=u,a(o,s,d,p)},calc:function(n){let o=n*n,s=o*n;return e+t*n+r*o+i*s}}}var Yn=new L,_o=new go,vo=new go,xo=new go,Oa=class extends Nr{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new L){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,o=Math.floor(n),s=n-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:s===0&&o===a-1&&(o=a-2,s=1);let l,h;this.closed||o>0?l=i[(o-1)%a]:(Yn.subVectors(i[0],i[1]).add(i[0]),l=Yn);let u=i[o%a],c=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(Yn.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=Yn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),_o.initNonuniformCatmullRom(l.x,u.x,c.x,h.x,p,g,_),vo.initNonuniformCatmullRom(l.y,u.y,c.y,h.y,p,g,_),xo.initNonuniformCatmullRom(l.z,u.z,c.z,h.z,p,g,_)}else this.curveType==="catmullrom"&&(_o.initCatmullRom(l.x,u.x,c.x,h.x,this.tension),vo.initCatmullRom(l.y,u.y,c.y,h.y,this.tension),xo.initCatmullRom(l.z,u.z,c.z,h.z,this.tension));return r.set(_o.calc(s),vo.calc(s),xo.calc(s)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tu(e,t,r,i,a){let n=(i-t)*.5,o=(a-r)*.5,s=e*e,l=e*s;return(2*r-2*i+n+o)*l+(-3*r+3*i-2*n-o)*s+n*e+r}function xg(e,t){let r=1-e;return r*r*t}function yg(e,t){return 2*(1-e)*e*t}function Mg(e,t){return e*e*t}function Fa(e,t,r,i){return xg(e,t)+yg(e,r)+Mg(e,i)}function Sg(e,t){let r=1-e;return r*r*r*t}function Eg(e,t){let r=1-e;return 3*r*r*e*t}function bg(e,t){return 3*(1-e)*e*e*t}function wg(e,t){return e*e*e*t}function Ba(e,t,r,i,a){return Sg(e,t)+Eg(e,r)+bg(e,i)+wg(e,a)}var ru=class extends Nr{constructor(e=new ce,t=new ce,r=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new ce){let r=t,i=this.v0,a=this.v1,n=this.v2,o=this.v3;return r.set(Ba(e,i.x,a.x,n.x,o.x),Ba(e,i.y,a.y,n.y,o.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tg=class extends Nr{constructor(e=new L,t=new L,r=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new L){let r=t,i=this.v0,a=this.v1,n=this.v2,o=this.v3;return r.set(Ba(e,i.x,a.x,n.x,o.x),Ba(e,i.y,a.y,n.y,o.y),Ba(e,i.z,a.z,n.z,o.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},iu=class extends Nr{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ag=class extends Nr{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends Nr{constructor(e=new ce,t=new ce,r=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new ce){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(Fa(e,i.x,a.x,n.x),Fa(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends Nr{constructor(e=new L,t=new L,r=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new L){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(Fa(e,i.x,a.x,n.x),Fa(e,i.y,a.y,n.y),Fa(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends Nr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),o=a-n,s=i[n===0?n:n-1],l=i[n],h=i[n>i.length-2?i.length-1:n+1],u=i[n>i.length-3?i.length-1:n+2];return r.set(tu(o,s.x,l.x,h.x,u.x),tu(o,s.y,l.y,h.y,u.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},Zn=Object.freeze({__proto__:null,ArcCurve:vg,CatmullRomCurve3:Oa,CubicBezierCurve:ru,CubicBezierCurve3:Tg,EllipseCurve:mo,LineCurve:iu,LineCurve3:Ag,QuadraticBezierCurve:au,QuadraticBezierCurve3:nu,SplineCurve:su}),Rg=class extends Nr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zn[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=r){let n=i[a]-r,o=this.curves[a],s=o.getLength(),l=s===0?0:1-n/s;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,a=this.curves;i<a.length;i++){let n=a[i],o=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,s=n.getPoints(o);for(let l=0;l<s.length;l++){let h=s[l];r&&r.equals(h)||(t.push(h),r=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new Zn[i.type]().fromJSON(i))}return this}},yo=class extends Rg{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new iu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let a=new au(this.currentPoint.clone(),new ce(e,t),new ce(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,a,n){let o=new ru(this.currentPoint.clone(),new ce(e,t),new ce(r,i),new ce(a,n));return this.curves.push(o),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new su(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,a,n){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,r,i,a,n),this}absarc(e,t,r,i,a,n){return this.absellipse(e,t,r,r,i,a,n),this}ellipse(e,t,r,i,a,n,o,s){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,r,i,a,n,o,s),this}absellipse(e,t,r,i,a,n,o,s){let l=new mo(e,t,r,i,a,n,o,s);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mo=class Zu extends wt{constructor(t=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],r=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:i,phiLength:a},r=Math.floor(r),a=Xt(a,0,Math.PI*2);let n=[],o=[],s=[],l=[],h=[],u=1/r,c=new L,d=new ce,p=new L,g=new L,_=new L,f=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:f=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-f,p.z=m*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:f=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let v=0;v<=r;v++){let x=i+v*u*a,M=Math.sin(x),C=Math.cos(x);for(let R=0;R<=t.length-1;R++){c.x=t[R].x*M,c.y=t[R].y,c.z=t[R].x*C,o.push(c.x,c.y,c.z),d.x=v/r,d.y=R/(t.length-1),s.push(d.x,d.y);let U=l[3*R+0]*M,F=l[3*R+1],S=l[3*R+0]*C;h.push(U,F,S)}}for(let v=0;v<r;v++)for(let x=0;x<t.length-1;x++){let M=x+v*t.length,C=M,R=M+t.length,U=M+t.length+1,F=M+1;n.push(C,R,F),n.push(U,F,R)}this.setIndex(n),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(s,2)),this.setAttribute("normal",new We(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zu(t.points,t.segments,t.phiStart,t.phiLength)}},Cg=class Ku extends Mo{constructor(t=1,r=1,i=4,a=8){let n=new yo;n.absarc(0,-r/2,t,Math.PI*1.5,0),n.absarc(0,r/2,t,0,Math.PI*.5),super(n.getPoints(i),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:r,capSegments:i,radialSegments:a}}static fromJSON(t){return new Ku(t.radius,t.length,t.capSegments,t.radialSegments)}},Pg=class Qu extends wt{constructor(t=1,r=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:r,thetaStart:i,thetaLength:a},r=Math.max(3,r);let n=[],o=[],s=[],l=[],h=new L,u=new ce;o.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let c=0,d=3;c<=r;c++,d+=3){let p=i+c/r*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),o.push(h.x,h.y,h.z),s.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let c=1;c<=r;c++)n.push(c,c+1,0);this.setIndex(n),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(s,3)),this.setAttribute("uv",new We(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qu(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tt=class $u extends wt{constructor(t=1,r=1,i=1,a=32,n=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:o,thetaStart:s,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let u=[],c=[],d=[],p=[],g=0,_=[],f=i/2,m=0;v(),o===!1&&(t>0&&x(!0),r>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(p,2));function v(){let M=new L,C=new L,R=0,U=(r-t)/i;for(let F=0;F<=n;F++){let S=[],A=F/n,z=A*(r-t)+t;for(let j=0;j<=a;j++){let se=j/a,I=se*l+s,P=Math.sin(I),B=Math.cos(I);C.x=z*P,C.y=-A*i+f,C.z=z*B,c.push(C.x,C.y,C.z),M.set(P,U,B).normalize(),d.push(M.x,M.y,M.z),p.push(se,1-A),S.push(g++)}_.push(S)}for(let F=0;F<a;F++)for(let S=0;S<n;S++){let A=_[S][F],z=_[S+1][F],j=_[S+1][F+1],se=_[S][F+1];u.push(A,z,se),u.push(z,j,se),R+=6}h.addGroup(m,R,0),m+=R}function x(M){let C=g,R=new ce,U=new L,F=0,S=M===!0?t:r,A=M===!0?1:-1;for(let j=1;j<=a;j++)c.push(0,f*A,0),d.push(0,A,0),p.push(.5,.5),g++;let z=g;for(let j=0;j<=a;j++){let se=j/a*l+s,I=Math.cos(se),P=Math.sin(se);U.x=S*P,U.y=f*A,U.z=S*I,c.push(U.x,U.y,U.z),d.push(0,A,0),R.x=I*.5+.5,R.y=P*.5*A+.5,p.push(R.x,R.y),g++}for(let j=0;j<a;j++){let se=C+j,I=z+j;M===!0?u.push(I,I+1,se):u.push(I+1,I,se),F+=3}h.addGroup(m,F,M===!0?1:2),m+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $u(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},So=class ec extends Tt{constructor(t=1,r=1,i=32,a=1,n=!1,o=0,s=Math.PI*2){super(0,t,r,i,a,n,o,s),this.type="ConeGeometry",this.parameters={radius:t,height:r,radialSegments:i,heightSegments:a,openEnded:n,thetaStart:o,thetaLength:s}}static fromJSON(t){return new ec(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class extends yo{constructor(e){super(e),this.uuid=Gr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new yo().fromJSON(i))}return this}},Lg={triangulate:function(e,t,r=2){let i=t&&t.length,a=i?t[0]*r:e.length,n=ou(e,0,a,r,!0),o=[];if(!n||n.next===n.prev)return o;let s,l,h,u,c,d,p;if(i&&(n=Og(e,t,n,r)),e.length>80*r){s=h=e[0],l=u=e[1];for(let g=r;g<a;g+=r)c=e[g],d=e[g+1],c<s&&(s=c),d<l&&(l=d),c>h&&(h=c),d>u&&(u=d);p=Math.max(h-s,u-l),p=p!==0?32767/p:0}return za(n,o,r,s,l,p,0),o}};function ou(e,t,r,i,a){let n,o;if(a===qg(e,t,r,i)>0)for(n=t;n<r;n+=i)o=uu(n,e[n],e[n+1],o);else for(n=r-i;n>=t;n-=i)o=uu(n,e[n],e[n+1],o);return o&&Kn(o,o.next)&&(Va(o),o=o.next),o}function Li(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(Kn(r,r.next)||At(r.prev,r,r.next)===0)){if(Va(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function za(e,t,r,i,a,n,o){if(!e)return;!o&&n&&Vg(e,i,a,n);let s=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?Ug(e,i,a,n):Ig(e)){t.push(l.i/r|0),t.push(e.i/r|0),t.push(h.i/r|0),Va(e),e=h.next,s=h.next;continue}if(e=h,e===s){o?o===1?(e=Dg(Li(e),t,r),za(e,t,r,i,a,n,2)):o===2&&Ng(e,t,r,i,a,n):za(Li(e),t,r,i,a,n,1);break}}}function Ig(e){let t=e.prev,r=e,i=e.next;if(At(t,r,i)>=0)return!1;let a=t.x,n=r.x,o=i.x,s=t.y,l=r.y,h=i.y,u=a<n?a<o?a:o:n<o?n:o,c=s<l?s<h?s:h:l<h?l:h,d=a>n?a>o?a:o:n>o?n:o,p=s>l?s>h?s:h:l>h?l:h,g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=c&&g.y<=p&&ga(a,s,n,l,o,h,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ug(e,t,r,i){let a=e.prev,n=e,o=e.next;if(At(a,n,o)>=0)return!1;let s=a.x,l=n.x,h=o.x,u=a.y,c=n.y,d=o.y,p=s<l?s<h?s:h:l<h?l:h,g=u<c?u<d?u:d:c<d?c:d,_=s>l?s>h?s:h:l>h?l:h,f=u>c?u>d?u:d:c>d?c:d,m=Eo(p,g,t,r,i),v=Eo(_,f,t,r,i),x=e.prevZ,M=e.nextZ;for(;x&&x.z>=m&&M&&M.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==a&&x!==o&&ga(s,u,l,c,h,d,x.x,x.y)&&At(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=_&&M.y>=g&&M.y<=f&&M!==a&&M!==o&&ga(s,u,l,c,h,d,M.x,M.y)&&At(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==a&&x!==o&&ga(s,u,l,c,h,d,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=f&&M!==a&&M!==o&&ga(s,u,l,c,h,d,M.x,M.y)&&At(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Dg(e,t,r){let i=e;do{let a=i.prev,n=i.next.next;!Kn(a,n)&&lu(a,i,i.next,n)&&Ha(a,n)&&Ha(n,a)&&(t.push(a.i/r|0),t.push(i.i/r|0),t.push(n.i/r|0),Va(i),Va(i.next),i=e=n),i=i.next}while(i!==e);return Li(i)}function Ng(e,t,r,i,a,n){let o=e;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&Wg(o,s)){let l=hu(o,s);o=Li(o,o.next),l=Li(l,l.next),za(o,t,r,i,a,n,0),za(l,t,r,i,a,n,0);return}s=s.next}o=o.next}while(o!==e)}function Og(e,t,r,i){let a=[],n,o,s,l,h;for(n=0,o=t.length;n<o;n++)s=t[n]*i,l=n<o-1?t[n+1]*i:e.length,h=ou(e,s,l,i,!1),h===h.next&&(h.steiner=!0),a.push(Gg(h));for(a.sort(Fg),n=0;n<a.length;n++)r=Bg(a[n],r);return r}function Fg(e,t){return e.x-t.x}function Bg(e,t){let r=zg(e,t);if(!r)return t;let i=hu(r,e);return Li(i,i.next),Li(r,r.next)}function zg(e,t){let r=t,i=-1/0,a,n=e.x,o=e.y;do{if(o<=r.y&&o>=r.next.y&&r.next.y!==r.y){let d=r.x+(o-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(d<=n&&d>i&&(i=d,a=r.x<r.next.x?r:r.next,d===n))return a}r=r.next}while(r!==t);if(!a)return null;let s=a,l=a.x,h=a.y,u=1/0,c;r=a;do n>=r.x&&r.x>=l&&n!==r.x&&ga(o<h?n:i,o,l,h,o<h?i:n,o,r.x,r.y)&&(c=Math.abs(o-r.y)/(n-r.x),Ha(r,e)&&(c<u||c===u&&(r.x>a.x||r.x===a.x&&Hg(a,r)))&&(a=r,u=c)),r=r.next;while(r!==s);return a}function Hg(e,t){return At(e.prev,e,t.prev)<0&&At(t.next,e,e.next)<0}function Vg(e,t,r,i){let a=e;do a.z===0&&(a.z=Eo(a.x,a.y,t,r,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,kg(a)}function kg(e){let t,r,i,a,n,o,s,l,h=1;do{for(r=e,e=null,n=null,o=0;r;){for(o++,i=r,s=0,t=0;t<h&&(s++,i=i.nextZ,!!i);t++);for(l=h;s>0||l>0&&i;)s!==0&&(l===0||!i||r.z<=i.z)?(a=r,r=r.nextZ,s--):(a=i,i=i.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=i}n.nextZ=null,h*=2}while(o>1);return e}function Eo(e,t,r,i,a){return e=(e-r)*a|0,t=(t-i)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Gg(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function ga(e,t,r,i,a,n,o,s){return(a-o)*(t-s)>=(e-o)*(n-s)&&(e-o)*(i-s)>=(r-o)*(t-s)&&(r-o)*(n-s)>=(a-o)*(i-s)}function Wg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Xg(e,t)&&(Ha(e,t)&&Ha(t,e)&&jg(e,t)&&(At(e.prev,e,t.prev)||At(e,t.prev,t))||Kn(e,t)&&At(e.prev,e,e.next)>0&&At(t.prev,t,t.next)>0)}function At(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function Kn(e,t){return e.x===t.x&&e.y===t.y}function lu(e,t,r,i){let a=$n(At(e,t,r)),n=$n(At(e,t,i)),o=$n(At(r,i,e)),s=$n(At(r,i,t));return!!(a!==n&&o!==s||a===0&&Qn(e,r,t)||n===0&&Qn(e,i,t)||o===0&&Qn(r,e,i)||s===0&&Qn(r,t,i))}function Qn(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function $n(e){return e>0?1:e<0?-1:0}function Xg(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&lu(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function Ha(e,t){return At(e.prev,e,e.next)<0?At(e,t,e.next)>=0&&At(e,e.prev,t)>=0:At(e,t,e.prev)<0||At(e,e.next,t)<0}function jg(e,t){let r=e,i=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do r.y>n!=r.next.y>n&&r.next.y!==r.y&&a<(r.next.x-r.x)*(n-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function hu(e,t){let r=new bo(e.i,e.x,e.y),i=new bo(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,r.next=a,a.prev=r,i.next=r,r.prev=i,n.next=i,i.prev=n,i}function uu(e,t,r,i){let a=new bo(e,t,r);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Va(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function bo(e,t,r){this.i=e,this.x=t,this.y=r,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qg(e,t,r,i){let a=0;for(let n=t,o=r-i;n<r;n+=i)a+=(e[o]-e[n])*(e[n+1]+e[o+1]),o=n;return a}var _a=class tc{static area(t){let r=t.length,i=0;for(let a=r-1,n=0;n<r;a=n++)i+=t[a].x*t[n].y-t[n].x*t[a].y;return i*.5}static isClockWise(t){return tc.area(t)<0}static triangulateShape(t,r){let i=[],a=[],n=[];cu(t),du(i,t);let o=t.length;r.forEach(cu);for(let l=0;l<r.length;l++)a.push(o),o+=r[l].length,du(i,r[l]);let s=Lg.triangulate(i,a);for(let l=0;l<s.length;l+=3)n.push(s.slice(l,l+3));return n}};function cu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function du(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var wo=class rc extends wt{constructor(t=new ma([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,a=[],n=[];for(let s=0,l=t.length;s<l;s++){let h=t[s];o(h)}this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(n,2)),this.computeVertexNormals();function o(s){let l=[],h=r.curveSegments!==void 0?r.curveSegments:12,u=r.steps!==void 0?r.steps:1,c=r.depth!==void 0?r.depth:1,d=r.bevelEnabled!==void 0?r.bevelEnabled:!0,p=r.bevelThickness!==void 0?r.bevelThickness:.2,g=r.bevelSize!==void 0?r.bevelSize:p-.1,_=r.bevelOffset!==void 0?r.bevelOffset:0,f=r.bevelSegments!==void 0?r.bevelSegments:3,m=r.extrudePath,v=r.UVGenerator!==void 0?r.UVGenerator:Jg,x,M=!1,C,R,U,F;m&&(x=m.getSpacedPoints(u),M=!0,d=!1,C=m.computeFrenetFrames(u,!1),R=new L,U=new L,F=new L),d||(f=0,p=0,g=0,_=0);let S=s.extractPoints(h),A=S.shape,z=S.holes;if(!_a.isClockWise(A)){A=A.reverse();for(let b=0,Z=z.length;b<Z;b++){let q=z[b];_a.isClockWise(q)&&(z[b]=q.reverse())}}let j=_a.triangulateShape(A,z),se=A;for(let b=0,Z=z.length;b<Z;b++){let q=z[b];A=A.concat(q)}function I(b,Z,q){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),b.clone().addScaledVector(Z,q)}let P=A.length,B=j.length;function Q(b,Z,q){let te,$,pe,ie=b.x-Z.x,de=b.y-Z.y,w=q.x-b.x,y=q.y-b.y,k=ie*ie+de*de,ge=ie*y-de*w;if(Math.abs(ge)>Number.EPSILON){let ne=Math.sqrt(k),me=Math.sqrt(w*w+y*y),Ne=Z.x-de/ne,fe=Z.y+ie/ne,we=q.x-y/me,Ae=q.y+w/me,Oe=((we-Ne)*y-(Ae-fe)*w)/(ie*y-de*w);te=Ne+ie*Oe-b.x,$=fe+de*Oe-b.y;let ue=te*te+$*$;if(ue<=2)return new ce(te,$);pe=Math.sqrt(ue/2)}else{let ne=!1;ie>Number.EPSILON?w>Number.EPSILON&&(ne=!0):ie<-Number.EPSILON?w<-Number.EPSILON&&(ne=!0):Math.sign(de)===Math.sign(y)&&(ne=!0),ne?(te=-de,$=ie,pe=Math.sqrt(k)):(te=ie,$=de,pe=Math.sqrt(k/2))}return new ce(te/pe,$/pe)}let J=[];for(let b=0,Z=se.length,q=Z-1,te=b+1;b<Z;b++,q++,te++)q===Z&&(q=0),te===Z&&(te=0),J[b]=Q(se[b],se[q],se[te]);let Y=[],D,H=J.concat();for(let b=0,Z=z.length;b<Z;b++){let q=z[b];D=[];for(let te=0,$=q.length,pe=$-1,ie=te+1;te<$;te++,pe++,ie++)pe===$&&(pe=0),ie===$&&(ie=0),D[te]=Q(q[te],q[pe],q[ie]);Y.push(D),H=H.concat(D)}for(let b=0;b<f;b++){let Z=b/f,q=p*Math.cos(Z*Math.PI/2),te=g*Math.sin(Z*Math.PI/2)+_;for(let $=0,pe=se.length;$<pe;$++){let ie=I(se[$],J[$],te);_e(ie.x,ie.y,-q)}for(let $=0,pe=z.length;$<pe;$++){let ie=z[$];D=Y[$];for(let de=0,w=ie.length;de<w;de++){let y=I(ie[de],D[de],te);_e(y.x,y.y,-q)}}}let O=g+_;for(let b=0;b<P;b++){let Z=d?I(A[b],H[b],O):A[b];M?(U.copy(C.normals[0]).multiplyScalar(Z.x),R.copy(C.binormals[0]).multiplyScalar(Z.y),F.copy(x[0]).add(U).add(R),_e(F.x,F.y,F.z)):_e(Z.x,Z.y,0)}for(let b=1;b<=u;b++)for(let Z=0;Z<P;Z++){let q=d?I(A[Z],H[Z],O):A[Z];M?(U.copy(C.normals[b]).multiplyScalar(q.x),R.copy(C.binormals[b]).multiplyScalar(q.y),F.copy(x[b]).add(U).add(R),_e(F.x,F.y,F.z)):_e(q.x,q.y,c/u*b)}for(let b=f-1;b>=0;b--){let Z=b/f,q=p*Math.cos(Z*Math.PI/2),te=g*Math.sin(Z*Math.PI/2)+_;for(let $=0,pe=se.length;$<pe;$++){let ie=I(se[$],J[$],te);_e(ie.x,ie.y,c+q)}for(let $=0,pe=z.length;$<pe;$++){let ie=z[$];D=Y[$];for(let de=0,w=ie.length;de<w;de++){let y=I(ie[de],D[de],te);M?_e(y.x,y.y+x[u-1].y,x[u-1].x+q):_e(y.x,y.y,c+q)}}}G(),oe();function G(){let b=a.length/3;if(d){let Z=0,q=P*Z;for(let te=0;te<B;te++){let $=j[te];Re($[2]+q,$[1]+q,$[0]+q)}Z=u+f*2,q=P*Z;for(let te=0;te<B;te++){let $=j[te];Re($[0]+q,$[1]+q,$[2]+q)}}else{for(let Z=0;Z<B;Z++){let q=j[Z];Re(q[2],q[1],q[0])}for(let Z=0;Z<B;Z++){let q=j[Z];Re(q[0]+P*u,q[1]+P*u,q[2]+P*u)}}i.addGroup(b,a.length/3-b,0)}function oe(){let b=a.length/3,Z=0;he(se,Z),Z+=se.length;for(let q=0,te=z.length;q<te;q++){let $=z[q];he($,Z),Z+=$.length}i.addGroup(b,a.length/3-b,1)}function he(b,Z){let q=b.length;for(;--q>=0;){let te=q,$=q-1;$<0&&($=b.length-1);for(let pe=0,ie=u+f*2;pe<ie;pe++){let de=P*pe,w=P*(pe+1),y=Z+te+de,k=Z+$+de,ge=Z+$+w,ne=Z+te+w;De(y,k,ge,ne)}}}function _e(b,Z,q){l.push(b),l.push(Z),l.push(q)}function Re(b,Z,q){Ee(b),Ee(Z),Ee(q);let te=a.length/3,$=v.generateTopUV(i,a,te-3,te-2,te-1);ae($[0]),ae($[1]),ae($[2])}function De(b,Z,q,te){Ee(b),Ee(Z),Ee(te),Ee(Z),Ee(q),Ee(te);let $=a.length/3,pe=v.generateSideWallUV(i,a,$-6,$-3,$-2,$-1);ae(pe[0]),ae(pe[1]),ae(pe[3]),ae(pe[1]),ae(pe[2]),ae(pe[3])}function Ee(b){a.push(l[b*3+0]),a.push(l[b*3+1]),a.push(l[b*3+2])}function ae(b){n.push(b.x),n.push(b.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return Yg(r,i,t)}static fromJSON(t,r){let i=[];for(let n=0,o=t.shapes.length;n<o;n++){let s=r[t.shapes[n]];i.push(s)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Zn[a.type]().fromJSON(a)),new rc(i,t.options)}},Jg={generateTopUV:function(e,t,r,i,a){let n=t[r*3],o=t[r*3+1],s=t[i*3],l=t[i*3+1],h=t[a*3],u=t[a*3+1];return[new ce(n,o),new ce(s,l),new ce(h,u)]},generateSideWallUV:function(e,t,r,i,a,n){let o=t[r*3],s=t[r*3+1],l=t[r*3+2],h=t[i*3],u=t[i*3+1],c=t[i*3+2],d=t[a*3],p=t[a*3+1],g=t[a*3+2],_=t[n*3],f=t[n*3+1],m=t[n*3+2];return Math.abs(s-u)<Math.abs(o-h)?[new ce(o,1-l),new ce(h,1-c),new ce(d,1-g),new ce(_,1-m)]:[new ce(s,1-l),new ce(u,1-c),new ce(p,1-g),new ce(f,1-m)]}};function Yg(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,a=e.length;i<a;i++){let n=e[i];r.shapes.push(n.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var Zg=class ic extends wt{constructor(t=new ma([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),r=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:r};let i=[],a=[],n=[],o=[],s=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(s,l,u),s+=l,l=0;this.setIndex(i),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(n,3)),this.setAttribute("uv",new We(o,2));function h(u){let c=a.length/3,d=u.extractPoints(r),p=d.shape,g=d.holes;_a.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let v=g[f];_a.isClockWise(v)===!0&&(g[f]=v.reverse())}let _=_a.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let v=g[f];p=p.concat(v)}for(let f=0,m=p.length;f<m;f++){let v=p[f];a.push(v.x,v.y,0),n.push(0,0,1),o.push(v.x,v.y)}for(let f=0,m=_.length;f<m;f++){let v=_[f],x=v[0]+c,M=v[1]+c,C=v[2]+c;i.push(x,M,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes;return Kg(r,t)}static fromJSON(t,r){let i=[];for(let a=0,n=t.shapes.length;a<n;a++){let o=r[t.shapes[a]];i.push(o)}return new ic(i,t.curveSegments)}};function Kg(e,t){if(t.shapes=[],Array.isArray(e))for(let r=0,i=e.length;r<i;r++){let a=e[r];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var ci=class ac extends wt{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:o,thetaLength:s},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(o+s,Math.PI),h=0,u=[],c=new L,d=new L,p=[],g=[],_=[],f=[];for(let m=0;m<=i;m++){let v=[],x=m/i,M=0;m===0&&o===0?M=.5/r:m===i&&l===Math.PI&&(M=-.5/r);for(let C=0;C<=r;C++){let R=C/r;c.x=-t*Math.cos(a+R*n)*Math.sin(o+x*s),c.y=t*Math.cos(o+x*s),c.z=t*Math.sin(a+R*n)*Math.sin(o+x*s),g.push(c.x,c.y,c.z),d.copy(c).normalize(),_.push(d.x,d.y,d.z),f.push(R+M,1-x),v.push(h++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<r;v++){let x=u[m][v+1],M=u[m][v],C=u[m+1][v],R=u[m+1][v+1];(m!==0||o>0)&&p.push(x,M,R),(m!==i-1||l<Math.PI)&&p.push(M,C,R)}this.setIndex(p),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ka=class nc extends wt{constructor(t=1,r=.4,i=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:i,tubularSegments:a,arc:n},i=Math.floor(i),a=Math.floor(a);let o=[],s=[],l=[],h=[],u=new L,c=new L,d=new L;for(let p=0;p<=i;p++)for(let g=0;g<=a;g++){let _=g/a*n,f=p/i*Math.PI*2;c.x=(t+r*Math.cos(f))*Math.cos(_),c.y=(t+r*Math.cos(f))*Math.sin(_),c.z=r*Math.sin(f),s.push(c.x,c.y,c.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(c,u).normalize(),l.push(d.x,d.y,d.z),h.push(g/a),h.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=a;g++){let _=(a+1)*p+g-1,f=(a+1)*(p-1)+g-1,m=(a+1)*(p-1)+g,v=(a+1)*p+g;o.push(_,f,v),o.push(f,m,v)}this.setIndex(o),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},pu=class sc extends wt{constructor(t=new nu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),r=64,i=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:r,radius:i,radialSegments:a,closed:n};let o=t.computeFrenetFrames(r,n);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let s=new L,l=new L,h=new ce,u=new L,c=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(p,2));function _(){for(let x=0;x<r;x++)f(x);f(n===!1?r:0),v(),m()}function f(x){u=t.getPointAt(x/r,u);let M=o.normals[x],C=o.binormals[x];for(let R=0;R<=a;R++){let U=R/a*Math.PI*2,F=Math.sin(U),S=-Math.cos(U);l.x=S*M.x+F*C.x,l.y=S*M.y+F*C.y,l.z=S*M.z+F*C.z,l.normalize(),d.push(l.x,l.y,l.z),s.x=u.x+i*l.x,s.y=u.y+i*l.y,s.z=u.z+i*l.z,c.push(s.x,s.y,s.z)}}function m(){for(let x=1;x<=r;x++)for(let M=1;M<=a;M++){let C=(a+1)*(x-1)+(M-1),R=(a+1)*x+(M-1),U=(a+1)*x+M,F=(a+1)*(x-1)+M;g.push(C,R,F),g.push(R,U,F)}}function v(){for(let x=0;x<=r;x++)for(let M=0;M<=a;M++)h.x=x/r,h.y=M/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new sc(new Zn[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},$e=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bt=class extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function es(e,t,r){return!e||!r&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Qg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ts=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let o=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===o)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(r=2,a=o);for(let s=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===s)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let o=r+n>>>1;e<t[o]?n=o:r=o+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$g=class extends ts{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,o=i[a],s=i[n];if(o===void 0)switch(this.getSettings_().endingStart){case Il:a=e,o=2*t-r;break;case Ul:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=r}if(s===void 0)switch(this.getSettings_().endingEnd){case Il:n=e,s=2*r-t;break;case Ul:n=1,s=r+i[1]-i[0];break;default:n=e-1,s=t}let l=(r-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(s-r),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=this._offsetPrev,u=this._offsetNext,c=this._weightPrev,d=this._weightNext,p=(r-t)/(i-t),g=p*p,_=g*p,f=-c*_+2*c*g-c*p,m=(1+c)*_+(-1.5-2*c)*g+(-.5+c)*p+1,v=(-1-d)*_+(1.5+d)*g+.5*p,x=d*_-d*g;for(let M=0;M!==o;++M)a[M]=f*n[h+M]+m*n[l+M]+v*n[s+M]+x*n[u+M];return a}},e_=class extends ts{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,h=(r-t)/(i-t),u=1-h;for(let c=0;c!==o;++c)a[c]=n[l+c]*u+n[s+c]*h;return a}},t_=class extends ts{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Zr=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=es(t,this.TimeBufferType),this.values=es(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:es(e.times,Array),values:es(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new t_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new e_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $g(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case un:t=this.InterpolantFactoryMethodDiscrete;break;case cn:t=this.InterpolantFactoryMethodLinear;break;case As:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return un;case this.InterpolantFactoryMethodLinear:return cn;case this.InterpolantFactoryMethodSmooth:return As}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let o=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*o,n*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let o=0;o!==a;o++){let s=r[o];if(typeof s=="number"&&isNaN(s)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,s),e=!1;break}if(n!==null&&n>s){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,s,n),e=!1;break}n=s}if(i!==void 0&&Qg(i))for(let o=0,s=i.length;o!==s;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===As,a=e.length-1,n=1;for(let o=1;o<a;++o){let s=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)s=!0;else{let u=o*r,c=u-r,d=u+r;for(let p=0;p!==r;++p){let g=t[u+p];if(g!==t[c+p]||g!==t[d+p]){s=!0;break}}}if(s){if(o!==n){e[n]=e[o];let u=o*r,c=n*r;for(let d=0;d!==r;++d)t[c+d]=t[u+d]}++n}}if(a>0){e[n]=e[a];for(let o=a*r,s=n*r,l=0;l!==r;++l)t[s+l]=t[o+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Zr.prototype.TimeBufferType=Float32Array,Zr.prototype.ValueBufferType=Float32Array,Zr.prototype.DefaultInterpolation=cn;var Ga=class extends Zr{};Ga.prototype.ValueTypeName="bool",Ga.prototype.ValueBufferType=Array,Ga.prototype.DefaultInterpolation=un,Ga.prototype.InterpolantFactoryMethodLinear=void 0,Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var r_=class extends Zr{};r_.prototype.ValueTypeName="color";var i_=class extends Zr{};i_.prototype.ValueTypeName="number";var a_=class extends ts{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=(r-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Rr.slerpFlat(a,0,n,l-o,n,l,s);return a}},To=class extends Zr{InterpolantFactoryMethodLinear(e){return new a_(this.times,this.values,this.getValueSize(),e)}};To.prototype.ValueTypeName="quaternion",To.prototype.DefaultInterpolation=cn,To.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Zr{};Wa.prototype.ValueTypeName="string",Wa.prototype.ValueBufferType=Array,Wa.prototype.DefaultInterpolation=un,Wa.prototype.InterpolantFactoryMethodLinear=void 0,Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var n_=class extends Zr{};n_.prototype.ValueTypeName="vector";var s_=class{constructor(e,t,r){let i=this,a=!1,n=0,o=0,s,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,n,o),a=!0},this.itemEnd=function(h){n++,i.onProgress!==void 0&&i.onProgress(h,n,o),n===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,c=l.length;u<c;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},o_=new s_,l_=class{constructor(e){this.manager=e!==void 0?e:o_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};l_.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends ir{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ro=class extends Ao{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ir.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Co=new Mt,fu=new L,mu=new L,gu=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mu),t.updateMatrixWorld(),Co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_u=new Mt,Xa=new L,Po=new L,h_=class extends gu{constructor(){super(new hr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let r=this.camera,i=this.matrix,a=e.distance||r.far;a!==r.far&&(r.far=a,r.updateProjectionMatrix()),Xa.setFromMatrixPosition(e.matrixWorld),r.position.copy(Xa),Po.copy(r.position),Po.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Po),r.updateMatrixWorld(),i.makeTranslation(-Xa.x,-Xa.y,-Xa.z),_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u)}},vu=class extends Ao{constructor(e,t,r=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new h_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},u_=class extends gu{constructor(){super(new mh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ir.DEFAULT_UP),this.updateMatrix(),this.target=new ir,this.shadow=new u_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lo="\\[\\]\\.:\\/",c_=new RegExp("["+Lo+"]","g"),Io="[^"+Lo+"]",d_="[^"+Lo.replace("\\.","")+"]",p_=/((?:WC+[\/:])*)/.source.replace("WC",Io),f_=/(WCOD+)?/.source.replace("WCOD",d_),m_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Io),g_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Io),__=new RegExp("^"+p_+f_+m_+g_+"$"),v_=["material","materials","bones","map"],x_=class{constructor(e,t,r){let i=r||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},It=class ya{constructor(t,r,i){this.path=r,this.parsedPath=i||ya.parseTrackName(r),this.node=ya.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new ya.Composite(t,r,i):new ya(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c_,"")}static parseTrackName(t){let r=__.exec(t);if(r===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);v_.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let o=0;o<n.length;o++){let s=n[o];if(s.name===r||s.uuid===r)return s;let l=i(s.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=ya.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=r.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[a];if(o===void 0){let h=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=n}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=x_,It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray],It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ps}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ps);var qt=e=>e<0?0:e>1?1:e,xe=(e,t,r)=>qt((e-t)/(r-t)),Ge=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,Ir=e=>1-Math.pow(1-e,3),$t=(e,t,r)=>e+(t-e)*r,y_=(e,t=3.2,r=5)=>e<=0?0:1-Math.exp(-r*e)*Math.cos(t*Math.PI*e);function xu(e=256,t=8,r=2.4,i=7){let a=document.createElement("canvas");a.width=a.height=e;let n=a.getContext("2d"),o=n.createImageData(e,e),s=new Float32Array(e*e),l=i,h=()=>(l=l*16807%2147483647)/2147483647,u=new Float32Array(e);for(let d=0;d<e;d++)u[d]=.85+h()*.3;for(let d=0;d<e;d++)for(let p=0;p<e;p++){let g=Math.floor(p/t),_=Math.floor(d/t),f=(p%t+.5)/t,m=(d%t+.5)/t,v=Math.sin(Math.PI*f)*u[p],x=Math.sin(Math.PI*m)*u[d],M=g+_&1?v*.95+x*.25:x*.95+v*.25;M+=(h()-.5)*.06,s[d*e+p]=M}for(let d=0;d<e;d++)for(let p=0;p<e;p++){let g=s[d*e+(p+1)%e]-s[d*e+(p-1+e)%e],_=s[(d+1)%e*e+p]-s[(d-1+e)%e*e+p],f=-g*r,m=-_*r,v=1,x=Math.hypot(f,m,v);f/=x,m/=x,v/=x;let M=(d*e+p)*4;o.data[M]=(f*.5+.5)*255,o.data[M+1]=(m*.5+.5)*255,o.data[M+2]=(v*.5+.5)*255,o.data[M+3]=255}n.putImageData(o,0,0);let c=new Jn(a);return c.wrapS=c.wrapT=gi,c.colorSpace=dr,c.anisotropy=4,c}function yu(e,t=1){let r=new kn;r.add(new re(new qe(14,8,14),new yr({color:new Xe(.78,.71,.72),side:Jt})));let i=(o,s,l,h,u,c,d=[1,.97,.94])=>{let p=new re(new Ft(o,s),new yr({color:new Xe(d[0]*c,d[1]*c,d[2]*c),side:Vt}));p.position.set(l,h,u),p.lookAt(0,0,0),r.add(p)};i(6.5,3,0,3.9,0,6.2),i(3,4,-6.9,.6,2,4.8),i(3,4,6.9,.8,-1.5,3.1,[.9,.94,1]),i(5,2,0,1.2,6.9,3.8),i(4,1,0,-3.9,0,.8),i(2.4,4,0,1,-6.9,2.4,[1,.8,.84]);let a=new ao(e),n=a.fromScene(r,.035).texture;return a.dispose(),n}function M_(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),r=t.createRadialGradient(64,64,0,64,64,64);return r.addColorStop(0,"rgba(54,13,20,.68)"),r.addColorStop(.16,"rgba(62,16,23,.5)"),r.addColorStop(.48,"rgba(70,20,26,.2)"),r.addColorStop(1,"rgba(70,20,26,0)"),t.fillStyle=r,t.fillRect(0,0,128,128),new Jn(e)}function va(e,t,r=1){let i=new re(new Ft(e,t),new yr({map:M_(),transparent:!0,depthWrite:!1,opacity:r}));return i.rotation.x=-Math.PI/2,i.renderOrder=-1,i}function S_(e,t,r=120,i=new L(0,0,1)){let a=[],n=[],o=[],s=e.getSpacedPoints(r);for(let h=0;h<=r;h++){let u=e.getTangentAt(Math.min(h/r,1)).normalize(),c=new L().crossVectors(u,i);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize().multiplyScalar(t/2);let d=s[h];if(a.push(d.x-c.x,d.y-c.y,d.z-c.z,d.x+c.x,d.y+c.y,d.z+c.z),n.push(0,h/r*8,1,h/r*8),h<r){let p=h*2;o.push(p,p+2,p+1,p+1,p+2,p+3)}}let l=new wt;return l.setAttribute("position",new We(a,3)),l.setAttribute("uv",new We(n,2)),l.setIndex(o),l.computeVertexNormals(),l}function er(e,t,r,i=!0){let a=document.createElement("canvas");a.width=e,a.height=t,r(a.getContext("2d"),e,t);let n=new Jn(a);return i&&(n.colorSpace=Pt),n.anisotropy=4,n}function Mu(e){return new Promise(t=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>t(null),r.src=e})}function Su(e){let t=xu(256,8,2.6),r=xu(256,4,1.4,11),i=t.clone();i.repeat.set(9,9),i.needsUpdate=!0;let a=new Bt({color:15321524,roughness:.72,sheen:1,sheenRoughness:.38,sheenColor:16773868,normalMap:i,normalScale:new ce(.68,.68),side:Vt,envMapIntensity:.9,specularIntensity:.35,specularColor:16771295}),n=r.clone();n.repeat.set(10,10),n.needsUpdate=!0;let o=new Bt({color:14991530,roughness:.42,sheen:.95,sheenRoughness:.28,sheenColor:16774382,normalMap:n,normalScale:new ce(.34,.34),side:Vt,envMapIntensity:.95,specularIntensity:.45}),s=new Bt({color:15123373,roughness:.36,sheen:1,sheenRoughness:.24,sheenColor:16774382,normalMap:n,normalScale:new ce(.28,.28),side:Vt,envMapIntensity:1}),l=new Bt({color:15188652,roughness:.23,sheen:1,sheenRoughness:.16,sheenColor:16777215,clearcoat:.12,clearcoatRoughness:.3,envMapIntensity:1.05}),h=new $e({color:14267502,metalness:1,roughness:.22,envMapIntensity:1.1}),u=new $e({color:15263980,metalness:1,roughness:.12,envMapIntensity:1.15}),c=new $e({color:12172484,metalness:1,roughness:.38}),d=new $e({color:13215634,roughness:.48}),p=new $e({color:12557446,roughness:.44}),g=new Bt({color:15920872,roughness:.35,clearcoat:.8,clearcoatRoughness:.2});return{cotton:a,trim:o,strap:s,satin:l,metal:h,chrome:u,steel:c,thread:d,threadB:p,enamel:g,weave:t,fine:r}}var E_=[[-.07,.04],[-.26,.2],[-.48,.38],[-.68,.55],[-.82,.53],[-.96,.4],[-1.06,.16],[-1.08,-.1],[-1,-.33],[-.83,-.48],[-.6,-.54],[-.36,-.49],[-.18,-.34],[-.1,-.15]],Rt=new ce(-.6,-.03),Eu=.44,Uo=30,Wt=120,Kr=2.1,rs=1,b_=.62,bu=.33;function w_(){return new Oa(E_.map(([e,t])=>new L(e,t,0)),!0,"centripetal",.5).getSpacedPoints(Wt).slice(0,Wt)}var mr=w_(),is=mr.map(e=>({a:Math.atan2(e.y-Rt.y,e.x-Rt.x),r:Math.hypot(e.x-Rt.x,e.y-Rt.y)})).sort((e,t)=>e.a-t.a);function wu(e){let t=is.length;for(let r=0;r<t;r++){let i=is[r],a=is[(r+1)%t],n=i.a,o=a.a;r===t-1&&(o+=Math.PI*2);let s=e;if(s<n&&(s+=Math.PI*2),s>=n&&s<=o){let l=(s-n)/(o-n||1);return i.r+(a.r-i.r)*l}}return is[0].r}var ja=e=>Rt.y+.04-.2*(e-Rt.x),as=(e,t)=>{let r=e-Rt.x,i=t-Rt.y,a=Math.min(1,Math.hypot(r,i)/wu(Math.atan2(i,r)));return Eu*Math.pow(1-a*a,.85)*(1+.08*(i<0?-i:0))};function T_(){let e=[Rt.x,Rt.y,0],t=[0,0,Eu],r=[.5,.5],i=[];for(let d=1;d<=Uo;d++){let p=d/Uo;for(let g=0;g<Wt;g++){let _=mr[g],f=Rt.x+(_.x-Rt.x)*p,m=Rt.y+(_.y-Rt.y)*p;e.push(f,m,0),t.push(0,0,as(f,m)),r.push(.5+(_.x-Rt.x)*p*.9,.5+(_.y-Rt.y)*p*.9)}}for(let d=0;d<Wt;d++)i.push(0,1+d,1+(d+1)%Wt);for(let d=1;d<Uo;d++){let p=1+(d-1)*Wt,g=1+d*Wt;for(let _=0;_<Wt;_++){let f=(_+1)%Wt;i.push(p+_,g+_,g+f,p+_,g+f,p+f)}}let a=new wt;a.setAttribute("position",new We(e,3)),a.setAttribute("uv",new We(r,2)),a.setIndex(i),a.computeVertexNormals();let n=new wt;n.setAttribute("position",new We(e.map((d,p)=>d+t[p]),3)),n.setIndex(i),n.computeVertexNormals();let o=a.attributes.normal.array,s=n.attributes.normal.array,l=new Float32Array(o.length);for(let d=0;d<o.length;d++)l[d]=s[d]-o[d];a.morphAttributes.position=[new We(t,3)],a.morphAttributes.normal=[new We(l,3)],a.morphTargetsRelative=!0;let h=[],u=[];for(let d=0;d<i.length;d+=3){let p=i[d]*3,g=i[d+1]*3,_=i[d+2]*3,f=(e[p]+e[g]+e[_])/3;((e[p+1]+e[g+1]+e[_+1])/3>ja(f)?h:u).push(i[d],i[d+1],i[d+2])}let c=d=>{let p=new wt;for(let g in a.attributes)p.setAttribute(g,a.attributes[g]);return p.morphAttributes=a.morphAttributes,p.morphTargetsRelative=!0,p.setIndex(d),p};return{U:c(h),L:c(u)}}function A_(e){let t=o=>o.y>ja(o.x)===e,r=mr.findIndex((o,s)=>t(o)&&!t(mr[(s-1+Wt)%Wt])),i=[];for(let o=0;o<Wt;o++){let s=mr[(r+o)%Wt];if(!t(s))break;i.push(s.clone())}let a=i[i.length-1],n=i[0];for(let o=1;o<=12;o++){let s=a.x+(n.x-a.x)*o/12;i.push(new L(s,ja(s),0))}return i}var R_=e=>{if(e<.9)return-.22;if(e<1.06){let r=(e-.9)/.16;return-.22+(.18+.22)*(r*r*(3-2*r))}let t=(e-1.06)/(Kr-1.06);return .18+(-.24-.18)*(1-Math.pow(1-t,1.7))},di=(()=>{let e=Kr/60,t=[0],r=[0],i=0,a=0;for(let n=1;n<=60;n++){let o=Kr*n/60,s=Math.min(1,Math.max(0,(o-.98)/.34)),l=2.75*s*s*(3-2*s);i+=-e*Math.cos(l),a+=-e*Math.sin(l),t.push(i),r.push(a)}return{X:t,Z:r,NX:60}})(),Tu=e=>{let t=e/Kr*di.NX,r=Math.min(di.NX-1,Math.floor(t)),i=t-r,a=di.X[r]+(di.X[r+1]-di.X[r])*i,n=di.Z[r]+(di.Z[r+1]-di.Z[r])*i;return[a- -e,n]},Au=e=>{let t=Math.max(0,(e-rs)/(Kr-rs));return-b_*Math.pow(t,1.6)};function Ru(e=R_,t=-.645,r=-.012){let i=[],a=[],n=[],o=[],s=[],l=[];for(let m=0;m<=60;m++){let v=Kr*m/60,x=e(v);for(let M=0;M<=8;M++){let C=t+(x-t)*M/8;i.push(-v,C,r),a.push(v*2.2,(C+.7)*2.2),o.push(0,0,Au(v)),s.push(-bu*Math.max(0,v-rs),0,0);let R=Tu(v);l.push(R[0],0,R[1]+(r<-.008?-.03:0))}}for(let m=0;m<60;m++)for(let v=0;v<8;v++){let x=m*9+v,M=x+8+1;n.push(x,x+1,M,M,x+1,M+1)}let h=new wt;h.setAttribute("position",new We(i,3)),h.setAttribute("uv",new We(a,2)),h.setIndex(n),h.computeVertexNormals();let u=new wt;u.setAttribute("position",new We(i.map((m,v)=>m+o[v]),3)),u.setIndex(n),u.computeVertexNormals();let c=h.attributes.normal.array,d=u.attributes.normal.array,p=new Float32Array(c.length);for(let m=0;m<c.length;m++)p[m]=d[m]-c[m];let g=new wt;g.setAttribute("position",new We(i.map((m,v)=>m+l[v]),3)),g.setIndex(n),g.computeVertexNormals();let _=g.attributes.normal.array,f=new Float32Array(c.length);for(let m=0;m<c.length;m++)f[m]=_[m]-c[m];return h.morphAttributes.position=[new We(o,3),new We(s,3),new We(l,3)],h.morphAttributes.normal=[new We(p,3),new We(new Float32Array(p.length),3),new We(f,3)],h.morphTargetsRelative=!0,h}var qa=(e,t,r,i,a=0)=>{let n=Tu(e);return new L(-(e+bu*Math.max(0,e-rs)*i)+n[0]*a,t,Au(e)*r+n[1]*a)},Cu=new Mt,Pu=new Rr,C_=new L(1,0,0),Lu=new L,Iu=new L,Do=new L,Ja=class{constructor(e,t,r){this.max=e,this.mesh=new po(new qe(1,1,1),t,e),this.mesh.count=0,this.mesh.frustumCulled=!1,r.add(this.mesh),this.segs=[],this.prog=0}set(e){this.segs=e;let t=Math.min(e.length,this.max);for(let r=0;r<t;r++){let[i,a,n]=e[r];Do.subVectors(a,i);let o=Do.length();Pu.setFromUnitVectors(C_,Do.normalize()),Iu.addVectors(i,a).multiplyScalar(.5),Lu.set(o,n||.0075,.0075),Cu.compose(Iu,Pu,Lu),this.mesh.setMatrixAt(r,Cu)}this.mesh.instanceMatrix.needsUpdate=!0,this.show(this.prog)}show(e){this.prog=e,this.mesh.count=Math.round(Math.min(this.segs.length,this.max)*qt(e))}tip(){let e=this.mesh.count;return!e||!this.segs.length?null:this.segs[Math.min(e,this.segs.length)-1][1]}},Ya=(e,t=.03,r=.014)=>{let i=[],a=0,n=0,o=e,s=0,l=[];for(let c=1;c<o.length;c++)l.push(o[c].distanceTo(o[c-1]));let h=c=>{let d=0;for(;d<l.length-1&&c>l[d];)c-=l[d],d++;return o[d].clone().lerp(o[d+1],Math.min(1,c/l[d]))},u=l.reduce((c,d)=>c+d,0);for(let c=0;c+t<=u;c+=t+r)i.push([h(c),h(c+t)]);return i},P_=(e,t=.028,r=.011,i=new L(0,0,1))=>{let a=[],n=[];for(let h=1;h<e.length;h++)n.push(e[h].distanceTo(e[h-1]));let o=n.reduce((h,u)=>h+u,0),s=h=>{let u=0;for(;u<n.length-1&&h>n[u];)h-=n[u],u++;let c=e[u],d=e[u+1],p=Math.min(1,h/n[u]);return{p:c.clone().lerp(d,p),t:d.clone().sub(c).normalize()}},l=null;for(let h=0,u=0;u<o;h++,u+=r){let{p:c,t:d}=s(u),p=new L().crossVectors(i,d).normalize(),g=h%6,_=g<3?g/3:(6-g)/3,f=c.clone().addScaledVector(p,(_-.5)*t*2);l&&a.push([l,f]),l=f}return a},Uu=(e,t,r=.07,i=16)=>{let a=[],n=new L(-t.y,t.x,0).normalize();for(let o=0;o<i;o++){let s=e.clone().addScaledVector(t,(o/(i-1)-.5)*r);a.push([s.clone().addScaledVector(n,-.022),s.clone().addScaledVector(n,.022),.006])}return a};function Du(e){let t=new Ye;t.name="bra";let r=T_(),i=Ru(),a=Ru(()=>-.515,-.655,-.004),n=new Oa(mr.map(v=>v.clone()),!0),o=new pu(n,200,.014,6,!0),s=[];for(let v of[-1,1]){let x=new Ye;x.scale.x=v<0?1:-1,t.add(x);let M=new re(r.U,e.cotton),C=new re(r.L,e.cotton);M.morphTargetInfluences=[1],C.morphTargetInfluences=[1];let R=new Ye;R.add(M,C),x.add(R);let U=new re(o,e.trim);x.add(U);let F=new re(i,e.cotton);F.morphTargetInfluences=[1,0,0],x.add(F);let S=new re(a,e.trim);S.morphTargetInfluences=[1,0,0],x.add(S);let A=new re(new Ft(1,1),e.trim);x.add(A),A.visible=!1;let z=new Ye;x.add(z);let j=new re(new qe(.15,.43,.025),e.trim);if(j.position.set(-.06,0,0),z.add(j),v<0)for(let ie=0;ie<3;ie++){let de=new re(new ka(.028,.0075,6,14,Math.PI),e.metal);de.position.set(-.14,-.13+ie*.13,.016),de.rotation.z=Math.PI/2,z.add(de)}else for(let ie=0;ie<3;ie++)for(let de=0;de<3;de++){let w=new re(new ka(.017,.005,6,12),e.metal);w.position.set(-.02-ie*.045,-.13+de*.13,.016),z.add(w)}let se=new Oa([[-.68,.55,.03],[-.66,1.1,.02],[-.64,1.7,-.1],[-.7,2.04,-.5],[-.98,1.92,-.92],[-1.5,1,-1.02],[-1.86,.08,-.66],[-1.93,-.14,-.5]].map(ie=>new L(...ie)),!1,"centripetal"),I=new Ye;x.add(I);let P=new re(S_(se,.088,140),e.strap);I.add(P);let B=new Ye,Q=se.getPointAt(.16),J=se.getTangentAt(.16);B.position.copy(Q),B.lookAt(Q.clone().add(new L(0,0,1)));let Y=new re(new qe(.12,.05,.022),e.metal);Y.rotation.z=Math.atan2(J.y,J.x)+Math.PI/2,B.add(Y),I.add(B);let D=new re(new ka(.05,.009,8,20),e.metal);D.position.copy(se.getPointAt(.07)),D.position.z+=.012,I.add(D);let H=new Ye;x.add(H);let O={cupSeam:new Ja(220,e.thread,H),cupLow:new Ja(160,e.thread,H),neck:new Ja(240,e.thread,H),band:new Ja(520,e.thread,x),bar:new Ja(40,e.threadB,x)},G=[],oe=[],he=[];for(let ie=0;ie<Wt;ie++){let de=mr[ie];de.y<-.05||de.x<-.95&&de.y<.1}let _e=mr.map((ie,de)=>({b:ie,j:de,a:Math.atan2(ie.y-Rt.y,ie.x-Rt.x)})),Re=(ie,de)=>{let w=ie.x+(Rt.x-ie.x)*de,y=ie.y+(Rt.y-ie.y)*de;return new L(w,y,as(w,y)+.006)},De=mr.findIndex(ie=>ie.x>-.12&&ie.y<-.08),Ee=[];for(let ie=0;ie<Wt;ie++){let de=(De-ie+Wt)%Wt,w=mr[de];if(Ee.push(w),w.x<-1.06)break}let ae=mr.findIndex(ie=>ie.x>-.12&&ie.y>0),b=[];for(let ie=0;ie<Wt;ie++){let de=(ae+ie)%Wt,w=mr[de];if(b.push(w),w.x<-1&&w.y<.35)break}O.cupLow.set(Ya(Ee.map(ie=>Re(ie,.055)))),O.neck.set([...Ya(b.map(ie=>Re(ie,.04)),.022,.01),...Ya(b.map(ie=>Re(ie,.075)),.022,.01)]);let Z=[];for(let ie=0;ie<=80;ie++){let de=-.06-1.04*ie/80,w=ja(de),y=de-Rt.x,k=w-Rt.y;Math.hypot(y,k)/wu(Math.atan2(k,y))<.975&&Z.push([de,w])}let q=ie=>Z.map(([de,w])=>new L(de,w+ie,as(de,w+ie)+.007));O.cupSeam.set([...Ya(q(.016),.024,.011),...Ya(q(-.016),.024,.011)]),O.cupSeam.path=q(0);let te=new re(new pu(new Oa(q(0).map(ie=>(ie.z-=.002,ie))),120,.009,6,!1),e.trim);H.add(te),O.cupSeam.show(0),O.cupLow.show(0),O.neck.show(0);let $=se.getPointAt(0),pe={H:x,cup:R,cupU:M,cupLo:C,ridge:te,trim:U,wing:F,elas:S,tape:z,strapG:I,strap:P,seams:O,cupSt:H,strapTop:$,sg:v,curve:se,seqLow:Ee};s.push(pe)}let l=new ma;l.moveTo(-.075,.05),l.lineTo(.075,.05),l.lineTo(.17,-.32),l.quadraticCurveTo(.2,-.52,.23,-.6),l.lineTo(-.23,-.6),l.quadraticCurveTo(-.2,-.52,-.17,-.32),l.closePath();let h=new re(new Zg(l,12),e.cotton);h.position.z=-.004,s[0].H.add(h);let u=new Ye;u.position.set(0,.04,.03),s[0].H.add(u);for(let v of[-1,1]){let x=new re(new ci(.05,16,12),e.satin);x.scale.set(1.25,.62,.35),x.position.x=v*.05,x.rotation.z=v*.25,u.add(x)}let c=new re(new ci(.022,12,10),e.satin);c.position.z=.01,u.add(c);let d=new re(new ci(.016,12,10),e.metal);d.position.set(0,-.06,.01),u.add(d);let p={dome:1,curl:1,stretch:0,tuck:0};function g(v,x){let M=[];for(let C=0;C<=80;C++){let R=Kr*C/80;M.push(qa(R,-.575,v,x,p.tuck))}return P_(M.map(C=>(C.z+=.008,C)))}function _(v,x,M){let C=v.strapTop.clone();C.y-=.035,C.z=.02;let R=Uu(C,new L(0,1,0),.06,14),U=qa(1.93,-.16,x,M,p.tuck);return U.z+=.01,R.concat(Uu(U,new L(0,1,0),.06,14))}function f(){for(let v of s)v.seams.band.set(g(p.curl,p.stretch)),v.seams.bar.set(_(v,p.curl,p.stretch))}function m(){for(let v of s){let x=qa(Kr,-.42,p.curl,p.stretch,p.tuck),M=qa(Kr-.05,-.42,p.curl,p.stretch,p.tuck);v.tape.position.copy(x),v.tape.rotation.y=Math.atan2(-(x.z-M.z),-(x.x-M.x))}}return f(),m(),{root:t,halves:s,gore:h,bow:u,panelOutline:A_,SY:ja,geo:{cup:r,wing:i,elas:a,gore:h.geometry,trim:o},setDome(v){p.dome=v;for(let x of s)x.cupU.morphTargetInfluences[0]=v,x.cupLo.morphTargetInfluences[0]=v,x.cupSt.scale.z=Math.max(v,.001)},setDomeSide(v,x){let M=s[v];M.cupU.morphTargetInfluences[0]=x,M.cupLo.morphTargetInfluences[0]=x,M.cupSt.scale.z=Math.abs(x)<.001?.001:x},setCurl(v){if(!(Math.abs(v-p.curl)<1e-4)){p.curl=v;for(let x of s)x.wing.morphTargetInfluences[0]=v,x.elas.morphTargetInfluences[0]=v;m(),f()}},setStretch(v){if(!(Math.abs(v-p.stretch)<1e-4)){p.stretch=v;for(let x of s)x.wing.morphTargetInfluences[1]=v,x.elas.morphTargetInfluences[1]=v;m(),f()}},setTuck(v){if(!(Math.abs(v-p.tuck)<1e-4)){p.tuck=v;for(let x of s)x.wing.morphTargetInfluences[2]=v,x.elas.morphTargetInfluences[2]=v;m(),f()}},seam(v,x,M){for(let[C,R]of s.entries())(M==null||M===C)&&R.seams[v].show(x)},seamPath(v,x){return s[x].seams[v].segs},tip(v,x){return s[x].seams[v].tip()},seamObj(v,x){return s[x].seams[v]},domeZ:as,BND:mr,CC:Rt,wingPt:qa,st:p}}function Nu(e,t,r,i=46,a=32){let n=new Ft(e,t,i,a),o=n.attributes.position.array.slice(),s=new re(n,r);return s.userData.ripple=(l,h,u=0,c=0)=>{let d=n.attributes.position.array;for(let p=0;p<d.length;p+=3){let g=o[p],_=o[p+1],f=g/e+.5,m=_/t+.5,v=h*(1-c)*(Math.sin(g*1.9+l*1.25+u)*.55+Math.sin(_*2.4-l*.9+u*1.7)*.3+Math.sin((g+_)*3.1+l*1.7)*.12)*(.35+.65*f);d[p+2]=v}n.attributes.position.needsUpdate=!0,n.computeVertexNormals()},s}function L_(){let e=er(1024,1024,(i,a,n)=>{i.fillStyle="#E6E1DF",i.fillRect(0,0,a,n),i.strokeStyle="rgba(120,90,90,.14)",i.lineWidth=1;for(let o=0;o<=a;o+=32)i.beginPath(),i.moveTo(o,0),i.lineTo(o,n),i.stroke(),i.beginPath(),i.moveTo(0,o),i.lineTo(a,o),i.stroke();i.strokeStyle="rgba(150,60,60,.22)",i.lineWidth=2;for(let o=0;o<=a;o+=160)i.beginPath(),i.moveTo(o,0),i.lineTo(o,n),i.stroke(),i.beginPath(),i.moveTo(0,o),i.lineTo(a,o),i.stroke();i.fillStyle="rgba(120,60,60,.45)",i.font="18px sans-serif";for(let o=160;o<a;o+=160)i.fillText(String(o/32),o+4,20),i.fillText(String(o/32),4,o-4)});e.wrapS=e.wrapT=gi,e.repeat.set(1.4,1.4);let t=new $e({map:e,roughness:.85}),r=new re(new qe(9,.12,6.4),[new $e({color:14209229}),new $e({color:14209229}),t,t,new $e({color:14209229}),new $e({color:14209229})]);return r.position.y=-.065,r}function I_(e){let t=new Ye,r=new re(new qe(9.4,.14,.22),e.steel);r.position.set(0,.9,0),t.add(r);let i=new Ye;t.add(i);let a=new re(new qe(.34,.42,.34),e.enamel);a.position.y=.72,i.add(a);let n=new re(new qe(.345,.05,.345),new $e({color:14229286,roughness:.4}));n.position.y=.62,i.add(n);let o=new re(new Tt(.03,.055,.18,18),e.chrome);o.position.y=.42,i.add(o);let s=new re(new Tt(.006,.006,.33,8),new yr({color:16726843,transparent:!0,opacity:.85,blending:on,depthWrite:!1}));s.position.y=.165,i.add(s);let l=er(64,64,c=>{let d=c.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"rgba(255,240,220,1)"),d.addColorStop(.25,"rgba(255,80,60,.9)"),d.addColorStop(1,"rgba(255,40,40,0)"),c.fillStyle=d,c.fillRect(0,0,64,64)}),h=new qh(new uo({map:l,blending:on,depthWrite:!1,transparent:!0}));h.scale.set(.32,.32,1),h.position.y=.01,i.add(h);let u=new vu(16730682,1.2,1.4,2);return u.position.y=.06,i.add(u),{G:t,head:i,rail:r,glow:h,beam:s,pl:u}}function U_(e){let t=new Ye,r=new Bt({color:15591391,roughness:.4,clearcoat:.6,clearcoatRoughness:.25}),i=new $e({color:4867142,roughness:.55,metalness:.05}),a=new re(new qe(9,.14,5),i);a.position.set(1.6,-.075,-.3),t.add(a);let n=new re(new qe(.62,.012,.46),e.chrome);n.position.set(0,.001,0),t.add(n);for(let F of[-.06,.06]){let S=new re(new qe(.03,.014,.2),new $e({color:2237480,roughness:.6}));S.position.set(F,.002,.03),t.add(S)}let o=new re(new qe(4.4,.95,.95),r);o.position.set(2.3,2.15,-.15),t.add(o);let s=new re(new qe(1.05,1.3,1),r);s.position.set(0,1.95,-.15),t.add(s);let l=new re(new qe(.03,1.05,.82),e.chrome);l.position.set(-.53,1.95,-.15),t.add(l);let h=new re(new qe(4.42,.08,.96),new $e({color:14229286,roughness:.4}));h.position.set(2.3,1.82,-.15),t.add(h);let u=new re(new qe(1,2.2,1.1),r);u.position.set(4.1,1,-.15),t.add(u);let c=new re(new Tt(.55,.55,.14,40),e.steel);c.rotation.z=Math.PI/2,c.position.set(4.68,2.3,-.15),t.add(c);let d=new re(new Tt(.07,.07,.08,20),e.chrome);d.rotation.z=Math.PI/2,d.position.set(-.56,2.2,.1),t.add(d);let p=new re(new Tt(.12,.12,.36,20),new $e({color:15323842,roughness:.7}));p.position.set(.4,2.82,-.15),t.add(p);let g=new Ye;t.add(g);let _=new re(new Tt(.026,.026,1.2,16),e.chrome);_.position.y=.86,g.add(_);let f=new re(new Tt(.03,.03,.05,16),e.steel);f.position.y=.26,g.add(f);let m=new re(new Tt(.006,.006,.2,10),e.chrome);m.position.y=.13,g.add(m);let v=new re(new So(.006,.03,10),e.chrome);v.rotation.x=Math.PI,v.position.y=.016,g.add(v);let x=new Ye;t.add(x);let M=new re(new Tt(.022,.022,1.25,14),e.chrome);M.position.set(.08,.72,-.04),x.add(M);let C=new re(new qe(.05,.07,.05),e.steel);C.position.set(.05,.07,-.01),x.add(C);for(let F of[-.034,.034]){let S=new re(new qe(.035,.012,.2),e.chrome);S.position.set(F,.012,.03),x.add(S);let A=new re(new qe(.035,.012,.05),e.chrome);A.position.set(F,.02,.14),A.rotation.x=-.45,x.add(A)}let R=new re(new Tt(.0025,.0025,1.4,6),new $e({color:15323842,roughness:.6}));R.position.set(-.012,.8,.004),t.add(R);let U=new vu(16773856,2.2,3,2);return U.position.set(-.35,1.25,.4),t.add(U),{G:t,needleBar:g,presser:x,thr:R,bed:a}}function Ou(e){let t=new Ye,r=new re(new qe(.22,.62,.14),e.steel);r.position.set(0,0,.09),t.add(r);let i=r.clone();i.position.z=-.09,t.add(i);let a=new re(new Tt(.03,.03,.5,12),e.chrome);a.rotation.x=Math.PI/2,a.position.set(0,.22,0),t.add(a);let n=new re(new Tt(.07,.07,.06,20),new $e({color:14229286,roughness:.35}));n.rotation.x=Math.PI/2,n.position.set(0,.22,.27),t.add(n);let o=new re(new Tt(.035,.035,2.5,12),e.chrome);return o.rotation.z=Math.PI/2,o.position.set(0,0,0),o.name="rod",t.add(o),t}function D_(){return er(2048,64,(e,t,r)=>{e.fillStyle="#FFFFFF",e.fillRect(0,0,t,r),e.fillStyle="#D91F26";for(let i=0;i<=200;i++){let a=i*t/200,n=i%10===0?36:i%5===0?24:14;e.fillRect(a,0,2,n)}e.font="bold 18px sans-serif",e.fillStyle="#1F1718";for(let i=10;i<200;i+=10)e.fillText(String(i/2|0),i*t/200+4,56)})}function N_(e){let t=new Ye,r=1.62,i=2.08,a=.16,n=new Bt({color:16777215,roughness:.28,transparent:!0,opacity:.32,clearcoat:1,clearcoatRoughness:.15,side:Vt,depthWrite:!1}),o=new re(new qe(r,i,.01),new Bt({color:16315635,roughness:.5,transparent:!0,opacity:.75}));o.position.z=-a/2,t.add(o);let s=new re(new qe(r,i,.01),n);s.position.z=a/2,s.renderOrder=3,t.add(s);let l=[];for(let g of[-r/2,r/2]){let _=new re(new qe(.03,i,a),n);_.position.x=g,t.add(_),l.push(_)}let h=new re(new qe(r,.03,a),n);h.position.y=-i/2,t.add(h);let u=er(512,640,(g,_,f)=>{if(g.clearRect(0,0,_,f),e){let m=250*e.height/e.width;g.drawImage(e,(_-250)/2,70,250,m)}g.fillStyle="rgba(179,18,31,.85)",g.font="600 22px sans-serif",g.textAlign="center",g.fillText("P R E M I U M   I N T I M A T E S",_/2,232),g.fillStyle="#fff",g.fillRect(_-150,f-110,110,62),g.strokeStyle="rgba(0,0,0,.08)",g.strokeRect(_-150,f-110,110,62),g.fillStyle="#555",g.font="600 13px sans-serif",g.fillText("SIZE",_-95,f-86),g.fillStyle="#B3121F",g.font="800 26px sans-serif",g.fillText("36B",_-95,f-58)}),c=new re(new Ft(r,i),new yr({map:u,transparent:!0,depthWrite:!1}));c.position.z=a/2+.008,c.renderOrder=4,t.add(c);let d=er(256,64,(g,_,f)=>{g.fillStyle="#FBF9F8",g.fillRect(0,0,_,f),g.fillStyle="rgba(0,0,0,.07)";for(let m=0;m<f;m+=5)g.fillRect(0,m,_,2);g.fillStyle="#C8202A",g.fillRect(14,26,_-28,4)}),p=new re(new qe(r+.02,.24,a+.02),new $e({map:d,roughness:.5}));return p.position.y=i/2-.12,t.add(p),{G:t,seal:p,front:s,W:r,H:i}}function O_(e,t){let r=new Ye,i=1.92,a=2.9,n=.44,o=(C,R,U,F)=>er(C,R,S=>{let A=S.createLinearGradient(0,0,0,R);if(A.addColorStop(0,"#F1E8DE"),A.addColorStop(.22,"#E9DCD0"),A.addColorStop(.42,"#CBA9A1"),A.addColorStop(.56,"#8E4A49"),A.addColorStop(.68,"#5E1418"),A.addColorStop(.84,"#4A0B0E"),A.addColorStop(1,"#3F080B"),S.fillStyle=A,S.fillRect(0,0,C,R),U&&t){let z=C*.5,j=z*t.height/t.width;S.save(),S.globalCompositeOperation="source-over";let se=document.createElement("canvas");se.width=z,se.height=j;let I=se.getContext("2d");I.drawImage(t,0,0,z,j),I.globalCompositeOperation="source-in";let P=I.createLinearGradient(0,0,z,j);P.addColorStop(0,"#FFF1B8"),P.addColorStop(.4,"#C8952F"),P.addColorStop(.7,"#F7DD8A"),P.addColorStop(1,"#B07A20"),I.fillStyle=P,I.fillRect(0,0,z,j),S.translate(C/2,R*.7),S.rotate(-.18),S.drawImage(se,-z/2,-j/2),S.restore()}F&&(S.fillStyle="rgba(255,255,255,.9)",S.font=`700 ${Math.round(C*.05)}px sans-serif`,S.textAlign="center",S.fillText(F,C/2,R*.86))}),s=e?new Ar(e):o(512,768,!0,"BRASSIERE AND PANTIES");e&&(s.colorSpace=Pt,s.anisotropy=8,s.needsUpdate=!0);let l=o(512,768,!0,"BRASSIERE AND PANTIES"),h=o(128,768,!1),u=C=>new Bt({map:C,roughness:.42,clearcoat:.35,clearcoatRoughness:.4}),c=new $e({color:4065291,roughness:.6}),d=new $e({color:15919330,roughness:.8}),p=.014,g=new Ye;r.add(g);let _=(C,R,U,F,S,A,z)=>{let j=new re(new qe(C,R,U),F);return j.position.set(S,A,z),g.add(j),j},f=d;_(i,a,p,[f,f,f,f,u(s),f],0,0,n/2-p/2),_(i,a,p,[f,f,f,f,f,u(l)],0,0,-n/2+p/2),_(p,a,n-2*p,[f,u(h),f,f,f,f],-i/2+p/2,0,0),_(p,a,n-2*p,[u(h),f,f,f,f,f],i/2-p/2,0,0),_(i-2*p,p,n-2*p,[f,f,f,c,f,f],0,-a/2+p/2,0);let m=new Ye;m.position.set(0,a/2,-n/2),r.add(m);let v=er(512,128,(C,R,U)=>{if(C.fillStyle="#EFE6DC",C.fillRect(0,0,R,U),t){let F=U*.7,S=F*t.width/t.height;C.drawImage(t,(R-S)/2,(U-F)/2,S,F)}}),x=new re(new qe(i+.01,.02,n+.01),[d,d,new Bt({map:v,roughness:.4,clearcoat:.3}),d,d,d]);x.position.set(0,.01,n/2),m.add(x);let M=new re(new qe(i,.32,.012),d);return M.position.set(0,.01-.16,n+.006),x.add(M),M.position.set(0,-.16,n/2+.006),{G:r,lidPivot:m,body:g,W:i,H:a,D:n}}function F_(){let e=new Ye,t=new Ye;e.add(t);let r=2.8,i=3.7,a=.37,n=.3,o=.62,s=44,l=60,h=D=>D*D*(3-2*D),u=D=>1-(1-D)*(1-D),c=er(512,728,(D,H,O)=>{D.fillStyle="#fff",D.fillRect(0,0,H,O);for(let oe=0;oe<9e3;oe++)D.fillStyle=`rgba(0,0,0,${Math.random()*.025})`,D.fillRect(Math.random()*H,Math.random()*O,1.5,1.5);let G=(oe,he,_e,Re,De)=>{if(D.fillStyle="rgba(255,255,255,.55)",D.fillRect(oe,he,_e,Re),D.strokeStyle="rgba(0,0,0,.07)",D.lineWidth=1,De)for(let Ee=he;Ee<he+Re;Ee+=4)D.beginPath(),D.moveTo(oe,Ee),D.lineTo(oe+_e,Ee),D.stroke();else for(let Ee=oe;Ee<oe+_e;Ee+=4)D.beginPath(),D.moveTo(Ee,he),D.lineTo(Ee,he+Re),D.stroke()};G(0,0,16,O,!0),G(H-16,0,16,O,!0),G(0,O-16,H,16,!1),D.fillStyle="rgba(60,62,66,.35)",D.font="600 13px sans-serif",D.textAlign="center",D.fillText("TAMPER EVIDENT  \xB7  DO NOT ACCEPT IF SEAL IS BROKEN",H/2,52)}),d=new Bt({color:9080211,map:c,envMapIntensity:.55,roughness:.4,clearcoat:.55,clearcoatRoughness:.3,sheen:.5,sheenColor:16777215,sheenRoughness:.4,side:br}),p=d.clone();p.side=Jt;let g=new $e({color:1907743,roughness:.55,side:Jt}),_=g.clone();_.side=br;let f=new Ft(r,i,s,l),m=new Ft(r,i,s,l),v=new Ft(r,o,s,10);t.add(new re(f,d),new re(f,g)),t.add(new re(m,p),new re(m,_)),t.add(new re(v,_),new re(v,p));let x=new Ft(r*.9,.2,s,2),M=new Ft(r*.9,.22,s,2);t.add(new re(x,new Bt({color:16052972,roughness:.15,clearcoat:1,transparent:!0,opacity:.55,side:br})));let C=er(512,48,(D,H,O)=>{D.fillStyle="#F7F3EA",D.fillRect(0,0,H,O),D.fillStyle="rgba(120,110,95,.55)",D.font="600 15px sans-serif",D.textAlign="center";for(let G=60;G<H;G+=150)D.fillText("PEEL OFF  \u25B8",G,30)}),R=new re(M,new $e({map:C,roughness:.7,side:Vt,transparent:!0}));t.add(R);let U=er(640,450,(D,H,O)=>{D.fillStyle="#fff",D.fillRect(0,0,H,O),D.strokeStyle="#222",D.lineWidth=3,D.strokeRect(10,10,H-20,O-20),D.fillStyle="#1F1B1C",D.fillRect(10,10,H-20,64),D.fillStyle="#fff",D.font="800 34px sans-serif",D.fillText("COD",30,55),D.font="600 22px sans-serif",D.textAlign="right",D.fillText("PKR 950",H-30,52),D.textAlign="left",D.fillStyle="#222",D.font="700 18px sans-serif",D.fillText("TO",30,112),D.fillStyle="#C9C4C6",[[30,126,330],[30,152,280],[30,178,300],[30,204,200]].forEach(([G,oe,he])=>D.fillRect(G,oe,he,14)),D.fillStyle="#222",D.fillText("FROM",400,112),D.fillStyle="#C9C4C6",D.fillRect(400,126,190,14),D.fillRect(400,152,150,14),D.fillStyle="#222",D.font="600 16px sans-serif",D.fillText("Contents: Garments   Pcs: 1   Wt: 0.3 kg",30,250);for(let G=40,oe=7;G<H-40;){let he=1+(oe=(oe*31+7)%97)%4;D.fillRect(G,276,he,110),G+=he+1+oe%3}D.font="700 20px monospace",D.textAlign="center",D.fillText("PK 4720 1093 8815",H/2,418)}),F=new Ft(1.62,1.14,14,10),S=new re(F,new $e({map:U,roughness:.75,transparent:!0}));t.add(S);let A={front:f.attributes.position.array.slice(),back:m.attributes.position.array.slice(),flap:v.attributes.position.array.slice(),adh:x.attributes.position.array.slice(),liner:M.attributes.position.array.slice(),lbl:F.attributes.position.array.slice()},z={fill:.2,open:0},j=(D,H,O)=>{let G=u(qt((r/2-Math.abs(D))/n)),oe=u(qt((H+i/2)/n)),he=O?u(qt((i/2-H)/(n*.8))):1;return G*oe*he},se=(D,H)=>h(qt((H-(i/2-1.1))/1.1))*(1-Math.pow(Math.abs(D)/(r/2),4)),I=(D,H,O,G)=>(1-O)*G*(Math.sin(D*23+H*5)*.012+Math.sin(D*9-H*31)*.008),P=(D,H)=>{let{fill:O,open:G}=z,oe=G<.5,he=j(D,H,oe);return O*a*he*(1-.25*G*se(D,H))+G*.6*se(D,H)+I(D,H,he,O)+Math.sin(D*2.1+H*1.4)*.006},B=(D,H)=>{let{fill:O,open:G}=z,oe=j(D,H,G<.5);return-(O*a*oe)-G*.12*se(D,H)-I(D,H,oe,O)*.7},Q=(D,H)=>D*(1-z.fill*.045*Math.sin(Math.PI*qt(H/i+.5))*Math.pow(Math.abs(D)/(r/2),3)),J=(D,H,O,G=!0)=>{let oe=D.attributes.position.array;for(let he=0;he<oe.length;he+=3){let _e=O(H[he],H[he+1],H[he+2]);oe[he]=G?Q(_e[0],_e[1]):_e[0],oe[he+1]=_e[1],oe[he+2]=_e[2]}D.attributes.position.needsUpdate=!0,D.computeVertexNormals()};function Y({fill:D=.2,open:H=0,peel:O=0,flap:G=0,label:oe=0,press:he=0}){z={fill:D,open:H},J(f,A.front,(Z,q)=>[Z,q,P(Z,q)]),J(m,A.back,(Z,q)=>[Z,q,B(Z,q)]);let _e=Ge(G)*Math.PI,Re=B(0,i/2),De=(Z,q,te=0)=>{let $=i/2+q*Math.cos(_e),pe=Re+q*Math.sin(_e)+te*Math.cos(_e);if($<i/2){let ie=P(Z,$)+.012+te*.5;pe<ie&&(pe=$t(pe,ie,qt(_e/1.6)))}return[Z,$,pe]};J(v,A.flap,(Z,q)=>De(Z,q+o/2)),J(x,A.adh,(Z,q)=>De(Z,o-.16+q,.004));let Ee=r*.45-O*r*1.5;J(M,A.liner,(Z,q)=>{let te=De(Z,o-.16+q,.008),$=qt((Z-Ee)/.55);return $>0&&(te[2]+=$*$*.55,te[1]+=$*.32,te[0]-=$*$*.25),te}),R.visible=O<.98,R.material.opacity=1-h(qt((O-.8)/.18));let ae=Ir(qt(oe)),b=$t(1.25,1,ae);S.visible=oe>0,S.material.opacity=qt(oe*3),J(F,A.lbl,(Z,q)=>{let te=Z*b,$=q*b-.35;return[te,$,P(te,$)+.006+(1-ae)*.35]},!1),t.scale.set(1+he*.01,1-he*.006,1-he*.035)}return Y({}),{G:e,set:Y,W:r,H:i}}function Fu(e,t=1){let r=new Ye,i=(p,g)=>{let _=new Cg(p,g,6,14);return _.rotateX(Math.PI/2),_.translate(0,0,g/2),_},a=new re(new ci(1,32,22),e);a.scale.set(.2,.062,.23),a.position.set(0,0,.07),r.add(a);let n=new re(new ci(1,24,16),e);n.scale.set(.17,.07,.13),n.position.set(0,.005,-.07),r.add(n);let o=new re(new Tt(.088,.105,.8,28),e);o.rotation.x=Math.PI/2,o.position.set(0,.02,-.48),r.add(o);let s=new re(new Tt(.13,.14,.5,28,1,!0),new $e({color:16051948,roughness:.8,side:Vt}));s.rotation.x=Math.PI/2,s.position.set(0,.02,-.78),r.add(s);let l=[],h=[[.115,.19],[.04,.215],[-.035,.205],[-.105,.165]];for(let[p,g]of h){let _=new Ye;_.position.set(p*t,-.005,.27),r.add(_);let f=new Ye;_.add(f),f.add(new re(i(.032,g*.5),e));let m=new Ye;m.position.z=g*.5+.01,f.add(m),m.add(new re(i(.029,g*.42),e));let v=new re(new ci(.022,12,8),new Bt({color:14262410,roughness:.25,clearcoat:1}));v.scale.set(1,.35,1.3),v.position.set(0,.024,g*.42+.01),m.add(v),l.push([f,m])}let u=new Ye;u.position.set(.17*t,-.01,.03),u.rotation.y=.75*t,r.add(u);let c=new Ye;u.add(c),c.add(new re(i(.036,.11),e));let d=new Ye;return d.position.z=.12,c.add(d),d.add(new re(i(.032,.09),e)),r.userData.curl=p=>{l.forEach(([g,_],f)=>{g.rotation.x=p*(.55+f*.05),_.rotation.x=p*.85}),c.rotation.x=p*.35,c.rotation.y=-p*.25*t,d.rotation.x=p*.4},r.userData.curl(.2),r}function B_(){let e=er(1024,512,(a,n,o)=>{a.fillStyle="#E9D9C6",a.fillRect(0,0,n,o);for(let s=0;s<120;s++){let l=Math.random()*o,h=.03+Math.random()*.06;a.strokeStyle=`rgba(150,105,70,${h})`,a.lineWidth=1+Math.random()*2,a.beginPath(),a.moveTo(0,l);for(let u=0;u<=n;u+=32)a.lineTo(u,l+Math.sin(u*.01+s)*4);a.stroke()}}),t=new $e({map:e,roughness:.55}),r=new $e({color:14206126,roughness:.6}),i=new re(new qe(5.6,.14,3.2),[r,r,t,r,r,r]);return i.position.y=-.07,i}function z_(e){let t=new Ye,r=[],i=70;for(let P=0;P<=i;P++){let B=-5+10*P/i,Q;if(B<-2)Q=.1+(.58-.1)*Math.pow((B+5)/3,.75);else if(B<3.55)Q=.58;else{let J=(B-3.55)/1.45;Q=.58*Math.sqrt(Math.max(0,1-J*J))}r.push(new ce(Math.max(Q,.001),B))}let a=new Mo(r,56);a.rotateZ(-Math.PI/2);let n=a.attributes.position.array;for(let P=0;P<n.length;P+=3){let B=n[P];if(B<-1.4){let Q=(-1.4-B)/3.6;n[P+1]+=.36*Q*Q}if(B>3.3){let Q=(B-3.3)/1.7;n[P+1]-=.07*Q*Q}}a.computeVertexNormals();let o=er(1024,1024,(P,B,Q)=>{P.fillStyle="#F6F6F7",P.fillRect(0,0,B,Q),P.fillStyle="#E4E4E8",P.fillRect(B*.08,0,B*.34,Q);let J=(Y,D,H)=>{P.fillStyle=H,P.fillRect(Y*B,Q*.04,(D-Y)*B,Q*.86)};J(0,.022,"#D91F26"),J(.978,1,"#D91F26"),J(.478,.522,"#D91F26"),J(.024,.03,"#7E1522"),J(.47,.476,"#7E1522"),P.save(),P.translate(B*.955,Q*.62),P.rotate(-Math.PI/2),P.fillStyle="#B3121F",P.font="italic 800 30px Arial,sans-serif",P.textAlign="center",P.fillText("VANITY  EXPRESS",0,0),P.restore(),P.fillStyle="#1E2330";for(let Y of[.958,.53])for(let D=0;D<4;D++)P.fillRect(Y*B,Q*(.945-D*.014),B*.018,Q*.01);P.strokeStyle="#C9C9CF",P.lineWidth=3,P.strokeRect(B*.03,Q*.73,B*.06,Q*.08)}),s=new Bt({map:o,roughness:.32,clearcoat:.7,clearcoatRoughness:.18,metalness:.05}),l=new re(a,s);t.add(l);let h=new Bt({color:14229286,roughness:.3,clearcoat:.6});h.toneMapped=!1;let u=new Bt({color:15921908,roughness:.3,clearcoat:.5}),c=new $e({color:13093328,metalness:.4,roughness:.45}),d=new $e({color:1908516,roughness:.5,metalness:.3}),p=new ma;p.moveTo(.9,0),p.lineTo(-1.75,4.7),p.lineTo(-2.45,4.7),p.lineTo(-1.45,.7),p.lineTo(-1.45,0),p.closePath();let g=new wo(p,{depth:.12,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2});g.rotateX(Math.PI/2),g.translate(0,.06,0);for(let P of[1,-1]){let B=new re(g,u);B.scale.z=P,B.position.set(-.1,-.32,0),B.rotation.x=P*-.07,t.add(B);let Q=new re(new qe(.6,.55,.04),h);Q.position.set(-2.25,-.02,P*4.72),Q.rotation.z=-.5,t.add(Q);let J=new Mo([new ce(.3,-.8),new ce(.34,-.4),new ce(.36,.2),new ce(.34,.62),new ce(.31,.72)],40);J.rotateZ(-Math.PI/2);let Y=new re(J,u);Y.position.set(.05,-.78,P*1.65),t.add(Y);let D=new re(new Pg(.3,32),d);D.rotation.y=Math.PI/2,D.position.set(.77,-.78,P*1.65),t.add(D);let H=new re(new So(.08,.16,20),c);H.rotation.z=-Math.PI/2,H.position.set(.8,-.78,P*1.65),t.add(H);let O=new re(new So(.2,.4,24),c);O.rotation.z=Math.PI/2,O.position.set(-.95,-.78,P*1.65),t.add(O);let G=new re(new ka(.33,.025,10,40),e.chrome);G.rotation.y=Math.PI/2,G.position.set(.76,-.78,P*1.65),t.add(G);let oe=new re(new qe(1.1,.32,.12),u);oe.position.set(-.15,-.5,P*1.65),t.add(oe);let he=new ma;he.moveTo(0,0),he.lineTo(-.9,1.75),he.lineTo(-1.35,1.75),he.lineTo(-1.05,0),he.closePath();let _e=new wo(he,{depth:.06,bevelEnabled:!1});_e.rotateX(Math.PI/2);let Re=new re(_e,u);Re.scale.z=P,Re.position.set(-3.75,.42,0),t.add(Re)}let _=new ma;_.moveTo(-3.25,0),_.lineTo(-4.45,2.05),_.lineTo(-5.05,2.05),_.lineTo(-4.9,0),_.closePath();let f=new re(new wo(_,{depth:.1,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),h);f.position.set(0,.36,-.05),t.add(f);let m=er(256,256,(P,B,Q)=>{P.clearRect(0,0,B,Q),P.strokeStyle="#fff",P.lineWidth=18,P.lineCap="round",P.beginPath(),P.moveTo(40,210),P.quadraticCurveTo(120,170,200,40),P.stroke()});for(let P of[.075,-.075]){let B=new re(new Ft(1.1,1.1),new yr({map:m,transparent:!0,depthWrite:!1,side:Vt}));B.position.set(-4.5,1.4,P),t.add(B)}let v=new Ye;t.add(v);let x=new Ye;t.add(x);let M=(P,B)=>{let Q=new Ye,J=new re(new Tt(P,P,B,24),d);J.rotation.x=Math.PI/2,Q.add(J);let Y=new re(new Tt(P*.5,P*.5,B*1.02,16),c);return Y.rotation.x=Math.PI/2,Q.add(Y),Q};for(let P of[1,-1]){let B=new re(new Tt(.06,.06,.75,12),e.chrome);B.position.set(-.55,-.85,P*.95),v.add(B);for(let Q of[-.22,.22]){let J=M(.24,.16);J.position.set(-.55+Q,-1.06,P*.95),v.add(J)}}let C=new re(new Tt(.045,.045,.62,12),e.chrome);C.position.set(3.55,-.85,0),x.add(C);let R=M(.17,.12);R.position.set(3.55,-1.13,0),x.add(R);let U=new Ye;U.position.set(2.55,-.02,.575),t.add(U);let F=new re(new qe(.62,.42,.03),u);F.position.y=-.21,U.add(F);let S=new re(new Ft(.58,.4),new $e({color:3812388,roughness:.9,emissive:2759184,emissiveIntensity:.6}));S.position.set(2.55,-.23,.57),t.add(S);let A=(P,B,Q,J)=>{let Y=new re(new ci(.05,10,8),new yr({color:P,toneMapped:!1}));return Y.position.set(B,Q,J),t.add(Y),Y},z=A(16722731,0,.6,0),j=A(16777215,-2.3,.25,4.75),se=A(16777215,-2.3,.25,-4.75),I=A(16777215,-5.05,2.1,0);return{G:t,gearG:v,nose:x,doorP:U,lights:[z,j,se,I]}}function H_(){let e=new Ye,t=er(512,512,(p,g,_)=>{p.fillStyle="#5D5A5C",p.fillRect(0,0,g,_);for(let f=0;f<9e3;f++){let m=80+Math.random()*40|0;p.fillStyle=`rgba(${m},${m-2},${m},.35)`,p.fillRect(Math.random()*g,Math.random()*_,2,2)}});t.wrapS=t.wrapT=gi,t.repeat.set(60,4);let r=new re(new Ft(700,30),new $e({map:t,roughness:.9}));r.rotation.x=-Math.PI/2,r.position.x=200,e.add(r);let i=er(512,64,(p,g,_)=>{p.clearRect(0,0,g,_),p.fillStyle="#F4F4F2",p.fillRect(0,26,300,12)});i.wrapS=gi,i.repeat.set(70,1);let a=new re(new Ft(700,1.4),new yr({map:i,transparent:!0,opacity:.9}));a.rotation.x=-Math.PI/2,a.position.set(200,.01,0),e.add(a);for(let p of[-14.3,14.3]){let g=new re(new Ft(700,.35),new yr({color:15921388}));g.rotation.x=-Math.PI/2,g.position.set(200,.012,p),e.add(g)}let n=new re(new Ft(1600,900),new $e({color:13225138,roughness:1}));n.rotation.x=-Math.PI/2,n.position.set(200,-.02,0),e.add(n);let o=120,s=new po(new ci(.12,8,6),new yr({color:16769704,toneMapped:!1}),o*2),l=new Mt;for(let p=0;p<o;p++)l.makeTranslation(-60+p*6,.12,15.2),s.setMatrixAt(p,l),l.makeTranslation(-60+p*6,.12,-15.2),s.setMatrixAt(o+p,l);e.add(s);let h=new po(new qe(1,1,1),new $e({color:14865104,roughness:1}),80);for(let p=0;p<80;p++){let g=4+p*37%11*2.2,_=4+p*13%5*2;l.compose(new L(-120+p*9,g/2,-160-p*7%3*12),new Rr,new L(_,g,6)),h.setMatrixAt(p,l)}e.add(h);let u=new re(new qe(60,6,10),new $e({color:15591140,roughness:.8}));u.position.set(30,3,-48),e.add(u);let c=new re(new Tt(1.4,1.8,22,16),new $e({color:15591140,roughness:.8}));c.position.set(70,11,-52),e.add(c);let d=new re(new Tt(3,2.4,3,16),new $e({color:7308180,roughness:.3,metalness:.4}));return d.position.set(70,23,-52),e.add(d),{G:e,lights:s}}function V_(e){let t=new Ye,r=new Bt({color:15921135,roughness:.4,clearcoat:.4}),i=new $e({color:2762280,roughness:.6}),a=new re(new qe(.9,.3,2.6),r);a.position.set(0,.35,0),t.add(a);let n=new re(new qe(.92,.06,2.62),new $e({color:14229286,roughness:.4}));n.position.set(0,.3,0),t.add(n);for(let u of[-.9,.9])for(let c of[-.46,.46]){let d=new re(new Tt(.2,.2,.14,18),i);d.rotation.z=Math.PI/2,d.position.set(c,.2,u),t.add(d)}let o=new re(new qe(.8,.55,.6),r);o.position.set(0,.78,.95),t.add(o);let s=new re(new qe(.82,.3,.4),new $e({color:10466244,roughness:.1,metalness:.3}));s.position.set(0,.88,.95),t.add(s);let l=new Ye;l.position.set(0,.3,.6),t.add(l);let h=new re(new qe(.5,.08,2.7),i);h.position.z=-1.35,l.add(h);for(let u of[-.27,.27]){let c=new re(new qe(.04,.12,2.7),new $e({color:14229286,roughness:.4}));c.position.set(u,.06,-1.35),l.add(c)}return l.rotation.x=.26,{G:t,belt:l}}function k_(){let e=new qe(.42,.3,.09),t=new Bt({color:11117992,roughness:.42,clearcoat:.5}),r=new re(e,t),i=new re(new Ft(.2,.13),new $e({color:16777215}));return i.position.z=.047,r.add(i),r}var xa=[1,1.15,1.15,2.6,1.25,2.1,1.75,1.25],_t={table:0,press:9,sew:18,qc:27,pack:36},Or=(e,t,r,i="XYZ")=>new Rr().setFromEuler(new Ws(e,t,r,i)),Za=Or(-Math.PI/2,0,0),G_=new Rr,be=(e,t,r)=>new L(e,t,r),q_=new L,J_=new Rr;async function W_(e,t={}){let r=e.querySelector("canvas.q3c"),i=e.querySelector(".q3stage"),a=Math.min(innerWidth,innerHeight)<700,n=new ho({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(devicePixelRatio||1,a?1.4:1.75)),n.toneMapping=gs,n.toneMappingExposure=1.05,n.outputColorSpace=Pt;let[o,s]=await Promise.all([Mu(t.boxFront||"img/box-front.webp"),Mu(t.logo||"img/logo.webp")]),l=yu(n),h=Su(),u=h.fine.clone();u.repeat.set(26,26),u.needsUpdate=!0,h.nylon=new Bt({color:2038300,roughness:.26,sheen:1,sheenRoughness:.2,sheenColor:14137538,normalMap:u,normalScale:new ce(.18,.18),side:Vt,clearcoat:.1,envMapIntensity:1}),h.cottonSheet=h.cotton.clone(),h.cottonSheet.normalMap=h.cotton.normalMap.clone(),h.cottonSheet.normalMap.repeat.set(22,15),h.cottonSheet.normalMap.needsUpdate=!0;let c=new kn;c.environment=l,c.environmentIntensity=.74;let d=new Ii(16773606,2.55);c.add(d,d.target);let p=new Ii(16767458,1.75);c.add(p,p.target);let g=new Ii(16768978,.65);c.add(g,g.target);let _=new Ro(16775157,13020593,.4);c.add(_);let f=Du(h);c.add(f.root);let m=va(4.6,1.8,.75);c.add(m);let v=Nu(4.6,3.2,h.cottonSheet,52,36),x=Nu(3.2,2.2,h.nylon,40,28);c.add(v,x);let M=L_();c.add(M);let C=I_(h);c.add(C.G);let R=(T,X,le)=>{let Te=new Ye,Fe=new re(T,h.cotton);return le&&(Fe.morphTargetInfluences=le.slice()),Te.add(Fe),c.add(Te),Te.userData.m=Fe,Te.userData.parts=[Fe],Te},U=T=>{let X=new Ye,le=new re(f.geo.cup.U,h.cotton),Te=new re(f.geo.cup.L,h.cotton);le.morphTargetInfluences=[0],Te.morphTargetInfluences=[0];let Fe=new Ye;return Fe.add(le,Te),T&&(Fe.scale.x=-1),X.add(Fe),c.add(X),X.userData.parts=[le,Te],X.userData.U=le,X.userData.Lo=Te,X},F={cupL:U(0),cupR:U(1),wingL:R(f.geo.wing,0,[0,0,0]),wingR:R(f.geo.wing,1,[0,0,0]),gore:R(f.geo.gore,0)},S=(T,X)=>{for(let le of T.userData.parts)le.morphTargetInfluences&&(le.morphTargetInfluences[0]=le.geometry===f.geo.wing?0:X)},A=.11,z=(T,X)=>{T.userData.Lo.position.y=-A*X},j=T=>{let X=new wt().setFromPoints(T.map(le=>be(le.x,le.y,.004)));return new _g(X,new Kh({color:12593198,transparent:!0,opacity:.95}))},se=f.panelOutline(!0),I=f.panelOutline(!1);se.push(se[0].clone()),I.push(I[0].clone());let P=[];{for(let T=0;T<=60;T++){let X=2.1*T/60;P.push(be(-X,B(X),0))}for(let T=60;T>=0;T--)P.push(be(-2.1*T/60,-.645,0));P.push(P[0].clone())}function B(T){if(T<.9)return-.22;if(T<1.06){let le=(T-.9)/.16;return-.22+.4*(le*le*(3-2*le))}let X=(T-1.06)/1.04;return .18-.42*(1-Math.pow(1-X,1.7))}let Q=[["cupL",F.cupL.userData.U,se],["cupL",F.cupL.userData.Lo,I],["cupR",F.cupR.userData.U,se],["cupR",F.cupR.userData.Lo,I],["wingL",F.wingL.userData.m,P],["wingR",F.wingR.userData.m,P]].map(([T,X,le],Te)=>{let Fe=j(le);return X.add(Fe),{k:T,mesh:X,ln:Fe,n:le.length,pts:le,ci:Te}}),J={cupL:[-1.35,-.62],cupR:[.05,-.62],wingL:[-.6,.72],wingR:[1.15,-.05],gore:[1.6,-.8]},Y={cupL:[-.6,-.03],cupR:[-.6,-.03],wingL:[-1.05,-.23],wingR:[-1.05,-.23],gore:[0,-.27]},D=(T,X=0)=>{let[le,Te]=J[T],[Fe,dt]=Y[T],st=T==="cupR"||T==="wingR"?-1:1;return be(_t.table+le-Fe*st,X,Te+dt)},H=[],O=[];for(let T of Q){let X=D(T.k,.005),le=T.k==="cupR"||T.k==="wingR"?-1:1,Te=T.mesh===F[T.k].userData.Lo?-A:0;for(let Fe=0;Fe<T.n;Fe++){let dt=T.pts[Fe];H.push(be(X.x+dt.x*le,.006,X.z-(dt.y+Te))),O.push([T.ci,Fe])}}let G=[0];for(let T=1;T<H.length;T++)G.push(G[T-1]+H[T].distanceTo(H[T-1]));let oe=G[G.length-1],he=B_();he.position.x=_t.press,c.add(he);let _e=va(7,4.2,.35);_e.position.set(_t.press,-.15,0),c.add(_e),h.skin=new Bt({color:12749675,roughness:.5,sheen:.6,sheenColor:16767432,sheenRoughness:.6});let Re=[Fu(h.skin,1),Fu(h.skin,-1)];Re.forEach(T=>c.add(T));let De=U_(h);De.G.position.x=_t.sew,c.add(De.G);let Ee=va(12,7,.4);Ee.position.set(1.6,-.16,-.3),De.G.add(Ee);let ae=[Ou(h),Ou(h)];ae.forEach(T=>c.add(T));let b=new re(new Ft(1,1),new $e({map:D_(),roughness:.5,side:Vt}));c.add(b);let Z=N_(s);c.add(Z.G);let q=O_(o,s);c.add(q.G);let te=F_();c.add(te.G);let $=va(3.4,1.4,.7);c.add($),Z.G.scale.z=3.2;let pe=new kn;pe.environment=l,pe.environmentIntensity=.75,pe.fog=new fg(16115682,35,230);{let T=document.createElement("canvas");T.width=4,T.height=256;let X=T.getContext("2d"),le=X.createLinearGradient(0,0,0,256);le.addColorStop(0,"#C9DAEA"),le.addColorStop(.55,"#EADFE3"),le.addColorStop(1,"#F6E6E0"),X.fillStyle=le,X.fillRect(0,0,4,256);let Te=new Jn(T);Te.colorSpace=Pt,pe.background=Te}let ie=new Ii(16773344,2.4);ie.position.set(-30,40,30),pe.add(ie),pe.add(new Ro(16249076,12104604,.55));let de=z_(h);pe.add(de.G);let w=H_();pe.add(w.G);let y=V_(h);pe.add(y.G);let k=k_();pe.add(k);let ge=va(11,10,.55);pe.add(ge);let ne=new hr(30,1,.05,900),me=[...e.querySelectorAll(".q3cap")],Ne=[...e.querySelectorAll(".q3qc [data-c]")],fe=e.querySelector(".q3stamp"),we=e.querySelector(".q3flash"),Ae=e.querySelector(".q3end"),Oe=e.querySelector(".q3drag"),ue=(T,X,le)=>{T&&T["_"+X]!==le&&(T["_"+X]=le,T.style[X]=le)},lt=(T,X,le)=>{T&&T["_c"+X]!==le&&(T["_c"+X]=le,T.classList.toggle(X,le))},ke=(T,X,le,Te)=>{T.position.copy(X),T.quaternion.copy(le),Te&&T.scale.copy(Te)},Pe=(T,X,le)=>T.clone().lerp(X,le),Ie=(T,X,le)=>T.clone().slerp(X,le),Ue=be(-1,1,1),Ze=be(1,1,1),ut=T=>T==="cupR"||T==="wingR",nt=(T,X=0)=>{let le=T==="cupL"?-.95:.95,Te=ut(T)?-1:1;return be(_t.press+le+.6*Te,.012+X,.03)},ft=T=>T.clone(),ye={cupL:be(-.55,.25,1.1),cupR:be(.55,.25,1.1),wingL:be(-1.1,-.35,-.4),wingR:be(1.1,-.35,-.4),gore:be(0,.45,.7)},N=0,ve=be(_t.sew,0,0),Ce=.016;function Je(T,X){let le=X.x,Te=-X.y,Fe=Math.atan2(-le,Te),dt=Or(0,Fe,0).multiply(Za),st=T.clone().applyQuaternion(dt);return{q:dt,pos:be(ve.x-st.x,Ce,ve.z-st.z),h:T.z+Ce}}let Be=(T,X)=>{let le=T.length,Te=T[Math.max(0,X-4)][0];return T[Math.min(le-1,X+4)][1].clone().sub(Te).normalize()},mt=(T,X)=>{let le=2.08*T/X;return f.wingPt(le,-.575,0,0)},it=0,St=-1,Dt=!1,ze=be(),ot=be();function gr(){for(let T of[v,x,M,C.G,he,_e,...Re,De.G,...ae,b,Z.G,q.G,te.G,$,m,f.root,...Object.values(F)])T.visible=!1}function os(T,X=0){f.root.visible=!0,ke(f.root,T,Or(0,X,0),Ze),m.visible=!0,m.position.set(T.x,T.y-1.05,T.z)}function Br(){f.root.scale.set(1,1,1),f.setDome(1),f.setCurl(1),f.setStretch(0),f.setTuck(0),f.halves[1].H.rotation.set(0,0,0),f.halves[1].H.scale.x=-1,f.halves[1].H.position.set(0,0,0),f.halves[1].H.visible=!0,f.gore.visible=f.bow.visible=!0,f.gore.position.set(0,0,-.004);for(let T of f.halves)T.strapG.visible=!0,T.strapG.scale.set(1,1,1),T.elas.visible=!0,T.elas.position.set(0,0,0),T.wing.visible=!0,T.wing.position.set(0,0,0),T.cup.visible=!0,T.trim.visible=!0,T.tape.visible=!0,T.tape.scale.set(1,1,1),T.ridge.visible=!0,T.ridge.geometry.setDrawRange(0,1/0),T.cupSt.visible=!0;f.seam("cupSeam",1),f.seam("cupLow",1),f.seam("neck",1),f.seam("band",1),f.seam("bar",1)}function Ka(T){v.visible=x.visible=!0;let X=Ge(xe(T,.5,.95));Dt=X<1,M.visible=T>.45,M.position.x=_t.table;let le=be(-.75,1.7,0),Te=be(_t.table,.006,0);v.position.copy(Pe(le,Te,X)),v.quaternion.copy(Ie(Or(-.42,.28,.12),Za,X)),v.userData.ripple(it,.34,0,X),v.scale.setScalar($t(.48,1,X)),x.scale.setScalar(.62),x.position.set(.95+X*3.5,1.9+X*2.2+T*.15,-.6),x.quaternion.copy(Or(-.25+T*.2,-.45,-.15)),x.userData.ripple(it,.3,1.3,0),x.visible=X<.98,ze.copy(Pe(be(.1,1.85,5.9),be(_t.table,8.4,5.2),Ge(xe(T,.45,1)))),ot.copy(Pe(be(.15,1.6,0),be(_t.table,0,.1),Ge(xe(T,.45,1))));for(let Fe in F)F[Fe].visible=!1}function Di(T){v.visible=!0,ke(v,be(_t.table,.006,0),Za),v.scale.setScalar(1),v.userData.ripple(0,0,0,1),M.visible=!0,C.G.visible=T<.97;let X=xe(T,.06,.8)*oe,le=0;for(;le<G.length-1&&G[le+1]<X;)le++;let Te=(X-G[le])/(G[le+1]-G[le]||1),Fe=H[le].clone().lerp(H[Math.min(le+1,H.length-1)],Te),dt=Ir(xe(T,0,.08));C.G.position.set(0,0,Fe.z),C.head.position.set(Fe.x,(1-dt)*.8,0),C.rail.position.z=0;let st=T>.06&&T<.8;C.beam.visible=C.glow.visible=st,C.pl.intensity=st?1.4:0,C.glow.scale.setScalar(.26+.06*Math.sin(T*900));let[bt,Qe]=O[le],pt=ht=>ht.ci<bt||T>=.8;for(let ht of["cupL","cupR","wingL","wingR","gore"]){let Ct=F[ht];Ct.visible=!0;let Ht=ut(ht),or=Q.filter(tr=>tr.k===ht),lr=ht==="gore"?T>.8:or.every(pt),xt=ht==="gore"?Ir(xe(T,.8,.9))*.04:lr?Ir(xe(T,.8,1))*.05+.01:0,cr=Ir(xe(T,.86,1))*.5,vr=lr&&ht!=="gore"?Ir(xe(T,.82,.95))*.05:0;ke(Ct,D(ht,.008+xt*2.4+cr),Or(-Math.PI/2+vr,0,0),Ht&&!ht.startsWith("cup")?Ue:Ze),S(Ct,0),ht.startsWith("cup")&&z(Ct,1);for(let tr of or){let Ni=pt(tr)?tr.n:tr.ci===bt?Qe+1:0;tr.ln.geometry.setDrawRange(0,Ni),tr.ln.visible=T<.93,tr.ln.material.opacity=1-xe(T,.86,.93)}}F.gore.visible=!0,h.cottonSheet.transparent=!0,h.cottonSheet.opacity=1-xe(T,.84,.97),v.visible=h.cottonSheet.opacity>0,ze.copy(Pe(be(_t.table,8.4,5.2),be(_t.table+.3,6.6,5.4),Ge(T))),ot.set(_t.table,0,.1)}function Qa(T){he.visible=_e.visible=!0,M.visible=T<.22,v.visible=!1,h.cottonSheet.opacity=1;for(let Qe of Q)Qe.ln.visible=!1;let X=Ge(xe(T,0,.22)),le=Ge(xe(T,.2,.36)),Te=Ge(xe(T,.3,.46)),Fe=Ge(xe(T,.84,1));for(let Qe of["cupL","cupR"]){let pt=F[Qe];pt.visible=!0;let ht=Qe==="cupL"?-1:1,Ct=Qe==="cupL"?0:.06,Ht=xe(T,.44+Ct,.8+Ct),or=Math.min(1.06,y_(Ht*1.15,2.2,4.2)),lr=D(Qe,.6),xt=nt(Qe),cr=Pe(lr,xt,X);cr.y+=Math.sin(X*Math.PI)*.9;let vr=le*(1-Fe);cr.y+=vr*1.05,cr.x+=vr*ht*-.08;let tr=Or(-Math.PI/2+1.05*vr,ht*-.32*vr,ht*.06*vr);ke(pt,cr,tr,Ze),z(pt,1-Te),S(pt,qt(or)),pt.userData.U.position.z=pt.userData.Lo.position.z=0}for(let Qe of["wingL","wingR","gore"]){let pt=F[Qe];pt.visible=T<.22;let ht=D(Qe,.6);ke(pt,ht.clone().add(be(0,X*1.4,-X*1.8)),Za,ut(Qe)?Ue:Ze)}let dt=be(_t.press,.95*le*(1-Fe)+.15,.05),st=be(_t.press,2.9,6.2),bt=be(_t.press+.3,1.9,4.6);ze.copy(Pe(Pe(be(_t.table+.3,6.6,5.4),st,X),bt,Ge(xe(T,.2,.5)))),ot.copy(Pe(Pe(be(_t.table,0,.1),be(_t.press,.2,0),X),dt,Ge(xe(T,.2,.5))))}let _r=be(_t.sew-3.4,1.6,.6),ls=["Operation 1 of 4: cup panels joined with a lockstitch seam","Operation 2 of 4: cups sewn onto the band","Operation 3 of 4: elastic edging with a 3-step zigzag","Operation 4 of 4: straps bar-tacked, hooks and eyes attached"],$a=e.querySelector(".q3op"),en=-1,E=(T,X)=>{let le=T.length,Te=qt(X)*(le-1),Fe=Math.min(le-2,Math.floor(Te)),dt=Te-Fe,st=T[Fe].clone().lerp(T[Fe+1],dt),bt=T[Math.max(0,Fe-3)],Qe=T[Math.min(le-1,Fe+4)];return Je(st,Qe.clone().sub(bt).normalize())},V=T=>T.map(X=>X[1]),K=(T,X,le)=>({q:Ie(T.q,X.q,le),pos:Pe(T.pos,X.pos,le),h:$t(T.h,X.h,le)});function ee(T){De.G.visible=!0,he.visible=_e.visible=T<.08;for(let Zt in F)F[Zt].visible=!1;let X=T<.3?0:T<.56?1:T<.81?2:3;X!==en&&$a&&(en=X,$a.textContent=ls[X]);let le=Ge(xe(T,0,.08)),Te=xe(T,.08,.27),Fe=Ge(xe(T,.27,.33)),dt=xe(T,.33,.54),st=Ge(xe(T,.54,.59)),bt=xe(T,.59,.79),Qe=Ge(xe(T,.81,.92)),pt=xe(T,.88,1);Br(),f.root.visible=!0,f.setCurl(Qe);let ht=f.halves[0],Ct=f.halves[1];Ct.H.visible=X>=1,Ct.H.position.x=-(1-Fe)*0+(X===1?(1-Fe)*2.4:0),ht.wing.visible=X>=1,ht.wing.position.x=X===1?-(1-Fe)*1.6:0,Ct.wing.visible=X>=1,f.gore.visible=f.bow.visible=X>=1,f.gore.position.y=X===1?(1-Fe)*.9:0,f.bow.visible=X>=2;for(let Zt of f.halves)Zt.elas.visible=X>=2,Zt.elas.position.y=X===2?-(1-st)*.5:0,Zt.trim.visible=X>=2,Zt.strapG.visible=X>=3,Zt.strapG.scale.setScalar(Math.max(.001,Ir(xe(T,.86,.96)))),Zt.tape.visible=X>=3,Zt.tape.scale.setScalar(Math.max(.001,Ir(xe(pt,.3,.7))));f.seam("cupSeam",X>0?1:Te,0),f.seam("cupSeam",1,1),ht.ridge.geometry.setDrawRange(0,X>0?1/0:Math.floor(Te*120)*36),f.seam("cupLow",X>1?1:X===1?dt:0,0),f.seam("cupLow",X>1?1:0,1),f.seam("band",X>2?1:X===2?bt:0,0),f.seam("band",X>2?1:0,1),f.seam("neck",X>2?1:0),f.seam("bar",xe(pt,.1,.5));let Ht=f.seamObj("cupSeam",0).path,or=V(f.seamPath("cupLow",0)),lr=[];for(let Zt=0;Zt<=60;Zt++){let Go=f.wingPt(2.08*Zt/60,-.575,0,0);Go.z=.008,lr.push(Go)}let xt;X===0?xt=E(Ht,Te):X===1?xt=T<.33?K(E(Ht,1),E(or,0),Fe):E(or,dt):xt=T<.59?K(E(or,1),E(lr,0),st):E(lr,bt);let cr={q:Za,pos:F.cupL.position.clone(),h:0};if(T<.08){let Zt=le;xt=K(cr,xt,Zt),xt.pos.y+=Math.sin(Zt*Math.PI)*1.2}let vr={q:G_,pos:_r.clone(),h:0},tr=xt.q,Ni=xt.pos;T>.81&&(tr=Ie(xt.q,vr.q,Qe),Ni=Pe(xt.pos,vr.pos,Qe)),ke(f.root,Ni,tr,Ze),m.visible=T>.9,m.position.set(_r.x,_r.y-1.05,_r.z);let hs=X===0?f.seamObj("cupSeam",0).mesh.count:X===1?f.seamObj("cupLow",0).mesh.count:f.seamObj("band",0).mesh.count,rn=T>.08&&T<.27||T>.33&&T<.54||T>.59&&T<.79?(hs+T*1997%1)*Math.PI*2:0,Oi=T>.81?0:xt.h;De.needleBar.position.y=Oi+.13*(.5+.5*Math.cos(rn)),De.presser.position.y=Oi,De.thr.position.y=.8+Oi;let us=be(_t.sew+1.5,1.75,2.7),an=be(_t.sew+2.2,2.5,3.9),fi=be(_t.sew+.1,.3,.15),nn=be(_t.sew+.2,.2,.4),sn=be(_r.x,1.8,7.4),oc=_r.clone().add(be(0,-.2,0)),ko=Ge(xe(T,.27,.35)),cs=Pe(us,an,ko),ds=Pe(fi,nn,ko);T<.08?(ze.copy(Pe(be(_t.press+.3,1.9,4.6),cs,le)),ot.copy(Pe(F.cupL.position.clone().add(be(-.6,.2,.03)),ds,le))):T>.81?(ze.copy(Pe(cs,sn,Qe)),ot.copy(Pe(ds,oc,Qe))):(ze.copy(cs).add(be(.15*Math.sin(T*4),0,0)),ot.copy(ds))}let W=be(_t.qc,1.45,0);function Se(T){Br();let X=Ge(xe(T,0,.12)),le=Pe(_r,W,X);os(le,Math.sin(T*Math.PI*2)*.12*(1-xe(T,.15,.25)));let Te=Ir(xe(T,.12,.2)),Fe=Ge(xe(T,.2,.4)),dt=xe(T,.46,.68),st=Ge(xe(T,.68,.76)),bt=Fe;T>.46&&(bt=Math.pow(1-dt,2)*Math.cos(dt*Math.PI*3.5)),f.setStretch(Math.max(-.08,bt));for(let[pt,ht]of ae.entries()){let Ct=pt?1:-1;ht.visible=T>.12&&T<.76;let Ht=f.wingPt(2.1,-.42,1,f.st.stretch);ht.position.set(le.x+Ct*-Ht.x+Ct*.12+Ct*(1-Te)*1.2+Ct*st*1.4,le.y-.42,le.z+Ht.z),ht.rotation.y=Ct*.45}let Qe=Ge(xe(T,.72,.86))*(1-xe(T,.95,1));b.visible=Qe>0,b.scale.set(Math.max(.001,4.4*Qe),.07,1),b.position.set(le.x-2.2*(1-Qe)*0,le.y-.575,le.z+.07),Ne.forEach((pt,ht)=>lt(pt,"on",T>.3+ht*.14)),lt(fe,"on",T>.88),ze.copy(Pe(be(_r.x,1.8,7.4),be(W.x,1.6,7.6),X)),ot.copy(Pe(_r.clone().add(be(0,-.2,0)),be(W.x,1.2,0),X))}let Le=be(_t.pack,1.5,0);function He(T){Br(),f.seam("bar",1);let X=Ge(xe(T,0,.1)),le=Pe(W,Le,X),Te=Ge(xe(T,.09,.2)),Fe=Ge(xe(T,.16,.3)),dt=xe(T,.22,.3),st=Ge(xe(T,.28,.34));f.setCurl(1-Te),f.setTuck(Te);for(let sn of f.halves)sn.strapG.scale.set(1,Math.max(.001,1-Te),Math.max(.001,1-Te)),sn.strapG.visible=Te<.97;f.halves[1].H.rotation.y=Fe*Math.PI,f.setDomeSide(1,1-2*Ge(dt));let bt=Ge(xe(T,.32,.46)),Qe=Ir(xe(T,.46,.52)),pt=Ge(xe(T,.52,.62)),ht=Ge(xe(T,.6,.7)),Ct=Ge(xe(T,.69,.76)),Ht=Ge(xe(T,.7,.76)),or=Ge(xe(T,.74,.79))*(1-Ge(xe(T,.845,.87))),lr=Ge(xe(T,.775,.85)),xt=xe(T,.855,.885),cr=xe(T,.88,.92),vr=Math.sin(Math.PI*xe(T,.91,.93)),tr=xe(T,.92,.945),Ni=le.clone().add(be(.58*st,-.28*st,0)),hs=be(0,-3.1*ht,0),rn=be(0,-3.6*lr,0),Oi=be().add(hs).add(rn);ke(f.root,Ni.clone().add(Oi),Or(0,0,0),be(1,1,$t(1,.55,bt))),f.root.visible=!0,m.visible=T<.32,m.position.set(le.x,le.y-1.05,0);let us=Le.clone().add(be(0,.02,0));Z.G.visible=bt>0,Z.G.position.copy(us.clone().add(be(0,-3.4*(1-bt),0)).add(Oi)),Z.seal.scale.y=Math.max(.001,Qe),Z.seal.visible=Qe>0,q.G.visible=pt>0,q.G.position.copy(Le.clone().add(be(0,-3.05+-2.6*(1-pt),0)).add(rn)),q.lidPivot.rotation.x=-1.95*(1-Ct),q.G.scale.z=1.45,te.G.visible=Ht>0,te.G.position.copy(Le.clone().add(be(0,-6.75+-3.2*(1-Ht),0)));let an=-.12-.22*Ge(xe(T,.9,.955))+.06*Math.sin(T*9);te.G.rotation.y=an,q.G.rotation.y=an*lr,Ct>=1&&(Z.G.visible=!1,f.root.visible=!1),Ht>0&&te.set({fill:$t(.22,1,Math.max(or,lr>0?1:0)),open:or,peel:xt,flap:cr,label:tr,press:vr});let fi=1.4-2.9*ht-3.4*lr,nn=$t(7.4,8.4,Ht);ze.copy(Pe(be(W.x,1.6,7.6),be(Le.x,fi+.35,nn),X)),ot.copy(Pe(be(W.x,1.2,0),be(Le.x,fi,0),X)),T<.12||(ze.set(Le.x+.4*Math.sin(T*3),fi+.4+1.5*or,nn),ot.set(Le.x,fi,0)),$.visible=pt>0,$.position.set(Le.x,fi-1.7-(Ht>0?.3:0),0),$.scale.setScalar(Ht>0?1.25:1)}let Ve=!1;function rt(T){Ve=!0;let X=1-Ge(xe(T,.3,.38)),le=Ge(xe(T,.06,.3)),Te=Ge(xe(T,.34,.46)),Fe=xe(T,.46,.76),dt=Ge(xe(T,.7,.79)),st=xe(T,.76,1),bt=Ge(xe(T,.8,.88)),Qe=150*Fe*Fe+(T>.76?(T-.76)*1e3:0),pt=26*Math.pow(st,1.6);de.G.position.set(Qe,1.3+pt,0),de.G.rotation.z=.17*dt-.05*Ge(st),de.gearG.scale.y=Math.max(.01,1-bt),de.nose.scale.y=Math.max(.01,1-bt),de.doorP.rotation.x=-1.9*X,de.lights.forEach((xt,cr)=>xt.visible=T>.4&&((it*1.6+cr*.3)%1<.12||cr===0&&it*1.1%1<.5)),Dt=T>.4,y.G.position.set(2.55-Te*7,0,2.75),y.G.rotation.y=0,y.G.visible=T<.5;let ht=be(2.55,.42,3.3),Ct=be(2.55,1,.85);k.visible=T<.33,k.position.copy(Pe(ht,Ct,le)),k.rotation.set(.26*(1-xe(T,.28,.31)),Math.PI/2,0),T>.29&&(k.position.z=$t(.85,.3,xe(T,.29,.33))),ge.position.set(Qe-.3,.02,0),ge.material.opacity=.55*Math.max(0,1-pt/6);let Ht=be(5.9,1.9,6.2),or=be(Qe*.75-2,2.4,19),lr=be(Math.min(Qe,260)*.6+30,6,30);if(T<.34)ze.copy(Ht),ot.set(2.55,1.05,.6);else if(T<.5){let xt=Ge(xe(T,.34,.5));ze.copy(Pe(Ht,be(-2,2.4,19),xt)),ot.copy(Pe(be(2.55,1.05,.6),be(0,1.6,0),xt))}else if(T<.8)ze.copy(or),ot.set(Qe,1.6+pt*.8,0);else{let xt=Ge(xe(T,.8,1));ze.set(Qe*.75-2+xt*(Qe*.25-12),2.4+pt*.55,19+xt*4),ot.set(Qe,1.6+pt*.9,0)}}function et(T){Dt=!0;let X=Math.sin(it*.72)*.025;Br();let le=Ge(xe(T,.12,.5)),Te=Ge(xe(T,.02,.3));q.G.visible=!0,q.G.position.copy(Le.clone().add(be(0,-.4,0))),q.G.scale.z=1.45,q.lidPivot.rotation.x=-1.95*Te,q.G.rotation.y=-.35+.25*Te+Ut+Math.sin(it*.22)*.006,Z.G.visible=!0,Z.seal.visible=!0,Z.seal.scale.y=1,Z.G.position.copy(q.G.position.clone().add(be(0,-.1+le*2.3+X,0))),Z.G.rotation.y=q.G.rotation.y,f.root.visible=!0,f.setCurl(0),f.setTuck(1);for(let st of f.halves)st.strapG.visible=!1;f.halves[1].H.rotation.y=Math.PI,f.setDomeSide(1,-1);let Fe=Z.G.position.clone().add(be(0,-.28+X*.45,0)),dt=be(.58,0,0).applyQuaternion(Or(0,q.G.rotation.y,0));f.root.position.copy(Fe.add(dt)),f.root.quaternion.copy(Or(0,q.G.rotation.y,Math.cos(it*.55)*.004)),f.root.scale.set(1,1,.55),$.visible=!0,$.position.set(Le.x,Le.y-1.9,0),$.scale.setScalar(1),ze.set(Le.x+.3,1.6+le*1.1,10.4),ot.set(Le.x,1.1+le*1.1,0),lt(Ae,"on",T>.55),lt(Oe,"on",T>.6&&Math.abs(Ut)<.02)}let Ke=[Ka,Di,Qa,ee,Se,He,rt,et],Ut=0;function Et(T){let X=xa.reduce((st,bt)=>st+bt,0),le=0,Te=0;for(;Te<xa.length-1&&!(T*X<le+xa[Te]);Te++)le+=xa[Te];let Fe=qt((T*X-le)/xa[Te]);gr(),Ve=!1,Dt=!1,Ke[Te](Fe),me.forEach((st,bt)=>{let Qe=0;bt===Te&&(Qe=(Te===0?1:xe(Fe,.02,.12))*(Te===Ke.length-1?1:1-xe(Fe,.9,.99))),ue(st,"opacity",Qe.toFixed(3)),ue(st,"transform",`translateY(${((1-Qe)*14).toFixed(1)}px)`),ue(st,"visibility",Qe>0?"visible":"hidden")}),Te!==4&&(Ne.forEach(st=>lt(st,"on",!1)),lt(fe,"on",!1)),Te!==7&&(lt(Ae,"on",!1),lt(Oe,"on",!1));let dt=0;if(Te===5&&(dt=xe(Fe,.96,1)),Te===6&&(dt=1-xe(Fe,0,.06)),ue(we,"opacity",dt.toFixed(3)),Dt&&!Ve){const st=a?.008:.02;ze.x+=Math.sin(it*.23)*st,ze.y+=Math.cos(it*.17)*st*.4}d.position.copy(ot).add(be(-3,5,5)),d.target.position.copy(ot),p.position.copy(ot).add(be(4,2.5,-4)),p.target.position.copy(ot),g.position.copy(ot).add(be(-2,.5,-4)),g.target.position.copy(ot),Yt>1.001&&ze.sub(ot).multiplyScalar(Yt).add(ot),ne.position.copy(ze),ne.lookAt(ot),St=Te}let Yt=1;function ur(){let T=i.clientWidth,X=i.clientHeight;n.setSize(T,X,!1),ne.aspect=T/X,ne.fov=T/X<.8?40:30,T/X<.8?ne.setViewOffset(T,X,0,X*.11,T,X):ne.setViewOffset(T,X,-T*(T>=900?.15:0),X*.03,T,X),ne.updateProjectionMatrix();let le=2*Math.atan(Math.tan(ne.fov*Math.PI/360)*ne.aspect),Te=2*Math.atan(Math.tan(15*Math.PI/180)*1.45);Yt=Math.min(2.1,Math.max(T/X<.8?1:1.45,Math.pow(Math.tan(Te/2)/Math.tan(le/2),.9)))}let ct=-1,je=0,Qr=!1,pi=0,sr=!0,Ma=null,Er=0,$r=n.getPixelRatio(),zt=()=>{let T=e.getBoundingClientRect(),X=T.height-innerHeight;return X>0?qt(-T.top/X):1};function Ur(T){je=0,T=T||performance.now();let X=Math.min(64,T-(pi||T));pi=T,it+=X/1e3;let le=Ma??zt();ct<0||Math.abs(le-ct)>.2?ct=le:ct+=(le-ct)*(1-Math.exp(-X/120));let Te=Math.abs(le-ct)>5e-5||Math.abs(Nt)>.001;(Te||Dt||sr)&&(Et(ct),n.render(Ve?pe:c,ne),sr=!1,X>0&&X<200&&(Er=X>30?Er+1:Math.max(0,Er-1),Er>12&&$r>1&&($r=Math.max(1,$r-.25),n.setPixelRatio($r),ur(),Er=0))),Qr&&(Te||Dt)?je=requestAnimationFrame(Ur):pi=0}let zr=()=>{Qr&&!je&&(je=requestAnimationFrame(Ur))},Nt=0,ei=!1,Sa=0,tn=T=>{St===7&&(ei=!0,Sa=T.clientX,Nt=0)},Fo=T=>{if(!ei)return;let X=T.clientX-Sa;Sa=T.clientX,Nt=X*.008,Ut+=Nt,sr=!0,zr()},Bo=()=>{if(!ei)return;ei=!1;let T=()=>{Nt*=.92,Ut+=Nt,sr=!0,Math.abs(Nt)>.001&&requestAnimationFrame(()=>{T(),zr()})};T()};i.addEventListener("pointerdown",tn),addEventListener("pointermove",Fo),addEventListener("pointerup",Bo);let zo=new IntersectionObserver(([T])=>{Qr=T.isIntersecting,Qr&&(sr=!0,zr())},{rootMargin:"200px 0px"});zo.observe(e);let Ho=()=>zr(),Vo=()=>{ur(),sr=!0,zr()};return addEventListener("scroll",Ho,{passive:!0}),addEventListener("resize",Vo,{passive:!0}),ur(),Et(zt()),n.render(c,ne),e.classList.add("ready"),n.compile(pe,ne),window.__q3={apply:T=>Et(T),set:T=>{Ma=T,ct=T,Et(T),n.render(Ve?pe:c,ne)},tick:T=>{it+=T}},()=>{zo.disconnect(),removeEventListener("scroll",Ho),removeEventListener("resize",Vo),removeEventListener("pointermove",Fo),removeEventListener("pointerup",Bo),je&&cancelAnimationFrame(je),n.dispose()}}var Fr={white:15986409,skin:14924959,black:2827559,blush:15715014,wine:8265260},No={everyday:{c:"white",satin:0,hooks:0},front:{c:"skin",satin:0,hooks:1},shaped:{c:"blush",satin:1,hooks:0},plus:{c:"wine",satin:0,hooks:0}},Bu=["everyday","front","shaped","plus"],zu=(e,t,r)=>new L(e,t,r);async function X_(e,t={}){let r=e.querySelector("canvas.scc"),i=e.querySelector(".sc-stage"),a=Math.min(innerWidth,innerHeight)<700,n=new ho({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(devicePixelRatio||1,a?1.5:1.8)),n.toneMapping=gs,n.toneMappingExposure=1.06,n.outputColorSpace=Pt;let o=new kn;o.environment=yu(n),o.environmentIntensity=.76;let s=new Ii(16773606,2.65);s.position.set(-3,5,5),o.add(s);let l=new Ii(16767458,1.95);l.position.set(4,2.5,-4),o.add(l);let h=new Ii(16770520,.8);h.position.set(-4,.5,-3),o.add(h),o.add(new Ro(16775413,12164256,.24));let u=Su(),c=Du(u);o.add(c.root),c.setDome(1),c.setCurl(1),c.setStretch(0),c.setTuck(0),c.seam("cupSeam",1),c.seam("cupLow",1),c.seam("neck",1),c.seam("band",1),c.seam("bar",1);let d=va(5,2,.6);d.position.y=-1.05,o.add(d);let p=new Ye;p.position.set(0,-.12,.04),c.root.add(p);let g=new re(new qe(.13,.5,.02),u.trim);p.add(g);for(let ae=0;ae<4;ae++){let b=new re(new ka(.03,.008,8,16,Math.PI),u.metal);b.position.set(0,-.19+ae*.125,.016),b.rotation.z=Math.PI/2,p.add(b)}p.visible=!1;let _=new Ye;o.add(_);let f=["32","34","36","38","40","42","44","46","48","50","A","B","C","D","DD"].map((ae,b)=>{let Z=er(256,128,(te,$,pe)=>{te.clearRect(0,0,$,pe),te.fillStyle=b<10?"#B3121F":"#1F1718",te.font=`${b<10?"400":"500"} 92px "Bodoni Moda",Didot,Georgia,serif`,te.textAlign="center",te.textBaseline="middle",te.fillText(ae,$/2,pe/2+4)}),q=new qh(new uo({map:Z,transparent:!0,depthWrite:!1}));return q.scale.set(.8,.4,1),_.add(q),q}),m=new hr(30,1,.05,100),v={c:new Xe,t:new Xe,s:new Xe},x=t.pick||null,M=0,C=!0;function R(ae,b){}function U(ae){v.c.setHex(ae),u.cotton.color.copy(v.c),u.trim.color.copy(v.c).multiplyScalar(.95),u.strap.color.copy(v.c).multiplyScalar(.97),u.satin.color.copy(v.c).lerp(new Xe(16777215),.08)}let F=(ae,b,Z)=>new Xe(ae).lerp(new Xe(b),Z).getHex();function S(ae){u.cotton.roughness=$t(.72,.3,ae),u.cotton.sheenRoughness=$t(.38,.16,ae),u.cotton.normalScale.setScalar($t(.68,.07,ae)),u.cotton.clearcoat=.22*ae;for(let b of c.halves)b.ridge.visible=ae<.5,b.seams.cupSeam.mesh.visible=ae<.5}let A=[...e.querySelectorAll("[data-beat]")],z=[...e.querySelectorAll("[data-sw]")],j=[...e.querySelectorAll("[data-nb]")],se=(ae,b,Z)=>{ae&&ae["_"+b]!==Z&&(ae["_"+b]=Z,ae.style[b]=Z)},I=(ae,b,Z)=>{ae&&ae["_c"+b]!==Z&&(ae["_c"+b]=Z,ae.classList.toggle(b,Z))};function P(ae){let b=xe(ae,.3,.7)*4,Z=Math.min(3,Math.floor(b));return[Z,b-Z]}function B(ae){let b=ae<.12?0:ae<.3?1:ae<.7?2:ae<.82?3:4;A.forEach(fe=>{let we=+fe.dataset.beat===b;I(fe,"on",we)});let Z=Fr.skin,q=0,te=0;if(b<=1){let fe=xe(ae,.12,.3)*3,we=[Fr.skin,Fr.white,Fr.black,Fr.blush],Ae=Math.min(2,Math.floor(fe)),Oe=Ge(qt(fe-Ae));Z=F(we[Ae],we[Ae+1],ae<.12?0:Oe);let ue=ae<.12?0:Math.min(3,Math.round(fe));z.forEach((lt,ke)=>I(lt,"on",ke===ue))}else if(b===2){let[fe,we]=P(ae),Ae=No[Bu[fe]],Oe=No[Bu[Math.min(3,fe+1)]],ue=Ge(xe(we,.72,1));Z=F(Fr[Ae.c],Fr[Oe.c],ue),q=$t(Ae.satin,Oe.satin,ue),te=$t(Ae.hooks,Oe.hooks,ue),j.forEach((lt,ke)=>{I(lt,"on",ke===fe)})}else{let fe=No[x||"everyday"],we=b===4?1:0;Z=b===4?Fr[fe.c]:Fr.wine,q=b===4?fe.satin:0,te=b===4?fe.hooks:0,b===3&&(Z=Fr.wine)}U(Z),S(q),p.visible=te>.05,p.scale.setScalar(Math.max(.001,te)),c.bow.visible=te<.5;let $=Ir(xe(ae,0,.1)),pe=ae*Math.PI*2.2,ie=(1-$)*1.2+Math.sin(pe)*.42+(b===2?Math.sin(xe(ae,.3,.7)*Math.PI*8)*.08:0),de=.25+(1-$)*1.4+Math.sin(M*.72)*.035+Math.sin(M*1.4)*.01,w=0;if(b===4){let fe=Ge(xe(ae,.82,.9));ie=$t(ie,-.25,fe),w=0}c.root.position.set(w,de,0),c.root.rotation.set(-.075+Math.sin(M*.5)*.007,ie,Math.cos(M*.63)*.005),c.root.scale.setScalar(1+Math.sin(M*.76)*.0025),d.position.x=w,d.material.opacity=.56*$*(.96+.04*Math.cos(M*.72));let y=b===3?Ge(xe(ae,.7,.75))*(1-Ge(xe(ae,.79,.82))):0;_.visible=y>0,_.position.y=.35,f.forEach((fe,we)=>{let Ae=we/f.length*Math.PI*2+ae*14+M*.15,Oe=J?1.55:2.55;fe.position.set(Math.cos(Ae)*Oe,Math.sin(Ae*2)*.25+(we<10?.25:-.35),Math.sin(Ae)*Oe*.55),fe.material.opacity=y*(.45+.55*Math.max(0,Math.sin(Ae)+.3))});let[k,ge]=P(ae),ne=b===2&&k===1?Math.sin(Math.min(1,ge/.72)*Math.PI):0,me=(J?$t(7.6,5.6,ne):$t(10.4,7.6,ne))+(b===3?1.6*y:0),Ne=.75-.2*ne;m.position.set(Math.sin(ae*.9)*.6+Math.sin(M*.18)*(a?.012:.03),Ne+.3+Math.cos(M*.24)*(a?.006:.012),me),m.lookAt(0,.45-.35*ne,0),Q>1&&m.position.sub(zu(0,.45,0)).multiplyScalar(Q).add(zu(0,.45,0))}let Q=1,J=!1;function Y(){let ae=i.clientWidth,b=i.clientHeight;n.setSize(ae,b,!1),m.aspect=ae/b,J=ae/b<.8,m.fov=ae/b<.8?38:30,ae/b<.8?m.setViewOffset(ae,b,0,b*.02,ae,b):m.setViewOffset(ae,b,-ae*(ae>=900?.17:0),0,ae,b),m.updateProjectionMatrix();let Z=2*Math.atan(Math.tan(m.fov*Math.PI/360)*m.aspect),q=2*Math.atan(Math.tan(15*Math.PI/180)*1.45);Q=Math.min(2.2,Math.max(1,Math.pow(Math.tan(q/2)/Math.tan(Z/2),.9)))}let D=-1,H=0,O=!1,G=0,oe=null,he=()=>{let ae=e.getBoundingClientRect(),b=ae.height-innerHeight;return b>0?qt(-ae.top/b):1};function _e(ae){H=0,ae=ae||performance.now();let b=Math.min(64,ae-(G||ae));G=ae,M+=b/1e3;let Z=oe??he();D<0||Math.abs(Z-D)>.25?D=Z:D+=(Z-D)*(1-Math.exp(-b/110)),B(D),n.render(o,m),O?H=requestAnimationFrame(_e):G=0}let Re=()=>{O&&!H&&(H=requestAnimationFrame(_e))},De=new IntersectionObserver(([ae])=>{O=ae.isIntersecting,Re()},{rootMargin:"100px 0px"});De.observe(e);let Ee=()=>{Y(),Re()};return addEventListener("resize",Ee,{passive:!0}),Y(),B(he()),n.render(o,m),e.classList.add("ready"),window.__sc={set:ae=>{oe=ae,D=ae,B(ae),n.render(o,m)}},{setPick(ae){x=ae,Re()},stop(){De.disconnect(),removeEventListener("resize",Ee),H&&cancelAnimationFrame(H),n.dispose()}}}export{xa as WT,W_ as start,X_ as startShowcase};
