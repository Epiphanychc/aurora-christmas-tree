(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const ye={recipientName:"亲爱的你",senderName:"你的星光",bgmPath:"./audio/bgm.mp3",mountainReveal:{message:"",subtitle:"流星坠落的方向，也是我永远望向你的方向"},memories:[{id:1,title:"记忆星光 01",date:"2026",caption:"",photo:"",placeholderPalette:["#1e1b4b","#6d28d9","#f472b6"],placeholderSymbol:"✦"},{id:2,title:"记忆星光 02",date:"2026",caption:"",photo:"",placeholderPalette:["#0f172a","#0284c7","#c084fc"],placeholderSymbol:"☾"},{id:3,title:"记忆星光 03",date:"2026",caption:"",photo:"",placeholderPalette:["#064e3b","#0d9488","#5eead4"],placeholderSymbol:"✧"},{id:4,title:"记忆星光 04",date:"2026",caption:"",photo:"",placeholderPalette:["#3b0764","#a855f7","#fb7185"],placeholderSymbol:"❋"},{id:5,title:"记忆星光 05",date:"2026",caption:"",photo:"",placeholderPalette:["#082f49","#2563eb","#67e8f9"],placeholderSymbol:"❄"},{id:6,title:"记忆星光 06",date:"2026",caption:"",photo:"",placeholderPalette:["#312e81","#7c3aed","#f9a8d4"],placeholderSymbol:"✵"},{id:7,title:"记忆星光 07",date:"2026",caption:"",photo:"",placeholderPalette:["#172554","#6366f1","#f0abfc"],placeholderSymbol:"❅"},{id:8,title:"记忆星光 08",date:"2026",caption:"",photo:"",placeholderPalette:["#1e1b4b","#db2777","#fbcfe8"],placeholderSymbol:"♥"},{id:9,title:"记忆星光 09",date:"2026",caption:"",photo:"",placeholderPalette:["#042f2e","#0891b2","#c084fc"],placeholderSymbol:"★"}],loveLetter:{heading:"",dateLine:"2026 年圣诞夜 · 极光流星雨下",paragraphs:[],signature:""}};class Af{constructor(t){this.bgmPath=t}ctx=null;analyser=null;masterGain=null;freqData=null;audioEl=null;mediaSource=null;usingSynth=!1;synthTimer=null;synthStep=0;isStarted=!1;isMuted=!1;smoothed={bass:0,mid:0,treble:0,energy:0,beatPulse:0};prevBass=0;async unlockAndStart(){if(this.isStarted)return this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume(),{mode:this.usingSynth?"synth":"file"};const t=window.AudioContext||window.webkitAudioContext;return this.ctx=new t,this.ctx.state==="suspended"&&await this.ctx.resume(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=512,this.analyser.smoothingTimeConstant=.82,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount)),this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(1e-4,this.ctx.currentTime),this.masterGain.gain.exponentialRampToValueAtTime(.75,this.ctx.currentTime+2.2),this.masterGain.connect(this.analyser),this.analyser.connect(this.ctx.destination),this.isStarted=!0,await this.tryLoadAudioFile()||(this.usingSynth=!0,this.startMusicBoxSynth()),{mode:this.usingSynth?"synth":"file"}}async tryLoadAudioFile(){if(!this.ctx||!this.masterGain)return!1;try{const t=await fetch(this.bgmPath,{method:"HEAD"}),e=t.headers.get("content-type")||"";if(!t.ok||e.includes("text/html"))return!1;const i=new Audio(this.bgmPath);return i.loop=!0,i.crossOrigin="anonymous",this.audioEl=i,this.mediaSource=this.ctx.createMediaElementSource(i),this.mediaSource.connect(this.masterGain),await i.play(),!0}catch{return!1}}startMusicBoxSynth(){if(!this.ctx||!this.masterGain)return;const t=[{freq:523.25,bass:174.61,pad:[261.63,329.63,392]},{freq:587.33},{freq:523.25},{freq:440,bass:130.81},{freq:659.25},{freq:523.25},{freq:587.33,bass:146.83,pad:[293.66,349.23,440]},{freq:523.25},{freq:440},{freq:392,bass:196},{freq:587.33},{freq:659.25},{freq:783.99,bass:174.61,pad:[349.23,440,523.25]},{freq:698.46},{freq:659.25},{freq:587.33,bass:130.81},{freq:523.25},{freq:659.25},{freq:698.46,bass:116.54,pad:[233.08,293.66,349.23]},{freq:659.25},{freq:523.25},{freq:587.33,bass:130.81},{freq:523.25},{freq:440}],e=()=>{if(!this.ctx||!this.masterGain||this.isMuted)return;const i=this.ctx.currentTime,n=t[this.synthStep%t.length];this.synthStep++,n.freq&&(this.triggerBellNote(n.freq,i,.24,2.4),this.triggerBellNote(n.freq*2,i+.015,.045,1.3)),n.bass&&this.triggerWarmBass(n.bass,i,.22,2.2),n.pad&&n.pad.forEach(s=>{this.triggerWarmPad(s,i,.055,3.6)})};e(),this.synthTimer=window.setInterval(e,620)}triggerBellNote(t,e,i,n){if(!this.ctx||!this.masterGain)return;const s=this.ctx.createOscillator(),o=this.ctx.createOscillator(),a=this.ctx.createGain(),l=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(t,e),o.type="triangle",o.frequency.setValueAtTime(t*3,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(i,e+.018),a.gain.exponentialRampToValueAtTime(1e-4,e+n),l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i*.16,e+.01),l.gain.exponentialRampToValueAtTime(1e-4,e+n*.45),s.connect(a),o.connect(l),l.connect(a),a.connect(this.masterGain),s.start(e),o.start(e),s.stop(e+n+.05),o.stop(e+n+.05)}triggerWarmBass(t,e,i,n){if(!this.ctx||!this.masterGain)return;const s=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(t,e),o.type="lowpass",o.frequency.setValueAtTime(280,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(i,e+.08),a.gain.exponentialRampToValueAtTime(1e-4,e+n),s.connect(o),o.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+n+.05)}triggerWarmPad(t,e,i,n){if(!this.ctx||!this.masterGain)return;const s=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),a=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(t,e),o.type="lowpass",o.frequency.setValueAtTime(900,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(i,e+.9),a.gain.exponentialRampToValueAtTime(1e-4,e+n),s.connect(o),o.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+n+.05)}playChime(t=1){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime;[587.33,880,1174.66].forEach((n,s)=>{this.triggerBellNote(n*t,e+s*.065,.14,1.3)})}playWhistle(){if(!this.ctx||!this.masterGain||this.isMuted)return;const t=this.ctx.currentTime,e=(i,n,s,o,a)=>{if(!this.ctx||!this.masterGain)return;const l=this.ctx.createOscillator(),c=this.ctx.createOscillator(),h=this.ctx.createGain(),u=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(i,s),l.frequency.exponentialRampToValueAtTime(n,s+o*.85),c.type="sine",c.frequency.setValueAtTime(6.5,s),h.gain.setValueAtTime(14,s),c.connect(h),h.connect(l.frequency),u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(a,s+.045),u.gain.setValueAtTime(a*.9,s+o*.7),u.gain.exponentialRampToValueAtTime(1e-4,s+o),l.connect(u),u.connect(this.masterGain),l.start(s),c.start(s),l.stop(s+o+.04),c.stop(s+o+.04)};e(1318.5,1661.2,t,.2,.14),e(1568,2093,t+.24,.28,.16)}toggleMute(){if(!this.ctx||!this.masterGain)return!1;this.isMuted=!this.isMuted;const t=this.ctx.currentTime;return this.masterGain.gain.cancelScheduledValues(t),this.isMuted?(this.masterGain.gain.setTargetAtTime(1e-4,t,.12),this.audioEl&&this.audioEl.pause()):(this.ctx.state==="suspended"&&this.ctx.resume(),this.masterGain.gain.setTargetAtTime(.75,t,.2),this.audioEl&&this.audioEl.play()),this.isMuted}getMuted(){return this.isMuted}getModeLabel(){return this.usingSynth?"星夜八音盒":"圣诞旋律"}update(t){if(!this.analyser||!this.freqData||!this.isStarted||this.isMuted){const l=.12+.08*Math.sin(t*1.6);return this.smoothed.bass+=(l-this.smoothed.bass)*.08,this.smoothed.mid+=(l*.8-this.smoothed.mid)*.08,this.smoothed.treble+=(l*.6-this.smoothed.treble)*.08,this.smoothed.energy+=(l-this.smoothed.energy)*.08,this.smoothed.beatPulse*=.9,this.smoothed}this.analyser.getByteFrequencyData(this.freqData);const e=(l,c)=>{let h=0;const u=Math.min(c,this.freqData.length);for(let d=l;d<u;d++)h+=this.freqData[d];return h/Math.max(1,u-l)/255},i=Math.min(1,e(1,14)*1.45),n=Math.min(1,e(14,56)*1.55),s=Math.min(1,e(56,140)*1.75),o=i*.45+n*.35+s*.2;this.smoothed.bass+=(i-this.smoothed.bass)*.16,this.smoothed.mid+=(n-this.smoothed.mid)*.16,this.smoothed.treble+=(s-this.smoothed.treble)*.18,this.smoothed.energy+=(o-this.smoothed.energy)*.14;const a=i-this.prevBass;return a>.055&&i>.2?this.smoothed.beatPulse=Math.min(1,this.smoothed.beatPulse+a*3):this.smoothed.beatPulse*=.91,this.prevBass=i,this.smoothed}dispose(){this.synthTimer!==null&&window.clearInterval(this.synthTimer),this.audioEl&&this.audioEl.pause(),this.ctx&&this.ctx.close()}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pc="174",Vr={ROTATE:0,DOLLY:1,PAN:2},zr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cf=0,ih=1,Pf=2,ku=1,Rf=2,an=3,On=0,ii=1,Pe=2,un=0,or=1,le=2,nh=3,rh=4,Df=5,tr=100,Lf=101,If=102,Of=103,Uf=104,Ff=200,Nf=201,Bf=202,zf=203,dl=204,fl=205,kf=206,Gf=207,Hf=208,Vf=209,Wf=210,Xf=211,Yf=212,qf=213,jf=214,pl=0,ml=1,gl=2,Kr=3,vl=4,_l=5,xl=6,yl=7,Gu=0,Zf=1,Kf=2,Dn=0,$f=1,Jf=2,Qf=3,Hu=4,tp=5,ep=6,ip=7,Vu=300,$r=301,Jr=302,Ml=303,bl=304,ua=306,Sl=1e3,nr=1001,wl=1002,Mi=1003,np=1004,no=1005,Yi=1006,ya=1007,rr=1008,pn=1009,Wu=1010,Xu=1011,Bs=1012,mc=1013,dr=1014,qi=1015,dn=1016,gc=1017,vc=1018,Qr=1020,Yu=35902,qu=1021,ju=1022,ki=1023,Zu=1024,Ku=1025,Wr=1026,ts=1027,_c=1028,xc=1029,$u=1030,yc=1031,Mc=1033,Bo=33776,zo=33777,ko=33778,Go=33779,Tl=35840,El=35841,Al=35842,Cl=35843,Pl=36196,Rl=37492,Dl=37496,Ll=37808,Il=37809,Ol=37810,Ul=37811,Fl=37812,Nl=37813,Bl=37814,zl=37815,kl=37816,Gl=37817,Hl=37818,Vl=37819,Wl=37820,Xl=37821,Ho=36492,Yl=36494,ql=36495,Ju=36283,jl=36284,Zl=36285,Kl=36286,rp=3200,sp=3201,Qu=0,op=1,En="",Di="srgb",es="srgb-linear",jo="linear",ue="srgb",br=7680,sh=519,ap=512,lp=513,cp=514,td=515,hp=516,up=517,dp=518,fp=519,oh=35044,ah="300 es",hn=2e3,Zo=2001;class pr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lh=1234567;const Ds=Math.PI/180,zs=180/Math.PI;function cs(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[r&255]+Xe[r>>8&255]+Xe[r>>16&255]+Xe[r>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function Vt(r,t,e){return Math.max(t,Math.min(e,r))}function bc(r,t){return(r%t+t)%t}function pp(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function mp(r,t,e){return r!==t?(e-r)/(t-r):0}function Ls(r,t,e){return(1-e)*r+e*t}function gp(r,t,e,i){return Ls(r,t,1-Math.exp(-e*i))}function vp(r,t=1){return t-Math.abs(bc(r,t*2)-t)}function _p(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function xp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function yp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Mp(r,t){return r+Math.random()*(t-r)}function bp(r){return r*(.5-Math.random())}function Sp(r){r!==void 0&&(lh=r);let t=lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wp(r){return r*Ds}function Tp(r){return r*zs}function Ep(r){return(r&r-1)===0&&r!==0}function Ap(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Cp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Pp(r,t,e,i,n){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),d=o((t-i)/2),f=s((i-t)/2),v=o((i-t)/2);switch(n){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*v,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*v,a*c);break;case"ZYZ":r.set(l*v,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Br(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function $e(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Yt={DEG2RAD:Ds,RAD2DEG:zs,generateUUID:cs,clamp:Vt,euclideanModulo:bc,mapLinear:pp,inverseLerp:mp,lerp:Ls,damp:gp,pingpong:vp,smoothstep:_p,smootherstep:xp,randInt:yp,randFloat:Mp,randFloatSpread:bp,seededRandom:Sp,degToRad:wp,radToDeg:Tp,isPowerOfTwo:Ep,ceilPowerOfTwo:Ap,floorPowerOfTwo:Cp,setQuaternionFromProperEuler:Pp,normalize:$e,denormalize:Br};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,i,n,s,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],v=i[8],g=n[0],m=n[3],p=n[6],x=n[1],y=n[4],_=n[7],S=n[2],T=n[5],w=n[8];return s[0]=o*g+a*x+l*S,s[3]=o*m+a*y+l*T,s[6]=o*p+a*_+l*w,s[1]=c*g+h*x+u*S,s[4]=c*m+h*y+u*T,s[7]=c*p+h*_+u*w,s[2]=d*g+f*x+v*S,s[5]=d*m+f*y+v*T,s[8]=d*p+f*_+v*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,v=e*u+i*d+n*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=u*g,t[1]=(n*c-h*i)*g,t[2]=(a*i-n*o)*g,t[3]=d*g,t[4]=(h*e-n*l)*g,t[5]=(n*s-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new Wt;function ed(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ko(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Rp(){const r=Ko("canvas");return r.style.display="block",r}const ch={};function Kn(r){r in ch||(ch[r]=!0,console.warn(r))}function Dp(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Lp(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ip(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const hh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){const r={enabled:!0,workingColorSpace:es,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ue&&(n.r=fn(n.r),n.g=fn(n.g),n.b=fn(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(n.r=Xr(n.r),n.g=Xr(n.g),n.b=Xr(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===En?jo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[es]:{primaries:t,whitePoint:i,transfer:jo,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),r}const se=Op();function fn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Xr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Sr;class Up{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Sr===void 0&&(Sr=Ko("canvas")),Sr.width=t.width,Sr.height=t.height;const i=Sr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Sr}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ko("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=fn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fn(e[i]/255)*255):e[i]=fn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fp=0;class Sc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(ba(n[o].image)):s.push(ba(n[o]))}else s=ba(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function ba(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Up.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Np=0;class ni extends pr{constructor(t=ni.DEFAULT_IMAGE,e=ni.DEFAULT_MAPPING,i=nr,n=nr,s=Yi,o=rr,a=ki,l=pn,c=ni.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=cs(),this.name="",this.source=new Sc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sl:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sl:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Vu;ni.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,i=0,n=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,S=(p+1)/2,T=(h+d)/4,w=(u+g)/4,A=(v+m)/4;return y>_&&y>S?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=T/i,s=w/i):_>S?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=T/n,s=A/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=w/s,n=A/s),this.set(i,n,s,e),this}let x=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bp extends pr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new ni(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Sc(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends Bp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class id extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zp extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fr{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=s[o+0],f=s[o+1],v=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==v){let m=1-a;const p=l*d+c*f+h*v+u*g,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const S=Math.sqrt(y),T=Math.atan2(S,p*x);m=Math.sin(m*T)/S,a=Math.sin(a*T)/S}const _=a*x;if(l=l*m+d*_,c=c*m+f*_,h=h*m+v*_,u=u*m+g*_,m===1-a){const S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],v=s[o+3];return t[e]=a*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-a*f,t[e+2]=c*v+h*f+a*d-l*u,t[e+3]=h*v-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(s/2),d=l(i/2),f=l(n/2),v=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,i=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=n+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new E,dh=new fr;class mr{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(s,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),so.subVectors(this.max,vs),wr.subVectors(t.a,vs),Tr.subVectors(t.b,vs),Er.subVectors(t.c,vs),xn.subVectors(Tr,wr),yn.subVectors(Er,Tr),Hn.subVectors(wr,Er);let e=[0,-xn.z,xn.y,0,-yn.z,yn.y,0,-Hn.z,Hn.y,xn.z,0,-xn.x,yn.z,0,-yn.x,Hn.z,0,-Hn.x,-xn.y,xn.x,0,-yn.y,yn.x,0,-Hn.y,Hn.x,0];return!wa(e,wr,Tr,Er,so)||(e=[1,0,0,0,1,0,0,0,1],!wa(e,wr,Tr,Er,so))?!1:(oo.crossVectors(xn,yn),e=[oo.x,oo.y,oo.z],wa(e,wr,Tr,Er,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ji=[new E,new E,new E,new E,new E,new E,new E,new E],Fi=new E,ro=new mr,wr=new E,Tr=new E,Er=new E,xn=new E,yn=new E,Hn=new E,vs=new E,so=new E,oo=new E,Vn=new E;function wa(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Vn.fromArray(r,s);const a=n.x*Math.abs(Vn.x)+n.y*Math.abs(Vn.y)+n.z*Math.abs(Vn.z),l=t.dot(Vn),c=e.dot(Vn),h=i.dot(Vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const kp=new mr,_s=new E,Ta=new E;class gr{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):kp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);const e=_s.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(_s,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(Ta)),this.expandByPoint(_s.copy(t.center).sub(Ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Qi=new E,Ea=new E,ao=new E,Mn=new E,Aa=new E,lo=new E,Ca=new E;class Zs{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ea.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(Ea);const s=t.distanceTo(e)*.5,o=-this.direction.dot(ao),a=Mn.dot(this.direction),l=-Mn.dot(ao),c=Mn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,v;if(h>0)if(u=o*l-a,d=o*a-l,v=s*h,u>=0)if(d>=-v)if(d<=v){const g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ea).addScaledVector(ao,d),f}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);const i=Qi.dot(this.direction),n=Qi.dot(Qi)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,i,n,s){Aa.subVectors(e,t),lo.subVectors(i,t),Ca.crossVectors(Aa,lo);let o=this.direction.dot(Ca),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mn.subVectors(this.origin,t);const l=a*this.direction.dot(lo.crossVectors(Mn,lo));if(l<0)return null;const c=a*this.direction.dot(Aa.cross(Mn));if(c<0||l+c>o)return null;const h=-a*Mn.dot(Ca);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,i,n,s,o,a,l,c,h,u,d,f,v,g,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,u,d,f,v,g,m)}set(t,e,i,n,s,o,a,l,c,h,u,d,f,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Ar.setFromMatrixColumn(t,0).length(),s=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d+g*a,e[4]=v*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-v,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=v*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-g*u}else if(t.order==="XZY"){const d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Hp)}lookAt(t,e,i){const n=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),bn.crossVectors(i,pi),bn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),bn.crossVectors(i,pi)),bn.normalize(),co.crossVectors(pi,bn),n[0]=bn.x,n[4]=co.x,n[8]=pi.x,n[1]=bn.y,n[5]=co.y,n[9]=pi.y,n[2]=bn.z,n[6]=co.z,n[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],v=i[2],g=i[6],m=i[10],p=i[14],x=i[3],y=i[7],_=i[11],S=i[15],T=n[0],w=n[4],A=n[8],M=n[12],b=n[1],R=n[5],U=n[9],I=n[13],V=n[2],k=n[6],O=n[10],G=n[14],B=n[3],J=n[7],st=n[11],pt=n[15];return s[0]=o*T+a*b+l*V+c*B,s[4]=o*w+a*R+l*k+c*J,s[8]=o*A+a*U+l*O+c*st,s[12]=o*M+a*I+l*G+c*pt,s[1]=h*T+u*b+d*V+f*B,s[5]=h*w+u*R+d*k+f*J,s[9]=h*A+u*U+d*O+f*st,s[13]=h*M+u*I+d*G+f*pt,s[2]=v*T+g*b+m*V+p*B,s[6]=v*w+g*R+m*k+p*J,s[10]=v*A+g*U+m*O+p*st,s[14]=v*M+g*I+m*G+p*pt,s[3]=x*T+y*b+_*V+S*B,s[7]=x*w+y*R+_*k+S*J,s[11]=x*A+y*U+_*O+S*st,s[15]=x*M+y*I+_*G+S*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+s*l*u-n*c*u-s*a*d+i*c*d+n*a*f-i*l*f)+g*(+e*l*f-e*c*d+s*o*d-n*o*f+n*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],x=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,y=v*d*c-h*m*c-v*l*f+o*m*f+h*l*p-o*d*p,_=h*g*c-v*u*c+v*a*f-o*g*f-h*a*p+o*u*p,S=v*u*l-h*g*l-v*a*d+o*g*d+h*a*m-o*u*m,T=e*x+i*y+n*_+s*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=x*w,t[1]=(g*d*s-u*m*s-g*n*f+i*m*f+u*n*p-i*d*p)*w,t[2]=(a*m*s-g*l*s+g*n*c-i*m*c-a*n*p+i*l*p)*w,t[3]=(u*l*s-a*d*s-u*n*c+i*d*c+a*n*f-i*l*f)*w,t[4]=y*w,t[5]=(h*m*s-v*d*s+v*n*f-e*m*f-h*n*p+e*d*p)*w,t[6]=(v*l*s-o*m*s-v*n*c+e*m*c+o*n*p-e*l*p)*w,t[7]=(o*d*s-h*l*s+h*n*c-e*d*c-o*n*f+e*l*f)*w,t[8]=_*w,t[9]=(v*u*s-h*g*s-v*i*f+e*g*f+h*i*p-e*u*p)*w,t[10]=(o*g*s-v*a*s+v*i*c-e*g*c-o*i*p+e*a*p)*w,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*f-e*a*f)*w,t[12]=S*w,t[13]=(h*g*n-v*u*n+v*i*d-e*g*d-h*i*m+e*u*m)*w,t[14]=(v*a*n-o*g*n-v*i*l+e*g*l+o*i*m-e*a*m)*w,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*w,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,v=s*u,g=o*h,m=o*u,p=a*u,x=l*c,y=l*h,_=l*u,S=i.x,T=i.y,w=i.z;return n[0]=(1-(g+p))*S,n[1]=(f+_)*S,n[2]=(v-y)*S,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(d+p))*T,n[6]=(m+x)*T,n[7]=0,n[8]=(v+y)*w,n[9]=(m-x)*w,n[10]=(1-(d+g))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Ar.set(n[0],n[1],n[2]).length();const o=Ar.set(n[4],n[5],n[6]).length(),a=Ar.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Ni.copy(this);const c=1/s,h=1/o,u=1/a;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=hn){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,v;if(a===hn)f=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Zo)f=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=hn){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-s),d=(e+t)*c,f=(i+n)*h;let v,g;if(a===hn)v=(o+s)*u,g=-2*u;else if(a===Zo)v=s*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ar=new E,Ni=new ce,Gp=new E(0,0,0),Hp=new E(1,1,1),bn=new E,co=new E,pi=new E,fh=new ce,ph=new fr;class bi{constructor(t=0,e=0,i=0,n=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ph.setFromEuler(this),this.setFromQuaternion(ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class wc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vp=0;const mh=new E,Cr=new fr,tn=new ce,ho=new E,xs=new E,Wp=new E,Xp=new fr,gh=new E(1,0,0),vh=new E(0,1,0),_h=new E(0,0,1),xh={type:"added"},Yp={type:"removed"},Pr={type:"childadded",child:null},Pa={type:"childremoved",child:null};class Fe extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new E,e=new bi,i=new fr,n=new E(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ce},normalMatrix:{value:new Wt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(gh,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return mh.copy(t).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gh,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ho.copy(t):ho.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(xs,ho,this.up):tn.lookAt(ho,xs,this.up),this.quaternion.setFromRotationMatrix(tn),n&&(tn.extractRotation(n.matrixWorld),Cr.setFromRotationMatrix(tn),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xh),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yp),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xh),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=n,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Fe.DEFAULT_UP=new E(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new E,en=new E,Ra=new E,nn=new E,Rr=new E,Dr=new E,yh=new E,Da=new E,La=new E,Ia=new E,Oa=new pe,Ua=new pe,Fa=new pe;class zi{constructor(t=new E,e=new E,i=new E){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Bi.subVectors(t,e),n.cross(Bi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Bi.subVectors(n,e),en.subVectors(i,e),Ra.subVectors(t,e);const o=Bi.dot(Bi),a=Bi.dot(en),l=Bi.dot(Ra),c=en.dot(en),h=en.dot(Ra),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,v=(o*h-a*l)*d;return s.set(1-f-v,v,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,nn.x),l.addScaledVector(o,nn.y),l.addScaledVector(a,nn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return Oa.setScalar(0),Ua.setScalar(0),Fa.setScalar(0),Oa.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,i),Fa.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Oa,s.x),o.addScaledVector(Ua,s.y),o.addScaledVector(Fa,s.z),o}static isFrontFacing(t,e,i,n){return Bi.subVectors(i,e),en.subVectors(t,e),Bi.cross(en).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),en.subVectors(this.a,this.b),Bi.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return zi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return zi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,a;Rr.subVectors(n,i),Dr.subVectors(s,i),Da.subVectors(t,i);const l=Rr.dot(Da),c=Dr.dot(Da);if(l<=0&&c<=0)return e.copy(i);La.subVectors(t,n);const h=Rr.dot(La),u=Dr.dot(La);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Rr,o);Ia.subVectors(t,s);const f=Rr.dot(Ia),v=Dr.dot(Ia);if(v>=0&&f<=v)return e.copy(s);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(Dr,a);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return yh.subVectors(s,n),a=(u-h)/(u-h+(f-v)),e.copy(n).addScaledVector(yh,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(i).addScaledVector(Rr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Na(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Q{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=se.workingColorSpace){if(t=bc(t,1),e=Vt(e,0,1),i=Vt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Na(o,s,t+1/3),this.g=Na(o,s,t),this.b=Na(o,s,t-1/3)}return se.toWorkingColorSpace(this,n),this}setStyle(t,e=Di){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Di){const i=nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fn(t.r),this.g=fn(t.g),this.b=fn(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Di){return se.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Vt(Ye.r*255,0,255))*65536+Math.round(Vt(Ye.g*255,0,255))*256+Math.round(Vt(Ye.b*255,0,255))}getHexString(t=Di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ye.copy(this),e);const i=Ye.r,n=Ye.g,s=Ye.b,o=Math.max(i,n,s),a=Math.min(i,n,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Di){se.fromWorkingColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,n=Ye.b;return t!==Di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(uo);const i=Ls(Sn.h,uo.h,e),n=Ls(Sn.s,uo.s,e),s=Ls(Sn.l,uo.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Q;Q.NAMES=nd;let qp=0;class vr extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=or,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fl,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==On&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==dl&&(i.blendSrc=this.blendSrc),this.blendDst!==fl&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ti extends vr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new E,fo=new et;let jp=0;class At{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oh,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Br(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Br(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Br(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Br(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oh&&(t.usage=this.usage),t}}class rd extends At{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class sd extends At{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ot extends At{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Zp=0;const Pi=new ce,Ba=new Fe,Lr=new E,mi=new mr,ys=new mr,ze=new E;class Jt extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?sd:rd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Wt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];mi.setFromBufferAttribute(s),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(mi.min,ys.min),mi.expandByPoint(ze),ze.addVectors(mi.max,ys.max),mi.expandByPoint(ze)):(mi.expandByPoint(ys.min),mi.expandByPoint(ys.max))}mi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)ze.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(ze));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(t,c),ze.add(Lr)),n=Math.max(n,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new E,l[A]=new E;const c=new E,h=new E,u=new E,d=new et,f=new et,v=new et,g=new E,m=new E;function p(A,M,b){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,M),v.fromBufferAttribute(s,b),h.sub(c),u.sub(c),f.sub(d),v.sub(d);const R=1/(f.x*v.y-v.x*f.y);isFinite(R)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(R),a[A].add(g),a[M].add(g),a[b].add(g),l[A].add(m),l[M].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,M=x.length;A<M;++A){const b=x[A],R=b.start,U=b.count;for(let I=R,V=R+U;I<V;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new E,_=new E,S=new E,T=new E;function w(A){S.fromBufferAttribute(n,A),T.copy(S);const M=a[A];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),_.crossVectors(T,M);const R=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,R)}for(let A=0,M=x.length;A<M;++A){const b=x[A],R=b.start,U=b.count;for(let I=R,V=R+U;I<V;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new At(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new E,s=new E,o=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,v),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new At(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Jt,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mh=new ce,Wn=new Zs,po=new gr,bh=new E,mo=new E,go=new E,vo=new E,za=new E,_o=new E,Sh=new E,xo=new E;class W extends Fe{constructor(t=new Jt,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(s&&a){_o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(za.fromBufferAttribute(u,t),o?_o.addScaledVector(za,h):_o.addScaledVector(za.sub(e),h))}e.add(_o)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(s),Wn.copy(t.ray).recast(t.near),!(po.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(po,bh)===null||Wn.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Mh.copy(s).invert(),Wn.copy(t.ray).applyMatrix4(Mh),!(i.boundingBox!==null&&Wn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,S=y;_<S;_+=3){const T=a.getX(_),w=a.getX(_+1),A=a.getX(_+2);n=yo(this,p,t,i,c,h,u,T,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const v=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);n=yo(this,o,t,i,c,h,u,x,y,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,S=y;_<S;_+=3){const T=_,w=_+1,A=_+2;n=yo(this,p,t,i,c,h,u,T,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=m,y=m+1,_=m+2;n=yo(this,o,t,i,c,h,u,x,y,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Kp(r,t,e,i,n,s,o,a){let l;if(t.side===ii?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===On,a),l===null)return null;xo.copy(a),xo.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(xo);return c<e.near||c>e.far?null:{distance:c,point:xo.clone(),object:r}}function yo(r,t,e,i,n,s,o,a,l,c){r.getVertexPosition(a,mo),r.getVertexPosition(l,go),r.getVertexPosition(c,vo);const h=Kp(r,t,e,i,mo,go,vo,Sh);if(h){const u=new E;zi.getBarycoord(Sh,mo,go,vo,u),n&&(h.uv=zi.getInterpolatedAttribute(n,a,l,c,u,new et)),s&&(h.uv1=zi.getInterpolatedAttribute(s,a,l,c,u,new et)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,u,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new E,materialIndex:0};zi.getNormal(mo,go,vo,d.normal),h.face=d,h.barycoord=u}return h}class ke extends Jt{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,o,s,0),v("z","y","x",1,-1,i,e,-t,o,s,1),v("x","z","y",1,1,t,i,e,n,o,2),v("x","z","y",1,-1,t,i,-e,n,o,3),v("x","y","z",1,-1,t,e,i,n,s,4),v("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function v(g,m,p,x,y,_,S,T,w,A,M){const b=_/w,R=S/A,U=_/2,I=S/2,V=T/2,k=w+1,O=A+1;let G=0,B=0;const J=new E;for(let st=0;st<O;st++){const pt=st*R-I;for(let Ct=0;Ct<k;Ct++){const Gt=Ct*b-U;J[g]=Gt*x,J[m]=pt*y,J[p]=V,c.push(J.x,J.y,J.z),J[g]=0,J[m]=0,J[p]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(Ct/w),u.push(1-st/A),G+=1}}for(let st=0;st<A;st++)for(let pt=0;pt<w;pt++){const Ct=d+pt+k*st,Gt=d+pt+k*(st+1),Y=d+(pt+1)+k*(st+1),K=d+(pt+1)+k*st;l.push(Ct,Gt,K),l.push(Gt,Y,K),B+=6}a.addGroup(f,B,M),f+=B,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function is(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Je(r){const t={};for(let e=0;e<r.length;e++){const i=is(r[e]);for(const n in i)t[n]=i[n]}return t}function $p(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function od(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const $o={clone:is,merge:Je};var Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zt extends vr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ad extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wn=new E,wh=new et,Th=new et;class vi extends ad{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-t/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wn.x,wn.y).multiplyScalar(-t/wn.z)}getViewSize(t,e){return this.getViewBounds(t,wh,Th),e.subVectors(Th,wh)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ir=-90,Or=1;class t0 extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new vi(Ir,Or,t,e);n.layers=this.layers,this.add(n);const s=new vi(Ir,Or,t,e);s.layers=this.layers,this.add(s);const o=new vi(Ir,Or,t,e);o.layers=this.layers,this.add(o);const a=new vi(Ir,Or,t,e);a.layers=this.layers,this.add(a);const l=new vi(Ir,Or,t,e);l.layers=this.layers,this.add(l);const c=new vi(Ir,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===hn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class ld extends ni{constructor(t,e,i,n,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$r,super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class e0 extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ld(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ke(5,5,5),s=new zt({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:un});s.uniforms.tEquirect.value=e;const o=new W(n,s),a=e.minFilter;return e.minFilter===rr&&(e.minFilter=Yi),new t0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}class ne extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i0={type:"move"};class ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Tc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Q(t),this.density=e}clone(){return new Tc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ec extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class n0 extends ni{constructor(t=null,e=1,i=1,n,s,o,a,l,c=Mi,h=Mi,u,d){super(null,o,a,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Eh extends At{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ur=new ce,Ah=new ce,Mo=[],Ch=new mr,r0=new ce,Ms=new W,bs=new gr;class s0 extends W{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Eh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,r0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ur),Ch.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Ch)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ur),bs.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(i),t.ray.intersectsSphere(bs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ur),Ah.multiplyMatrices(i,Ur),Ms.matrixWorld=Ah,Ms.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){const l=Mo[o];l.instanceId=s,l.object=this,e.push(l)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Eh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new n0(new Float32Array(n*this.count),n,this.count,_c,qi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ga=new E,o0=new E,a0=new Wt;class Tn{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Ga.subVectors(i,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ga),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||a0.getNormalMatrix(t),n=this.coplanarPoint(Ga).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xn=new gr,bo=new E;class Ac{constructor(t=new Tn,e=new Tn,i=new Tn,n=new Tn,s=new Tn,o=new Tn){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hn){const i=this.planes,n=t.elements,s=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],v=n[9],g=n[10],m=n[11],p=n[12],x=n[13],y=n[14],_=n[15];if(i[0].setComponents(l-s,d-c,m-f,_-p).normalize(),i[1].setComponents(l+s,d+c,m+f,_+p).normalize(),i[2].setComponents(l+o,d+h,m+v,_+x).normalize(),i[3].setComponents(l-o,d-h,m-v,_-x).normalize(),i[4].setComponents(l-a,d-u,m-g,_-y).normalize(),e===hn)i[5].setComponents(l+a,d+u,m+g,_+y).normalize();else if(e===Zo)i[5].setComponents(a,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){return Xn.center.set(0,0,0),Xn.radius=.7071067811865476,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(bo.x=n.normal.x>0?t.max.x:t.min.x,bo.y=n.normal.y>0?t.max.y:t.min.y,bo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class l0 extends vr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Jo=new E,Qo=new E,Ph=new ce,Ss=new Zs,So=new gr,Ha=new E,Rh=new E;class c0 extends Fe{constructor(t=new Jt,e=new l0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Jo.fromBufferAttribute(e,n-1),Qo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Jo.distanceTo(Qo);t.setAttribute("lineDistance",new Ot(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(n),So.radius+=s,t.ray.intersectsSphere(So)===!1)return;Ph.copy(n).invert(),Ss.copy(t.ray).applyMatrix4(Ph);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let g=f,m=v-1;g<m;g+=c){const p=h.getX(g),x=h.getX(g+1),y=wo(this,t,Ss,l,p,x,g);y&&e.push(y)}if(this.isLineLoop){const g=h.getX(v-1),m=h.getX(f),p=wo(this,t,Ss,l,g,m,v-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let g=f,m=v-1;g<m;g+=c){const p=wo(this,t,Ss,l,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){const g=wo(this,t,Ss,l,v-1,f,v-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wo(r,t,e,i,n,s,o){const a=r.geometry.attributes.position;if(Jo.fromBufferAttribute(a,n),Qo.fromBufferAttribute(a,s),e.distanceSqToSegment(Jo,Qo,Ha,Rh)>i)return;Ha.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Ha);if(!(c<t.near||c>t.far))return{distance:c,point:Rh.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Dh=new E,Lh=new E;class h0 extends c0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Dh.fromBufferAttribute(e,n),Lh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Dh.distanceTo(Lh);t.setAttribute("lineDistance",new Ot(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cd extends vr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ih=new ce,$l=new Zs,To=new gr,Eo=new E;class Zi extends Fe{constructor(t=new Jt,e=new cd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(n),To.radius+=s,t.ray.intersectsSphere(To)===!1)return;Ih.copy(n).invert(),$l.copy(t.ray).applyMatrix4(Ih);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let v=d,g=f;v<g;v++){const m=c.getX(v);Eo.fromBufferAttribute(u,m),Oh(Eo,m,l,n,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let v=d,g=f;v<g;v++)Eo.fromBufferAttribute(u,v),Oh(Eo,v,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Oh(r,t,e,i,n,s,o){const a=$l.distanceSqToPoint(r);if(a<e){const l=new E;$l.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class hd extends ni{constructor(t,e,i,n,s,o,a,l,c,h=Wr){if(h!==Wr&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Wr&&(i=dr),i===void 0&&h===ts&&(i=Qr),super(null,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mi,this.minFilter=l!==void 0?l:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);const h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new et:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new E,n=[],s=[],o=[],a=new E,l=new ce;for(let f=0;f<=t;f++){const v=f/t;n[f]=this.getTangentAt(v,new E)}s[0]=new E,o[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Vt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(Vt(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let v=1;v<=t;v++)s[v].applyMatrix4(l.makeRotationAxis(n[v],f*v)),o[v].crossVectors(n[v],s[v])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ud extends vn{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new et){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class u0 extends ud{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Cc(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+i*a}}}const Ao=new E,Va=new Cc,Wa=new Cc,Xa=new Cc;class da extends vn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new E){const i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(Ao.subVectors(n[0],n[1]).add(n[0]),c=Ao);const u=n[a%s],d=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(Ao.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Va.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,g,m),Wa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,g,m),Xa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Va.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Va.calc(l),Wa.calc(l),Xa.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new E().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uh(r,t,e,i,n){const s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function d0(r,t){const e=1-r;return e*e*t}function f0(r,t){return 2*(1-r)*r*t}function p0(r,t){return r*r*t}function Is(r,t,e,i){return d0(r,t)+f0(r,e)+p0(r,i)}function m0(r,t){const e=1-r;return e*e*e*t}function g0(r,t){const e=1-r;return 3*e*e*r*t}function v0(r,t){return 3*(1-r)*r*r*t}function _0(r,t){return r*r*r*t}function Os(r,t,e,i,n){return m0(r,t)+g0(r,e)+v0(r,i)+_0(r,n)}class x0 extends vn{constructor(t=new et,e=new et,i=new et,n=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new et){const i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Os(t,n.x,s.x,o.x,a.x),Os(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class y0 extends vn{constructor(t=new E,e=new E,i=new E,n=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new E){const i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Os(t,n.x,s.x,o.x,a.x),Os(t,n.y,s.y,o.y,a.y),Os(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class M0 extends vn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class b0 extends vn{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class S0 extends vn{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){const i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Is(t,n.x,s.x,o.x),Is(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dd extends vn{constructor(t=new E,e=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new E){const i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Is(t,n.x,s.x,o.x),Is(t,n.y,s.y,o.y),Is(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class w0 extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Uh(a,l.x,c.x,h.x,u.x),Uh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new et().fromArray(n))}return this}}var T0=Object.freeze({__proto__:null,ArcCurve:u0,CatmullRomCurve3:da,CubicBezierCurve:x0,CubicBezierCurve3:y0,EllipseCurve:ud,LineCurve:M0,LineCurve3:b0,QuadraticBezierCurve:S0,QuadraticBezierCurve3:dd,SplineCurve:w0});class An extends Jt{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Vt(n,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,u=new E,d=new et,f=new E,v=new E,g=new E;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(v)}for(let x=0;x<=e;x++){const y=i+x*h*n,_=Math.sin(y),S=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*S,o.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),a.push(d.x,d.y);const w=l[3*T+0]*_,A=l[3*T+1],M=l[3*T+0]*S;c.push(w,A,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const _=y+x*t.length,S=_,T=_+t.length,w=_+t.length+1,A=_+1;s.push(S,T,A),s.push(w,A,T)}this.setIndex(s),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.points,t.segments,t.phiStart,t.phiLength)}}class Pc extends Jt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new E,h=new et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ue extends Jt{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let v=0;const g=[],m=i/2;let p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function x(){const _=new E,S=new E;let T=0;const w=(e-t)/i;for(let A=0;A<=s;A++){const M=[],b=A/s,R=b*(e-t)+t;for(let U=0;U<=n;U++){const I=U/n,V=I*l+a,k=Math.sin(V),O=Math.cos(V);S.x=R*k,S.y=-b*i+m,S.z=R*O,u.push(S.x,S.y,S.z),_.set(k,w,O).normalize(),d.push(_.x,_.y,_.z),f.push(I,1-b),M.push(v++)}g.push(M)}for(let A=0;A<n;A++)for(let M=0;M<s;M++){const b=g[M][A],R=g[M+1][A],U=g[M+1][A+1],I=g[M][A+1];(t>0||M!==0)&&(h.push(b,R,I),T+=3),(e>0||M!==s-1)&&(h.push(R,U,I),T+=3)}c.addGroup(p,T,0),p+=T}function y(_){const S=v,T=new et,w=new E;let A=0;const M=_===!0?t:e,b=_===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),v++;const R=v;for(let U=0;U<=n;U++){const V=U/n*l+a,k=Math.cos(V),O=Math.sin(V);w.x=M*O,w.y=m*b,w.z=M*k,u.push(w.x,w.y,w.z),d.push(0,b,0),T.x=k*.5+.5,T.y=O*.5*b+.5,f.push(T.x,T.y),v++}for(let U=0;U<n;U++){const I=S+U,V=R+U;_===!0?h.push(V,V+1,I):h.push(V+1,V,I),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Un extends Ue{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Un(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fa extends Jt{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(s.slice(),3)),this.setAttribute("uv",new Ot(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new E,_=new E,S=new E;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],_),f(e[T+2],S),l(y,_,S,x)}function l(x,y,_,S){const T=S+1,w=[];for(let A=0;A<=T;A++){w[A]=[];const M=x.clone().lerp(_,A/T),b=y.clone().lerp(_,A/T),R=T-A;for(let U=0;U<=R;U++)U===0&&A===T?w[A][U]=M:w[A][U]=M.clone().lerp(b,U/R)}for(let A=0;A<T;A++)for(let M=0;M<2*(T-A)-1;M++){const b=Math.floor(M/2);M%2===0?(d(w[A][b+1]),d(w[A+1][b]),d(w[A][b])):(d(w[A][b+1]),d(w[A+1][b+1]),d(w[A+1][b]))}}function c(x){const y=new E;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(x),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){const x=new E;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const _=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(_,1-S)}v(),u()}function u(){for(let x=0;x<o.length;x+=6){const y=o[x+0],_=o[x+2],S=o[x+4],T=Math.max(y,_,S),w=Math.min(y,_,S);T>.9&&w<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function v(){const x=new E,y=new E,_=new E,S=new E,T=new et,w=new et,A=new et;for(let M=0,b=0;M<s.length;M+=9,b+=6){x.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),T.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),S.copy(x).add(y).add(_).divideScalar(3);const R=m(S);g(T,b+0,x,R),g(w,b+2,y,R),g(A,b+4,_,R)}}function g(x,y,_,S){S<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.vertices,t.indices,t.radius,t.details)}}class Yr extends fa{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yr(t.radius,t.detail)}}class ei extends Jt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const x=p*d-o;for(let y=0;y<c;y++){const _=y*u-s;v.push(_,-x,0),g.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const y=x+c*p,_=x+c*(p+1),S=x+1+c*(p+1),T=x+1+c*p;f.push(y,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Ot(v,3)),this.setAttribute("normal",new Ot(g,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class ie extends Jt{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new E,d=new E,f=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){const x=[],y=p/i;let _=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){const T=S/e;u.x=-t*Math.cos(n+T*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(n+T*s)*Math.sin(o+y*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const y=h[p][x+1],_=h[p][x],S=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&f.push(y,_,T),(p!==i-1||l<Math.PI)&&f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Ot(v,3)),this.setAttribute("normal",new Ot(g,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rc extends fa{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rc(t.radius,t.detail)}}class te extends Jt{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],a=[],l=[],c=[],h=new E,u=new E,d=new E;for(let f=0;f<=i;f++)for(let v=0;v<=n;v++){const g=v/n*s,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=n;v++){const g=(n+1)*f+v-1,m=(n+1)*(f-1)+v-1,p=(n+1)*(f-1)+v,x=(n+1)*f+v;o.push(g,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Dc extends Jt{constructor(t=new dd(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new E,l=new E,c=new et;let h=new E;const u=[],d=[],f=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function g(){for(let y=0;y<e;y++)m(y);m(s===!1?e:0),x(),p()}function m(y){h=t.getPointAt(y/e,h);const _=o.normals[y],S=o.binormals[y];for(let T=0;T<=n;T++){const w=T/n*Math.PI*2,A=Math.sin(w),M=-Math.cos(w);l.x=M*_.x+A*S.x,l.y=M*_.y+A*S.y,l.z=M*_.z+A*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=n;_++){const S=(n+1)*(y-1)+(_-1),T=(n+1)*y+(_-1),w=(n+1)*y+_,A=(n+1)*(y-1)+_;v.push(S,T,A),v.push(T,w,A)}}function x(){for(let y=0;y<=e;y++)for(let _=0;_<=n;_++)c.x=y/e,c.y=_/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Dc(new T0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Lc extends vr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ar extends Lc{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class E0 extends vr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class A0 extends vr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ic extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Ya=new ce,Fh=new E,Nh=new E;class fd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ac,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fh),Nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nh),e.updateMatrixWorld(),Ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ya),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Bh=new ce,ws=new E,qa=new E;class C0 extends fd{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ws.setFromMatrixPosition(t.matrixWorld),i.position.copy(ws),qa.copy(i.position),qa.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(qa),i.updateMatrixWorld(),n.makeTranslation(-ws.x,-ws.y,-ws.z),Bh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh)}}class pd extends Ic{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new C0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Oc extends ad{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class P0 extends fd{constructor(){super(new Oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Co extends Ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new P0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class R0 extends Ic{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class D0 extends vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class md{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=zh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function zh(){return performance.now()}const kh=new ce;class L0{constructor(t,e,i=0,n=1/0){this.ray=new Zs(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new wc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(t,e=!0,i=[]){return Jl(t,this,i,e),i.sort(Gh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)Jl(t[n],this,i,e);return i.sort(Gh),i}}function Gh(r,t){return r.distance-t.distance}function Jl(r,t,e,i){let n=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)Jl(s[o],t,e,!0)}}class Hh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Vt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Vt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class I0 extends pr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Vh(r,t,e,i){const n=O0(i);switch(e){case qu:return r*t;case Zu:return r*t;case Ku:return r*t*2;case _c:return r*t/n.components*n.byteLength;case xc:return r*t/n.components*n.byteLength;case $u:return r*t*2/n.components*n.byteLength;case yc:return r*t*2/n.components*n.byteLength;case ju:return r*t*3/n.components*n.byteLength;case ki:return r*t*4/n.components*n.byteLength;case Mc:return r*t*4/n.components*n.byteLength;case Bo:case zo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ko:case Go:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case El:case Cl:return Math.max(r,16)*Math.max(t,8)/4;case Tl:case Al:return Math.max(r,8)*Math.max(t,8)/2;case Pl:case Rl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Dl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Yl:case ql:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ju:case jl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Zl:case Kl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O0(r){switch(r){case pn:case Wu:return{byteLength:1,components:1};case Bs:case Xu:case dn:return{byteLength:2,components:1};case gc:case vc:return{byteLength:2,components:4};case dr:case mc:case qi:return{byteLength:4,components:1};case Yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gd(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function U0(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],g=u[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const g=u[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Om=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Kg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,tv=`#define MATCAP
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
}`,ev=`#define NORMAL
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
}`,iv=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,av=`#define TOON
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
}`,lv=`#define TOON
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
}`,cv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,dv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,pv=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:F0,alphahash_pars_fragment:N0,alphamap_fragment:B0,alphamap_pars_fragment:z0,alphatest_fragment:k0,alphatest_pars_fragment:G0,aomap_fragment:H0,aomap_pars_fragment:V0,batching_pars_vertex:W0,batching_vertex:X0,begin_vertex:Y0,beginnormal_vertex:q0,bsdfs:j0,iridescence_fragment:Z0,bumpmap_pars_fragment:K0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:tm,color_fragment:em,color_pars_fragment:im,color_pars_vertex:nm,color_vertex:rm,common:sm,cube_uv_reflection_fragment:om,defaultnormal_vertex:am,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:dm,colorspace_pars_fragment:fm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Cm,envmap_vertex:_m,fog_vertex:xm,fog_pars_vertex:ym,fog_fragment:Mm,fog_pars_fragment:bm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Pm,lights_toon_pars_fragment:Rm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Im,lights_physical_pars_fragment:Om,lights_fragment_begin:Um,lights_fragment_maps:Fm,lights_fragment_end:Nm,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Gm,map_fragment:Hm,map_pars_fragment:Vm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:qm,morphinstance_vertex:jm,morphcolor_vertex:Zm,morphnormal_vertex:Km,morphtarget_pars_vertex:$m,morphtarget_vertex:Jm,normal_fragment_begin:Qm,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ig,normal_vertex:ng,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:ag,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:dg,dithering_fragment:fg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:_g,shadowmap_vertex:xg,shadowmask_pars_fragment:yg,skinbase_vertex:Mg,skinning_pars_vertex:bg,skinning_vertex:Sg,skinnormal_vertex:wg,specularmap_fragment:Tg,specularmap_pars_fragment:Eg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Cg,transmission_fragment:Pg,transmission_pars_fragment:Rg,uv_pars_fragment:Dg,uv_pars_vertex:Lg,uv_vertex:Ig,worldpos_vertex:Og,background_vert:Ug,background_frag:Fg,backgroundCube_vert:Ng,backgroundCube_frag:Bg,cube_vert:zg,cube_frag:kg,depth_vert:Gg,depth_frag:Hg,distanceRGBA_vert:Vg,distanceRGBA_frag:Wg,equirect_vert:Xg,equirect_frag:Yg,linedashed_vert:qg,linedashed_frag:jg,meshbasic_vert:Zg,meshbasic_frag:Kg,meshlambert_vert:$g,meshlambert_frag:Jg,meshmatcap_vert:Qg,meshmatcap_frag:tv,meshnormal_vert:ev,meshnormal_frag:iv,meshphong_vert:nv,meshphong_frag:rv,meshphysical_vert:sv,meshphysical_frag:ov,meshtoon_vert:av,meshtoon_frag:lv,points_vert:cv,points_frag:hv,shadow_vert:uv,shadow_frag:dv,sprite_vert:fv,sprite_frag:pv},gt={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Wi={basic:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Q(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Q(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Je([gt.points,gt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Je([gt.common,gt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Je([gt.sprite,gt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Je([gt.common,gt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Je([gt.lights,gt.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Wi.physical={uniforms:Je([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Po={r:0,b:0,g:0},Yn=new bi,mv=new ce;function gv(r,t,e,i,n,s,o){const a=new Q(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function v(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1;const S=v(y);S===null?p(a,l):S&&S.isColor&&(p(S,1),_=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,_){const S=v(_);S&&(S.isCubeTexture||S.mapping===ua)?(h===void 0&&(h=new W(new ke(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:is(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Yn.copy(_.backgroundRotation),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(Yn)),h.material.toneMapped=se.getTransfer(S.colorSpace)!==ue,(u!==S||d!==S.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new W(new ei(2,2),new zt({name:"BackgroundMaterial",uniforms:is(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=se.getTransfer(S.colorSpace)!==ue,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Po,od(r)),i.buffers.color.setClear(Po.r,Po.g,Po.b,_,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:m,dispose:x}}function vv(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,o=!1;function a(b,R,U,I,V){let k=!1;const O=u(I,U,R);s!==O&&(s=O,c(s.object)),k=f(b,I,U,V),k&&v(b,I,U,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(b,R,U,I),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function u(b,R,U){const I=U.wireframe===!0;let V=i[b.id];V===void 0&&(V={},i[b.id]=V);let k=V[R.id];k===void 0&&(k={},V[R.id]=k);let O=k[I];return O===void 0&&(O=d(l()),k[I]=O),O}function d(b){const R=[],U=[],I=[];for(let V=0;V<e;V++)R[V]=0,U[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:I,object:b,attributes:{},index:null}}function f(b,R,U,I){const V=s.attributes,k=R.attributes;let O=0;const G=U.getAttributes();for(const B in G)if(G[B].location>=0){const st=V[B];let pt=k[B];if(pt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),st===void 0||st.attribute!==pt||pt&&st.data!==pt.data)return!0;O++}return s.attributesNum!==O||s.index!==I}function v(b,R,U,I){const V={},k=R.attributes;let O=0;const G=U.getAttributes();for(const B in G)if(G[B].location>=0){let st=k[B];st===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(st=b.instanceColor));const pt={};pt.attribute=st,st&&st.data&&(pt.data=st.data),V[B]=pt,O++}s.attributes=V,s.attributesNum=O,s.index=I}function g(){const b=s.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){const U=s.newAttributes,I=s.enabledAttributes,V=s.attributeDivisors;U[b]=1,I[b]===0&&(r.enableVertexAttribArray(b),I[b]=1),V[b]!==R&&(r.vertexAttribDivisor(b,R),V[b]=R)}function x(){const b=s.newAttributes,R=s.enabledAttributes;for(let U=0,I=R.length;U<I;U++)R[U]!==b[U]&&(r.disableVertexAttribArray(U),R[U]=0)}function y(b,R,U,I,V,k,O){O===!0?r.vertexAttribIPointer(b,R,U,V,k):r.vertexAttribPointer(b,R,U,I,V,k)}function _(b,R,U,I){g();const V=I.attributes,k=U.getAttributes(),O=R.defaultAttributeValues;for(const G in k){const B=k[G];if(B.location>=0){let J=V[G];if(J===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const st=J.normalized,pt=J.itemSize,Ct=t.get(J);if(Ct===void 0)continue;const Gt=Ct.buffer,Y=Ct.type,K=Ct.bytesPerElement,mt=Y===r.INT||Y===r.UNSIGNED_INT||J.gpuType===mc;if(J.isInterleavedBufferAttribute){const ot=J.data,bt=ot.stride,wt=J.offset;if(ot.isInstancedInterleavedBuffer){for(let St=0;St<B.locationSize;St++)p(B.location+St,ot.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let St=0;St<B.locationSize;St++)m(B.location+St);r.bindBuffer(r.ARRAY_BUFFER,Gt);for(let St=0;St<B.locationSize;St++)y(B.location+St,pt/B.locationSize,Y,st,bt*K,(wt+pt/B.locationSize*St)*K,mt)}else{if(J.isInstancedBufferAttribute){for(let ot=0;ot<B.locationSize;ot++)p(B.location+ot,J.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ot=0;ot<B.locationSize;ot++)m(B.location+ot);r.bindBuffer(r.ARRAY_BUFFER,Gt);for(let ot=0;ot<B.locationSize;ot++)y(B.location+ot,pt/B.locationSize,Y,st,pt*K,pt/B.locationSize*ot*K,mt)}}else if(O!==void 0){const st=O[G];if(st!==void 0)switch(st.length){case 2:r.vertexAttrib2fv(B.location,st);break;case 3:r.vertexAttrib3fv(B.location,st);break;case 4:r.vertexAttrib4fv(B.location,st);break;default:r.vertexAttrib1fv(B.location,st)}}}}x()}function S(){A();for(const b in i){const R=i[b];for(const U in R){const I=R[U];for(const V in I)h(I[V].object),delete I[V];delete R[U]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;const R=i[b.id];for(const U in R){const I=R[U];for(const V in I)h(I[V].object),delete I[V];delete R[U]}delete i[b.id]}function w(b){for(const R in i){const U=i[R];if(U[b.id]===void 0)continue;const I=U[b.id];for(const V in I)h(I[V].object),delete I[V];delete U[b.id]}}function A(){M(),o=!0,s!==n&&(s=n,c(s.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function _v(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xv(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(w){return!(w!==ki&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const A=w===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==pn&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==qi&&!A)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=v>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:T}}function yv(r){const t=this;let e=null,i=0,n=!1,s=!1;const o=new Tn,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!n||v===null||v.length===0||s&&!m)s?h(null):c();else{const x=s?0:i,y=x*4;let _=p.clippingState||null;l.value=_,_=h(v,d,y,f);for(let S=0;S!==y;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,v){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Mv(r){let t=new WeakMap;function e(o,a){return a===Ml?o.mapping=$r:a===bl&&(o.mapping=Jr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ml||a===bl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new e0(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const a=o.target;a.removeEventListener("dispose",n);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const kr=4,Wh=[.125,.215,.35,.446,.526,.582],er=20,ja=new Oc,Xh=new Q;let Za=null,Ka=0,$a=0,Ja=!1;const $n=(1+Math.sqrt(5))/2,Fr=1/$n,Yh=[new E(-$n,Fr,0),new E($n,Fr,0),new E(-Fr,0,$n),new E(Fr,0,$n),new E(0,$n,-Fr),new E(0,$n,Fr),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],bv=new E;class ta{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){const{size:o=256,position:a=bv}=s;Za=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Za,Ka,$a),this._renderer.xr.enabled=Ja,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$r||t.mapping===Jr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Za=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yi,minFilter:Yi,generateMipmaps:!1,type:dn,format:ki,colorSpace:es,depthBuffer:!1},n=qh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sv(s)),this._blurMaterial=wv(s,t,e)}return n}_compileMaterial(t){const e=new W(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,i,n,s){const l=new vi(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xh),u.toneMapping=Dn,u.autoClear=!1;const v=new ti({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),g=new W(new ke,v);let m=!1;const p=t.background;p?p.isColor&&(v.color.copy(p),t.background=null,m=!0):(v.color.copy(Xh),m=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));const _=this._cubeSize;Ro(n,y*_,x>2?_:0,_,_),u.setRenderTarget(n),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===$r||t.mapping===Jr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jh());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new W(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Ro(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ja)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yh[(n-s-1)%Yh.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new W(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*er-1),g=s/v,m=isFinite(s)?1+Math.floor(h*g):er;m>er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${er}`);const p=[];let x=0;for(let w=0;w<er;++w){const A=w/g,M=Math.exp(-A*A/2);p.push(M),w===0?x+=M:w<m&&(x+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=v,d.mipInt.value=y-i;const _=this._sizeLods[n],S=3*_*(n>y-kr?n-y+kr:0),T=4*(this._cubeSize-_);Ro(e,S,T,3*_,2*_),l.setRenderTarget(e),l.render(u,ja)}}function Sv(r){const t=[],e=[],i=[];let n=r;const s=r-kr+1+Wh.length;for(let o=0;o<s;o++){const a=Math.pow(2,n);e.push(a);let l=1/a;o>r-kr?l=Wh[o-r+kr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,g=3,m=2,p=1,x=new Float32Array(g*v*f),y=new Float32Array(m*v*f),_=new Float32Array(p*v*f);for(let T=0;T<f;T++){const w=T%3*2/3-1,A=T>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];x.set(M,g*v*T),y.set(d,m*v*T);const b=[T,T,T,T,T,T];_.set(b,p*v*T)}const S=new Jt;S.setAttribute("position",new At(x,g)),S.setAttribute("uv",new At(y,m)),S.setAttribute("faceIndex",new At(_,p)),t.push(S),n>kr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qh(r,t,e){const i=new Gi(r,t,e);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ro(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function wv(r,t,e){const i=new Float32Array(er),n=new E(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function jh(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function Zh(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function Tv(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ml||l===bl,h=l===$r||l===Jr;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ta(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ta(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ev(r){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Kn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Av(r,t,e,i){const n={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete n[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,v=u.attributes.position;let g=0;if(f!==null){const x=f.array;g=f.version;for(let y=0,_=x.length;y<_;y+=3){const S=x[y+0],T=x[y+1],w=x[y+2];d.push(S,T,T,w,w,S)}}else if(v!==void 0){const x=v.array;g=v.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const S=y+0,T=y+1,w=y+2;d.push(S,T,T,w,w,S)}}else return;const m=new(ed(d)?sd:rd)(d,1);m.version=g;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Cv(r,t,e){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*o),e.update(f,i,1)}function c(d,f,v){v!==0&&(r.drawElementsInstanced(i,f,s,d*o,v),e.update(f,i,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,i,1)}function u(d,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,g,0,v);let p=0;for(let x=0;x<v;x++)p+=f[x]*g[x];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pv(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Rv(r,t,e){const i=new WeakMap,n=new pe;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;v===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let S=a.attributes.position.count*_,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const w=new Float32Array(S*T*4*u),A=new id(w,S,T,u);A.type=qi,A.needsUpdate=!0;const M=_*4;for(let R=0;R<u;R++){const U=p[R],I=x[R],V=y[R],k=S*T*4*R;for(let O=0;O<U.count;O++){const G=O*M;v===!0&&(n.fromBufferAttribute(U,O),w[k+G+0]=n.x,w[k+G+1]=n.y,w[k+G+2]=n.z,w[k+G+3]=0),g===!0&&(n.fromBufferAttribute(I,O),w[k+G+4]=n.x,w[k+G+5]=n.y,w[k+G+6]=n.z,w[k+G+7]=0),m===!0&&(n.fromBufferAttribute(V,O),w[k+G+8]=n.x,w[k+G+9]=n.y,w[k+G+10]=n.z,w[k+G+11]=V.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new et(S,T)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Dv(r,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const vd=new ni,Kh=new hd(1,1),_d=new id,xd=new zp,yd=new ld,$h=[],Jh=[],Qh=new Float32Array(16),tu=new Float32Array(9),eu=new Float32Array(4);function hs(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=$h[n];if(s===void 0&&(s=new Float32Array(n),$h[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ne(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Be(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function pa(r,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Lv(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Iv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;r.uniform2fv(this.addr,t),Be(e,t)}}function Ov(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;r.uniform3fv(this.addr,t),Be(e,t)}}function Uv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;r.uniform4fv(this.addr,t),Be(e,t)}}function Fv(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Ne(e,i))return;eu.set(i),r.uniformMatrix2fv(this.addr,!1,eu),Be(e,i)}}function Nv(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Ne(e,i))return;tu.set(i),r.uniformMatrix3fv(this.addr,!1,tu),Be(e,i)}}function Bv(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Ne(e,i))return;Qh.set(i),r.uniformMatrix4fv(this.addr,!1,Qh),Be(e,i)}}function zv(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function kv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;r.uniform2iv(this.addr,t),Be(e,t)}}function Gv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;r.uniform3iv(this.addr,t),Be(e,t)}}function Hv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;r.uniform4iv(this.addr,t),Be(e,t)}}function Vv(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Wv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;r.uniform2uiv(this.addr,t),Be(e,t)}}function Xv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;r.uniform3uiv(this.addr,t),Be(e,t)}}function Yv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;r.uniform4uiv(this.addr,t),Be(e,t)}}function qv(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Kh.compareFunction=td,s=Kh):s=vd,e.setTexture2D(t||s,n)}function jv(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||xd,n)}function Zv(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||yd,n)}function Kv(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||_d,n)}function $v(r){switch(r){case 5126:return Lv;case 35664:return Iv;case 35665:return Ov;case 35666:return Uv;case 35674:return Fv;case 35675:return Nv;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Gv;case 35669:case 35673:return Hv;case 5125:return Vv;case 36294:return Wv;case 36295:return Xv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Kv}}function Jv(r,t){r.uniform1fv(this.addr,t)}function Qv(r,t){const e=hs(t,this.size,2);r.uniform2fv(this.addr,e)}function t_(r,t){const e=hs(t,this.size,3);r.uniform3fv(this.addr,e)}function e_(r,t){const e=hs(t,this.size,4);r.uniform4fv(this.addr,e)}function i_(r,t){const e=hs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function n_(r,t){const e=hs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function r_(r,t){const e=hs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function s_(r,t){r.uniform1iv(this.addr,t)}function o_(r,t){r.uniform2iv(this.addr,t)}function a_(r,t){r.uniform3iv(this.addr,t)}function l_(r,t){r.uniform4iv(this.addr,t)}function c_(r,t){r.uniform1uiv(this.addr,t)}function h_(r,t){r.uniform2uiv(this.addr,t)}function u_(r,t){r.uniform3uiv(this.addr,t)}function d_(r,t){r.uniform4uiv(this.addr,t)}function f_(r,t,e){const i=this.cache,n=t.length,s=pa(e,n);Ne(i,s)||(r.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||vd,s[o])}function p_(r,t,e){const i=this.cache,n=t.length,s=pa(e,n);Ne(i,s)||(r.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||xd,s[o])}function m_(r,t,e){const i=this.cache,n=t.length,s=pa(e,n);Ne(i,s)||(r.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||yd,s[o])}function g_(r,t,e){const i=this.cache,n=t.length,s=pa(e,n);Ne(i,s)||(r.uniform1iv(this.addr,s),Be(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||_d,s[o])}function v_(r){switch(r){case 5126:return Jv;case 35664:return Qv;case 35665:return t_;case 35666:return e_;case 35674:return i_;case 35675:return n_;case 35676:return r_;case 5124:case 35670:return s_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}class __{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}}class x_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v_(e.type)}}class y_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const a=n[s];a.setValue(t,e[a.id],i)}}}const Qa=/(\w+)(\])?(\[|\.)?/g;function iu(r,t){r.seq.push(t),r.map[t.id]=t}function M_(r,t,e){const i=r.name,n=i.length;for(Qa.lastIndex=0;;){const s=Qa.exec(i),o=Qa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){iu(e,c===void 0?new __(a,r,t):new x_(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new y_(a),iu(e,u)),e=u}}}class Vo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);M_(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function nu(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const b_=37297;let S_=0;function w_(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ru=new Wt;function T_(r){se._getMatrix(ru,se.workingColorSpace,r);const t=`mat3( ${ru.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(r)){case jo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function su(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+w_(r.getShaderSource(t),o)}else return n}function E_(r,t){const e=T_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A_(r,t){let e;switch(t){case $f:e="Linear";break;case Jf:e="Reinhard";break;case Qf:e="Cineon";break;case Hu:e="ACESFilmic";break;case ep:e="AgX";break;case ip:e="Neutral";break;case tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Do=new E;function C_(){se.getLuminanceCoefficients(Do);const r=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function R_(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function D_(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function As(r){return r!==""}function ou(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function au(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(r){return r.replace(L_,O_)}const I_=new Map;function O_(r,t){let e=Xt[t];if(e===void 0){const i=I_.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}const U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(r){return r.replace(U_,F_)}function F_(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function cu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ku?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Rf?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function B_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case $r:case Jr:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z_(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Jr:t="ENVMAP_MODE_REFRACTION";break}return t}function k_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Gu:t="ENVMAP_BLENDING_MULTIPLY";break;case Zf:t="ENVMAP_BLENDING_MIX";break;case Kf:t="ENVMAP_BLENDING_ADD";break}return t}function G_(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function H_(r,t,e,i){const n=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=N_(e),c=B_(e),h=z_(e),u=k_(e),d=G_(e),f=P_(e),v=R_(s),g=n.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(As).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(As).join(`
`),p.length>0&&(p+=`
`)):(m=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),p=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),C_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),o=Ql(o),o=ou(o,e),o=au(o,e),a=Ql(a),a=ou(a,e),a=au(a,e),o=lu(o),a=lu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+o,_=x+p+a,S=nu(n,n.VERTEX_SHADER,y),T=nu(n,n.FRAGMENT_SHADER,_);n.attachShader(g,S),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function w(R){if(r.debug.checkShaderErrors){const U=n.getProgramInfoLog(g).trim(),I=n.getShaderInfoLog(S).trim(),V=n.getShaderInfoLog(T).trim();let k=!0,O=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,S,T);else{const G=su(n,S,"vertex"),B=su(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+G+`
`+B)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||V==="")&&(O=!1);O&&(R.diagnostics={runnable:k,programLog:U,vertexShader:{log:I,prefix:m},fragmentShader:{log:V,prefix:p}})}n.deleteShader(S),n.deleteShader(T),A=new Vo(n,g),M=D_(n,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(g,b_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}let V_=0;class W_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new X_(t),e.set(t,i)),i}}class X_{constructor(t){this.id=V_++,this.code=t,this.usedTimes=0}}function Y_(r,t,e,i,n,s,o){const a=new wc,l=new W_,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,R,U,I){const V=U.fog,k=I.geometry,O=M.isMeshStandardMaterial?U.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),B=G&&G.mapping===ua?G.image.height:null,J=v[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const st=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pt=st!==void 0?st.length:0;let Ct=0;k.morphAttributes.position!==void 0&&(Ct=1),k.morphAttributes.normal!==void 0&&(Ct=2),k.morphAttributes.color!==void 0&&(Ct=3);let Gt,Y,K,mt;if(J){const Zt=Wi[J];Gt=Zt.vertexShader,Y=Zt.fragmentShader}else Gt=M.vertexShader,Y=M.fragmentShader,l.update(M),K=l.getVertexShaderID(M),mt=l.getFragmentShaderID(M);const ot=r.getRenderTarget(),bt=r.state.buffers.depth.getReversed(),wt=I.isInstancedMesh===!0,St=I.isBatchedMesh===!0,Qt=!!M.map,qt=!!M.matcap,kt=!!G,L=!!M.aoMap,me=!!M.lightMap,Et=!!M.bumpMap,Pt=!!M.normalMap,_t=!!M.displacementMap,Kt=!!M.emissiveMap,Tt=!!M.metalnessMap,D=!!M.roughnessMap,C=M.anisotropy>0,H=M.clearcoat>0,tt=M.dispersion>0,rt=M.iridescence>0,$=M.sheen>0,ut=M.transmission>0,ht=C&&!!M.anisotropyMap,yt=H&&!!M.clearcoatMap,Lt=H&&!!M.clearcoatNormalMap,lt=H&&!!M.clearcoatRoughnessMap,dt=rt&&!!M.iridescenceMap,It=rt&&!!M.iridescenceThicknessMap,Ut=$&&!!M.sheenColorMap,Mt=$&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Ht=!!M.specularColorMap,he=!!M.specularIntensityMap,F=ut&&!!M.transmissionMap,ft=ut&&!!M.thicknessMap,Z=!!M.gradientMap,nt=!!M.alphaMap,xt=M.alphaTest>0,vt=!!M.alphaHash,Bt=!!M.extensions;let ve=Dn;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ve=r.toneMapping);const Ae={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Gt,fragmentShader:Y,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:St,batchingColor:St&&I._colorsTexture!==null,instancing:wt,instancingColor:wt&&I.instanceColor!==null,instancingMorph:wt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:es,alphaToCoverage:!!M.alphaToCoverage,map:Qt,matcap:qt,envMap:kt,envMapMode:kt&&G.mapping,envMapCubeUVHeight:B,aoMap:L,lightMap:me,bumpMap:Et,normalMap:Pt,displacementMap:d&&_t,emissiveMap:Kt,normalMapObjectSpace:Pt&&M.normalMapType===op,normalMapTangentSpace:Pt&&M.normalMapType===Qu,metalnessMap:Tt,roughnessMap:D,anisotropy:C,anisotropyMap:ht,clearcoat:H,clearcoatMap:yt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:lt,dispersion:tt,iridescence:rt,iridescenceMap:dt,iridescenceThicknessMap:It,sheen:$,sheenColorMap:Ut,sheenRoughnessMap:Mt,specularMap:jt,specularColorMap:Ht,specularIntensityMap:he,transmission:ut,transmissionMap:F,thicknessMap:ft,gradientMap:Z,opaque:M.transparent===!1&&M.blending===or&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:xt,alphaHash:vt,combine:M.combine,mapUv:Qt&&g(M.map.channel),aoMapUv:L&&g(M.aoMap.channel),lightMapUv:me&&g(M.lightMap.channel),bumpMapUv:Et&&g(M.bumpMap.channel),normalMapUv:Pt&&g(M.normalMap.channel),displacementMapUv:_t&&g(M.displacementMap.channel),emissiveMapUv:Kt&&g(M.emissiveMap.channel),metalnessMapUv:Tt&&g(M.metalnessMap.channel),roughnessMapUv:D&&g(M.roughnessMap.channel),anisotropyMapUv:ht&&g(M.anisotropyMap.channel),clearcoatMapUv:yt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:It&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(M.sheenRoughnessMap.channel),specularMapUv:jt&&g(M.specularMap.channel),specularColorMapUv:Ht&&g(M.specularColorMap.channel),specularIntensityMapUv:he&&g(M.specularIntensityMap.channel),transmissionMapUv:F&&g(M.transmissionMap.channel),thicknessMapUv:ft&&g(M.thicknessMap.channel),alphaMapUv:nt&&g(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Pt||C),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Qt||nt),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:ve,decodeVideoTexture:Qt&&M.map.isVideoTexture===!0&&se.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:Kt&&M.emissiveMap.isVideoTexture===!0&&se.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===ii,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(x(b,M),y(b,M),b.push(r.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const b=v[M.type];let R;if(b){const U=Wi[b];R=$o.clone(U.uniforms)}else R=M.uniforms;return R}function S(M,b){let R;for(let U=0,I=h.length;U<I;U++){const V=h[U];if(V.cacheKey===b){R=V,++R.usedTimes;break}}return R===void 0&&(R=new H_(r,b,M,s),h.push(R)),R}function T(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:A}}function q_(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function j_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function hu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function uu(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,v,g,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,v,g,m){const p=o(u,d,f,v,g,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,v,g,m){const p=o(u,d,f,v,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||j_),i.length>1&&i.sort(d||hu),n.length>1&&n.sort(d||hu)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:h,sort:c}}function Z_(){let r=new WeakMap;function t(i,n){const s=r.get(i);let o;return s===void 0?(o=new uu,r.set(i,[o])):n>=s.length?(o=new uu,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function K_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new Q};break;case"SpotLight":e={position:new E,direction:new E,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new Q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":e={color:new Q,position:new E,halfWidth:new E,halfHeight:new E};break}return r[t.id]=e,e}}}function $_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let J_=0;function Q_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function tx(r){const t=new K_,e=$_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new E);const n=new E,s=new ce,o=new ce;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,x=0,y=0,_=0,S=0,T=0,w=0;c.sort(Q_);for(let M=0,b=c.length;M<b;M++){const R=c[M],U=R.color,I=R.intensity,V=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*I,u+=U.g*I,d+=U.b*I;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],I);w++}else if(R.isDirectionalLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,B=e.get(R);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=R.shadow.matrix,x++}i.directional[f]=O,f++}else if(R.isSpotLight){const O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(U).multiplyScalar(I),O.distance=V,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[g]=O;const G=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,G.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[g]=G.matrix,R.castShadow){const B=e.get(R);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=k,_++}g++}else if(R.isRectAreaLight){const O=t.get(R);O.color.copy(U).multiplyScalar(I),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=O,m++}else if(R.isPointLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const G=R.shadow,B=e.get(R);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,i.pointShadow[v]=B,i.pointShadowMap[v]=k,i.pointShadowMatrix[v]=R.shadow.matrix,y++}i.point[v]=O,v++}else if(R.isHemisphereLight){const O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(I),O.groundColor.copy(R.groundColor).multiplyScalar(I),i.hemi[p]=O,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const A=i.hash;(A.directionalLength!==f||A.pointLength!==v||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==S||A.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,A.directionalLength=f,A.pointLength=v,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=S,A.numLightProbes=w,i.version=J_++)}function l(c,h){let u=0,d=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=i.rectArea[v];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=i.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function du(r){const t=new tx(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ex(r){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let a;return o===void 0?(a=new du(r),t.set(n,[a])):s>=o.length?(a=new du(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;function rx(r,t,e){let i=new Ac;const n=new et,s=new et,o=new pe,a=new E0({depthPacking:sp}),l=new A0,c={},h=e.maxTextureSize,u={[On]:ii,[ii]:On,[Pe]:Pe},d=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:ix,fragmentShader:nx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Jt;v.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new W(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let p=this.type;this.render=function(T,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=r.getRenderTarget(),b=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),U=r.state;U.setBlending(un),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=p!==an&&this.type===an,V=p===an&&this.type!==an;for(let k=0,O=T.length;k<O;k++){const G=T[k],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const J=B.getFrameExtents();if(n.multiply(J),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/J.x),n.x=s.x*J.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/J.y),n.y=s.y*J.y,B.mapSize.y=s.y)),B.map===null||I===!0||V===!0){const pt=this.type!==an?{minFilter:Mi,magFilter:Mi}:{};B.map!==null&&B.map.dispose(),B.map=new Gi(n.x,n.y,pt),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();const st=B.getViewportCount();for(let pt=0;pt<st;pt++){const Ct=B.getViewport(pt);o.set(s.x*Ct.x,s.y*Ct.y,s.x*Ct.z,s.y*Ct.w),U.viewport(o),B.updateMatrices(G,pt),i=B.getFrustum(),_(w,A,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===an&&x(B,A),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,b,R)};function x(T,w){const A=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gi(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(w,null,A,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(w,null,A,f,g,null)}function y(T,w,A,M){let b=null;const R=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const U=b.uuid,I=w.uuid;let V=c[U];V===void 0&&(V={},c[U]=V);let k=V[I];k===void 0&&(k=b.clone(),V[I]=k,w.addEventListener("dispose",S)),b=k}if(b.visible=w.visible,b.wireframe=w.wireframe,M===an?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=r.properties.get(b);U.light=A}return b}function _(T,w,A,M,b){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===an)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const I=t.update(T),V=T.material;if(Array.isArray(V)){const k=I.groups;for(let O=0,G=k.length;O<G;O++){const B=k[O],J=V[B.materialIndex];if(J&&J.visible){const st=y(T,J,M,b);T.onBeforeShadow(r,T,w,A,I,st,B),r.renderBufferDirect(A,null,I,st,T,B),T.onAfterShadow(r,T,w,A,I,st,B)}}}else if(V.visible){const k=y(T,V,M,b);T.onBeforeShadow(r,T,w,A,I,k,null),r.renderBufferDirect(A,null,I,k,T,null),T.onAfterShadow(r,T,w,A,I,k,null)}}const U=T.children;for(let I=0,V=U.length;I<V;I++)_(U[I],w,A,M,b)}function S(T){T.target.removeEventListener("dispose",S);for(const A in c){const M=c[A],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const sx={[pl]:ml,[gl]:xl,[vl]:yl,[Kr]:_l,[ml]:pl,[xl]:gl,[yl]:vl,[_l]:Kr};function ox(r,t){function e(){let F=!1;const ft=new pe;let Z=null;const nt=new pe(0,0,0,0);return{setMask:function(xt){Z!==xt&&!F&&(r.colorMask(xt,xt,xt,xt),Z=xt)},setLocked:function(xt){F=xt},setClear:function(xt,vt,Bt,ve,Ae){Ae===!0&&(xt*=ve,vt*=ve,Bt*=ve),ft.set(xt,vt,Bt,ve),nt.equals(ft)===!1&&(r.clearColor(xt,vt,Bt,ve),nt.copy(ft))},reset:function(){F=!1,Z=null,nt.set(-1,0,0,0)}}}function i(){let F=!1,ft=!1,Z=null,nt=null,xt=null;return{setReversed:function(vt){if(ft!==vt){const Bt=t.get("EXT_clip_control");ft?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const ve=xt;xt=null,this.setClear(ve)}ft=vt},getReversed:function(){return ft},setTest:function(vt){vt?ot(r.DEPTH_TEST):bt(r.DEPTH_TEST)},setMask:function(vt){Z!==vt&&!F&&(r.depthMask(vt),Z=vt)},setFunc:function(vt){if(ft&&(vt=sx[vt]),nt!==vt){switch(vt){case pl:r.depthFunc(r.NEVER);break;case ml:r.depthFunc(r.ALWAYS);break;case gl:r.depthFunc(r.LESS);break;case Kr:r.depthFunc(r.LEQUAL);break;case vl:r.depthFunc(r.EQUAL);break;case _l:r.depthFunc(r.GEQUAL);break;case xl:r.depthFunc(r.GREATER);break;case yl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}nt=vt}},setLocked:function(vt){F=vt},setClear:function(vt){xt!==vt&&(ft&&(vt=1-vt),r.clearDepth(vt),xt=vt)},reset:function(){F=!1,Z=null,nt=null,xt=null,ft=!1}}}function n(){let F=!1,ft=null,Z=null,nt=null,xt=null,vt=null,Bt=null,ve=null,Ae=null;return{setTest:function(Zt){F||(Zt?ot(r.STENCIL_TEST):bt(r.STENCIL_TEST))},setMask:function(Zt){ft!==Zt&&!F&&(r.stencilMask(Zt),ft=Zt)},setFunc:function(Zt,ri,Ei){(Z!==Zt||nt!==ri||xt!==Ei)&&(r.stencilFunc(Zt,ri,Ei),Z=Zt,nt=ri,xt=Ei)},setOp:function(Zt,ri,Ei){(vt!==Zt||Bt!==ri||ve!==Ei)&&(r.stencilOp(Zt,ri,Ei),vt=Zt,Bt=ri,ve=Ei)},setLocked:function(Zt){F=Zt},setClear:function(Zt){Ae!==Zt&&(r.clearStencil(Zt),Ae=Zt)},reset:function(){F=!1,ft=null,Z=null,nt=null,xt=null,vt=null,Bt=null,ve=null,Ae=null}}}const s=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,y=null,_=null,S=null,T=null,w=new Q(0,0,0),A=0,M=!1,b=null,R=null,U=null,I=null,V=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,G=0;const B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=G>=2);let J=null,st={};const pt=r.getParameter(r.SCISSOR_BOX),Ct=r.getParameter(r.VIEWPORT),Gt=new pe().fromArray(pt),Y=new pe().fromArray(Ct);function K(F,ft,Z,nt){const xt=new Uint8Array(4),vt=r.createTexture();r.bindTexture(F,vt),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Bt=0;Bt<Z;Bt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ft,0,r.RGBA,1,1,nt,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(ft+Bt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return vt}const mt={};mt[r.TEXTURE_2D]=K(r.TEXTURE_2D,r.TEXTURE_2D,1),mt[r.TEXTURE_CUBE_MAP]=K(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[r.TEXTURE_2D_ARRAY]=K(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),mt[r.TEXTURE_3D]=K(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(r.DEPTH_TEST),o.setFunc(Kr),Et(!1),Pt(ih),ot(r.CULL_FACE),L(un);function ot(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function bt(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function wt(F,ft){return u[F]!==ft?(r.bindFramebuffer(F,ft),u[F]=ft,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ft),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ft),!0):!1}function St(F,ft){let Z=f,nt=!1;if(F){Z=d.get(ft),Z===void 0&&(Z=[],d.set(ft,Z));const xt=F.textures;if(Z.length!==xt.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let vt=0,Bt=xt.length;vt<Bt;vt++)Z[vt]=r.COLOR_ATTACHMENT0+vt;Z.length=xt.length,nt=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,nt=!0);nt&&r.drawBuffers(Z)}function Qt(F){return v!==F?(r.useProgram(F),v=F,!0):!1}const qt={[tr]:r.FUNC_ADD,[Lf]:r.FUNC_SUBTRACT,[If]:r.FUNC_REVERSE_SUBTRACT};qt[Of]=r.MIN,qt[Uf]=r.MAX;const kt={[Ff]:r.ZERO,[Nf]:r.ONE,[Bf]:r.SRC_COLOR,[dl]:r.SRC_ALPHA,[Wf]:r.SRC_ALPHA_SATURATE,[Hf]:r.DST_COLOR,[kf]:r.DST_ALPHA,[zf]:r.ONE_MINUS_SRC_COLOR,[fl]:r.ONE_MINUS_SRC_ALPHA,[Vf]:r.ONE_MINUS_DST_COLOR,[Gf]:r.ONE_MINUS_DST_ALPHA,[Xf]:r.CONSTANT_COLOR,[Yf]:r.ONE_MINUS_CONSTANT_COLOR,[qf]:r.CONSTANT_ALPHA,[jf]:r.ONE_MINUS_CONSTANT_ALPHA};function L(F,ft,Z,nt,xt,vt,Bt,ve,Ae,Zt){if(F===un){g===!0&&(bt(r.BLEND),g=!1);return}if(g===!1&&(ot(r.BLEND),g=!0),F!==Df){if(F!==m||Zt!==M){if((p!==tr||_!==tr)&&(r.blendEquation(r.FUNC_ADD),p=tr,_=tr),Zt)switch(F){case or:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case le:r.blendFunc(r.ONE,r.ONE);break;case nh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case rh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case or:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case le:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case nh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case rh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,y=null,S=null,T=null,w.set(0,0,0),A=0,m=F,M=Zt}return}xt=xt||ft,vt=vt||Z,Bt=Bt||nt,(ft!==p||xt!==_)&&(r.blendEquationSeparate(qt[ft],qt[xt]),p=ft,_=xt),(Z!==x||nt!==y||vt!==S||Bt!==T)&&(r.blendFuncSeparate(kt[Z],kt[nt],kt[vt],kt[Bt]),x=Z,y=nt,S=vt,T=Bt),(ve.equals(w)===!1||Ae!==A)&&(r.blendColor(ve.r,ve.g,ve.b,Ae),w.copy(ve),A=Ae),m=F,M=!1}function me(F,ft){F.side===Pe?bt(r.CULL_FACE):ot(r.CULL_FACE);let Z=F.side===ii;ft&&(Z=!Z),Et(Z),F.blending===or&&F.transparent===!1?L(un):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const nt=F.stencilWrite;a.setTest(nt),nt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Et(F){b!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),b=F)}function Pt(F){F!==Cf?(ot(r.CULL_FACE),F!==R&&(F===ih?r.cullFace(r.BACK):F===Pf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):bt(r.CULL_FACE),R=F}function _t(F){F!==U&&(O&&r.lineWidth(F),U=F)}function Kt(F,ft,Z){F?(ot(r.POLYGON_OFFSET_FILL),(I!==ft||V!==Z)&&(r.polygonOffset(ft,Z),I=ft,V=Z)):bt(r.POLYGON_OFFSET_FILL)}function Tt(F){F?ot(r.SCISSOR_TEST):bt(r.SCISSOR_TEST)}function D(F){F===void 0&&(F=r.TEXTURE0+k-1),J!==F&&(r.activeTexture(F),J=F)}function C(F,ft,Z){Z===void 0&&(J===null?Z=r.TEXTURE0+k-1:Z=J);let nt=st[Z];nt===void 0&&(nt={type:void 0,texture:void 0},st[Z]=nt),(nt.type!==F||nt.texture!==ft)&&(J!==Z&&(r.activeTexture(Z),J=Z),r.bindTexture(F,ft||mt[F]),nt.type=F,nt.texture=ft)}function H(){const F=st[J];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{r.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{r.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{r.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{r.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{r.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{r.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{r.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{r.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{r.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{r.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){Gt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Gt.copy(F))}function Mt(F){Y.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function jt(F,ft){let Z=c.get(ft);Z===void 0&&(Z=new WeakMap,c.set(ft,Z));let nt=Z.get(F);nt===void 0&&(nt=r.getUniformBlockIndex(ft,F.name),Z.set(F,nt))}function Ht(F,ft){const nt=c.get(ft).get(F);l.get(ft)!==nt&&(r.uniformBlockBinding(ft,nt,F.__bindingPointIndex),l.set(ft,nt))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},J=null,st={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,y=null,_=null,S=null,T=null,w=new Q(0,0,0),A=0,M=!1,b=null,R=null,U=null,I=null,V=null,Gt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ot,disable:bt,bindFramebuffer:wt,drawBuffers:St,useProgram:Qt,setBlending:L,setMaterial:me,setFlipSided:Et,setCullFace:Pt,setLineWidth:_t,setPolygonOffset:Kt,setScissorTest:Tt,activeTexture:D,bindTexture:C,unbindTexture:H,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:dt,texImage3D:It,updateUBOMapping:jt,uniformBlockBinding:Ht,texStorage2D:Lt,texStorage3D:lt,texSubImage2D:$,texSubImage3D:ut,compressedTexSubImage2D:ht,compressedTexSubImage3D:yt,scissor:Ut,viewport:Mt,reset:he}}function ax(r,t,e,i,n,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,C){return f?new OffscreenCanvas(D,C):Ko("canvas")}function g(D,C,H){let tt=1;const rt=Tt(D);if((rt.width>H||rt.height>H)&&(tt=H/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const $=Math.floor(tt*rt.width),ut=Math.floor(tt*rt.height);u===void 0&&(u=v($,ut));const ht=C?v($,ut):u;return ht.width=$,ht.height=ut,ht.getContext("2d").drawImage(D,0,0,$,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+$+"x"+ut+")."),ht}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(D,C,H,tt,rt=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $=C;if(C===r.RED&&(H===r.FLOAT&&($=r.R32F),H===r.HALF_FLOAT&&($=r.R16F),H===r.UNSIGNED_BYTE&&($=r.R8)),C===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.R8UI),H===r.UNSIGNED_SHORT&&($=r.R16UI),H===r.UNSIGNED_INT&&($=r.R32UI),H===r.BYTE&&($=r.R8I),H===r.SHORT&&($=r.R16I),H===r.INT&&($=r.R32I)),C===r.RG&&(H===r.FLOAT&&($=r.RG32F),H===r.HALF_FLOAT&&($=r.RG16F),H===r.UNSIGNED_BYTE&&($=r.RG8)),C===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.RG8UI),H===r.UNSIGNED_SHORT&&($=r.RG16UI),H===r.UNSIGNED_INT&&($=r.RG32UI),H===r.BYTE&&($=r.RG8I),H===r.SHORT&&($=r.RG16I),H===r.INT&&($=r.RG32I)),C===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.RGB8UI),H===r.UNSIGNED_SHORT&&($=r.RGB16UI),H===r.UNSIGNED_INT&&($=r.RGB32UI),H===r.BYTE&&($=r.RGB8I),H===r.SHORT&&($=r.RGB16I),H===r.INT&&($=r.RGB32I)),C===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.RGBA8UI),H===r.UNSIGNED_SHORT&&($=r.RGBA16UI),H===r.UNSIGNED_INT&&($=r.RGBA32UI),H===r.BYTE&&($=r.RGBA8I),H===r.SHORT&&($=r.RGBA16I),H===r.INT&&($=r.RGBA32I)),C===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),C===r.RGBA){const ut=rt?jo:se.getTransfer(tt);H===r.FLOAT&&($=r.RGBA32F),H===r.HALF_FLOAT&&($=r.RGBA16F),H===r.UNSIGNED_BYTE&&($=ut===ue?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(D,C){let H;return D?C===null||C===dr||C===Qr?H=r.DEPTH24_STENCIL8:C===qi?H=r.DEPTH32F_STENCIL8:C===Bs&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===dr||C===Qr?H=r.DEPTH_COMPONENT24:C===qi?H=r.DEPTH_COMPONENT32F:C===Bs&&(H=r.DEPTH_COMPONENT16),H}function S(D,C){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mi&&D.minFilter!==Yi?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function T(D){const C=D.target;C.removeEventListener("dispose",T),A(C),C.isVideoTexture&&h.delete(C)}function w(D){const C=D.target;C.removeEventListener("dispose",w),b(C)}function A(D){const C=i.get(D);if(C.__webglInit===void 0)return;const H=D.source,tt=d.get(H);if(tt){const rt=tt[C.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(D),Object.keys(tt).length===0&&d.delete(H)}i.remove(D)}function M(D){const C=i.get(D);r.deleteTexture(C.__webglTexture);const H=D.source,tt=d.get(H);delete tt[C.__cacheKey],o.memory.textures--}function b(D){const C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let rt=0;rt<C.__webglFramebuffer[tt].length;rt++)r.deleteFramebuffer(C.__webglFramebuffer[tt][rt]);else r.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)r.deleteFramebuffer(C.__webglFramebuffer[tt]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const H=D.textures;for(let tt=0,rt=H.length;tt<rt;tt++){const $=i.get(H[tt]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[tt])}i.remove(D)}let R=0;function U(){R=0}function I(){const D=R;return D>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+n.maxTextures),R+=1,D}function V(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function k(D,C){const H=i.get(D);if(D.isVideoTexture&&_t(D),D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){const tt=D.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,D,C);return}}e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+C)}function O(D,C){const H=i.get(D);if(D.version>0&&H.__version!==D.version){Y(H,D,C);return}e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+C)}function G(D,C){const H=i.get(D);if(D.version>0&&H.__version!==D.version){Y(H,D,C);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+C)}function B(D,C){const H=i.get(D);if(D.version>0&&H.__version!==D.version){K(H,D,C);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+C)}const J={[Sl]:r.REPEAT,[nr]:r.CLAMP_TO_EDGE,[wl]:r.MIRRORED_REPEAT},st={[Mi]:r.NEAREST,[np]:r.NEAREST_MIPMAP_NEAREST,[no]:r.NEAREST_MIPMAP_LINEAR,[Yi]:r.LINEAR,[ya]:r.LINEAR_MIPMAP_NEAREST,[rr]:r.LINEAR_MIPMAP_LINEAR},pt={[ap]:r.NEVER,[fp]:r.ALWAYS,[lp]:r.LESS,[td]:r.LEQUAL,[cp]:r.EQUAL,[dp]:r.GEQUAL,[hp]:r.GREATER,[up]:r.NOTEQUAL};function Ct(D,C){if(C.type===qi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Yi||C.magFilter===ya||C.magFilter===no||C.magFilter===rr||C.minFilter===Yi||C.minFilter===ya||C.minFilter===no||C.minFilter===rr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,J[C.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,J[C.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,J[C.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,st[C.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,st[C.minFilter]),C.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,pt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Mi||C.minFilter!==no&&C.minFilter!==rr||C.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Gt(D,C){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",T));const tt=C.source;let rt=d.get(tt);rt===void 0&&(rt={},d.set(tt,rt));const $=V(C);if($!==D.__cacheKey){rt[$]===void 0&&(rt[$]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),rt[$].usedTimes++;const ut=rt[D.__cacheKey];ut!==void 0&&(rt[D.__cacheKey].usedTimes--,ut.usedTimes===0&&M(C)),D.__cacheKey=$,D.__webglTexture=rt[$].texture}return H}function Y(D,C,H){let tt=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=r.TEXTURE_3D);const rt=Gt(D,C),$=C.source;e.bindTexture(tt,D.__webglTexture,r.TEXTURE0+H);const ut=i.get($);if($.version!==ut.__version||rt===!0){e.activeTexture(r.TEXTURE0+H);const ht=se.getPrimaries(se.workingColorSpace),yt=C.colorSpace===En?null:se.getPrimaries(C.colorSpace),Lt=C.colorSpace===En||ht===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let lt=g(C.image,!1,n.maxTextureSize);lt=Kt(C,lt);const dt=s.convert(C.format,C.colorSpace),It=s.convert(C.type);let Ut=y(C.internalFormat,dt,It,C.colorSpace,C.isVideoTexture);Ct(tt,C);let Mt;const jt=C.mipmaps,Ht=C.isVideoTexture!==!0,he=ut.__version===void 0||rt===!0,F=$.dataReady,ft=S(C,lt);if(C.isDepthTexture)Ut=_(C.format===ts,C.type),he&&(Ht?e.texStorage2D(r.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Ut,lt.width,lt.height,0,dt,It,null));else if(C.isDataTexture)if(jt.length>0){Ht&&he&&e.texStorage2D(r.TEXTURE_2D,ft,Ut,jt[0].width,jt[0].height);for(let Z=0,nt=jt.length;Z<nt;Z++)Mt=jt[Z],Ht?F&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,dt,It,Mt.data):e.texImage2D(r.TEXTURE_2D,Z,Ut,Mt.width,Mt.height,0,dt,It,Mt.data);C.generateMipmaps=!1}else Ht?(he&&e.texStorage2D(r.TEXTURE_2D,ft,Ut,lt.width,lt.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt.width,lt.height,dt,It,lt.data)):e.texImage2D(r.TEXTURE_2D,0,Ut,lt.width,lt.height,0,dt,It,lt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ht&&he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Ut,jt[0].width,jt[0].height,lt.depth);for(let Z=0,nt=jt.length;Z<nt;Z++)if(Mt=jt[Z],C.format!==ki)if(dt!==null)if(Ht){if(F)if(C.layerUpdates.size>0){const xt=Vh(Mt.width,Mt.height,C.format,C.type);for(const vt of C.layerUpdates){const Bt=Mt.data.subarray(vt*xt/Mt.data.BYTES_PER_ELEMENT,(vt+1)*xt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,vt,Mt.width,Mt.height,1,dt,Bt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Mt.width,Mt.height,lt.depth,dt,Mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,Ut,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Mt.width,Mt.height,lt.depth,dt,It,Mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Z,Ut,Mt.width,Mt.height,lt.depth,0,dt,It,Mt.data)}else{Ht&&he&&e.texStorage2D(r.TEXTURE_2D,ft,Ut,jt[0].width,jt[0].height);for(let Z=0,nt=jt.length;Z<nt;Z++)Mt=jt[Z],C.format!==ki?dt!==null?Ht?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,dt,Mt.data):e.compressedTexImage2D(r.TEXTURE_2D,Z,Ut,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?F&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,dt,It,Mt.data):e.texImage2D(r.TEXTURE_2D,Z,Ut,Mt.width,Mt.height,0,dt,It,Mt.data)}else if(C.isDataArrayTexture)if(Ht){if(he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Ut,lt.width,lt.height,lt.depth),F)if(C.layerUpdates.size>0){const Z=Vh(lt.width,lt.height,C.format,C.type);for(const nt of C.layerUpdates){const xt=lt.data.subarray(nt*Z/lt.data.BYTES_PER_ELEMENT,(nt+1)*Z/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,dt,It,xt)}C.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,dt,It,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,dt,It,lt.data);else if(C.isData3DTexture)Ht?(he&&e.texStorage3D(r.TEXTURE_3D,ft,Ut,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,dt,It,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,dt,It,lt.data);else if(C.isFramebufferTexture){if(he)if(Ht)e.texStorage2D(r.TEXTURE_2D,ft,Ut,lt.width,lt.height);else{let Z=lt.width,nt=lt.height;for(let xt=0;xt<ft;xt++)e.texImage2D(r.TEXTURE_2D,xt,Ut,Z,nt,0,dt,It,null),Z>>=1,nt>>=1}}else if(jt.length>0){if(Ht&&he){const Z=Tt(jt[0]);e.texStorage2D(r.TEXTURE_2D,ft,Ut,Z.width,Z.height)}for(let Z=0,nt=jt.length;Z<nt;Z++)Mt=jt[Z],Ht?F&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,dt,It,Mt):e.texImage2D(r.TEXTURE_2D,Z,Ut,dt,It,Mt);C.generateMipmaps=!1}else if(Ht){if(he){const Z=Tt(lt);e.texStorage2D(r.TEXTURE_2D,ft,Ut,Z.width,Z.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,It,lt)}else e.texImage2D(r.TEXTURE_2D,0,Ut,dt,It,lt);m(C)&&p(tt),ut.__version=$.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function K(D,C,H){if(C.image.length!==6)return;const tt=Gt(D,C),rt=C.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+H);const $=i.get(rt);if(rt.version!==$.__version||tt===!0){e.activeTexture(r.TEXTURE0+H);const ut=se.getPrimaries(se.workingColorSpace),ht=C.colorSpace===En?null:se.getPrimaries(C.colorSpace),yt=C.colorSpace===En||ut===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Lt=C.isCompressedTexture||C.image[0].isCompressedTexture,lt=C.image[0]&&C.image[0].isDataTexture,dt=[];for(let nt=0;nt<6;nt++)!Lt&&!lt?dt[nt]=g(C.image[nt],!0,n.maxCubemapSize):dt[nt]=lt?C.image[nt].image:C.image[nt],dt[nt]=Kt(C,dt[nt]);const It=dt[0],Ut=s.convert(C.format,C.colorSpace),Mt=s.convert(C.type),jt=y(C.internalFormat,Ut,Mt,C.colorSpace),Ht=C.isVideoTexture!==!0,he=$.__version===void 0||tt===!0,F=rt.dataReady;let ft=S(C,It);Ct(r.TEXTURE_CUBE_MAP,C);let Z;if(Lt){Ht&&he&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,jt,It.width,It.height);for(let nt=0;nt<6;nt++){Z=dt[nt].mipmaps;for(let xt=0;xt<Z.length;xt++){const vt=Z[xt];C.format!==ki?Ut!==null?Ht?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,vt.width,vt.height,Ut,vt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,jt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,vt.width,vt.height,Ut,Mt,vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,jt,vt.width,vt.height,0,Ut,Mt,vt.data)}}}else{if(Z=C.mipmaps,Ht&&he){Z.length>0&&ft++;const nt=Tt(dt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,jt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){Ht?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,dt[nt].width,dt[nt].height,Ut,Mt,dt[nt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,dt[nt].width,dt[nt].height,0,Ut,Mt,dt[nt].data);for(let xt=0;xt<Z.length;xt++){const Bt=Z[xt].image[nt].image;Ht?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,Bt.width,Bt.height,Ut,Mt,Bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,jt,Bt.width,Bt.height,0,Ut,Mt,Bt.data)}}else{Ht?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,Mt,dt[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,Ut,Mt,dt[nt]);for(let xt=0;xt<Z.length;xt++){const vt=Z[xt];Ht?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,Ut,Mt,vt.image[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,jt,Ut,Mt,vt.image[nt])}}}m(C)&&p(r.TEXTURE_CUBE_MAP),$.__version=rt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function mt(D,C,H,tt,rt,$){const ut=s.convert(H.format,H.colorSpace),ht=s.convert(H.type),yt=y(H.internalFormat,ut,ht,H.colorSpace),Lt=i.get(C),lt=i.get(H);if(lt.__renderTarget=C,!Lt.__hasExternalTextures){const dt=Math.max(1,C.width>>$),It=Math.max(1,C.height>>$);rt===r.TEXTURE_3D||rt===r.TEXTURE_2D_ARRAY?e.texImage3D(rt,$,yt,dt,It,C.depth,0,ut,ht,null):e.texImage2D(rt,$,yt,dt,It,0,ut,ht,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),Pt(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,rt,lt.__webglTexture,0,Et(C)):(rt===r.TEXTURE_2D||rt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,rt,lt.__webglTexture,$),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(D,C,H){if(r.bindRenderbuffer(r.RENDERBUFFER,D),C.depthBuffer){const tt=C.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,$=_(C.stencilBuffer,rt),ut=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=Et(C);Pt(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht,$,C.width,C.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,$,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,$,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,D)}else{const tt=C.textures;for(let rt=0;rt<tt.length;rt++){const $=tt[rt],ut=s.convert($.format,$.colorSpace),ht=s.convert($.type),yt=y($.internalFormat,ut,ht,$.colorSpace),Lt=Et(C);H&&Pt(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,yt,C.width,C.height):Pt(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Lt,yt,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,yt,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);const rt=tt.__webglTexture,$=Et(C);if(C.depthTexture.format===Wr)Pt(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,rt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,rt,0);else if(C.depthTexture.format===ts)Pt(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,rt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function wt(D){const C=i.get(D),H=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const tt=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){const rt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),C.__depthDisposeCallback=rt}C.__boundDepthTexture=tt}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");bt(C.__webglFramebuffer,D)}else if(H){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=r.createRenderbuffer(),ot(C.__webglDepthbuffer[tt],D,!1);else{const rt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,$)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),ot(C.__webglDepthbuffer,D,!1);else{const tt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,rt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function St(D,C,H){const tt=i.get(D);C!==void 0&&mt(tt.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&wt(D)}function Qt(D){const C=D.texture,H=i.get(D),tt=i.get(C);D.addEventListener("dispose",w);const rt=D.textures,$=D.isWebGLCubeRenderTarget===!0,ut=rt.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=C.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let yt=0;yt<C.mipmaps.length;yt++)H.__webglFramebuffer[ht][yt]=r.createFramebuffer()}else H.__webglFramebuffer[ht]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<C.mipmaps.length;ht++)H.__webglFramebuffer[ht]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(ut)for(let ht=0,yt=rt.length;ht<yt;ht++){const Lt=i.get(rt[ht]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&Pt(D)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<rt.length;ht++){const yt=rt[ht];H.__webglColorRenderbuffer[ht]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const Lt=s.convert(yt.format,yt.colorSpace),lt=s.convert(yt.type),dt=y(yt.internalFormat,Lt,lt,yt.colorSpace,D.isXRRenderTarget===!0),It=Et(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,It,dt,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),Ct(r.TEXTURE_CUBE_MAP,C);for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)mt(H.__webglFramebuffer[ht][yt],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,yt);else mt(H.__webglFramebuffer[ht],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(C)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let ht=0,yt=rt.length;ht<yt;ht++){const Lt=rt[ht],lt=i.get(Lt);e.bindTexture(r.TEXTURE_2D,lt.__webglTexture),Ct(r.TEXTURE_2D,Lt),mt(H.__webglFramebuffer,D,Lt,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,0),m(Lt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ht=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ht,tt.__webglTexture),Ct(ht,C),C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)mt(H.__webglFramebuffer[yt],D,C,r.COLOR_ATTACHMENT0,ht,yt);else mt(H.__webglFramebuffer,D,C,r.COLOR_ATTACHMENT0,ht,0);m(C)&&p(ht),e.unbindTexture()}D.depthBuffer&&wt(D)}function qt(D){const C=D.textures;for(let H=0,tt=C.length;H<tt;H++){const rt=C[H];if(m(rt)){const $=x(D),ut=i.get(rt).__webglTexture;e.bindTexture($,ut),p($),e.unbindTexture()}}}const kt=[],L=[];function me(D){if(D.samples>0){if(Pt(D)===!1){const C=D.textures,H=D.width,tt=D.height;let rt=r.COLOR_BUFFER_BIT;const $=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=i.get(D),ht=C.length>1;if(ht)for(let yt=0;yt<C.length;yt++)e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let yt=0;yt<C.length;yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=r.STENCIL_BUFFER_BIT)),ht){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ut.__webglColorRenderbuffer[yt]);const Lt=i.get(C[yt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Lt,0)}r.blitFramebuffer(0,0,H,tt,0,0,H,tt,rt,r.NEAREST),l===!0&&(kt.length=0,L.length=0,kt.push(r.COLOR_ATTACHMENT0+yt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(kt.push($),L.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,L)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ht)for(let yt=0;yt<C.length;yt++){e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,ut.__webglColorRenderbuffer[yt]);const Lt=i.get(C[yt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,Lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const C=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function Et(D){return Math.min(n.maxSamples,D.samples)}function Pt(D){const C=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function _t(D){const C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function Kt(D,C){const H=D.colorSpace,tt=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==es&&H!==En&&(se.getTransfer(H)===ue?(tt!==ki||rt!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),C}function Tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=St,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Pt}function lx(r,t){function e(i,n=En){let s;const o=se.getTransfer(n);if(i===pn)return r.UNSIGNED_BYTE;if(i===gc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Yu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return r.BYTE;if(i===Xu)return r.SHORT;if(i===Bs)return r.UNSIGNED_SHORT;if(i===mc)return r.INT;if(i===dr)return r.UNSIGNED_INT;if(i===qi)return r.FLOAT;if(i===dn)return r.HALF_FLOAT;if(i===qu)return r.ALPHA;if(i===ju)return r.RGB;if(i===ki)return r.RGBA;if(i===Zu)return r.LUMINANCE;if(i===Ku)return r.LUMINANCE_ALPHA;if(i===Wr)return r.DEPTH_COMPONENT;if(i===ts)return r.DEPTH_STENCIL;if(i===_c)return r.RED;if(i===xc)return r.RED_INTEGER;if(i===$u)return r.RG;if(i===yc)return r.RG_INTEGER;if(i===Mc)return r.RGBA_INTEGER;if(i===Bo||i===zo||i===ko||i===Go)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Bo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Bo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===El||i===Al||i===Cl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Rl||i===Dl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pl||i===Rl)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Dl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ll||i===Il||i===Ol||i===Ul||i===Fl||i===Nl||i===Bl||i===zl||i===kl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ll)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ul)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ho||i===Yl||i===ql)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ho)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ju||i===jl||i===Zl||i===Kl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ho)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}const cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`;class ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ni,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new zt({vertexShader:cx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dx extends pr{constructor(t,e){super();const i=this;let n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const g=new ux,m=e.getContextAttributes();let p=null,x=null;const y=[],_=[],S=new et;let T=null;const w=new vi;w.viewport=new pe;const A=new vi;A.viewport=new pe;const M=[w,A],b=new D0;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=y[Y];return K===void 0&&(K=new ka,y[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=y[Y];return K===void 0&&(K=new ka,y[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=y[Y];return K===void 0&&(K=new ka,y[Y]=K),K.getHandSpace()};function I(Y){const K=_.indexOf(Y.inputSource);if(K===-1)return;const mt=y[K];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,c||o),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",k);for(let Y=0;Y<y.length;Y++){const K=_[Y];K!==null&&(_[Y]=null,y[Y].disconnect(K))}R=null,U=null,g.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,x=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",V),n.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,ot=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?ts:Wr,ot=m.stencil?Qr:dr);const wt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(wt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Gi(d.textureWidth,d.textureHeight,{format:ki,type:pn,depthTexture:new hd(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,mt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Gi(f.framebufferWidth,f.framebufferHeight,{format:ki,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Gt.setContext(n),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(Y){for(let K=0;K<Y.removed.length;K++){const mt=Y.removed[K],ot=_.indexOf(mt);ot>=0&&(_[ot]=null,y[ot].disconnect(mt))}for(let K=0;K<Y.added.length;K++){const mt=Y.added[K];let ot=_.indexOf(mt);if(ot===-1){for(let wt=0;wt<y.length;wt++)if(wt>=_.length){_.push(mt),ot=wt;break}else if(_[wt]===null){_[wt]=mt,ot=wt;break}if(ot===-1)break}const bt=y[ot];bt&&bt.connect(mt)}}const O=new E,G=new E;function B(Y,K,mt){O.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(mt.matrixWorld);const ot=O.distanceTo(G),bt=K.projectionMatrix.elements,wt=mt.projectionMatrix.elements,St=bt[14]/(bt[10]-1),Qt=bt[14]/(bt[10]+1),qt=(bt[9]+1)/bt[5],kt=(bt[9]-1)/bt[5],L=(bt[8]-1)/bt[0],me=(wt[8]+1)/wt[0],Et=St*L,Pt=St*me,_t=ot/(-L+me),Kt=_t*-L;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Kt),Y.translateZ(_t),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Tt=St+_t,D=Qt+_t,C=Et-Kt,H=Pt+(ot-Kt),tt=qt*Qt/D*Tt,rt=kt*Qt/D*Tt;Y.projectionMatrix.makePerspective(C,H,tt,rt,Tt,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let K=Y.near,mt=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),b.near=A.near=w.near=K,b.far=A.far=w.far=mt,(R!==b.near||U!==b.far)&&(n.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,U=b.far),w.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,b.layers.mask=w.layers.mask|A.layers.mask;const ot=Y.parent,bt=b.cameras;J(b,ot);for(let wt=0;wt<bt.length;wt++)J(bt[wt],ot);bt.length===2?B(b,w,A):b.projectionMatrix.copy(w.projectionMatrix),st(Y,b,ot)};function st(Y,K,mt){mt===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=zs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let pt=null;function Ct(Y,K){if(h=K.getViewerPose(c||o),v=K,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ot=!1;mt.length!==b.cameras.length&&(b.cameras.length=0,ot=!0);for(let St=0;St<mt.length;St++){const Qt=mt[St];let qt=null;if(f!==null)qt=f.getViewport(Qt);else{const L=u.getViewSubImage(d,Qt);qt=L.viewport,St===0&&(t.setRenderTargetTextures(x,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(x))}let kt=M[St];kt===void 0&&(kt=new vi,kt.layers.enable(St),kt.viewport=new pe,M[St]=kt),kt.matrix.fromArray(Qt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Qt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(qt.x,qt.y,qt.width,qt.height),St===0&&(b.matrix.copy(kt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ot===!0&&b.cameras.push(kt)}const bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&u){const St=u.getDepthInformation(mt[0]);St&&St.isValid&&St.texture&&g.init(t,St,n.renderState)}}for(let mt=0;mt<y.length;mt++){const ot=_[mt],bt=y[mt];ot!==null&&bt!==void 0&&bt.update(ot,K,c||o)}pt&&pt(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),v=null}const Gt=new gd;Gt.setAnimationLoop(Ct),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}}const qn=new bi,fx=new ce;function px(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,od(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ii&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ii&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,qn.copy(_),qn.x*=-1,qn.y*=-1,qn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),m.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(qn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ii&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function mx(r,t,e,i){let n={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;i.uniformBlockBinding(x,_)}function c(x,y){let _=n[x.id];_===void 0&&(v(x),_=h(x),n[x.id]=_,x.addEventListener("dispose",m));const S=y.program;i.updateUBOMapping(x,S);const T=t.render.frame;s[x.id]!==T&&(d(x),s[x.id]=T)}function h(x){const y=u();x.__bindingPointIndex=y;const _=r.createBuffer(),S=x.__size,T=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,S,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=n[x.id],_=x.uniforms,S=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,w=_.length;T<w;T++){const A=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,b=A.length;M<b;M++){const R=A[M];if(f(R,T,M,S)===!0){const U=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let k=0;k<I.length;k++){const O=I[k],G=g(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,U+V,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,y,_,S){const T=x.value,w=y+"_"+_;if(S[w]===void 0)return typeof T=="number"||typeof T=="boolean"?S[w]=T:S[w]=T.clone(),!0;{const A=S[w];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return S[w]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function v(x){const y=x.uniforms;let _=0;const S=16;for(let w=0,A=y.length;w<A;w++){const M=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,R=M.length;b<R;b++){const U=M[b],I=Array.isArray(U.value)?U.value:[U.value];for(let V=0,k=I.length;V<k;V++){const O=I[V],G=g(O),B=_%S,J=B%G.boundary,st=B+J;_+=J,st!==0&&S-st<G.storage&&(_+=S-st),U.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=G.storage}}}const T=_%S;return T>0&&(_+=S-T),x.__size=_,x.__cache={},this}function g(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function p(){for(const x in n)r.deleteBuffer(n[x]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}class gx{constructor(t={}){const{canvas:e=Rp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Di,this.toneMapping=Dn,this.toneMappingExposure=1;const _=this;let S=!1,T=0,w=0,A=null,M=-1,b=null;const R=new pe,U=new pe;let I=null;const V=new Q(0);let k=0,O=e.width,G=e.height,B=1,J=null,st=null;const pt=new pe(0,0,O,G),Ct=new pe(0,0,O,G);let Gt=!1;const Y=new Ac;let K=!1,mt=!1;this.transmissionResolutionScale=1;const ot=new ce,bt=new ce,wt=new E,St=new pe,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function kt(){return A===null?B:1}let L=i;function me(P,N){return e.getContext(P,N)}try{const P={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pc}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){const N="webgl2";if(L=me(N,P),L===null)throw me(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Et,Pt,_t,Kt,Tt,D,C,H,tt,rt,$,ut,ht,yt,Lt,lt,dt,It,Ut,Mt,jt,Ht,he,F;function ft(){Et=new Ev(L),Et.init(),Ht=new lx(L,Et),Pt=new xv(L,Et,t,Ht),_t=new ox(L,Et),Pt.reverseDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),Kt=new Pv(L),Tt=new q_,D=new ax(L,Et,_t,Tt,Pt,Ht,Kt),C=new Mv(_),H=new Tv(_),tt=new U0(L),he=new vv(L,tt),rt=new Av(L,tt,Kt,he),$=new Dv(L,rt,tt,Kt),Ut=new Rv(L,Pt,D),lt=new yv(Tt),ut=new Y_(_,C,H,Et,Pt,he,lt),ht=new px(_,Tt),yt=new Z_,Lt=new ex(Et),It=new gv(_,C,H,_t,$,f,l),dt=new rx(_,$,Pt),F=new mx(L,Kt,Pt,_t),Mt=new _v(L,Et,Kt),jt=new Cv(L,Et,Kt),Kt.programs=ut.programs,_.capabilities=Pt,_.extensions=Et,_.properties=Tt,_.renderLists=yt,_.shadowMap=dt,_.state=_t,_.info=Kt}ft();const Z=new dx(_,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const P=Et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(O,G,!1))},this.getSize=function(P){return P.set(O,G)},this.setSize=function(P,N,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,G=N,e.width=Math.floor(P*B),e.height=Math.floor(N*B),q===!0&&(e.style.width=P+"px",e.style.height=N+"px"),this.setViewport(0,0,P,N)},this.getDrawingBufferSize=function(P){return P.set(O*B,G*B).floor()},this.setDrawingBufferSize=function(P,N,q){O=P,G=N,B=q,e.width=Math.floor(P*q),e.height=Math.floor(N*q),this.setViewport(0,0,P,N)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(pt)},this.setViewport=function(P,N,q,j){P.isVector4?pt.set(P.x,P.y,P.z,P.w):pt.set(P,N,q,j),_t.viewport(R.copy(pt).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(Ct)},this.setScissor=function(P,N,q,j){P.isVector4?Ct.set(P.x,P.y,P.z,P.w):Ct.set(P,N,q,j),_t.scissor(U.copy(Ct).multiplyScalar(B).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(P){_t.setScissorTest(Gt=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){st=P},this.getClearColor=function(P){return P.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(P=!0,N=!0,q=!0){let j=0;if(P){let z=!1;if(A!==null){const X=A.texture.format;z=X===Mc||X===yc||X===xc}if(z){const X=A.texture.type,it=X===pn||X===dr||X===Bs||X===Qr||X===gc||X===vc,at=It.getClearColor(),ct=It.getClearAlpha(),Rt=at.r,Nt=at.g,Dt=at.b;it?(v[0]=Rt,v[1]=Nt,v[2]=Dt,v[3]=ct,L.clearBufferuiv(L.COLOR,0,v)):(g[0]=Rt,g[1]=Nt,g[2]=Dt,g[3]=ct,L.clearBufferiv(L.COLOR,0,g))}else j|=L.COLOR_BUFFER_BIT}N&&(j|=L.DEPTH_BUFFER_BIT),q&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),It.dispose(),yt.dispose(),Lt.dispose(),Tt.dispose(),C.dispose(),H.dispose(),$.dispose(),he.dispose(),F.dispose(),ut.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",us),Z.removeEventListener("sessionend",ds),Oi.stop()};function nt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const P=Kt.autoReset,N=dt.enabled,q=dt.autoUpdate,j=dt.needsUpdate,z=dt.type;ft(),Kt.autoReset=P,dt.enabled=N,dt.autoUpdate=q,dt.needsUpdate=j,dt.type=z}function vt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Bt(P){const N=P.target;N.removeEventListener("dispose",Bt),ve(N)}function ve(P){Ae(P),Tt.remove(P)}function Ae(P){const N=Tt.get(P).programs;N!==void 0&&(N.forEach(function(q){ut.releaseProgram(q)}),P.isShaderMaterial&&ut.releaseShaderCache(P))}this.renderBufferDirect=function(P,N,q,j,z,X){N===null&&(N=Qt);const it=z.isMesh&&z.matrixWorld.determinant()<0,at=to(P,N,q,j,z);_t.setMaterial(j,it);let ct=q.index,Rt=1;if(j.wireframe===!0){if(ct=rt.getWireframeAttribute(q),ct===void 0)return;Rt=2}const Nt=q.drawRange,Dt=q.attributes.position;let $t=Nt.start*Rt,oe=(Nt.start+Nt.count)*Rt;X!==null&&($t=Math.max($t,X.start*Rt),oe=Math.min(oe,(X.start+X.count)*Rt)),ct!==null?($t=Math.max($t,0),oe=Math.min(oe,ct.count)):Dt!=null&&($t=Math.max($t,0),oe=Math.min(oe,Dt.count));const Re=oe-$t;if(Re<0||Re===1/0)return;he.setup(z,j,at,q,ct);let Te,re=Mt;if(ct!==null&&(Te=tt.get(ct),re=jt,re.setIndex(Te)),z.isMesh)j.wireframe===!0?(_t.setLineWidth(j.wireframeLinewidth*kt()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(z.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),_t.setLineWidth(Ft*kt()),z.isLineSegments?re.setMode(L.LINES):z.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else z.isPoints?re.setMode(L.POINTS):z.isSprite&&re.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Kn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))re.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ft=z._multiDrawStarts,He=z._multiDrawCounts,ae=z._multiDrawCount,Ui=ct?tt.get(ct).bytesPerElement:1,Mr=Tt.get(j).currentProgram.getUniforms();for(let fi=0;fi<ae;fi++)Mr.setValue(L,"_gl_DrawID",fi),re.render(Ft[fi]/Ui,He[fi])}else if(z.isInstancedMesh)re.renderInstances($t,Re,z.count);else if(q.isInstancedBufferGeometry){const Ft=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,He=Math.min(q.instanceCount,Ft);re.renderInstances($t,Re,He)}else re.render($t,Re)};function Zt(P,N,q){P.transparent===!0&&P.side===Pe&&P.forceSinglePass===!1?(P.side=ii,P.needsUpdate=!0,$i(P,N,q),P.side=On,P.needsUpdate=!0,$i(P,N,q),P.side=Pe):$i(P,N,q)}this.compile=function(P,N,q=null){q===null&&(q=P),p=Lt.get(q),p.init(N),y.push(p),q.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),P!==q&&P.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const j=new Set;return P.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const X=z.material;if(X)if(Array.isArray(X))for(let it=0;it<X.length;it++){const at=X[it];Zt(at,q,z),j.add(at)}else Zt(X,q,z),j.add(X)}),p=y.pop(),j},this.compileAsync=function(P,N,q=null){const j=this.compile(P,N,q);return new Promise(z=>{function X(){if(j.forEach(function(it){Tt.get(it).currentProgram.isReady()&&j.delete(it)}),j.size===0){z(P);return}setTimeout(X,10)}Et.get("KHR_parallel_shader_compile")!==null?X():setTimeout(X,10)})};let ri=null;function Ei(P){ri&&ri(P)}function us(){Oi.stop()}function ds(){Oi.start()}const Oi=new gd;Oi.setAnimationLoop(Ei),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(P){ri=P,Z.setAnimationLoop(P),P===null?Oi.stop():Oi.start()},Z.addEventListener("sessionstart",us),Z.addEventListener("sessionend",ds),this.render=function(P,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(N),N=Z.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,N,A),p=Lt.get(P,y.length),p.init(N),y.push(p),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(bt),mt=this.localClippingEnabled,K=lt.init(this.clippingPlanes,mt),m=yt.get(P,x.length),m.init(),x.push(m),Z.enabled===!0&&Z.isPresenting===!0){const X=_.xr.getDepthSensingMesh();X!==null&&_n(X,N,-1/0,_.sortObjects)}_n(P,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(J,st),qt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,qt&&It.addToRenderList(m,P),this.info.render.frame++,K===!0&&lt.beginShadows();const q=p.state.shadowsArray;dt.render(q,P,N),K===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,z=m.transmissive;if(p.setupLights(),N.isArrayCamera){const X=N.cameras;if(z.length>0)for(let it=0,at=X.length;it<at;it++){const ct=X[it];Js(j,z,P,ct)}qt&&It.render(P);for(let it=0,at=X.length;it<at;it++){const ct=X[it];kn(m,P,ct,ct.viewport)}}else z.length>0&&Js(j,z,P,N),qt&&It.render(P),kn(m,P,N);A!==null&&w===0&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(_,P,N),he.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],K===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function _n(P,N,q,j){if(P.visible===!1)return;if(P.layers.test(N.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(N);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){j&&St.setFromMatrixPosition(P.matrixWorld).applyMatrix4(bt);const it=$.update(P),at=P.material;at.visible&&m.push(P,it,at,q,St.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){const it=$.update(P),at=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),St.copy(P.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),St.copy(it.boundingSphere.center)),St.applyMatrix4(P.matrixWorld).applyMatrix4(bt)),Array.isArray(at)){const ct=it.groups;for(let Rt=0,Nt=ct.length;Rt<Nt;Rt++){const Dt=ct[Rt],$t=at[Dt.materialIndex];$t&&$t.visible&&m.push(P,it,$t,q,St.z,Dt)}}else at.visible&&m.push(P,it,at,q,St.z,null)}}const X=P.children;for(let it=0,at=X.length;it<at;it++)_n(X[it],N,q,j)}function kn(P,N,q,j){const z=P.opaque,X=P.transmissive,it=P.transparent;p.setupLightsView(q),K===!0&&lt.setGlobalState(_.clippingPlanes,q),j&&_t.viewport(R.copy(j)),z.length>0&&xr(z,N,q),X.length>0&&xr(X,N,q),it.length>0&&xr(it,N,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Js(P,N,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Gi(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?dn:pn,minFilter:rr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const X=p.state.transmissionRenderTarget[j.id],it=j.viewport||R;X.setSize(it.z*_.transmissionResolutionScale,it.w*_.transmissionResolutionScale);const at=_.getRenderTarget();_.setRenderTarget(X),_.getClearColor(V),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),qt&&It.render(q);const ct=_.toneMapping;_.toneMapping=Dn;const Rt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),K===!0&&lt.setGlobalState(_.clippingPlanes,j),xr(P,q,j),D.updateMultisampleRenderTarget(X),D.updateRenderTargetMipmap(X),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Dt=0,$t=N.length;Dt<$t;Dt++){const oe=N[Dt],Re=oe.object,Te=oe.geometry,re=oe.material,Ft=oe.group;if(re.side===Pe&&Re.layers.test(j.layers)){const He=re.side;re.side=ii,re.needsUpdate=!0,Qs(Re,q,j,Te,re,Ft),re.side=He,re.needsUpdate=!0,Nt=!0}}Nt===!0&&(D.updateMultisampleRenderTarget(X),D.updateRenderTargetMipmap(X))}_.setRenderTarget(at),_.setClearColor(V,k),Rt!==void 0&&(j.viewport=Rt),_.toneMapping=ct}function xr(P,N,q){const j=N.isScene===!0?N.overrideMaterial:null;for(let z=0,X=P.length;z<X;z++){const it=P[z],at=it.object,ct=it.geometry,Rt=j===null?it.material:j,Nt=it.group;at.layers.test(q.layers)&&Qs(at,N,q,ct,Rt,Nt)}}function Qs(P,N,q,j,z,X){P.onBeforeRender(_,N,q,j,z,X),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),z.onBeforeRender(_,N,q,j,P,X),z.transparent===!0&&z.side===Pe&&z.forceSinglePass===!1?(z.side=ii,z.needsUpdate=!0,_.renderBufferDirect(q,N,j,z,P,X),z.side=On,z.needsUpdate=!0,_.renderBufferDirect(q,N,j,z,P,X),z.side=Pe):_.renderBufferDirect(q,N,j,z,P,X),P.onAfterRender(_,N,q,j,z,X)}function $i(P,N,q){N.isScene!==!0&&(N=Qt);const j=Tt.get(P),z=p.state.lights,X=p.state.shadowsArray,it=z.state.version,at=ut.getParameters(P,z.state,X,N,q),ct=ut.getProgramCacheKey(at);let Rt=j.programs;j.environment=P.isMeshStandardMaterial?N.environment:null,j.fog=N.fog,j.envMap=(P.isMeshStandardMaterial?H:C).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?N.environmentRotation:P.envMapRotation,Rt===void 0&&(P.addEventListener("dispose",Bt),Rt=new Map,j.programs=Rt);let Nt=Rt.get(ct);if(Nt!==void 0){if(j.currentProgram===Nt&&j.lightsStateVersion===it)return Hi(P,at),Nt}else at.uniforms=ut.getUniforms(P),P.onBeforeCompile(at,_),Nt=ut.acquireProgram(at,ct),Rt.set(ct,Nt),j.uniforms=at.uniforms;const Dt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Dt.clippingPlanes=lt.uniform),Hi(P,at),j.needsLights=ps(P),j.lightsStateVersion=it,j.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),j.currentProgram=Nt,j.uniformsList=null,Nt}function yr(P){if(P.uniformsList===null){const N=P.currentProgram.getUniforms();P.uniformsList=Vo.seqWithValue(N.seq,P.uniforms)}return P.uniformsList}function Hi(P,N){const q=Tt.get(P);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function to(P,N,q,j,z){N.isScene!==!0&&(N=Qt),D.resetTextureUnits();const X=N.fog,it=j.isMeshStandardMaterial?N.environment:null,at=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:es,ct=(j.isMeshStandardMaterial?H:C).get(j.envMap||it),Rt=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Nt=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Dt=!!q.morphAttributes.position,$t=!!q.morphAttributes.normal,oe=!!q.morphAttributes.color;let Re=Dn;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=_.toneMapping);const Te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,re=Te!==void 0?Te.length:0,Ft=Tt.get(j),He=p.state.lights;if(K===!0&&(mt===!0||P!==b)){const Ke=P===b&&j.id===M;lt.setState(j,P,Ke)}let ae=!1;j.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==He.state.version||Ft.outputColorSpace!==at||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isBatchedMesh&&Ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==ct||j.fog===!0&&Ft.fog!==X||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Rt||Ft.vertexTangents!==Nt||Ft.morphTargets!==Dt||Ft.morphNormals!==$t||Ft.morphColors!==oe||Ft.toneMapping!==Re||Ft.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Ft.__version=j.version);let Ui=Ft.currentProgram;ae===!0&&(Ui=$i(j,N,z));let Mr=!1,fi=!1,gs=!1;const _e=Ui.getUniforms(),Ai=Ft.uniforms;if(_t.useProgram(Ui.program)&&(Mr=!0,fi=!0,gs=!0),j.id!==M&&(M=j.id,fi=!0),Mr||b!==P){_t.buffers.depth.getReversed()?(ot.copy(P.projectionMatrix),Lp(ot),Ip(ot),_e.setValue(L,"projectionMatrix",ot)):_e.setValue(L,"projectionMatrix",P.projectionMatrix),_e.setValue(L,"viewMatrix",P.matrixWorldInverse);const si=_e.map.cameraPosition;si!==void 0&&si.setValue(L,wt.setFromMatrixPosition(P.matrixWorld)),Pt.logarithmicDepthBuffer&&_e.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_e.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,fi=!0,gs=!0)}if(z.isSkinnedMesh){_e.setOptional(L,z,"bindMatrix"),_e.setOptional(L,z,"bindMatrixInverse");const Ke=z.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),_e.setValue(L,"boneTexture",Ke.boneTexture,D))}z.isBatchedMesh&&(_e.setOptional(L,z,"batchingTexture"),_e.setValue(L,"batchingTexture",z._matricesTexture,D),_e.setOptional(L,z,"batchingIdTexture"),_e.setValue(L,"batchingIdTexture",z._indirectTexture,D),_e.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&_e.setValue(L,"batchingColorTexture",z._colorsTexture,D));const Ci=q.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&Ut.update(z,q,Ui),(fi||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,_e.setValue(L,"receiveShadow",z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ai.envMap.value=ct,Ai.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&N.environment!==null&&(Ai.envMapIntensity.value=N.environmentIntensity),fi&&(_e.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&fs(Ai,gs),X&&j.fog===!0&&ht.refreshFogUniforms(Ai,X),ht.refreshMaterialUniforms(Ai,j,B,G,p.state.transmissionRenderTarget[P.id]),Vo.upload(L,yr(Ft),Ai,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Vo.upload(L,yr(Ft),Ai,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_e.setValue(L,"center",z.center),_e.setValue(L,"modelViewMatrix",z.modelViewMatrix),_e.setValue(L,"normalMatrix",z.normalMatrix),_e.setValue(L,"modelMatrix",z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ke=j.uniformsGroups;for(let si=0,xa=Ke.length;si<xa;si++){const Gn=Ke[si];F.update(Gn,Ui),F.bind(Gn,Ui)}}return Ui}function fs(P,N){P.ambientLightColor.needsUpdate=N,P.lightProbe.needsUpdate=N,P.directionalLights.needsUpdate=N,P.directionalLightShadows.needsUpdate=N,P.pointLights.needsUpdate=N,P.pointLightShadows.needsUpdate=N,P.spotLights.needsUpdate=N,P.spotLightShadows.needsUpdate=N,P.rectAreaLights.needsUpdate=N,P.hemisphereLights.needsUpdate=N}function ps(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,N,q){Tt.get(P.texture).__webglTexture=N,Tt.get(P.depthTexture).__webglTexture=q;const j=Tt.get(P);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,N){const q=Tt.get(P);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0};const ms=L.createFramebuffer();this.setRenderTarget=function(P,N=0,q=0){A=P,T=N,w=q;let j=!0,z=null,X=!1,it=!1;if(P){const ct=Tt.get(P);if(ct.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(ct.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(ct.__hasExternalTextures)D.rebindTextures(P,Tt.get(P.texture).__webglTexture,Tt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Dt=P.depthTexture;if(ct.__boundDepthTexture!==Dt){if(Dt!==null&&Tt.has(Dt)&&(P.width!==Dt.image.width||P.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const Rt=P.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(it=!0);const Nt=Tt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?z=Nt[N][q]:z=Nt[N],X=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?z=Tt.get(P).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[q]:z=Nt,R.copy(P.viewport),U.copy(P.scissor),I=P.scissorTest}else R.copy(pt).multiplyScalar(B).floor(),U.copy(Ct).multiplyScalar(B).floor(),I=Gt;if(q!==0&&(z=ms),_t.bindFramebuffer(L.FRAMEBUFFER,z)&&j&&_t.drawBuffers(P,z),_t.viewport(R),_t.scissor(U),_t.setScissorTest(I),X){const ct=Tt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,ct.__webglTexture,q)}else if(it){const ct=Tt.get(P.texture),Rt=N;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.__webglTexture,q,Rt)}else if(P!==null&&q!==0){const ct=Tt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ct.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(P,N,q,j,z,X,it){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it]),at){_t.bindFramebuffer(L.FRAMEBUFFER,at);try{const ct=P.texture,Rt=ct.format,Nt=ct.type;if(!Pt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=P.width-j&&q>=0&&q<=P.height-z&&L.readPixels(N,q,j,z,Ht.convert(Rt),Ht.convert(Nt),X)}finally{const ct=A!==null?Tt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(P,N,q,j,z,X,it){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it]),at){const ct=P.texture,Rt=ct.format,Nt=ct.type;if(!Pt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=P.width-j&&q>=0&&q<=P.height-z){_t.bindFramebuffer(L.FRAMEBUFFER,at);const Dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.bufferData(L.PIXEL_PACK_BUFFER,X.byteLength,L.STREAM_READ),L.readPixels(N,q,j,z,Ht.convert(Rt),Ht.convert(Nt),0);const $t=A!==null?Tt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,$t);const oe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Dp(L,oe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,X),L.deleteBuffer(Dt),L.deleteSync(oe),X}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,N=null,q=0){P.isTexture!==!0&&(Kn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,P=arguments[1]);const j=Math.pow(2,-q),z=Math.floor(P.image.width*j),X=Math.floor(P.image.height*j),it=N!==null?N.x:0,at=N!==null?N.y:0;D.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,it,at,z,X),_t.unbindTexture()};const eo=L.createFramebuffer(),io=L.createFramebuffer();this.copyTextureToTexture=function(P,N,q=null,j=null,z=0,X=null){P.isTexture!==!0&&(Kn("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1],N=arguments[2],X=arguments[3]||0,q=null),X===null&&(z!==0?(Kn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),X=z,z=0):X=0);let it,at,ct,Rt,Nt,Dt,$t,oe,Re;const Te=P.isCompressedTexture?P.mipmaps[X]:P.image;if(q!==null)it=q.max.x-q.min.x,at=q.max.y-q.min.y,ct=q.isBox3?q.max.z-q.min.z:1,Rt=q.min.x,Nt=q.min.y,Dt=q.isBox3?q.min.z:0;else{const Ci=Math.pow(2,-z);it=Math.floor(Te.width*Ci),at=Math.floor(Te.height*Ci),P.isDataArrayTexture?ct=Te.depth:P.isData3DTexture?ct=Math.floor(Te.depth*Ci):ct=1,Rt=0,Nt=0,Dt=0}j!==null?($t=j.x,oe=j.y,Re=j.z):($t=0,oe=0,Re=0);const re=Ht.convert(N.format),Ft=Ht.convert(N.type);let He;N.isData3DTexture?(D.setTexture3D(N,0),He=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(D.setTexture2DArray(N,0),He=L.TEXTURE_2D_ARRAY):(D.setTexture2D(N,0),He=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const ae=L.getParameter(L.UNPACK_ROW_LENGTH),Ui=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Mr=L.getParameter(L.UNPACK_SKIP_PIXELS),fi=L.getParameter(L.UNPACK_SKIP_ROWS),gs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Te.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Te.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Dt);const _e=P.isDataArrayTexture||P.isData3DTexture,Ai=N.isDataArrayTexture||N.isData3DTexture;if(P.isDepthTexture){const Ci=Tt.get(P),Ke=Tt.get(N),si=Tt.get(Ci.__renderTarget),xa=Tt.get(Ke.__renderTarget);_t.bindFramebuffer(L.READ_FRAMEBUFFER,si.__webglFramebuffer),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,xa.__webglFramebuffer);for(let Gn=0;Gn<ct;Gn++)_e&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(P).__webglTexture,z,Dt+Gn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(N).__webglTexture,X,Re+Gn)),L.blitFramebuffer(Rt,Nt,it,at,$t,oe,it,at,L.DEPTH_BUFFER_BIT,L.NEAREST);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||P.isRenderTargetTexture||Tt.has(P)){const Ci=Tt.get(P),Ke=Tt.get(N);_t.bindFramebuffer(L.READ_FRAMEBUFFER,eo),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,io);for(let si=0;si<ct;si++)_e?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ci.__webglTexture,z,Dt+si):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ci.__webglTexture,z),Ai?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ke.__webglTexture,X,Re+si):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ke.__webglTexture,X),z!==0?L.blitFramebuffer(Rt,Nt,it,at,$t,oe,it,at,L.COLOR_BUFFER_BIT,L.NEAREST):Ai?L.copyTexSubImage3D(He,X,$t,oe,Re+si,Rt,Nt,it,at):L.copyTexSubImage2D(He,X,$t,oe,Rt,Nt,it,at);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ai?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(He,X,$t,oe,Re,it,at,ct,re,Ft,Te.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(He,X,$t,oe,Re,it,at,ct,re,Te.data):L.texSubImage3D(He,X,$t,oe,Re,it,at,ct,re,Ft,Te):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,X,$t,oe,it,at,re,Ft,Te.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,X,$t,oe,Te.width,Te.height,re,Te.data):L.texSubImage2D(L.TEXTURE_2D,X,$t,oe,it,at,re,Ft,Te);L.pixelStorei(L.UNPACK_ROW_LENGTH,ae),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ui),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Mr),L.pixelStorei(L.UNPACK_SKIP_ROWS,fi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,gs),X===0&&N.generateMipmaps&&L.generateMipmap(He),_t.unbindTexture()},this.copyTextureToTexture3D=function(P,N,q=null,j=null,z=0){return P.isTexture!==!0&&(Kn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,j=arguments[1]||null,P=arguments[2],N=arguments[3],z=arguments[4]||0),Kn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,N,q,j,z)},this.initRenderTarget=function(P){Tt.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),_t.unbindTexture()},this.resetState=function(){T=0,w=0,A=null,_t.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const fu={type:"change"},Fc={type:"start"},Md={type:"end"},Lo=new Zs,pu=new Tn,vx=Math.cos(70*Yt.DEG2RAD),Oe=new E,oi=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tl=1e-6;class _x extends I0{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vr.ROTATE,MIDDLE:Vr.DOLLY,RIGHT:Vr.PAN},this.touches={ONE:zr.ROTATE,TWO:zr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new fr,this._lastTargetPosition=new E,this._quat=new fr().setFromUnitVectors(t.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hh,this._sphericalDelta=new Hh,this._scale=1,this._panOffset=new E,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new E,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yx.bind(this),this._onPointerDown=xx.bind(this),this._onPointerUp=Mx.bind(this),this._onContextMenu=Cx.bind(this),this._onMouseWheel=wx.bind(this),this._onKeyDown=Tx.bind(this),this._onTouchStart=Ex.bind(this),this._onTouchMove=Ax.bind(this),this._onMouseDown=bx.bind(this),this._onMouseMove=Sx.bind(this),this._interceptControlDown=Px.bind(this),this._interceptControlUp=Rx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fu),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=oi:i>Math.PI&&(i-=oi),n<-Math.PI?n+=oi:n>Math.PI&&(n-=oi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Oe.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new E(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new E(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Lo.origin.copy(this.object.position),Lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lo.direction))<vx?this.object.lookAt(this.target):(pu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lo.intersectPlane(pu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>tl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tl||this._lastTargetPosition.distanceToSquared(this.target)>tl?(this.dispatchEvent(fu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?oi/60*this.autoRotateSpeed*t:oi/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;Oe.copy(n).sub(this.target);let s=Oe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=t-i.left,s=e-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,s=Math.sqrt(i*i+n*n);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(n,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,s=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function xx(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function yx(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function Mx(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Md),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function bx(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=fe.DOLLY;break;case Vr.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=fe.ROTATE}break;case Vr.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Fc)}function Sx(r){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function wx(r){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(r.preventDefault(),this.dispatchEvent(Fc),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Md))}function Tx(r){this.enabled!==!1&&this._handleKeyDown(r)}function Ex(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case zr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=fe.TOUCH_ROTATE;break;case zr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case zr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=fe.TOUCH_DOLLY_PAN;break;case zr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Fc)}function Ax(r){switch(this._trackPointer(r),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=fe.NONE}}function Cx(r){this.enabled!==!1&&r.preventDefault()}function Px(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rx(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const bd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Dx=new Oc(-1,1,1,-1,0,1);class Lx extends Jt{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}}const Ix=new Lx;class Sd{constructor(t){this._mesh=new W(Ix,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Dx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class tc extends Ks{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof zt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$o.clone(t.uniforms),this.material=new zt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Sd(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class mu extends Ks{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class Ox extends Ks{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ux{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new et);this._width=i.width,this._height=i.height,e=new Gi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tc(bd),this.copyPass.material.blending=un,this.clock=new md}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}mu!==void 0&&(o instanceof mu?i=!0:o instanceof Ox&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Fx extends Ks{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const Nx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ns extends Ks{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gi(s,o,{type:dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Gi(s,o,{type:dn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Gi(s,o,{type:dn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=Nx;this.highPassUniforms=$o.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new et(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=bd;this.copyUniforms=$o.clone(h.uniforms),this.blendMaterial=new zt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:le,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new ti,this.fsQuad=new Sd(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new et(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new zt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new zt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ns.BlurDirectionX=new et(1,0);ns.BlurDirectionY=new et(0,1);function ln(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function wd(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ks={duration:.5,overwrite:!1,delay:0},Nc,We,Me,Li=1e8,de=1/Li,ec=Math.PI*2,Bx=ec/4,zx=0,Td=Math.sqrt,kx=Math.cos,Gx=Math.sin,Ge=function(t){return typeof t=="string"},Ee=function(t){return typeof t=="function"},mn=function(t){return typeof t=="number"},Bc=function(t){return typeof t>"u"},Ki=function(t){return typeof t=="object"},li=function(t){return t!==!1},zc=function(){return typeof window<"u"},Io=function(t){return Ee(t)||Ge(t)},Ed=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ze=Array.isArray,Hx=/random\([^)]+\)/g,Vx=/,\s*/g,gu=/(?:-?\.?\d|\.)+/gi,Ad=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Gr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,el=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Cd=/[+-]=-?[.\d]+/,Wx=/[^,'"\[\]\s]+/gi,Xx=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Se,Vi,ic,kc,wi={},ea={},Pd,Rd=function(t){return(ea=rs(t,wi))&&di},Gc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Gs=function(t,e){return!e&&console.warn(t)},Dd=function(t,e){return t&&(wi[t]=e)&&ea&&(ea[t]=e)||wi},Hs=function(){return 0},Yx={suppressEvents:!0,isStart:!0,kill:!1},Wo={suppressEvents:!0,kill:!1},qx={suppressEvents:!0},Hc={},Ln=[],nc={},Ld,gi={},il={},vu=30,Xo=[],Vc="",Wc=function(t){var e=t[0],i,n;if(Ki(e)||Ee(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(n=Xo.length;n--&&!Xo[n].targetTest(e););i=Xo[n]}for(n=t.length;n--;)t[n]&&(t[n]._gsap||(t[n]._gsap=new tf(t[n],i)))||t.splice(n,1);return t},lr=function(t){return t._gsap||Wc(Ii(t))[0]._gsap},Id=function(t,e,i){return(i=t[e])&&Ee(i)?t[e]():Bc(i)&&t.getAttribute&&t.getAttribute(e)||i},ci=function(t,e){return(t=t.split(",")).forEach(e)||t},Ce=function(t){return Math.round(t*1e5)/1e5||0},be=function(t){return Math.round(t*1e7)/1e7||0},qr=function(t,e){var i=e.charAt(0),n=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+n:i==="-"?t-n:i==="*"?t*n:t/n},jx=function(t,e){for(var i=e.length,n=0;t.indexOf(e[n])<0&&++n<i;);return n<i},ia=function(){var t=Ln.length,e=Ln.slice(0),i,n;for(nc={},Ln.length=0,i=0;i<t;i++)n=e[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Xc=function(t){return!!(t._initted||t._startAt||t.add)},Od=function(t,e,i,n){Ln.length&&!We&&ia(),t.render(e,i,!!(We&&e<0&&Xc(t))),Ln.length&&!We&&ia()},Ud=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Wx).length<2?e:Ge(t)?t.trim():t},Fd=function(t){return t},Ti=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},Zx=function(t){return function(e,i){for(var n in i)n in e||n==="duration"&&t||n==="ease"||(e[n]=i[n])}},rs=function(t,e){for(var i in e)t[i]=e[i];return t},_u=function r(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=Ki(e[i])?r(t[i]||(t[i]={}),e[i]):e[i]);return t},na=function(t,e){var i={},n;for(n in t)n in e||(i[n]=t[n]);return i},Us=function(t){var e=t.parent||Se,i=t.keyframes?Zx(Ze(t.keyframes)):Ti;if(li(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},Kx=function(t,e){for(var i=t.length,n=i===e.length;n&&i--&&t[i]===e[i];);return i<0},Nd=function(t,e,i,n,s){var o=t[n],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[n]=e,e._prev=o,e.parent=e._dp=t,e},ma=function(t,e,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var s=e._prev,o=e._next;s?s._next=o:t[i]===e&&(t[i]=o),o?o._prev=s:t[n]===e&&(t[n]=s),e._next=e._prev=e.parent=null},Fn=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},cr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},$x=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},rc=function(t,e,i,n){return t._startAt&&(We?t._startAt.revert(Wo):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,n))},Jx=function r(t){return!t||t._ts&&r(t.parent)},xu=function(t){return t._repeat?ss(t._tTime,t=t.duration()+t._rDelay)*t:0},ss=function(t,e){var i=Math.floor(t=be(t/e));return t&&i===t?i-1:i},ra=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ga=function(t){return t._end=be(t._start+(t._tDur/Math.abs(t._ts||t._rts||de)||0))},va=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=be(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ga(t),i._dirty||cr(i,t)),t},Bd=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=ra(t.rawTime(),e),(!e._dur||$s(0,e.totalDuration(),i)-e._tTime>de)&&e.render(i,!0)),cr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-de}},Xi=function(t,e,i,n){return e.parent&&Fn(e),e._start=be((mn(i)?i:!i&&sa(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==Se?Ri(t,i,e):t._time)+e._delay),e._end=be(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Nd(t,e,"_first","_last",t._sort?"_start":0),sa(e)||(t._recent=e),n||Bd(t,e),t._ts<0&&va(t,t._tTime),t},zd=function(t,e){return(wi.ScrollTrigger||Gc("scrollTrigger",e))&&wi.ScrollTrigger.create(e,t)},kd=function(t,e,i,n,s){if(qc(t,e,s),!t._initted)return 1;if(!i&&t._pt&&!We&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Ld!==_i.frame)return Ln.push(t),t._lazy=[s,n],1},Qx=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},sa=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},ty=function(t,e,i,n){var s=t.ratio,o=e<0||!e&&(!t._start&&Qx(t)&&!(!t._initted&&sa(t))||(t._ts<0||t._dp._ts<0)&&!sa(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=$s(0,t._tDur,e),h=ss(l,a),t._yoyo&&h&1&&(o=1-o),h!==ss(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||We||n||t._zTime===de||!e&&t._zTime){if(!t._initted&&kd(t,e,n,i,l))return;for(u=t._zTime,t._zTime=e||(i?de:0),i||(i=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&rc(t,e,i,!0),t._onUpdate&&!i&&xi(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&xi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Fn(t,1),!i&&!We&&(xi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},ey=function(t,e,i){var n;if(i>e)for(n=t._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>e)return n;n=n._next}else for(n=t._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<e)return n;n=n._prev}},os=function(t,e,i,n){var s=t._repeat,o=be(e)||0,a=t._tTime/t._tDur;return a&&!n&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:be(o*(s+1)+t._rDelay*s):o,a>0&&!n&&va(t,t._tTime=t._tDur*a),t.parent&&ga(t),i||cr(t.parent,t),t},yu=function(t){return t instanceof ai?cr(t):os(t,t._dur)},iy={_start:0,endTime:Hs,totalDuration:Hs},Ri=function r(t,e,i){var n=t.labels,s=t._recent||iy,o=t.duration()>=Li?s.endTime(!1):t._dur,a,l,c;return Ge(e)&&(isNaN(e)||e in n)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(e in n||(n[e]=o),n[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&i&&(l=l/100*(Ze(i)?i[0]:i).totalDuration()),a>1?r(t,e.substr(0,a-1),i)+l:o+l)):e==null?o:+e},Fs=function(t,e,i){var n=mn(e[1]),s=(n?2:1)+(t<2?0:1),o=e[s],a,l;if(n&&(o.duration=e[1]),o.parent=i,t){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=li(l.vars.inherit)&&l.parent;o.immediateRender=li(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Ie(e[0],o,e[s+1])},zn=function(t,e){return t||t===0?e(t):e},$s=function(t,e,i){return i<t?t:i>e?e:i},je=function(t,e){return!Ge(t)||!(e=Xx.exec(t))?"":e[1]},ny=function(t,e,i){return zn(i,function(n){return $s(t,e,n)})},sc=[].slice,Gd=function(t,e){return t&&Ki(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Ki(t[0]))&&!t.nodeType&&t!==Vi},ry=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(n){var s;return Ge(n)&&!e||Gd(n,1)?(s=i).push.apply(s,Ii(n)):i.push(n)})||i},Ii=function(t,e,i){return Me&&!e&&Me.selector?Me.selector(t):Ge(t)&&!i&&(ic||!as())?sc.call((e||kc).querySelectorAll(t),0):Ze(t)?ry(t,i):Gd(t)?sc.call(t,0):t?[t]:[]},oc=function(t){return t=Ii(t)[0]||Gs("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return Ii(e,i.querySelectorAll?i:i===t?Gs("Invalid scope")||kc.createElement("div"):t)}},Hd=function(t){return t.sort(function(){return .5-Math.random()})},Vd=function(t){if(Ee(t))return t;var e=Ki(t)?t:{each:t},i=hr(e.ease),n=e.from||0,s=parseFloat(e.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=e.axis,h=n,u=n;return Ge(n)?h=u={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],u=n[1]),function(d,f,v){var g=(v||e).length,m=o[g],p,x,y,_,S,T,w,A,M;if(!m){if(M=e.grid==="auto"?0:(e.grid||[1,Li])[1],!M){for(w=-Li;w<(w=v[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(m=o[g]=[],p=l?Math.min(M,g)*h-.5:n%M,x=M===Li?0:l?g*u/M-.5:n/M|0,w=0,A=Li,T=0;T<g;T++)y=T%M-p,_=x-(T/M|0),m[T]=S=c?Math.abs(c==="y"?_:y):Td(y*y+_*_),S>w&&(w=S),S<A&&(A=S);n==="random"&&Hd(m),m.max=w-A,m.min=A,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(M>g?g-1:c?c==="y"?g/M:M:Math.max(M,g/M))||0)*(n==="edges"?-1:1),m.b=g<0?s-g:s,m.u=je(e.amount||e.each)||0,i=i&&g<0?vy(i):i}return g=(m[d]-m.min)/m.max||0,be(m.b+(i?i(g):g)*m.v)+m.u}},ac=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var n=be(Math.round(parseFloat(i)/t)*t*e);return(n-n%1)/e+(mn(i)?0:je(i))}},Wd=function(t,e){var i=Ze(t),n,s;return!i&&Ki(t)&&(n=i=t.radius||Li,t.values?(t=Ii(t.values),(s=!mn(t[0]))&&(n*=n)):t=ac(t.increment)),zn(e,i?Ee(t)?function(o){return s=t(o),Math.abs(s-o)<=n?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Li,h=0,u=t.length,d,f;u--;)s?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!n||c<=n?t[h]:o,s||h===o||mn(o)?h:h+je(o)}:ac(t))},Xd=function(t,e,i,n){return zn(Ze(t)?!e:i===!0?!!(i=0):!n,function(){return Ze(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*n)/n})},sy=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(n){return e.reduce(function(s,o){return o(s)},n)}},oy=function(t,e){return function(i){return t(parseFloat(i))+(e||je(i))}},ay=function(t,e,i){return qd(t,e,0,1,i)},Yd=function(t,e,i){return zn(i,function(n){return t[~~e(n)]})},ly=function r(t,e,i){var n=e-t;return Ze(t)?Yd(t,r(0,t.length),e):zn(i,function(s){return(n+(s-t)%n)%n+t})},cy=function r(t,e,i){var n=e-t,s=n*2;return Ze(t)?Yd(t,r(0,t.length-1),e):zn(i,function(o){return o=(s+(o-t)%s)%s||0,t+(o>n?s-o:o)})},Vs=function(t){return t.replace(Hx,function(e){var i=e.indexOf("[")+1,n=e.substring(i||7,i?e.indexOf("]"):e.length-1).split(Vx);return Xd(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},qd=function(t,e,i,n,s){var o=e-t,a=n-i;return zn(s,function(l){return i+((l-t)/o*a||0)})},hy=function r(t,e,i,n){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=Ge(t),a={},l,c,h,u,d;if(i===!0&&(n=1)&&(i=null),o)t={p:t},e={p:e};else if(Ze(t)&&!Ze(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(r(t[c-1],t[c]));u--,s=function(v){v*=u;var g=Math.min(d,~~v);return h[g](v-g)},i=e}else n||(t=rs(Ze(t)?[]:{},t));if(!h){for(l in e)Yc.call(a,t,l,"get",e[l]);s=function(v){return Kc(v,a)||(o?t.p:t)}}}return zn(i,s)},Mu=function(t,e,i){var n=t.labels,s=Li,o,a,l;for(o in n)a=n[o]-e,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},xi=function(t,e,i){var n=t.vars,s=n[e],o=Me,a=t._ctx,l,c,h;if(s)return l=n[e+"Params"],c=n.callbackScope||t,i&&Ln.length&&ia(),a&&(Me=a),h=l?s.apply(c,l):s.call(c),Me=o,h},Cs=function(t){return Fn(t),t.scrollTrigger&&t.scrollTrigger.kill(!!We),t.progress()<1&&xi(t,"onInterrupt"),t},Hr,jd=[],Zd=function(t){if(t)if(t=!t.name&&t.default||t,zc()||t.headless){var e=t.name,i=Ee(t),n=e&&!i&&t.init?function(){this._props=[]}:t,s={init:Hs,render:Kc,add:Yc,kill:Ay,modifier:Ey,rawVars:0},o={targetTest:0,get:0,getSetter:Zc,aliases:{},register:0};if(as(),t!==n){if(gi[e])return;Ti(n,Ti(na(t,s),o)),rs(n.prototype,rs(s,na(t,o))),gi[n.prop=e]=n,t.targetTest&&(Xo.push(n),Hc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Dd(e,n),t.register&&t.register(di,n,hi)}else jd.push(t)},ge=255,Ps={aqua:[0,ge,ge],lime:[0,ge,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ge],navy:[0,0,128],white:[ge,ge,ge],olive:[128,128,0],yellow:[ge,ge,0],orange:[ge,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ge,0,0],pink:[ge,192,203],cyan:[0,ge,ge],transparent:[ge,ge,ge,0]},nl=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*ge+.5|0},Kd=function(t,e,i){var n=t?mn(t)?[t>>16,t>>8&ge,t&ge]:0:Ps.black,s,o,a,l,c,h,u,d,f,v;if(!n){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Ps[t])n=Ps[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return n=parseInt(t.substr(1,6),16),[n>>16,n>>8&ge,n&ge,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),n=[t>>16,t>>8&ge,t&ge]}else if(t.substr(0,3)==="hsl"){if(n=v=t.match(gu),!e)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,n.length>3&&(n[3]*=1),n[0]=nl(l+1/3,s,o),n[1]=nl(l,s,o),n[2]=nl(l-1/3,s,o);else if(~t.indexOf("="))return n=t.match(Ad),i&&n.length<4&&(n[3]=1),n}else n=t.match(gu)||Ps.transparent;n=n.map(Number)}return e&&!v&&(s=n[0]/ge,o=n[1]/ge,a=n[2]/ge,u=Math.max(s,o,a),d=Math.min(s,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===s?(o-a)/f+(o<a?6:0):u===o?(a-s)/f+2:(s-o)/f+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},$d=function(t){var e=[],i=[],n=-1;return t.split(In).forEach(function(s){var o=s.match(Gr)||[];e.push.apply(e,o),i.push(n+=o.length+1)}),e.c=i,e},bu=function(t,e,i){var n="",s=(t+n).match(In),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!s)return t;if(s=s.map(function(d){return(d=Kd(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(h=$d(t),l=i.c,l.join(n)!==h.c.join(n)))for(c=t.replace(In,"1").split(Gr),u=c.length-1;a<u;a++)n+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:i).shift());if(!c)for(c=t.split(In),u=c.length-1;a<u;a++)n+=c[a]+s[a];return n+c[u]},In=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Ps)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),uy=/hsl[a]?\(/,Jd=function(t){var e=t.join(" "),i;if(In.lastIndex=0,In.test(e))return i=uy.test(e),t[1]=bu(t[1],i),t[0]=bu(t[0],i,$d(t[1])),!0},Ws,_i=(function(){var r=Date.now,t=500,e=33,i=r(),n=i,s=1e3/240,o=s,a=[],l,c,h,u,d,f,v=function g(m){var p=r()-n,x=m===!0,y,_,S,T;if((p>t||p<0)&&(i+=p-e),n+=p,S=n-i,y=S-o,(y>0||x)&&(T=++u.frame,d=S-u.time*1e3,u.time=S=S/1e3,o+=y+(y>=s?0:s-y),_=1),x||(l=c(g)),_)for(f=0;f<a.length;f++)a[f](S,d,T,m)};return u={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Pd&&(!ic&&zc()&&(Vi=ic=window,kc=Vi.document||{},wi.gsap=di,(Vi.gsapVersions||(Vi.gsapVersions=[])).push(di.version),Rd(ea||Vi.GreenSockGlobals||!Vi.gsap&&Vi||{}),jd.forEach(Zd)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},Ws=1,v(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Ws=0,c=Hs},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),o=u.time*1e3+s},add:function(m,p,x){var y=p?function(_,S,T,w){m(_,S,T,w),u.remove(y)}:m;return u.remove(m),a[x?"unshift":"push"](y),as(),y},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u})(),as=function(){return!Ws&&_i.wake()},ee={},dy=/^[\d.\-M][\d.\-,\s]/,fy=/["']/g,py=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),n=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[n]=isNaN(c)?c.replace(fy,"").trim():+c,n=l.substr(a+1).trim();return e},my=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),n=t.indexOf("(",e);return t.substring(e,~n&&n<i?t.indexOf(")",i+1):i)},gy=function(t){var e=(t+"").split("("),i=ee[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[py(e[1])]:my(t).split(",").map(Ud)):ee._CE&&dy.test(t)?ee._CE("",t):i},vy=function(t){return function(e){return 1-t(1-e)}},hr=function(t,e){return t&&(Ee(t)?t:ee[t]||gy(t))||e},_r=function(t,e,i,n){i===void 0&&(i=function(l){return 1-e(1-l)}),n===void 0&&(n=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:i,easeInOut:n},o;return ci(t,function(a){ee[a]=wi[a]=s,ee[o=a.toLowerCase()]=i;for(var l in s)ee[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ee[a+"."+l]=s[l]}),s},Qd=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},rl=function r(t,e,i){var n=e>=1?e:1,s=(i||(t?.3:.45))/(e<1?e:1),o=s/ec*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*Gx((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Qd(a);return s=ec/s,l.config=function(c,h){return r(t,c,h)},l},sl=function r(t,e){e===void 0&&(e=1.70158);var i=function(o){return o?--o*o*((e+1)*o+e)+1:0},n=t==="out"?i:t==="in"?function(s){return 1-i(1-s)}:Qd(i);return n.config=function(s){return r(t,s)},n};ci("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;_r(r+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});ee.Linear.easeNone=ee.none=ee.Linear.easeIn;_r("Elastic",rl("in"),rl("out"),rl());(function(r,t){var e=1/t,i=2*e,n=2.5*e,s=function(a){return a<e?r*a*a:a<i?r*Math.pow(a-1.5/t,2)+.75:a<n?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};_r("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);_r("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});_r("Circ",function(r){return-(Td(1-r*r)-1)});_r("Sine",function(r){return r===1?1:-kx(r*Bx)+1});_r("Back",sl("in"),sl("out"),sl());ee.SteppedEase=ee.steps=wi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,n=t+(e?0:1),s=e?1:0,o=1-de;return function(a){return((n*$s(0,o,a)|0)+s)*i}}};ks.ease=ee["quad.out"];ci("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Vc+=r+","+r+"Params,"});var tf=function(t,e){this.id=zx++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Id,this.set=e?e.getSetter:Zc},Xs=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,os(this,+e.duration,1,1),this.data=e.data,Me&&(this._ctx=Me,Me.data.push(this)),Ws||_i.wake()}var t=r.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,os(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,n){if(as(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(va(this,i),!s._dp||s.parent||Bd(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Xi(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===de||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Od(this,i,n)),this},t.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+xu(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},t.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+xu(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,n){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,n):this._repeat?ss(this._tTime,s)+1:1},t.timeScale=function(i,n){if(!arguments.length)return this._rts===-de?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?ra(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-de?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime($s(-Math.abs(this._delay),a,s),n!==!1),ga(this),$x(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{as(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==de,o;if(s)for(this._tTime-=de,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+de){s=!1;break}o=o._next}this.totalTime(n,s)}return this},t.startTime=function(i){if(arguments.length){this._start=be(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&Xi(n,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(li(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ra(n.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=qx);var n=We;return We=i,Xc(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),We=n,this},t.globalTime=function(i){for(var n=this,s=arguments.length?i:n.rawTime();n;)s=n._start+s/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,yu(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,yu(this),n?this.time(n):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,n){return this.totalTime(Ri(this,i),li(n))},t.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,li(n)),this._dur||(this._zTime=-de),this},t.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},t.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},t.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-de:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-de,this},t.isActive=function(){var i=this.parent||this._dp,n=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=n&&s<this.endTime(!0)-de)},t.eventCallback=function(i,n,s){var o=this.vars;return arguments.length>1?(n?(o[i]=n,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},t.then=function(i){var n=this,s=n._prom;return new Promise(function(o){var a=Ee(i)?i:Fd,l=function(){var h=n.then;n.then=null,s&&s(),Ee(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},t.kill=function(){Cs(this)},r})();Ti(Xs.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-de,_prom:0,_ps:!1,_rts:1});var ai=(function(r){wd(t,r);function t(i,n){var s;return i===void 0&&(i={}),s=r.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=li(i.sortChildren),Se&&Xi(i.parent||Se,ln(s),n),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&zd(ln(s),i.scrollTrigger),s}var e=t.prototype;return e.to=function(n,s,o){return Fs(0,arguments,this),this},e.from=function(n,s,o){return Fs(1,arguments,this),this},e.fromTo=function(n,s,o,a){return Fs(2,arguments,this),this},e.set=function(n,s,o){return s.duration=0,s.parent=this,Us(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Ie(n,s,Ri(this,o),1),this},e.call=function(n,s,o){return Xi(this,Ie.delayedCall(0,n,s),o)},e.staggerTo=function(n,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Ie(n,o,Ri(this,l)),this},e.staggerFrom=function(n,s,o,a,l,c,h){return o.runBackwards=1,Us(o).immediateRender=li(o.immediateRender),this.staggerTo(n,s,o,a,l,c,h)},e.staggerFromTo=function(n,s,o,a,l,c,h,u){return a.startAt=o,Us(a).immediateRender=li(a.immediateRender),this.staggerTo(n,s,a,l,c,h,u)},e.render=function(n,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:be(n),u=this._zTime<0!=n<0&&(this._initted||!c),d,f,v,g,m,p,x,y,_,S,T,w;if(this!==Se&&h>l&&n>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),d=h,_=this._start,y=this._ts,p=!y,u&&(c||(a=this._zTime),(n||!s)&&(this._zTime=n)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,s,o);if(d=be(h%m),h===l?(g=this._repeat,d=c):(S=be(h/m),g=~~S,g&&g===S&&(d=c,g--),d>c&&(d=c)),S=ss(this._tTime,m),!a&&this._tTime&&S!==g&&this._tTime-S*m-this._dur<=0&&(S=g),T&&g&1&&(d=c-d,w=1),g!==S&&!this._lock){var A=T&&S&1,M=A===(T&&g&1);if(g<S&&(A=!A),a=A?0:h%c?c:h,this._lock=1,this.render(a||(w?0:be(g*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&xi(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1,S=g),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=A?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=ey(this,be(a),be(d)),x&&(h-=d-(d=x._start))),this._tTime=h,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!s&&!S&&(xi(this,"onStart"),this._tTime!==h))return this;if(d>=a&&n>=0)for(f=this._first;f;){if(v=f._next,(f._act||d>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(n,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!p){x=0,v&&(h+=this._zTime=-de);break}}f=v}else{f=this._last;for(var b=n<0?n:d;f;){if(v=f._prev,(f._act||b<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(n,s,o);if(f.render(f._ts>0?(b-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(b-f._start)*f._ts,s,o||We&&Xc(f)),d!==this._time||!this._ts&&!p){x=0,v&&(h+=this._zTime=b?-de:de);break}}f=v}}if(x&&!s&&(this.pause(),x.render(d>=a?0:-de)._zTime=d>=a?1:-1,this._ts))return this._start=_,ga(this),this.render(n,s,o);this._onUpdate&&!s&&xi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(_===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Fn(this,1),!s&&!(n<0&&!a)&&(h||a||!l)&&(xi(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(n,s){var o=this;if(mn(s)||(s=Ri(this,s,n)),!(n instanceof Xs)){if(Ze(n))return n.forEach(function(a){return o.add(a,s)}),this;if(Ge(n))return this.addLabel(n,s);if(Ee(n))n=Ie.delayedCall(0,n);else return this}return this!==n?Xi(this,n,s):this},e.getChildren=function(n,s,o,a){n===void 0&&(n=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Li);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ie?s&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(n){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===n)return s[o]},e.remove=function(n){return Ge(n)?this.removeLabel(n):Ee(n)?this.killTweensOf(n):(n.parent===this&&ma(this,n),n===this._recent&&(this._recent=this._last),cr(this))},e.totalTime=function(n,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=be(_i.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),r.prototype.totalTime.call(this,n,s),this._forcing=0,this):this._tTime},e.addLabel=function(n,s){return this.labels[n]=Ri(this,s),this},e.removeLabel=function(n){return delete this.labels[n],this},e.addPause=function(n,s,o){var a=Ie.delayedCall(0,s||Hs,o);return a.data="isPause",this._hasPause=1,Xi(this,a,Ri(this,n))},e.removePause=function(n){var s=this._first;for(n=Ri(this,n);s;)s._start===n&&s.data==="isPause"&&Fn(s),s=s._next},e.killTweensOf=function(n,s,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)Cn!==a[l]&&a[l].kill(n,s);return this},e.getTweensOf=function(n,s){for(var o=[],a=Ii(n),l=this._first,c=mn(s),h;l;)l instanceof Ie?jx(l._targets,a)&&(c?(!Cn||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(n,s){s=s||{};var o=this,a=Ri(o,n),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,v=Ie.to(o,Ti({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||de,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());v._dur!==m&&os(v,m,0,1).render(v._time,!0,!0),f=1}h&&h.apply(v,u||[])}},s));return d?v.render(0):v},e.tweenFromTo=function(n,s,o){return this.tweenTo(s,Ti({startAt:{time:Ri(this,n)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(n){return n===void 0&&(n=this._time),Mu(this,Ri(this,n))},e.previousLabel=function(n){return n===void 0&&(n=this._time),Mu(this,Ri(this,n),1)},e.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+de)},e.shiftChildren=function(n,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=be(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=n);return cr(this)},e.invalidate=function(n){var s=this._first;for(this._lock=0;s;)s.invalidate(n),s=s._next;return r.prototype.invalidate.call(this,n)},e.clear=function(n){n===void 0&&(n=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),cr(this)},e.totalDuration=function(n){var s=0,o=this,a=o._last,l=Li,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Xi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=be(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;os(o,o===Se&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(n){if(Se._ts&&(Od(Se,ra(n,Se)),Ld=_i.frame),_i.frame>=vu){vu+=Si.autoSleep||120;var s=Se._first;if((!s||!s._ts)&&Si.autoSleep&&_i._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||_i.sleep()}}},t})(Xs);Ti(ai.prototype,{_lock:0,_hasPause:0,_forcing:0});var _y=function(t,e,i,n,s,o,a){var l=new hi(this._pt,t,e,0,1,of,null,s),c=0,h=0,u,d,f,v,g,m,p,x;for(l.b=i,l.e=n,i+="",n+="",(p=~n.indexOf("random("))&&(n=Vs(n)),o&&(x=[i,n],o(x,t,e),i=x[0],n=x[1]),d=i.match(el)||[];u=el.exec(n);)v=u[0],g=n.substring(c,u.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),v!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:v.charAt(1)==="="?qr(m,v)-m:parseFloat(v)-m,m:f&&f<4?Math.round:0},c=el.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(Cd.test(n)||p)&&(l.e=0),this._pt=l,l},Yc=function(t,e,i,n,s,o,a,l,c,h){Ee(n)&&(n=n(s||0,t,o));var u=t[e],d=i!=="get"?i:Ee(u)?c?t[e.indexOf("set")||!Ee(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Ee(u)?c?Sy:rf:jc,v;if(Ge(n)&&(~n.indexOf("random(")&&(n=Vs(n)),n.charAt(1)==="="&&(v=qr(d,n)+(je(d)||0),(v||v===0)&&(n=v))),!h||d!==n||lc)return!isNaN(d*n)&&n!==""?(v=new hi(this._pt,t,e,+d||0,n-(d||0),typeof u=="boolean"?Ty:sf,0,f),c&&(v.fp=c),a&&v.modifier(a,this,t),this._pt=v):(!u&&!(e in t)&&Gc(e,n),_y.call(this,t,e,d,n,f,l||Si.stringFilter,c))},xy=function(t,e,i,n,s){if(Ee(t)&&(t=Ns(t,s,e,i,n)),!Ki(t)||t.style&&t.nodeType||Ze(t)||Ed(t))return Ge(t)?Ns(t,s,e,i,n):t;var o={},a;for(a in t)o[a]=Ns(t[a],s,e,i,n);return o},ef=function(t,e,i,n,s,o){var a,l,c,h;if(gi[t]&&(a=new gi[t]).init(s,a.rawVars?e[t]:xy(e[t],n,s,o,i),i,n,o)!==!1&&(i._pt=l=new hi(i._pt,s,t,0,1,a.render,a,0,a.priority),i!==Hr))for(c=i._ptLookup[i._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Cn,lc,qc=function r(t,e,i){var n=t.vars,s=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,u=n.yoyoEase,d=n.keyframes,f=n.autoRevert,v=t._dur,g=t._startAt,m=t._targets,p=t.parent,x=p&&p.data==="nested"?p.vars.targets:m,y=t._overwrite==="auto"&&!Nc,_=t.timeline,S=n.easeReverse||u,T,w,A,M,b,R,U,I,V,k,O,G,B;if(_&&(!d||!s)&&(s="none"),t._ease=hr(s,ks.ease),t._rEase=S&&(hr(S)||t._ease),t._from=!_&&!!n.runBackwards,t._from&&(t.ratio=1),!_||d&&!n.stagger){if(I=m[0]?lr(m[0]).harness:0,G=I&&n[I.prop],T=na(n,Hc),g&&(g._zTime<0&&g.progress(1),e<0&&h&&a&&!f?g.render(-1,!0):g.revert(h&&v?Wo:Yx),g._lazy=0),o){if(Fn(t._startAt=Ie.set(m,Ti({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&li(l),startAt:null,delay:0,onUpdate:c&&function(){return xi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(We||!a&&!f)&&t._startAt.revert(Wo),a&&v&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(h&&v&&!g){if(e&&(a=!1),A=Ti({overwrite:!1,data:"isFromStart",lazy:a&&!g&&li(l),immediateRender:a,stagger:0,parent:p},T),G&&(A[I.prop]=G),Fn(t._startAt=Ie.set(m,A)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(We?t._startAt.revert(Wo):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,de,de);else if(!e)return}for(t._pt=t._ptCache=0,l=v&&li(l)||l&&!v,w=0;w<m.length;w++){if(b=m[w],U=b._gsap||Wc(m)[w]._gsap,t._ptLookup[w]=k={},nc[U.id]&&Ln.length&&ia(),O=x===m?w:x.indexOf(b),I&&(V=new I).init(b,G||T,t,O,x)!==!1&&(t._pt=M=new hi(t._pt,b,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function(J){k[J]=M}),V.priority&&(R=1)),!I||G)for(A in T)gi[A]&&(V=ef(A,T,t,O,b,x))?V.priority&&(R=1):k[A]=M=Yc.call(t,b,A,"get",T[A],O,x,0,n.stringFilter);t._op&&t._op[w]&&t.kill(b,t._op[w]),y&&t._pt&&(Cn=t,Se.killTweensOf(b,k,t.globalTime(e)),B=!t.parent,Cn=0),t._pt&&l&&(nc[U.id]=1)}R&&af(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!B,d&&e<=0&&_.render(Li,!0,!0)},yy=function(t,e,i,n,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return lc=1,t.vars[e]="+=0",qc(t,a),lc=0,l?Gs(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(n||n===0)&&!s?n:h.s+(n||0)+o*h.c,h.c=i-h.s,u.e&&(u.e=Ce(i)+je(u.e)),u.b&&(u.b=h.s+je(u.b))},My=function(t,e){var i=t[0]?lr(t[0]).harness:0,n=i&&i.aliases,s,o,a,l;if(!n)return e;s=rs({},e);for(o in n)if(o in s)for(l=n[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},by=function(t,e,i,n){var s=e.ease||n||"power1.inOut",o,a;if(Ze(e))a=i[t]||(i[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Ns=function(t,e,i,n,s){return Ee(t)?t.call(e,i,n,s):Ge(t)&&~t.indexOf("random(")?Vs(t):t},oa=Vc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",nf={};ci(oa+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return nf[r]=1});oa=oa.split(",");var Ie=(function(r){wd(t,r);function t(i,n,s,o){var a;typeof n=="number"&&(s.duration=n,n=s,s=null),a=r.call(this,o?n:Us(n))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,v=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=n.parent||Se,x=(Ze(i)||Ed(i)?mn(i[0]):"length"in n)?[i]:Ii(i),y,_,S,T,w,A,M,b;if(a._targets=x.length?Wc(x):Gs("GSAP target "+i+" not found. https://gsap.com",!Si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,v||d||Io(c)||Io(h)){n=a.vars;var R=n.easeReverse||n.yoyoEase;if(y=a.timeline=new ai({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:x}),y.kill(),y.parent=y._dp=ln(a),y._start=0,d||Io(c)||Io(h)){if(T=x.length,M=d&&Vd(d),Ki(d))for(w in d)~oa.indexOf(w)&&(b||(b={}),b[w]=d[w]);for(_=0;_<T;_++)S=na(n,nf),S.stagger=0,R&&(S.easeReverse=R),b&&rs(S,b),A=x[_],S.duration=+Ns(c,ln(a),_,A,x),S.delay=(+Ns(h,ln(a),_,A,x)||0)-a._delay,!d&&T===1&&S.delay&&(a._delay=h=S.delay,a._start+=h,S.delay=0),y.to(A,S,M?M(_,A,x):0),y._ease=ee.none;y.duration()?c=h=0:a.timeline=0}else if(v){Us(Ti(y.vars.defaults,{ease:"none"})),y._ease=hr(v.ease||n.ease||"none");var U=0,I,V,k;if(Ze(v))v.forEach(function(O){return y.to(x,O,">")}),y.duration();else{S={};for(w in v)w==="ease"||w==="easeEach"||by(w,v[w],S,v.easeEach);for(w in S)for(I=S[w].sort(function(O,G){return O.t-G.t}),U=0,_=0;_<I.length;_++)V=I[_],k={ease:V.e,duration:(V.t-(_?I[_-1].t:0))/100*c},k[w]=V.v,y.to(x,k,U),U+=k.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return f===!0&&!Nc&&(Cn=ln(a),Se.killTweensOf(x),Cn=0),Xi(p,ln(a),s),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(u||!c&&!v&&a._start===be(p._time)&&li(u)&&Jx(ln(a))&&p.data!=="nested")&&(a._tTime=-de,a.render(Math.max(0,-h)||0)),m&&zd(ln(a),m),a}var e=t.prototype;return e.render=function(n,s,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,u=n>l-de&&!h?l:n<de?0:n,d,f,v,g,m,p,x,y;if(!c)ty(this,n,s,o);else if(u!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+n,s,o);if(d=be(u%g),u===l?(v=this._repeat,d=c):(m=be(u/g),v=~~m,v&&v===m?(d=c,v--):d>c&&(d=c)),p=this._yoyo&&v&1,p&&(d=c-d),m=ss(this._tTime,g),d===a&&!o&&this._initted&&v===m)return this._tTime=u,this;v!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(be(g*v),!0).invalidate()._lock=0)}if(!this._initted){if(kd(this,h?n:d,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&v!==m))return this;if(c!==this._dur)return this.render(n,s,o)}if(this._rEase){var _=d<a;if(_!==this._inv){var S=_?a:c-a;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=S?(_?-1:1)/S:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(d/c);if(this._from&&(this.ratio=x=1-x),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!s&&!m&&(xi(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;y&&y.render(n<0?n:y._dur*y._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!s&&(h&&rc(this,n,s,o),xi(this,"onUpdate")),this._repeat&&v!==m&&this.vars.onRepeat&&!s&&this.parent&&xi(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&rc(this,n,!0,!0),(n||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Fn(this,1),!s&&!(h&&!a)&&(u||a||p)&&(xi(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),r.prototype.invalidate.call(this,n)},e.resetTo=function(n,s,o,a,l){Ws||_i.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||qc(this,c),h=this._ease(c/this._dur),yy(this,n,s,o,a,h,c,l)?this.resetTo(n,s,o,a,1):(va(this,0),this.parent||Nd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(n,s){if(s===void 0&&(s="all"),!n&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Cs(this):this.scrollTrigger&&this.scrollTrigger.kill(!!We),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,s,Cn&&Cn.vars.overwrite!==!0)._first||Cs(this),this.parent&&o!==this.timeline.totalDuration()&&os(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?Ii(n):a,c=this._ptLookup,h=this._pt,u,d,f,v,g,m,p;if((!s||s==="all")&&Kx(a,l))return s==="all"&&(this._pt=0),Cs(this);for(u=this._op=this._op||[],s!=="all"&&(Ge(s)&&(g={},ci(s,function(x){return g[x]=1}),s=g),s=My(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(u[p]=s,v=d,f={}):(f=u[p]=u[p]||{},v=s);for(g in v)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&ma(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&Cs(this),this},t.to=function(n,s){return new t(n,s,arguments[2])},t.from=function(n,s){return Fs(1,arguments)},t.delayedCall=function(n,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(n,s,o){return Fs(2,arguments)},t.set=function(n,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(n,s)},t.killTweensOf=function(n,s,o){return Se.killTweensOf(n,s,o)},t})(Xs);Ti(Ie.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ci("staggerTo,staggerFrom,staggerFromTo",function(r){Ie[r]=function(){var t=new ai,e=sc.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var jc=function(t,e,i){return t[e]=i},rf=function(t,e,i){return t[e](i)},Sy=function(t,e,i,n){return t[e](n.fp,i)},wy=function(t,e,i){return t.setAttribute(e,i)},Zc=function(t,e){return Ee(t[e])?rf:Bc(t[e])&&t.setAttribute?wy:jc},sf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Ty=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},of=function(t,e){var i=e._pt,n="";if(!t&&e.b)n=e.b;else if(t===1&&e.e)n=e.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+n,i=i._next;n+=e.c}e.set(e.t,e.p,n,e)},Kc=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},Ey=function(t,e,i,n){for(var s=this._pt,o;s;)o=s._next,s.p===n&&s.modifier(t,e,i),s=o},Ay=function(t){for(var e=this._pt,i,n;e;)n=e._next,e.p===t&&!e.op||e.op===t?ma(this,e,"_pt"):e.dep||(i=1),e=n;return!i},Cy=function(t,e,i,n){n.mSet(t,e,n.m.call(n.tween,i,n.mt),n)},af=function(t){for(var e=t._pt,i,n,s,o;e;){for(i=e._next,n=s;n&&n.pr>e.pr;)n=n._next;(e._prev=n?n._prev:o)?e._prev._next=e:s=e,(e._next=n)?n._prev=e:o=e,e=i}t._pt=s},hi=(function(){function r(e,i,n,s,o,a,l,c,h){this.t=i,this.s=s,this.c=o,this.p=n,this.r=a||sf,this.d=l||this,this.set=c||jc,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(i,n,s){this.mSet=this.mSet||this.set,this.set=Cy,this.m=i,this.mt=s,this.tween=n},r})();ci(Vc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Hc[r]=1});wi.TweenMax=wi.TweenLite=Ie;wi.TimelineLite=wi.TimelineMax=ai;Se=new ai({sortChildren:!1,defaults:ks,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Si.stringFilter=Jd;var ur=[],Yo={},Py=[],Su=0,Ry=0,ol=function(t){return(Yo[t]||Py).map(function(e){return e()})},Ys=function(){var t=Date.now(),e=[];t-Su>2&&(ol("matchMediaInit"),ur.forEach(function(i){var n=i.queries,s=i.conditions,o,a,l,c;for(a in n)o=Vi.matchMedia(n[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&e.push(i))}),ol("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Su=t,ol("matchMedia"))},lf=(function(){function r(e,i){this.selector=i&&oc(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Ry++,e&&this.add(e)}var t=r.prototype;return t.add=function(i,n,s){Ee(i)&&(s=n,n=i,i=Ee);var o=this,a=function(){var c=Me,h=o.selector,u;return c&&c!==o&&c.data.push(o),s&&(o.selector=oc(s)),Me=o,u=n.apply(o,arguments),Ee(u)&&o._r.push(u),Me=c,o.selector=h,o.isReverted=!1,u};return o.last=a,i===Ee?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},t.ignore=function(i){var n=Me;Me=null,i(this),Me=n},t.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof r?i.push.apply(i,n.getTweens()):n instanceof Ie&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,n){var s=this;if(i?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof ai?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ie)&&c.revert&&c.revert(i);s._r.forEach(function(h){return h(i,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=ur.length;o--;)ur[o].id===this.id&&ur.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ys):a.removeEventListener("change",Ys)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},r})(),Dy=(function(){function r(e){this.contexts=[],this.scope=e,Me&&Me.data.push(this)}var t=r.prototype;return t.add=function(i,n,s){Ki(i)||(i={matches:i});var o=new lf(0,s||this.scope),a=o.conditions={},l,c,h;Me&&!o.selector&&(o.selector=Me.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=Vi.matchMedia(i[c]),l&&(ur.indexOf(o)<0&&ur.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Ys):l.addEventListener("change",Ys),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(u){return o.add(null,u)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},r})(),aa={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(n){return Zd(n)})},timeline:function(t){return new ai(t)},getTweensOf:function(t,e){return Se.getTweensOf(t,e)},getProperty:function(t,e,i,n){Ge(t)&&(t=Ii(t)[0]);var s=lr(t||{}).get,o=i?Fd:Ud;return i==="native"&&(i=""),t&&(e?o((gi[e]&&gi[e].get||s)(t,e,i,n)):function(a,l,c){return o((gi[a]&&gi[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,i){if(t=Ii(t),t.length>1){var n=t.map(function(h){return di.quickSetter(h,e,i)}),s=n.length;return function(h){for(var u=s;u--;)n[u](h)}}t=t[0]||{};var o=gi[e],a=lr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Hr._pt=0,u.init(t,i?h+i:h,Hr,0,[t]),u.render(1,u),Hr._pt&&Kc(1,Hr)}:a.set(t,l);return o?c:function(h){return c(t,l,i?h+i:h,a,1)}},quickTo:function(t,e,i){var n,s=di.to(t,Ti((n={},n[e]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return Se.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=hr(t.ease,ks.ease)),_u(ks,t||{})},config:function(t){return _u(Si,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,n=t.plugins,s=t.defaults,o=t.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!gi[a]&&!wi[a]&&Gs(e+" effect requires "+a+" plugin.")}),il[e]=function(a,l,c){return i(Ii(a),Ti(l||{},s),c)},o&&(ai.prototype[e]=function(a,l,c){return this.add(il[e](a,Ki(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ee[t]=hr(e)},parseEase:function(t,e){return arguments.length?hr(t,e):ee},getById:function(t){return Se.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new ai(t),n,s;for(i.smoothChildTiming=li(t.smoothChildTiming),Se.remove(i),i._dp=0,i._time=i._tTime=Se._time,n=Se._first;n;)s=n._next,(e||!(!n._dur&&n instanceof Ie&&n.vars.onComplete===n._targets[0]))&&Xi(i,n,n._start-n._delay),n=s;return Xi(Se,i,0),i},context:function(t,e){return t?new lf(t,e):Me},matchMedia:function(t){return new Dy(t)},matchMediaRefresh:function(){return ur.forEach(function(t){var e=t.conditions,i,n;for(n in e)e[n]&&(e[n]=!1,i=1);i&&t.revert()})||Ys()},addEventListener:function(t,e){var i=Yo[t]||(Yo[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=Yo[t],n=i&&i.indexOf(e);n>=0&&i.splice(n,1)},utils:{wrap:ly,wrapYoyo:cy,distribute:Vd,random:Xd,snap:Wd,normalize:ay,getUnit:je,clamp:ny,splitColor:Kd,toArray:Ii,selector:oc,mapRange:qd,pipe:sy,unitize:oy,interpolate:hy,shuffle:Hd},install:Rd,effects:il,ticker:_i,updateRoot:ai.updateRoot,plugins:gi,globalTimeline:Se,core:{PropTween:hi,globals:Dd,Tween:Ie,Timeline:ai,Animation:Xs,getCache:lr,_removeLinkedListItem:ma,reverting:function(){return We},context:function(t){return t&&Me&&(Me.data.push(t),t._ctx=Me),Me},suppressOverwrites:function(t){return Nc=t}}};ci("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return aa[r]=Ie[r]});_i.add(ai.updateRoot);Hr=aa.to({},{duration:0});var Ly=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},Iy=function(t,e){var i=t._targets,n,s,o;for(n in e)for(s=i.length;s--;)o=t._ptLookup[s][n],o&&(o=o.d)&&(o._pt&&(o=Ly(o,n)),o&&o.modifier&&o.modifier(e[n],t,i[s],n))},al=function(t,e){return{name:t,headless:1,rawVars:1,init:function(n,s,o){o._onInit=function(a){var l,c;if(Ge(s)&&(l={},ci(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}Iy(a,s)}}}},di=aa.registerPlugin({name:"attr",init:function(t,e,i,n,s){var o,a,l;this.tween=i;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],n,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var i=e._pt;i;)We?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},al("roundProps",ac),al("modifiers"),al("snap",Wd))||aa;Ie.version=ai.version=di.version="3.15.1";Pd=1;zc()&&as();ee.Power0;ee.Power1;ee.Power2;ee.Power3;ee.Power4;ee.Linear;ee.Quad;ee.Cubic;ee.Quart;ee.Quint;ee.Strong;ee.Elastic;ee.Back;ee.SteppedEase;ee.Bounce;ee.Sine;ee.Expo;ee.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var wu,Pn,jr,$c,sr,Tu,Jc,Oy=function(){return typeof window<"u"},gn={},Jn=180/Math.PI,Zr=Math.PI/180,Nr=Math.atan2,Eu=1e8,Qc=/([A-Z])/g,Uy=/(left|right|width|margin|padding|x)/i,Fy=/[\s,\(]\S/,ji={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},cc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Ny=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},By=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},zy=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ky=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},cf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},hf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Gy=function(t,e,i){return t.style[e]=i},Hy=function(t,e,i){return t.style.setProperty(e,i)},Vy=function(t,e,i){return t._gsap[e]=i},Wy=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},Xy=function(t,e,i,n,s){var o=t._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},Yy=function(t,e,i,n,s){var o=t._gsap;o[e]=i,o.renderTransform(s,o)},we="transform",ui=we+"Origin",qy=function r(t,e){var i=this,n=this.target,s=n.style,o=n._gsap;if(t in gn&&s){if(this.tfm=this.tfm||{},t!=="transform")t=ji[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return i.tfm[a]=cn(n,a)}):this.tfm[t]=o.x?o[t]:cn(n,t),t===ui&&(this.tfm.zOrigin=o.zOrigin);else return ji.transform.split(",").forEach(function(a){return r.call(i,a,e)});if(this.props.indexOf(we)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(ui,e,"")),t=we}(s||e)&&this.props.push(t,e,s[t])},uf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},jy=function(){var t=this.props,e=this.target,i=e.style,n=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?i[t[s]]=t[s+2]:i.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Qc,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Jc(),(!s||!s.isStart)&&!i[we]&&(uf(i),n.zOrigin&&i[ui]&&(i[ui]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},df=function(t,e){var i={target:t,props:[],revert:jy,save:qy};return t._gsap||di.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(n){return i.save(n)}),i},ff,hc=function(t,e){var i=Pn.createElementNS?Pn.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Pn.createElement(t);return i&&i.style?i:Pn.createElement(t)},yi=function r(t,e,i){var n=getComputedStyle(t);return n[e]||n.getPropertyValue(e.replace(Qc,"-$1").toLowerCase())||n.getPropertyValue(e)||!i&&r(t,ls(e)||e,1)||""},Au="O,Moz,ms,Ms,Webkit".split(","),ls=function(t,e,i){var n=e||sr,s=n.style,o=5;if(t in s&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Au[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Au[o]:"")+t},uc=function(){Oy()&&window.document&&(wu=window,Pn=wu.document,jr=Pn.documentElement,sr=hc("div")||{style:{}},hc("div"),we=ls(we),ui=we+"Origin",sr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ff=!!ls("perspective"),Jc=di.core.reverting,$c=1)},Cu=function(t){var e=t.ownerSVGElement,i=hc("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0),s;n.style.display="block",i.appendChild(n),jr.appendChild(i);try{s=n.getBBox()}catch{}return i.removeChild(n),jr.removeChild(i),s},Pu=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},pf=function(t){var e,i;try{e=t.getBBox()}catch{e=Cu(t),i=1}return e&&(e.width||e.height)||i||(e=Cu(t)),e&&!e.width&&!e.x&&!e.y?{x:+Pu(t,["x","cx","x1"])||0,y:+Pu(t,["y","cy","y1"])||0,width:0,height:0}:e},mf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&pf(t))},Nn=function(t,e){if(e){var i=t.style,n;e in gn&&e!==ui&&(e=we),i.removeProperty?(n=e.substr(0,2),(n==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(n==="--"?e:e.replace(Qc,"-$1").toLowerCase())):i.removeAttribute(e)}},Rn=function(t,e,i,n,s,o){var a=new hi(t._pt,e,i,0,1,o?hf:cf);return t._pt=a,a.b=n,a.e=s,t._props.push(i),a},Ru={deg:1,rad:1,turn:1},Zy={grid:1,flex:1},Bn=function r(t,e,i,n){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=sr.style,l=Uy.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=n==="px",f=n==="%",v,g,m,p;if(n===o||!s||Ru[n]||Ru[o])return s;if(o!=="px"&&!d&&(s=r(t,e,i,"px")),p=t.getCTM&&mf(t),(f||o==="%")&&(gn[e]||~e.indexOf("adius")))return v=p?t.getBBox()[l?"width":"height"]:t[h],Ce(f?s/v*u:s/100*v);if(a[l?"width":"height"]=u+(d?o:n),g=n!=="rem"&&~e.indexOf("adius")||n==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===Pn||!g.appendChild)&&(g=Pn.body),m=g._gsap,m&&f&&m.width&&l&&m.time===_i.time&&!m.uncache)return Ce(s/m.width*u);if(f&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=u+n,v=t[h],x?t.style[e]=x:Nn(t,e)}else(f||o==="%")&&!Zy[yi(g,"display")]&&(a.position=yi(t,"position")),g===t&&(a.position="static"),g.appendChild(sr),v=sr[h],g.removeChild(sr),a.position="absolute";return l&&f&&(m=lr(g),m.time=_i.time,m.width=g[h]),Ce(d?v*s/u:v&&s?u/v*s:0)},cn=function(t,e,i,n){var s;return $c||uc(),e in ji&&e!=="transform"&&(e=ji[e],~e.indexOf(",")&&(e=e.split(",")[0])),gn[e]&&e!=="transform"?(s=js(t,n),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:ca(yi(t,ui))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||n||~(s+"").indexOf("calc("))&&(s=la[e]&&la[e](t,e,i)||yi(t,e)||Id(t,e)||(e==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?Bn(t,e,s,i)+i:s},Ky=function(t,e,i,n){if(!i||i==="none"){var s=ls(e,t,1),o=s&&yi(t,s,1);o&&o!==i?(e=s,i=o):e==="borderColor"&&(i=yi(t,"borderTopColor"))}var a=new hi(this._pt,t.style,e,0,1,of),l=0,c=0,h,u,d,f,v,g,m,p,x,y,_,S;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=yi(t,n.substring(4,n.indexOf(")")))),n==="auto"&&(g=t.style[e],t.style[e]=n,n=yi(t,e)||n,g?t.style[e]=g:Nn(t,e)),h=[i,n],Jd(h),i=h[0],n=h[1],d=i.match(Gr)||[],S=n.match(Gr)||[],S.length){for(;u=Gr.exec(n);)m=u[0],x=n.substring(l,u.index),v?v=(v+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(v=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,_=g.substr((f+"").length),m.charAt(1)==="="&&(m=qr(f,m)+_),p=parseFloat(m),y=m.substr((p+"").length),l=Gr.lastIndex-y.length,y||(y=y||Si.units[e]||_,l===n.length&&(n+=y,a.e+=y)),_!==y&&(f=Bn(t,e,g,y)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:f,c:p-f,m:v&&v<4||e==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=e==="display"&&n==="none"?hf:cf;return Cd.test(n)&&(a.e=0),this._pt=a,a},Du={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},$y=function(t){var e=t.split(" "),i=e[0],n=e[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(t=i,i=n,n=t),e[0]=Du[i]||i,e[1]=Du[n]||n,e.join(" ")},Jy=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,n=i.style,s=e.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)n.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],gn[a]&&(l=1,a=a==="transformOrigin"?ui:we),Nn(i,a);l&&(Nn(i,we),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",js(i,1),o.uncache=1,uf(n)))}},la={clearProps:function(t,e,i,n,s){if(s.data!=="isFromStart"){var o=t._pt=new hi(t._pt,e,i,0,0,Jy);return o.u=n,o.pr=-10,o.tween=s,t._props.push(i),1}}},qs=[1,0,0,1,0,0],gf={},vf=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Lu=function(t){var e=yi(t,we);return vf(e)?qs:e.substr(7).match(Ad).map(Ce)},th=function(t,e){var i=t._gsap||lr(t),n=t.style,s=Lu(t),o,a,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?qs:s):(s===qs&&!t.offsetParent&&t!==jr&&!i.svg&&(l=n.display,n.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,jr.appendChild(t)),s=Lu(t),l?n.display=l:Nn(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):jr.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},dc=function(t,e,i,n,s,o){var a=t._gsap,l=s||th(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],v=l[1],g=l[2],m=l[3],p=l[4],x=l[5],y=e.split(" "),_=parseFloat(y[0])||0,S=parseFloat(y[1])||0,T,w,A,M;i?l!==qs&&(w=f*m-v*g)&&(A=_*(m/w)+S*(-g/w)+(g*x-m*p)/w,M=_*(-v/w)+S*(f/w)-(f*x-v*p)/w,_=A,S=M):(T=pf(t),_=T.x+(~y[0].indexOf("%")?_/100*T.width:_),S=T.y+(~(y[1]||y[0]).indexOf("%")?S/100*T.height:S)),n||n!==!1&&a.smooth?(p=_-c,x=S-h,a.xOffset=u+(p*f+x*g)-p,a.yOffset=d+(p*v+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=_,a.yOrigin=S,a.smooth=!!n,a.origin=e,a.originIsAbsolute=!!i,t.style[ui]="0px 0px",o&&(Rn(o,a,"xOrigin",c,_),Rn(o,a,"yOrigin",h,S),Rn(o,a,"xOffset",u,a.xOffset),Rn(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",_+" "+S)},js=function(t,e){var i=t._gsap||new tf(t);if("x"in i&&!e&&!i.uncache)return i;var n=t.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=yi(t,ui)||"0",h,u,d,f,v,g,m,p,x,y,_,S,T,w,A,M,b,R,U,I,V,k,O,G,B,J,st,pt,Ct,Gt,Y,K;return h=u=d=g=m=p=x=y=_=0,f=v=1,i.svg=!!(t.getCTM&&mf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[we]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[we]!=="none"?l[we]:"")),n.scale=n.rotate=n.translate="none"),w=th(t,i.svg),i.svg&&(i.uncache?(B=t.getBBox(),c=i.xOrigin-B.x+"px "+(i.yOrigin-B.y)+"px",G=""):G=!e&&t.getAttribute("data-svg-origin"),dc(t,G||c,!!G||i.originIsAbsolute,i.smooth!==!1,w)),S=i.xOrigin||0,T=i.yOrigin||0,w!==qs&&(R=w[0],U=w[1],I=w[2],V=w[3],h=k=w[4],u=O=w[5],w.length===6?(f=Math.sqrt(R*R+U*U),v=Math.sqrt(V*V+I*I),g=R||U?Nr(U,R)*Jn:0,x=I||V?Nr(I,V)*Jn+g:0,x&&(v*=Math.abs(Math.cos(x*Zr))),i.svg&&(h-=S-(S*R+T*I),u-=T-(S*U+T*V))):(K=w[6],Gt=w[7],st=w[8],pt=w[9],Ct=w[10],Y=w[11],h=w[12],u=w[13],d=w[14],A=Nr(K,Ct),m=A*Jn,A&&(M=Math.cos(-A),b=Math.sin(-A),G=k*M+st*b,B=O*M+pt*b,J=K*M+Ct*b,st=k*-b+st*M,pt=O*-b+pt*M,Ct=K*-b+Ct*M,Y=Gt*-b+Y*M,k=G,O=B,K=J),A=Nr(-I,Ct),p=A*Jn,A&&(M=Math.cos(-A),b=Math.sin(-A),G=R*M-st*b,B=U*M-pt*b,J=I*M-Ct*b,Y=V*b+Y*M,R=G,U=B,I=J),A=Nr(U,R),g=A*Jn,A&&(M=Math.cos(A),b=Math.sin(A),G=R*M+U*b,B=k*M+O*b,U=U*M-R*b,O=O*M-k*b,R=G,k=B),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=Ce(Math.sqrt(R*R+U*U+I*I)),v=Ce(Math.sqrt(O*O+K*K)),A=Nr(k,O),x=Math.abs(A)>2e-4?A*Jn:0,_=Y?1/(Y<0?-Y:Y):0),i.svg&&(G=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!vf(yi(t,we)),G&&t.setAttribute("transform",G))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(f*=-1,x+=g<=0?180:-180,g+=g<=0?180:-180):(v*=-1,x+=x<=0?180:-180)),e=e||i.uncache,i.x=h-((i.xPercent=h&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+o,i.y=u-((i.yPercent=u&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=Ce(f),i.scaleY=Ce(v),i.rotation=Ce(g)+a,i.rotationX=Ce(m)+a,i.rotationY=Ce(p)+a,i.skewX=x+a,i.skewY=y+a,i.transformPerspective=_+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!e&&i.zOrigin||0)&&(n[ui]=ca(c)),i.xOffset=i.yOffset=0,i.force3D=Si.force3D,i.renderTransform=i.svg?t1:ff?_f:Qy,i.uncache=0,i},ca=function(t){return(t=t.split(" "))[0]+" "+t[1]},ll=function(t,e,i){var n=je(e);return Ce(parseFloat(e)+parseFloat(Bn(t,"x",i+"px",n)))+n},Qy=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,_f(t,e)},jn="0deg",Ts="0px",Zn=") ",_f=function(t,e){var i=e||this,n=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,u=i.rotationX,d=i.skewX,f=i.skewY,v=i.scaleX,g=i.scaleY,m=i.transformPerspective,p=i.force3D,x=i.target,y=i.zOrigin,_="",S=p==="auto"&&t&&t!==1||p===!0;if(y&&(u!==jn||h!==jn)){var T=parseFloat(h)*Zr,w=Math.sin(T),A=Math.cos(T),M;T=parseFloat(u)*Zr,M=Math.cos(T),o=ll(x,o,w*M*-y),a=ll(x,a,-Math.sin(T)*-y),l=ll(x,l,A*M*-y+y)}m!==Ts&&(_+="perspective("+m+Zn),(n||s)&&(_+="translate("+n+"%, "+s+"%) "),(S||o!==Ts||a!==Ts||l!==Ts)&&(_+=l!==Ts||S?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Zn),c!==jn&&(_+="rotate("+c+Zn),h!==jn&&(_+="rotateY("+h+Zn),u!==jn&&(_+="rotateX("+u+Zn),(d!==jn||f!==jn)&&(_+="skew("+d+", "+f+Zn),(v!==1||g!==1)&&(_+="scale("+v+", "+g+Zn),x.style[we]=_||"translate(0, 0)"},t1=function(t,e){var i=e||this,n=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,u=i.scaleX,d=i.scaleY,f=i.target,v=i.xOrigin,g=i.yOrigin,m=i.xOffset,p=i.yOffset,x=i.forceCSS,y=parseFloat(o),_=parseFloat(a),S,T,w,A,M;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Zr,c*=Zr,S=Math.cos(l)*u,T=Math.sin(l)*u,w=Math.sin(l-c)*-d,A=Math.cos(l-c)*d,c&&(h*=Zr,M=Math.tan(c-h),M=Math.sqrt(1+M*M),w*=M,A*=M,h&&(M=Math.tan(h),M=Math.sqrt(1+M*M),S*=M,T*=M)),S=Ce(S),T=Ce(T),w=Ce(w),A=Ce(A)):(S=u,A=d,T=w=0),(y&&!~(o+"").indexOf("px")||_&&!~(a+"").indexOf("px"))&&(y=Bn(f,"x",o,"px"),_=Bn(f,"y",a,"px")),(v||g||m||p)&&(y=Ce(y+v-(v*S+g*w)+m),_=Ce(_+g-(v*T+g*A)+p)),(n||s)&&(M=f.getBBox(),y=Ce(y+n/100*M.width),_=Ce(_+s/100*M.height)),M="matrix("+S+","+T+","+w+","+A+","+y+","+_+")",f.setAttribute("transform",M),x&&(f.style[we]=M)},e1=function(t,e,i,n,s){var o=360,a=Ge(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Jn:1),c=l-n,h=n+c+"deg",u,d;return a&&(u=s.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*Eu)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*Eu)%o-~~(c/o)*o)),t._pt=d=new hi(t._pt,e,i,n,c,Ny),d.e=h,d.u="deg",t._props.push(i),d},Iu=function(t,e){for(var i in e)t[i]=e[i];return t},i1=function(t,e,i){var n=Iu({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,u,d,f,v;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[we]=e,a=js(i,1),Nn(i,we),i.setAttribute("transform",c)):(c=getComputedStyle(i)[we],o[we]=e,a=js(i,1),o[we]=c);for(l in gn)c=n[l],h=a[l],c!==h&&s.indexOf(l)<0&&(f=je(c),v=je(h),u=f!==v?Bn(i,l,c,v):parseFloat(c),d=parseFloat(h),t._pt=new hi(t._pt,a,l,u,d-u,cc),t._pt.u=v||0,t._props.push(l));Iu(a,n)};ci("padding,margin,Width,Radius",function(r,t){var e="Top",i="Right",n="Bottom",s="Left",o=(t<3?[e,i,n,s]:[e+s,e+i,n+i,n+s]).map(function(a){return t<2?r+a:"border"+a+r});la[t>1?"border"+r:r]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(v){return cn(a,v,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(v,g){return f[v]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,u)}});var xf={name:"css",register:uc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,n,s){var o=this._props,a=t.style,l=i.vars.startAt,c,h,u,d,f,v,g,m,p,x,y,_,S,T,w,A,M;$c||uc(),this.styles=this.styles||df(t),A=this.styles.props,this.tween=i;for(g in e)if(g!=="autoRound"&&(h=e[g],!(gi[g]&&ef(g,e,i,n,t,s)))){if(f=typeof h,v=la[g],f==="function"&&(h=h.call(i,n,t,s),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=Vs(h)),v)v(this,t,g,h,i)&&(w=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",In.lastIndex=0,In.test(c)||(m=je(c),p=je(h),p?m!==p&&(c=Bn(t,g,c,p)+p):m&&(h+=m)),this.add(a,"setProperty",c,h,n,s,0,0,g),o.push(g),A.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,n,t,s):l[g],Ge(c)&&~c.indexOf("random(")&&(c=Vs(c)),je(c+"")||c==="auto"||(c+=Si.units[g]||je(cn(t,g))||""),(c+"").charAt(1)==="="&&(c=cn(t,g))):c=cn(t,g),d=parseFloat(c),x=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),u=parseFloat(h),g in ji&&(g==="autoAlpha"&&(d===1&&cn(t,"visibility")==="hidden"&&u&&(d=0),A.push("visibility",0,a.visibility),Rn(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=ji[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in gn,y){if(this.styles.save(g),M=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=yi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var b=t.style.perspective;t.style.perspective=h,h=yi(t,"perspective"),b?t.style.perspective=b:Nn(t,"perspective")}u=parseFloat(h)}if(_||(S=t._gsap,S.renderTransform&&!e.parseTransform||js(t,e.parseTransform),T=e.smoothOrigin!==!1&&S.smooth,_=this._pt=new hi(this._pt,a,we,0,1,S.renderTransform,S,0,-1),_.dep=1),g==="scale")this._pt=new hi(this._pt,S,"scaleY",S.scaleY,(x?qr(S.scaleY,x+u):u)-S.scaleY||0,cc),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){A.push(ui,0,a[ui]),h=$y(h),S.svg?dc(t,h,0,T,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==S.zOrigin&&Rn(this,S,"zOrigin",S.zOrigin,p),Rn(this,a,g,ca(c),ca(h)));continue}else if(g==="svgOrigin"){dc(t,h,1,T,0,this);continue}else if(g in gf){e1(this,S,g,d,x?qr(d,x+h):h);continue}else if(g==="smoothOrigin"){Rn(this,S,"smooth",S.smooth,h);continue}else if(g==="force3D"){S[g]=h;continue}else if(g==="transform"){i1(this,h,t);continue}}else g in a||(g=ls(g)||g);if(y||(u||u===0)&&(d||d===0)&&!Fy.test(h)&&g in a)m=(c+"").substr((d+"").length),u||(u=0),p=je(h)||(g in Si.units?Si.units[g]:m),m!==p&&(d=Bn(t,g,c,p)),this._pt=new hi(this._pt,y?S:a,g,d,(x?qr(d,x+u):u)-d,!y&&(p==="px"||g==="zIndex")&&e.autoRound!==!1?ky:cc),this._pt.u=p||0,y&&M!==h?(this._pt.b=c,this._pt.e=M,this._pt.r=zy):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=By);else if(g in a)Ky.call(this,t,g,c,x?x+h:h);else if(g in t)this.add(t,g,c||t[g],x?x+h:h,n,s);else if(g!=="parseTransform"){Gc(g,h);continue}y||(g in a?A.push(g,0,a[g]):typeof t[g]=="function"?A.push(g,2,t[g]()):A.push(g,1,c||t[g])),o.push(g)}}w&&af(this)},render:function(t,e){if(e.tween._time||!Jc())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:cn,aliases:ji,getSetter:function(t,e,i){var n=ji[e];return n&&n.indexOf(",")<0&&(e=n),e in gn&&e!==ui&&(t._gsap.x||cn(t,"x"))?i&&Tu===i?e==="scale"?Wy:Vy:(Tu=i||{})&&(e==="scale"?Xy:Yy):t.style&&!Bc(t.style[e])?Gy:~e.indexOf("-")?Hy:Zc(t,e)},core:{_removeProperty:Nn,_getMatrix:th}};di.utils.checkPrefix=ls;di.core.getStyleSaver=df;(function(r,t,e,i){var n=ci(r+","+t+","+e,function(s){gn[s]=1});ci(t,function(s){Si.units[s]="deg",gf[s]=1}),ji[n[13]]=r+","+t,ci(i,function(s){var o=s.split(":");ji[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ci("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Si.units[r]="px"});di.registerPlugin(xf);var Le=di.registerPlugin(xf)||di;Le.core.Tween;const n1=`
  varying vec3 vWorldDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,r1=`
  uniform float uTime;
  uniform float uBass;
  uniform float uMid;
  uniform float uReveal;
  uniform float uMorph;
  uniform float uWindowView;
  uniform float uRoseIntro;

  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  // 360-degree SEAMLESS multi-scale deep-space starfield (exact integer cell wrapping around 2*PI!)
  vec3 starField(vec3 dir, float t, float cosmosBoost) {
    float az = (abs(dir.x) + abs(dir.z) > 0.0001) ? atan(dir.z, dir.x) : 0.0;
    float azNorm = fract(az / 6.2831853 + 1.0);
    float el = asin(clamp(dir.y, -1.0, 1.0));
    vec3 col = vec3(0.0);

    // Layer 1: Dense fine diamond stars (exact 720 integer azimuth cells -> zero ±PI seam!)
    vec2 uv1 = vec2(azNorm * 720.0, el * 152.0);
    vec2 id1 = floor(uv1);
    id1.x = mod(id1.x, 720.0);
    vec2 f1 = fract(uv1) - 0.5;
    float r1 = hash(id1);
    if (r1 > 0.960) {
      vec2 off = (vec2(hash(id1 + 11.3), hash(id1 + 29.7)) - 0.5) * 0.65;
      float d = length(f1 - off);
      float twinkle = 0.62 + 0.38 * sin(t * (1.6 + r1 * 3.8) + r1 * 90.0);
      float star = exp(-d * d * 270.0) * twinkle;
      vec3 tint = mix(vec3(0.76, 0.88, 1.0), vec3(1.0, 0.92, 0.82), hash(id1 + 71.1));
      col += tint * star * (0.88 + cosmosBoost * 0.42);
    }

    // Layer 2: Rare crisp brighter navigation stars (exact 300 integer azimuth cells -> zero ±PI seam!)
    vec2 uv2 = vec2(azNorm * 300.0, el * 63.0);
    vec2 id2 = floor(uv2);
    id2.x = mod(id2.x, 300.0);
    vec2 f2 = fract(uv2) - 0.5;
    float r2 = hash(id2 + 53.0);
    if (r2 > 0.982) {
      vec2 off = (vec2(hash(id2 + 3.1), hash(id2 + 17.9)) - 0.5) * 0.55;
      float d = length(f2 - off);
      float twinkle = 0.72 + 0.28 * sin(t * (1.2 + r2 * 2.5) + r2 * 40.0);
      float star = exp(-d * d * 165.0) * twinkle;
      vec3 tint2 = mix(vec3(0.86, 0.94, 1.0), vec3(1.0, 0.86, 0.95), hash(id2 + 19.4));
      col += tint2 * star * (1.15 + cosmosBoost * 0.35);
    }

    float lowFade = smoothstep(mix(0.03, -0.08, cosmosBoost), mix(0.22, 0.08, cosmosBoost), dir.y);
    return col * lowFade;
  }

  // 360-degree SEAMLESS alpine mountain silhouette sampled directly on continuous unit circle hDir!
  float mountainHeight(vec2 hDir) {
    float h = 0.0;
    h += noise(hDir * 2.4 + vec2(1.3, 2.7)) * 0.068;
    h += noise(hDir * 6.2 + vec2(4.7, -3.1)) * 0.026;
    h += noise(hDir * 15.0 + vec2(9.1, 6.4)) * 0.009;
    return h + 0.016;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float elev = clamp(dir.y, -0.25, 1.0);
    // Continuous 2D unit circle vector on XZ plane -> 100% immune to atan() ±PI discontinuity at ANY 360° angle!
    float hLen = length(dir.xz);
    vec2 hDir = (hLen > 0.0001) ? (dir.xz / hLen) : vec2(0.0, -1.0);
    float cosmosMode = clamp(max(uWindowView, uMorph), 0.0, 1.0);

    // 1. Deep velvet midnight / deep-space gradient -> Dreamcore Plum-Noir during Act 1 opening
    vec3 colHorizon = mix(vec3(0.028, 0.032, 0.082), vec3(0.014, 0.014, 0.044), cosmosMode);
    vec3 colMidSky  = vec3(0.009, 0.013, 0.038);
    vec3 colZenith  = vec3(0.003, 0.005, 0.016);

    vec3 roseHorizon = vec3(0.022, 0.004, 0.018);
    vec3 roseMidSky  = vec3(0.010, 0.002, 0.010);
    vec3 roseZenith  = vec3(0.003, 0.001, 0.004);

    colHorizon = mix(colHorizon, roseHorizon, uRoseIntro);
    colMidSky  = mix(colMidSky,  roseMidSky,  uRoseIntro);
    colZenith  = mix(colZenith,  roseZenith,  uRoseIntro);

    vec3 sky = mix(colHorizon, colMidSky, smoothstep(-0.04, 0.30, elev));
    sky = mix(sky, colZenith, smoothstep(0.24, 0.80, elev));

    // Seamless 360° cosmic nebula mist behind Heart & Opening view
    if (cosmosMode > 0.01) {
      float neb = fbm(hDir * 2.2 + vec2(uTime * 0.015, elev * 3.4));
      float nebMask = smoothstep(-0.12, 0.14, elev) * smoothstep(0.75, 0.12, elev);
      vec3 nebAurora = mix(vec3(0.09, 0.04, 0.18), vec3(0.03, 0.12, 0.18), neb);
      vec3 nebRose   = mix(vec3(0.04, 0.005, 0.03), vec3(0.08, 0.015, 0.06), neb);
      vec3 nebCol    = mix(nebAurora, nebRose, uRoseIntro);
      sky += nebCol * neb * nebMask * cosmosMode * mix(0.65, 0.28, uRoseIntro);
    }

    // Subtle polar twilight scatter right above ridge in Tree mode
    float horizonMist = exp(-abs(dir.y - 0.04) * 14.0) * (1.0 - cosmosMode * 0.75);
    sky += vec3(0.045, 0.065, 0.125) * horizonMist * 0.65;

    // 2. Crisp 360° seamless deep-space pinpoint stars
    sky += starField(dir, uTime, cosmosMode);

    // 3. Cinema-grade 360° SEAMLESS Silky Vertical Aurora Borealis Curtains (ZERO meridian cut!)
    if (dir.y > -0.10) {
      vec3 auroraAccum = vec3(0.0);
      float t = uTime * 0.14;
      float audioLift = 1.0 + uBass * 0.34 + uMid * 0.24;

      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float drift = t * (0.68 + fi * 0.20) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
        float cd = cos(drift);
        float sd = sin(drift);
        // Smoothly rotate hDir on the unit circle -> strictly continuous around all 360°!
        vec2 rotDir = vec2(hDir.x * cd - hDir.y * sd, hDir.x * sd + hDir.y * cd);

        // Seamless 2D periodic wave & fbm warp using continuous rotDir
        float warp = fbm(rotDir * (1.85 + fi * 0.45) + vec2(fi * 2.3 + t * 0.22, -t * 0.18));
        float wave1 = sin(rotDir.x * (2.6 + fi * 0.5) + rotDir.y * 2.1 + warp * 2.6 + fi * 1.7);
        float wave2 = cos(rotDir.y * 3.1 - rotDir.x * 1.9 - drift * 1.4);

        float elevShift = -uWindowView * 0.065 - uMorph * 0.075;
        float baseElev = 0.16 + elevShift + fi * 0.088 + wave1 * 0.078 + wave2 * 0.036;

        float dy = elev - baseElev;
        float bottomSharp = smoothstep(-0.055, 0.018, dy);
        float topTrail = exp(-max(0.0, dy) * (4.1 - fi * 0.45));
        float curtainShape = bottomSharp * topTrail;

        // Vertical silk aurora rays sampled continuously on the unit circle (zero vertical seam!)
        vec2 rayCoord = rotDir * (7.2 + fi * 2.6) + vec2(warp * 2.1, -t * 0.32);
        float fineRays = 0.35 + 0.65 * pow(max(noise(rayCoord + vec2(0.0, elev * 1.6)), 0.0001), 1.35);
        float shimmer = 0.74 + 0.26 * sin((rotDir.x * 10.0 + rotDir.y * 8.0) + warp * 4.0 + uTime * 0.9);

        float rayHeight = clamp(dy * 2.85, 0.0, 1.0);
        vec3 cEmeraldCyan = vec3(0.18, 0.95, 0.84);
        vec3 cIceBlue     = vec3(0.32, 0.72, 0.98);
        vec3 cLavender    = vec3(0.76, 0.48, 0.98);
        vec3 cRoseVeil    = vec3(0.98, 0.44, 0.76);

        float roseBias = uMorph * 0.30 + uWindowView * 0.16;
        vec3 curtainCol = mix(cEmeraldCyan, cIceBlue, smoothstep(0.0, 0.30, rayHeight));
        curtainCol = mix(curtainCol, cLavender, smoothstep(0.22, 0.60, rayHeight + roseBias * 0.4));
        curtainCol = mix(curtainCol, cRoseVeil, smoothstep(0.50, 0.95, rayHeight + roseBias));

        float skyMask = smoothstep(mix(0.02, -0.06, cosmosMode), 0.14, elev) * smoothstep(0.92, 0.45, elev);
        float windowBoost = 1.0 + uWindowView * 0.32;
        auroraAccum += curtainCol * curtainShape * fineRays * shimmer * skyMask * (0.50 - fi * 0.075) * windowBoost;
      }

      vec3 filmicAurora = auroraAccum * audioLift * (0.48 + 0.52 * uReveal) * (1.0 - uRoseIntro * 0.92);
      filmicAurora = filmicAurora / (1.0 + filmicAurora * 0.46);
      sky += filmicAurora;
    }

    // 4. 360° Seamless Distant Nordic Alpine Ridge
    float mountainVisibility = (1.0 - smoothstep(0.12, 0.78, uMorph)) * (1.0 - smoothstep(0.1, 0.9, uWindowView));
    if (mountainVisibility > 0.005) {
      float ridgeH = mountainHeight(hDir);
      float mountainMask = smoothstep(ridgeH + 0.004, ridgeH - 0.003, dir.y) * mountainVisibility;
      if (mountainMask > 0.001) {
        float ridgeRim = smoothstep(0.018, 0.0, abs(dir.y - ridgeH)) * 0.16;
        vec3 mountainCol = vec3(0.008, 0.011, 0.028) + vec3(0.14, 0.28, 0.42) * ridgeRim;
        sky = mix(sky, mountainCol, mountainMask);
      }
    }

    gl_FragColor = vec4(sky, 1.0);
  }
`;class s1{mesh;material;constructor(){const t=new ie(110,72,48);this.material=new zt({vertexShader:n1,fragmentShader:r1,side:ii,depthWrite:!1,uniforms:{uTime:{value:0},uBass:{value:0},uMid:{value:0},uReveal:{value:.95},uMorph:{value:0},uWindowView:{value:1},uRoseIntro:{value:1}}}),this.mesh=new W(t,this.material)}update(t,e,i,n,s,o=0){this.material.uniforms.uTime.value=t,this.material.uniforms.uBass.value=e.bass,this.material.uniforms.uMid.value=e.mid,this.material.uniforms.uReveal.value=i,this.material.uniforms.uMorph.value=n,this.material.uniforms.uWindowView.value=s,this.material.uniforms.uRoseIntro.value=o}}const o1=`
  varying vec3 vWorldPos;
  varying float vElev;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec3 pos = position;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    float dist = length(wp.xz);

    // Smooth flat frozen clearing near the tree, gently rolling snowdrifts farther out
    float driftMask = smoothstep(3.8, 16.0, dist);
    float drift = (noise(wp.xz * 0.16) * 0.85 + noise(wp.xz * 0.45) * 0.25 - 0.5) * 1.15 * driftMask;
    wp.y += drift;

    vWorldPos = wp.xyz;
    vElev = drift;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,a1=`
  uniform float uTime;
  uniform float uGrowth;
  uniform float uMorph;
  uniform float uBass;
  uniform float uGroundAlpha;

  varying vec3 vWorldPos;
  varying float vElev;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    float dist = length(vWorldPos.xz);

    // Rich dark midnight snowfield with subtle moonlit alpine drift relief
    float icePatch = noise(vWorldPos.xz * 0.35) * 0.6 + noise(vWorldPos.xz * 1.1) * 0.4;
    vec3 snowDark = vec3(0.022, 0.028, 0.062);
    vec3 snowDriftTint = vec3(0.056, 0.082, 0.148);
    vec3 col = mix(snowDark, snowDriftTint, smoothstep(-0.25, 0.55, vElev) * 0.75 + icePatch * 0.25);

    // Soft natural frozen-ice reflection of the glowing tree / heart above
    float iceMirror = smoothstep(0.28, 0.76, icePatch);
    float warmCoreRefl = exp(-dist * dist * 0.075);
    float auroraSpreadRefl = exp(-dist * dist * 0.014);

    vec3 treeWarm = vec3(0.98, 0.82, 0.52); // Champagne gold fairy light bounce
    vec3 treeAurora = mix(vec3(0.20, 0.88, 0.80), vec3(0.72, 0.48, 0.96), smoothstep(1.5, 9.0, dist));
    vec3 heartAurora = mix(vec3(0.96, 0.42, 0.72), vec3(0.70, 0.46, 0.98), smoothstep(1.5, 9.0, dist));

    vec3 reflCool = mix(treeAurora, heartAurora, uMorph);
    vec3 reflWarm = mix(treeWarm, vec3(1.0, 0.68, 0.82), uMorph);

    col += reflWarm * warmCoreRefl * (0.05 + 0.14 * uGrowth) * (0.78 + 0.45 * iceMirror) * (1.0 + uBass * 0.2);
    col += reflCool * auroraSpreadRefl * (0.04 + 0.12 * uGrowth) * (0.70 + 0.55 * iceMirror);

    // Delicate breathing frost aura right under the seed before Act 2 growth
    float seedGlow = exp(-dist * dist * 0.45) * (1.0 - uGrowth) * (0.18 + 0.08 * sin(uTime * 2.4));
    col += vec3(0.45, 0.88, 0.92) * seedGlow;

    // Micro diamond snow-crystal glints (tiny realistic frost facets)
    vec2 gUv = vWorldPos.xz * 5.8;
    vec2 cell = floor(gUv);
    vec2 f = fract(gUv) - 0.5;
    float rnd = hash(cell);
    if (rnd > 0.925) {
      vec2 jitter = (vec2(hash(cell + 13.7), hash(cell + 37.9)) - 0.5) * 0.65;
      float d = length(f - jitter);
      float dotMask = smoothstep(0.085, 0.0, d);
      float glint = pow(max(0.5 + 0.5 * sin(uTime * 2.4 + rnd * 120.0), 0.0001), 6.0);
      vec3 glintCol = mix(vec3(0.82, 0.94, 1.0), vec3(1.0, 0.92, 0.78), step(0.97, rnd));
      col += glintCol * dotMask * glint * 0.85 * exp(-dist * 0.075);
    }

    // Seamless blend into the dark alpine horizon
    float edgeFade = 1.0 - smoothstep(16.0, 44.0, dist);
    gl_FragColor = vec4(col, edgeFade * uGroundAlpha);
  }
`,l1=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uWind;

  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;

  varying float vAlpha;
  varying float vBlur;

  void main() {
    vec3 pos = position;
    float heightSpan = 24.0;
    pos.y = mod(pos.y - uTime * aSpeed, heightSpan) - 0.5;
    pos.x += sin(uTime * 0.42 + aPhase + pos.y * 0.22) * (0.55 + uWind * 0.35);
    pos.z += cos(uTime * 0.38 + aPhase * 1.4) * 0.45;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.5, -mvPos.z);
    // Subtle optical depth-of-field: closer snowflakes become soft cinematic bokeh discs
    float nearBokeh = smoothstep(11.0, 3.2, dist);
    vBlur = nearBokeh;

    gl_PointSize = aScale * uPixelRatio * (26.0 / dist) * (1.0 + nearBokeh * 1.35);
    gl_PointSize = clamp(gl_PointSize, 1.0, 14.0);

    float yFade = smoothstep(-0.3, 1.6, pos.y) * smoothstep(23.5, 19.0, pos.y);
    vAlpha = yFade * smoothstep(42.0, 6.0, dist) * mix(0.58, 0.24, nearBokeh);
  }
`,c1=`
  varying float vAlpha;
  varying float vBlur;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    // Crisp pinpoint when in focus, silky bokeh disc when close to lens
    float crisp = exp(-d * d * 18.0);
    float bokeh = smoothstep(0.5, 0.22, d) * 0.72;
    float shape = mix(crisp, bokeh, vBlur);
    vec3 col = mix(vec3(0.84, 0.92, 1.0), vec3(1.0, 0.98, 0.96), shape);
    gl_FragColor = vec4(col, shape * vAlpha);
  }
`;class h1{group=new ne;groundMaterial;snowMaterial;constructor(t){const e=new ei(92,92,96,96);e.rotateX(-Math.PI/2),this.groundMaterial=new zt({vertexShader:o1,fragmentShader:a1,transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uGrowth:{value:0},uMorph:{value:0},uBass:{value:0},uGroundAlpha:{value:0}}});const i=new W(e,this.groundMaterial);i.position.y=-.02,this.group.add(i);const n=2200,s=new Float32Array(n*3),o=new Float32Array(n),a=new Float32Array(n),l=new Float32Array(n);for(let u=0;u<n;u++){const d=Math.sqrt(Math.random())*25,f=Math.random()*Math.PI*2;s[u*3]=Math.cos(f)*d,s[u*3+1]=Math.random()*24,s[u*3+2]=Math.sin(f)*d,o[u]=.55+Math.random()*1.45,a[u]=.42+Math.random()*.85,l[u]=Math.random()*Math.PI*2}const c=new Jt;c.setAttribute("position",new At(s,3)),c.setAttribute("aScale",new At(o,1)),c.setAttribute("aSpeed",new At(a,1)),c.setAttribute("aPhase",new At(l,1)),this.snowMaterial=new zt({vertexShader:l1,fragmentShader:c1,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uWind:{value:0}}});const h=new Zi(c,this.snowMaterial);this.group.add(h)}setPixelRatio(t){this.snowMaterial.uniforms.uPixelRatio.value=t}update(t,e,i,n,s=1){this.groundMaterial.uniforms.uTime.value=t,this.groundMaterial.uniforms.uGrowth.value=i,this.groundMaterial.uniforms.uMorph.value=n,this.groundMaterial.uniforms.uBass.value=e.bass,this.groundMaterial.uniforms.uGroundAlpha.value=s,this.snowMaterial.uniforms.uTime.value=t,this.snowMaterial.uniforms.uWind.value=e.mid}}const u1=`
  uniform float uTime;
  uniform float uGrowTime;     // 0..1 across calm upward tree illumination
  uniform float uGiftMorph;    // 0 -> 1 Tree weaves into Giant Couture Christmas Gift Box
  uniform float uHeartMorph;   // 0 -> 1 Untied Gift Box releases leaping 3D Pulsating Aurora Heart
  uniform float uRibbonUntie;  // 0 -> 1 Champagne-gold ribbons & bow loosen and uncoil outward!
  uniform float uGiftHover;    // 0 -> 1 gentle warm shimmer when hovering the Giant Gift Box
  uniform float uMorphDir;     // 1.0 forward, -1.0 returning to Tree
  uniform float uBass;
  uniform float uMid;
  uniform float uTreble;
  uniform float uBeatPulse;
  uniform float uPixelRatio;

  attribute vec3 aTreePos;
  attribute vec3 aGiftPos;
  attribute vec3 aHeartPos;
  attribute vec3 aHeartNormal;
  attribute vec3 aTreeColor;
  attribute vec3 aGiftColor;
  attribute vec3 aHeartColor;
  attribute float aSize;
  attribute float aPhase;
  attribute float aTierNorm;      // 0 bottom -> 1 crown
  attribute float aBranchOut;     // 0 trunk -> 1 outer branch tip
  attribute float aGiftPart;      // 0 = box base walls, 1 = overhanging lid, 2 = satin ribbons + 4-loop bow!
  attribute float aKind;          // 0 spruce needle, 1 champagne garland, 2 aurora wisp, 3 inner ember

  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;
  varying float vBokeh;

  mat2 rot2D(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float isGarland = step(0.5, aKind) * step(aKind, 1.5);
    float isWisp    = step(1.5, aKind) * step(aKind, 2.5);
    float isLid     = step(0.5, aGiftPart) * step(aGiftPart, 1.5);
    float isRibbon  = step(1.5, aGiftPart);

    // Shared exact lub-dub heartbeat clock (drives BOTH the trapped heart thumping inside the gift box AND the freed beating heart!)
    float hbPhase = fract(uTime * 0.82);
    float dLub = (hbPhase - 0.12) * 14.0;
    float dDub = (hbPhase - 0.28) * 16.0;
    float lub = exp(-(dLub * dLub));
    float dub = exp(-(dDub * dDub)) * 0.64;
    float beatWave = lub + dub;

    // =========================================================================
    // 1. SERENE IN-PLACE RISING LIGHT ILLUMINATION (Tree Mode)
    // =========================================================================
    float riseFront = smoothstep(0.02, 0.68, uGrowTime);
    float tierLight = smoothstep(aTierNorm * 0.76, aTierNorm * 0.76 + 0.24, riseFront);
    float calmEase = tierLight * tierLight * (3.0 - 2.0 * tierLight);

    vec3 grownTreePos = aTreePos;
    grownTreePos.xz *= mix(0.88, 1.0, calmEase);
    grownTreePos.y -= (1.0 - calmEase) * 0.18;

    float growthAlpha = calmEase;
    float bloomFlash = sin(calmEase * 3.14159265) * 0.35;

    if (isGarland > 0.5) {
      float cascadeFront = smoothstep(0.62, 0.96, uGrowTime);
      float invTier = 1.0 - aTierNorm;
      float gLocal = smoothstep(invTier * 0.74, invTier * 0.74 + 0.26, cascadeFront);
      growthAlpha = gLocal;
      bloomFlash = sin(gLocal * 3.14159265) * 0.45;
    }

    float treeBreath = 1.0 + uBass * 0.032 + 0.008 * sin(uTime * 1.5 + aTreePos.y * 0.6);
    grownTreePos.xz *= treeBreath;
    if (isWisp > 0.5) {
      float flowAngle = uTime * 0.20 + aPhase * 0.25;
      grownTreePos.xz = rot2D(flowAngle) * grownTreePos.xz;
      grownTreePos.y += sin(uTime * 1.3 + aPhase) * 0.12;
    } else {
      grownTreePos.x += sin(uTime * 0.75 + aPhase) * 0.016;
      grownTreePos.z += cos(uTime * 0.72 + aPhase) * 0.016;
    }

    // =========================================================================
    // 2. MONUMENTAL 3D GIANT GIFT BOX — WITH LIVING HEARTBEAT THUMPING THE LID FROM INSIDE!
    // =========================================================================
    vec3 animatedGiftPos = aGiftPos;
    float boxAlive = smoothstep(0.70, 1.0, uGiftMorph) * (1.0 - smoothstep(0.0, 0.45, uHeartMorph));

    // When closed, the hidden beating heart THUMPS upward against the lid & top bow ONLY!
    // Vertical ribbons along the 4 lower box walls stay firmly anchored to the box bottom (zero floating ribbons!).
    float thump = beatWave * boxAlive * (1.0 - uRibbonUntie * 0.85);
    float upperWallFactor = smoothstep(1.2, 4.1, aGiftPos.y);
    animatedGiftPos.xz *= (1.0 + thump * 0.045 * upperWallFactor + uGiftHover * 0.024);

    // Only particles on the overhanging lid, top-lid ribbon, and bow (y >= 3.86) bump upward with the lid!
    float onLidOrBow = max(isLid, isRibbon * smoothstep(3.82, 3.98, aGiftPos.y));
    if (onLidOrBow > 0.01) {
      float lidThump = thump * onLidOrBow;
      animatedGiftPos.y += lidThump * 0.32;
      vec3 lidRel = animatedGiftPos - vec3(0.0, 4.35, 0.0);
      float wobble = lidThump * 0.060 * sin(uTime * 2.1);
      lidRel.xy = rot2D(wobble) * lidRel.xy;
      lidRel.yz = rot2D(lidThump * 0.042) * lidRel.yz;
      animatedGiftPos = vec3(0.0, 4.35, 0.0) + lidRel;
    }

    // UNWRAPPING BEAT: Champagne-gold ribbons & bow loosen, untie, and uncoil gracefully outward (NO clunky tilted lid!)
    float ribbonFade = 1.0;
    if (uRibbonUntie > 0.001) {
      float ru = uRibbonUntie * uRibbonUntie * (3.0 - 2.0 * uRibbonUntie);
      if (isRibbon > 0.5) {
        // Ribbons & 4-loop bow loosen radially, uncoil in a silky counter-rotating spiral, and float gracefully free!
        vec3 ribCenter = vec3(0.0, 3.8, 0.0);
        vec3 relR = animatedGiftPos - ribCenter;
        float heightBias = clamp((animatedGiftPos.y - 0.7) / 4.8, 0.0, 1.0);
        relR.xz = rot2D(ru * (1.85 + heightBias * 1.15)) * relR.xz;
        relR.xz *= (1.0 + ru * (0.48 + heightBias * 0.55));
        relR.y += ru * (0.55 + heightBias * 1.65) + sin(ru * 3.14159 + aPhase) * 0.25;
        animatedGiftPos = ribCenter + relR;
        ribbonFade = 1.0 - smoothstep(0.55, 1.0, ru) * 0.45;
      } else if (isLid > 0.5) {
        // Lid parts softly upward & slightly outward as the tied ribbon loosens (clean weightless release!)
        animatedGiftPos.y += ru * 0.95;
        animatedGiftPos.xz *= (1.0 + ru * 0.14);
        ribbonFade = 1.0 - smoothstep(0.60, 1.0, ru) * 0.30;
      }
    }

    // =========================================================================
    // 3. SCULPTED 3D PULSATING AURORA HEART (Leaps buoyantly out of the untied gift box!)
    // =========================================================================
    vec3 heartCenter = vec3(0.0, 5.20, 0.0);
    vec3 heartOffset = aHeartPos - heartCenter;
    float heartbeat = 1.0 + beatWave * 0.072 + uBass * 0.062 + uBeatPulse * 0.038;
    vec3 animatedHeartPos = heartCenter + heartOffset * heartbeat;
    animatedHeartPos.y += sin(uTime * 1.0) * 0.08;

    // =========================================================================
    // 4. LAYERED 3-STAGE SILK CHOREOGRAPHY (Rhythmic, Alive, ZERO Monotony & ZERO Stutter!)
    // =========================================================================
    // Distinct part-based timing: ribbons lead first into golden satin streams, walls weave cleanly, lid crowns!
    float giftPartDelay = (isRibbon > 0.5) ? 0.0 : ((isLid > 0.5) ? 0.14 : (aTierNorm * 0.20));
    float giftWaveDelay = (uMorphDir > 0.0) ? (giftPartDelay + fract(aPhase * 0.37) * 0.05) : ((1.0 - aTierNorm) * 0.20);
    float localGift = clamp(uGiftMorph * 1.28 - giftWaveDelay, 0.0, 1.0);
    float gEase = localGift * localGift * (3.0 - 2.0 * localGift);

    // Heart leap timing: inner box core leaps upward first, then ribbons/walls swirl smoothly to complete the heart!
    float heartDelay = (uMorphDir > 0.0)
      ? ((isRibbon > 0.5 ? 0.16 : aTierNorm * 0.18) + fract(aPhase * 0.41) * 0.06)
      : ((1.0 - aTierNorm) * 0.22 + fract(aPhase * 0.41) * 0.06);
    float localHeart = clamp(uHeartMorph * 1.28 - heartDelay, 0.0, 1.0);
    float hEase = localHeart * localHeart * (3.0 - 2.0 * localHeart);

    vec3 basePos = mix(grownTreePos, animatedGiftPos, gEase);
    vec3 pos = mix(basePos, animatedHeartPos, hEase);

    // 4a. Silky layered ribbon-weave swirl during Tree -> Gift Box (with slight vertical grace)
    float midGift = sin(gEase * 3.14159265);
    if (midGift > 0.002 && uHeartMorph < 0.01) {
      vec3 pivot = vec3(0.0, 4.2, 0.0);
      vec3 rel = pos - pivot;
      float swirlDir = (isRibbon > 0.5) ? -1.15 : 0.72;
      rel.xz = rot2D(midGift * swirlDir * uMorphDir) * rel.xz;
      rel.y += midGift * (isRibbon > 0.5 ? 0.55 : 0.18);
      pos = pivot + rel;
    }

    // 4b. BUOYANT HEART LEAP ARC out of the untied gift box ("跳动的心跳出来了"!)
    float midHeart = sin(hEase * 3.14159265);
    if (midHeart > 0.002) {
      vec3 pivot = vec3(0.0, 4.6, 0.0);
      vec3 rel = pos - pivot;
      if (uMorphDir > 0.0) {
        // Joyful buoyant upward spring leap out of the opened gift box!
        rel.y += midHeart * 1.65;
        rel.xz = rot2D(midHeart * 0.65) * rel.xz;
        // Subtle joyful pulse expansion at apex of the leap
        rel *= (1.0 + midHeart * 0.08);
      } else {
        // Serene laminar swirl returning to the Christmas Tree
        rel.xz = rot2D(-midHeart * 0.80) * rel.xz;
      }
      pos = pivot + rel;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.5, -mvPos.z);
    float coc = clamp(abs(dist - 14.5) / 10.5, 0.0, 1.0);
    vBokeh = coc * 0.52;

    float twinkleSpeed = mix(2.0, 4.0, isGarland) + fract(aPhase) * 2.2;
    float twinkle = mix(0.78, 0.58, isGarland) + mix(0.22, 0.42, isGarland) * sin(uTime * twinkleSpeed + aPhase * 6.283);
    float trebleSpark = 1.0 + uTreble * 0.28 * isGarland;

    // Fast 60 FPS Fresnel shading (only evaluated when Heart morph is active!)
    float heartFresnel = 0.25;
    if (uHeartMorph > 0.01) {
      vec3 viewNormal = normalize(normalMatrix * aHeartNormal);
      vec3 viewDir = normalize(-mvPos.xyz);
      float invN = 1.0 - clamp(abs(dot(viewNormal, viewDir)), 0.0, 1.0);
      heartFresnel = invN * sqrt(max(invN, 0.0001));
    }
    float heartShading = mix(0.92, 1.90, heartFresnel);

    // Lean fragment footprint during mid-morph keeps frame rate buttery smooth 60 FPS!
    float midAny = max(midGift, midHeart);
    float basePx = aSize * uPixelRatio * (45.0 / dist) * (0.5 + 0.5 * growthAlpha) * trebleSpark;
    float giftSizeBoost = 1.0 + gEase * (1.0 - hEase) * 0.12;
    gl_PointSize = clamp(basePx * giftSizeBoost * (1.0 + vBokeh * 0.42 + bloomFlash * 0.14 - midAny * 0.14), 1.35, 11.5);

    // Warm golden-rose glow leaks out of the lid seam on every internal heartbeat thump!
    float seamLeak = thump * smoothstep(3.3, 4.2, aGiftPos.y) * smoothstep(4.9, 4.1, aGiftPos.y);
    vec3 treeCol = aTreeColor * (1.14 + uMid * 0.22 + bloomFlash * 0.32) * twinkle;
    vec3 giftCol = (aGiftColor * (1.16 + uMid * 0.20 + uGiftHover * 0.22 + thump * 0.28)
                 + vec3(1.0, 0.72, 0.85) * seamLeak * 0.65) * twinkle;
    vec3 heartCol = aHeartColor * heartShading * (1.16 + uMid * 0.25 + beatWave * 0.20) * twinkle;

    vec3 col = mix(mix(treeCol, giftCol, gEase), heartCol, hEase);
    float transitSoften = 1.0 - midAny * 0.16;
    vColor = col * transitSoften;
    vKind = aKind;

    float treeAlpha = (aKind < 0.5) ? 0.38 : (aKind < 1.5 ? 0.68 : (aKind < 2.5 ? 0.32 : 0.24));
    float giftAlpha = mix(0.46, 0.64, max(isLid, isRibbon)) * ribbonFade;
    float heartAlpha = mix(0.38, 0.72, heartFresnel);
    float targetAlpha = mix(mix(treeAlpha, giftAlpha, gEase), heartAlpha, hEase);

    vAlpha = growthAlpha * targetAlpha * (0.80 + 0.20 * twinkle) * (1.0 - vBokeh * 0.20) * transitSoften;
  }
`,d1=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;
  varying float vBokeh;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float pinpoint = exp(-d * d * 42.0);
    float softDisc = smoothstep(0.5, 0.18, d) * 0.55;
    float halo = smoothstep(0.5, 0.0, d) * 0.22;

    float shape = mix(pinpoint * 0.85 + halo, softDisc * 0.72 + pinpoint * 0.25, vBokeh);

    float isFairy = step(0.5, vKind) * step(vKind, 1.5);
    vec3 finalCol = vColor * (0.88 + isFairy * 0.28) + vColor * pinpoint * 0.22;

    gl_FragColor = vec4(min(finalCol, vec3(2.3)), clamp(shape * vAlpha, 0.0, 1.0));
  }
`,f1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,p1=`
  uniform float uTime;
  uniform float uHeartAlpha;
  uniform float uBass;
  varying vec2 vUv;

  void main() {
    if (uHeartAlpha <= 0.003) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = (r > 0.0001) ? atan(p.y, p.x) : 0.0;

    // Exact 1:1 sync with the 3D Heart's lub-dub rhythm (uTime * 0.82)!
    float hbPhase = fract(uTime * 0.82);
    float dLub = (hbPhase - 0.12) * 14.0;
    float dDub = (hbPhase - 0.28) * 16.0;
    float beatGlow = exp(-(dLub * dLub)) + exp(-(dDub * dDub)) * 0.55;

    // Delicate organic wave undulation + subtle uneven azimuth shimmer (couture refinement!)
    float organicWave = 0.012 * sin(ang * 3.0 + uTime * 1.3) + 0.008 * cos(ang * 5.0 - uTime * 1.0);
    float azShimmer = 0.58 + 0.42 * sin(ang * 2.0 - uTime * 0.9 + r * 5.0);

    // ULTRA-FINE, WHISPER-DELICATE SILK WATER RIPPLES (3x thinner & subtler than before!)
    // Wave 0: primary lub ripple expanding 0.04 -> 0.56
    float age0 = fract(hbPhase - 0.12);
    float r0 = 0.04 + pow(max(age0, 0.0001), 0.78) * 0.52 + organicWave * age0;
    float d0 = abs(r - r0);
    float w0Sharp = exp(-(d0 * 78.0) * (d0 * 78.0)) * 0.62;
    float w0Mist  = exp(-(d0 * 24.0) * (d0 * 24.0)) * 0.16;
    float fade0 = smoothstep(0.0, 0.08, age0) * (1.0 - smoothstep(0.55, 1.0, age0));
    float wave0 = (w0Sharp + w0Mist) * fade0 * azShimmer;

    // Wave 1: previous beat continuing softly outward 0.54 -> 0.95
    float age1 = age0 + 1.0;
    float r1 = 0.54 + (age1 - 1.0) * 0.41 + organicWave * 1.2;
    float d1 = abs(r - r1);
    float w1Sharp = exp(-(d1 * 64.0) * (d1 * 64.0)) * 0.36;
    float w1Mist  = exp(-(d1 * 20.0) * (d1 * 20.0)) * 0.10;
    float fade1 = 1.0 - smoothstep(1.05, 1.98, age1);
    float wave1 = (w1Sharp + w1Mist) * fade1 * (0.62 + 0.38 * cos(ang * 3.0 + uTime * 0.7));

    // Wave 2: whisper-thin dub echo ripple trailing gently behind Wave 0
    float ageDub = fract(hbPhase - 0.28);
    float rDub = 0.03 + pow(max(ageDub, 0.0001), 0.80) * 0.42 - organicWave * 0.7 * ageDub;
    float d2 = abs(r - rDub);
    float wDub = exp(-(d2 * 92.0) * (d2 * 92.0)) * 0.34 * smoothstep(0.0, 0.08, ageDub) * (1.0 - smoothstep(0.45, 0.95, ageDub));

    // Restrained, whisper-soft reflection glow directly under the floating heart
    float underPool = exp(-(r * r) * 18.0) * (0.14 + beatGlow * 0.20 + uBass * 0.08);

    vec3 cCoreGold = vec3(1.00, 0.88, 0.82);
    vec3 cRose     = vec3(0.96, 0.48, 0.78);
    vec3 cLavender = vec3(0.76, 0.56, 0.99);
    vec3 cCyan     = vec3(0.36, 0.92, 0.90);

    vec3 radTint = mix(cRose, cLavender, smoothstep(0.18, 0.58, r));
    radTint = mix(radTint, cCyan, smoothstep(0.55, 0.92, r));

    vec3 col = mix(cRose, cCoreGold, 0.48) * underPool;
    col += mix(radTint, cCoreGold, 0.30 * (1.0 - r)) * (wave0 * 0.92 + wDub * 0.72);
    col += radTint * wave1 * 0.78;

    float outerFade = smoothstep(1.0, 0.72, r);
    vec3 finalRgb = col / (1.0 + col * 0.55);
    float alpha = clamp((underPool * 0.65 + wave0 + wave1 + wDub) * outerFade * uHeartAlpha, 0.0, 0.54);
    gl_FragColor = vec4(finalRgb, alpha);
  }
`,m1=`
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,g1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uHover;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewDir);
    float ndotv = clamp(abs(dot(n, v)), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.2);

    vec3 lightDir = normalize(vec3(0.4, 0.8, 0.6));
    float spec = pow(max(dot(reflect(-lightDir, n), v), 0.0001), 28.0);
    float tipDist = clamp(length(vLocalPos) * 1.4, 0.0, 1.0);

    vec3 champagneGold = vec3(0.95, 0.80, 0.52);
    vec3 diamondIce = vec3(0.86, 0.94, 1.0);
    vec3 warmCore = vec3(1.0, 0.92, 0.76);

    vec3 baseCol = mix(warmCore, champagneGold, tipDist * 0.75);
    baseCol = mix(baseCol, diamondIce, fresnel * 0.65);

    float pulse = 0.92 + 0.08 * sin(uTime * 2.8);
    vec3 col = baseCol * (0.72 + 0.22 * ndotv) + vec3(1.0, 0.96, 0.88) * (spec * 0.55 + fresnel * 0.35);
    col *= pulse * (1.0 + uHover * 0.22);

    gl_FragColor = vec4(min(col, vec3(1.35)), clamp(uOpacity, 0.0, 1.0));
  }
`,v1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,_1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uTreble;
  uniform float uHover;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p);

    float core = exp(-r * r * 145.0) * 0.72;
    float anamorphicH = exp(-abs(p.y) * 95.0) * exp(-abs(p.x) * 3.8) * 0.65;
    float needleV = exp(-abs(p.x) * 110.0) * exp(-abs(p.y) * 7.5) * 0.48;
    vec2 dp = mat2(0.707, -0.707, 0.707, 0.707) * p;
    float diag = (exp(-abs(dp.y) * 130.0) * exp(-abs(dp.x) * 14.0) +
                  exp(-abs(dp.x) * 130.0) * exp(-abs(dp.y) * 14.0)) * 0.22;

    float shimmer = 0.9 + 0.1 * sin(uTime * 3.2) + uTreble * 0.14 + uHover * 0.2;

    vec3 colCore = vec3(1.0, 0.94, 0.80);
    vec3 colStreak = mix(vec3(0.45, 0.92, 0.88), vec3(0.96, 0.76, 0.52), smoothstep(0.42, 0.04, abs(p.x)));

    vec3 col = colCore * (core + needleV + diag) + colStreak * anamorphicH;
    float alpha = clamp((core + anamorphicH + needleV + diag) * shimmer, 0.0, 0.88) * uOpacity;

    gl_FragColor = vec4(min(col * shimmer * 0.85, vec3(1.5)), alpha);
  }
`,x1=`
  uniform float uPixelRatio;
  attribute float aTrailFrac;
  attribute float aSize;
  varying float vFrac;
  void main() {
    vFrac = aTrailFrac;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(1.5, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (56.0 / dist), 1.5, 18.0);
  }
`,y1=`
  uniform vec3 uHeadColor;
  uniform vec3 uTailColor;
  uniform float uOpacity;
  varying float vFrac;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = exp(-d * d * 26.0);
    float fade = pow(max(vFrac, 0.0001), 1.7);
    vec3 col = mix(uTailColor, uHeadColor, vFrac);
    gl_FragColor = vec4(min(col * (0.9 + core * 0.8), vec3(1.8)), core * fade * uOpacity);
  }
`;function M1(){const r=[],t=(o,a,l)=>{r.push(o.x,o.y,o.z,a.x,a.y,a.z,l.x,l.y,l.z)},e=(o,a,l)=>{const c=o.clone().normalize().multiplyScalar(a),h=Math.abs(o.y)>.9?new E(1,0,0):new E(0,1,0),u=new E().crossVectors(o,h).normalize().multiplyScalar(l),d=new E().crossVectors(o,u).normalize().multiplyScalar(l),f=u.clone(),v=d.clone(),g=u.clone().negate(),m=d.clone().negate();t(f,v,c),t(v,g,c),t(g,m,c),t(m,f,c)};e(new E(0,1,0),.58,.055),e(new E(0,-1,0),.44,.052),e(new E(1,0,0),.42,.048),e(new E(-1,0,0),.42,.048),e(new E(0,0,1),.24,.045),e(new E(0,0,-1),.24,.045);const i=.27,n=.032;e(new E(1,1,0),i,n),e(new E(-1,1,0),i,n),e(new E(1,-1,0),i,n),e(new E(-1,-1,0),i,n);const s=new Jt;return s.setAttribute("position",new Ot(r,3)),s.computeVertexNormals(),s}function b1(r,t){const e=new Q("#8c2464"),i=new Q("#f472b6"),n=new Q("#b86bff"),s=new Q("#42d9cf"),o=new Q("#ffe8ad"),a=new Q("#f7bc62"),l=new Q("#fff5fb"),c=.72,h=2.25,u=3.45,d=2.44,f=3.92,v=.76,g=.34,m=Math.random();if(m<.52){if(Math.random()<.24){const _=Math.floor(Math.random()*8),S=Math.random()*2-1,T=(Math.random()-.5)*.06;if(_<4){const w=_%2===0?-1:1,A=_<2?-1:1;r.set(w*h+T,c+Math.random()*u,A*h+T)}else{const w=_-4;w<2?r.set(S*h,c+T,(w===0?-1:1)*h+T):r.set((w===2?-1:1)*h+T,c+T,S*h)}t.copy(i).lerp(l,.35+Math.random()*.3)}else{const _=Math.floor(Math.random()*4),S=(Math.random()*2-1)*h,T=Math.random()*u,w=(Math.random()-.5)*.08;if(_===0?r.set(S,c+T,h+w):_===1?r.set(S,c+T,-h+w):_===2?r.set(h+w,c+T,S):r.set(-h+w,c+T,S),Math.abs(S)<g)return t.copy(o).lerp(a,Math.abs(S)/g*.55),2;{const M=T/u;t.copy(e).lerp(n,M*.55),Math.random()<.18&&t.lerp(s,.42)}}return 0}if(m<.64){const y=Math.floor(Math.random()*4),_=(Math.random()*2-1)*g,S=Math.random()*u,T=.045;return y===0?r.set(_,c+S,h+T):y===1?r.set(_,c+S,-h-T):y===2?r.set(h+T,c+S,_):r.set(-h-T,c+S,_),t.copy(o).lerp(a,Math.random()*.45),2}if(m<.84){if(Math.random()<.48){const _=(Math.random()*2-1)*d,S=(Math.random()*2-1)*d;if(r.set(_,f+v+(Math.random()-.5)*.06,S),Math.abs(_)<g||Math.abs(S)<g)return t.copy(o).lerp(a,.35),2;t.copy(i).lerp(n,.45)}else{const _=Math.floor(Math.random()*4),S=(Math.random()*2-1)*d,T=Math.random()*v;_===0?r.set(S,f+T,d):_===1?r.set(S,f+T,-d):_===2?r.set(d,f+T,S):r.set(-d,f+T,S);const w=Math.abs(S)<g,A=T<.09||T>v-.09;if(w)return t.copy(o),2;A?t.copy(l).lerp(i,.45):t.copy(i).lerp(e,.45)}return 1}const p=f+v+.08,x=Math.random();if(x<.76){const _=Math.floor(Math.random()*4)*(Math.PI*.5)+Math.PI*.25,S=Math.random()*Math.PI*2,T=1.48,w=1.05,A=Math.abs(Math.sin(S*.5))*T,M=Math.sin(S)*.5+.5,b=p+Math.pow(M,.72)*w*Math.sin(S*.5),R=(Math.random()-.5)*.34,U=_+Math.PI*.5;r.set(Math.cos(_)*A+Math.cos(U)*R,Math.max(p,b+(Math.random()-.5)*.08),Math.sin(_)*A+Math.sin(U)*R),t.copy(o).lerp(l,Math.random()*.28)}else if(x<.9){const y=Math.random()<.5?1:-1,_=Math.random(),S=y>0?.65:Math.PI-.65,T=.25+_*1.95,w=S+Math.PI*.5,A=(Math.random()-.5)*.26;r.set(Math.cos(S)*T+Math.cos(w)*A,p+.05+Math.sin(_*Math.PI)*.16,Math.sin(S)*T+Math.sin(w)*A),t.copy(a).lerp(o,.55)}else{const y=Math.random()*Math.PI*2,_=Math.acos(2*Math.random()-1),S=.16+Math.random()*.26;r.set(Math.sin(_)*Math.cos(y)*S,p+.22+Math.cos(_)*S*.75,Math.sin(_)*Math.sin(y)*S),t.copy(o).lerp(a,.35)}return 2}function S1(r,t){const e=Math.random(),i=Math.random(),n=2*Math.PI*e,s=Math.acos(2*i-1),o=Math.sin(s)*Math.cos(n),a=Math.cos(s),l=Math.sin(s)*Math.sin(n);let c=0,h=1.65;for(let M=0;M<9;M++){const b=.5*(c+h),R=o*b,U=a*b,I=l*b,V=R*R+2.25*I*I+U*U-1,k=U*U*U;V*V*V-R*R*k-.1125*I*I*k<0?c=b:h=b}const u=.5*(c+h),d=o*u,f=a*u,v=l*u,g=d*d+2.25*v*v+f*f-1,m=g*g,p=f*f,x=p*f,y=6*m*d-2*d*x,_=6*m*f-3*d*d*p-.3375*v*v*p,S=13.5*m*v-.225*v*x;t.set(y,_,S),t.lengthSq()<1e-6?t.set(o,a,l):t.normalize();const T=Math.random()<.82?1:0,w=T>.5?.975+Math.random()*.045:.48+Math.random()*.48,A=3.3;return r.set(d*w*A,f*w*A+5.15,v*w*A),T}class w1{group=new ne;northStarHitTarget;giftBoxHitTarget;heartHitTarget;seedHitTarget;particleMaterial;floorRippleMesh;floorRippleMat;starGroup=new ne;starSculptureMat;starFlareMaterial;starSculptureMesh;seedGroup=new ne;growthComets=[];constructor(t){const i=new Float32Array(114e3),n=new Float32Array(38e3*3),s=new Float32Array(38e3*3),o=new Float32Array(38e3*3),a=new Float32Array(38e3*3),l=new Float32Array(38e3*3),c=new Float32Array(38e3*3),h=new Float32Array(38e3*3),u=new Float32Array(38e3),d=new Float32Array(38e3),f=new Float32Array(38e3),v=new Float32Array(38e3),g=new Float32Array(38e3),m=new Float32Array(38e3),p=new Q("#136f7e"),x=new Q("#5ef2df"),y=new Q("#66b5ff"),_=new Q("#c588ff"),S=new Q("#f772b6"),T=new Q("#fde2f3"),w=new Q("#ffe9b5"),A=new Q("#fac475"),M=new Q("#c84498"),b=new Q,R=new E,U=new Q,I=new E,V=new E,k=9.05,O=3.45,G=12,B=[];for(let Y=0;Y<G;Y++){const K=Y/(G-1),mt=.65+K*(k-.55),ot=Math.max(5,Math.round(17-K*11)),bt=O*Math.pow(1-K*.91,.94);for(let wt=0;wt<ot;wt++){const St=wt/ot*Math.PI*2+Y*.78+(Math.random()-.5)*.24,Qt=bt*(.86+Math.random()*.28),qt=(.34+Math.random()*.18)*(1-K*.55);B.push({tierY:mt,tierNorm:K,angle:St,length:Qt,droop:qt})}}for(let Y=0;Y<38e3;Y++){const K=Y*3,mt=Math.random();let ot=0,bt=.5,wt=0,St=0,Qt=0,qt=0;if(mt<.65){qt=0;const me=Math.floor(Math.pow(Math.random(),.85)*B.length),Et=B[Math.min(B.length-1,me)],Pt=Math.pow(Math.random(),.72);bt=Pt;const _t=Et.length*Pt,Kt=-Et.droop*(Pt*Pt)+.14*Math.pow(Pt,4),Tt=(.38*(1-Pt*.65)+.06)*(1-Et.tierNorm*.45),D=Et.angle+Math.PI*.5,C=(Math.random()-.5)*2*Tt,H=(Math.random()-.42)*.28*(1-Pt*.5);wt=Math.cos(Et.angle)*_t+Math.cos(D)*C,Qt=Math.sin(Et.angle)*_t+Math.sin(D)*C,St=Et.tierY+Kt+H,ot=Yt.clamp((St-.4)/k,0,1),u[Y]=.65+Math.random()*.95;const tt=Yt.clamp(ot+(Math.random()-.5)*.15,0,1);tt<.36?b.copy(x).lerp(y,tt/.36):tt<.7?b.copy(y).lerp(_,(tt-.36)/.34):b.copy(_).lerp(S,(tt-.7)/.3),b.lerp(p,(1-Pt)*.34),Pt>.84&&Math.random()<.22&&b.lerp(T,.38)}else if(mt<.8){qt=1;const me=Math.floor(Math.random()*2),Et=Math.pow(Math.random(),.78),_t=Et*Math.PI*2*5.5+me*Math.PI,Kt=O*Math.pow(1-Et*.94,.92)+.08,D=-.22*(1-Math.abs(Math.sin(_t*3.5)))*(1-Et*.65),C=(Math.random()-.5)*.09;wt=Math.cos(_t)*(Kt+C),Qt=Math.sin(_t)*(Kt+C),St=.62+Et*(k-.55)+D+(Math.random()-.5)*.06,ot=Yt.clamp((St-.4)/k,0,1),bt=1;const H=Math.random()<.22;u[Y]=H?1.55+Math.random()*.95:.55+Math.random()*.65,b.copy(H?w:A)}else if(mt<.91){qt=2;const me=Math.random()<.5?0:Math.PI,Et=Math.random(),Pt=Et*Math.PI*2*3.2+me+(Math.random()-.5)*.38,_t=O*Math.pow(1-Et*.9,.92)+.32+Math.random()*.48;wt=Math.cos(Pt)*_t,Qt=Math.sin(Pt)*_t,St=.45+Et*(k+.15)+(Math.random()-.5)*.25,ot=Yt.clamp(Et,0,1),bt=.95,u[Y]=.48+Math.random()*.95,Et<.45?b.copy(x).lerp(_,Et/.45):b.copy(_).lerp(S,(Et-.45)/.55)}else{qt=3;const me=Math.random(),Pt=O*(1-me)*.38*Math.sqrt(Math.random()),_t=Math.random()*Math.PI*2;wt=Math.cos(_t)*Pt,Qt=Math.sin(_t)*Pt,St=.3+me*(k-.4),ot=me,bt=.25,u[Y]=.7+Math.random()*.9,b.copy(p).lerp(A,Math.random()*.35)}i[K]=wt,i[K+1]=St,i[K+2]=Qt,n[K]=wt,n[K+1]=St,n[K+2]=Qt,l[K]=b.r,l[K+1]=b.g,l[K+2]=b.b;const kt=b1(R,U);s[K]=R.x,s[K+1]=R.y,s[K+2]=R.z,c[K]=U.r,c[K+1]=U.g,c[K+2]=U.b,g[Y]=kt,S1(I,V),o[K]=I.x,o[K+1]=I.y,o[K+2]=I.z,a[K]=V.x,a[K+1]=V.y,a[K+2]=V.z;const L=Yt.clamp((I.y-1.8)/6.8,0,1);qt===1?b.copy(w):Math.random()<.15?b.copy(x).lerp(_,.3):L<.38?b.copy(M).lerp(S,L/.38):L<.72?b.copy(S).lerp(_,(L-.38)/.34):b.copy(_).lerp(T,(L-.72)/.28),h[K]=b.r,h[K+1]=b.g,h[K+2]=b.b,d[Y]=Math.random()*6.283,f[Y]=ot,v[Y]=bt,m[Y]=qt}const J=new Jt;J.setAttribute("position",new At(i,3)),J.setAttribute("aTreePos",new At(n,3)),J.setAttribute("aGiftPos",new At(s,3)),J.setAttribute("aHeartPos",new At(o,3)),J.setAttribute("aHeartNormal",new At(a,3)),J.setAttribute("aTreeColor",new At(l,3)),J.setAttribute("aGiftColor",new At(c,3)),J.setAttribute("aHeartColor",new At(h,3)),J.setAttribute("aSize",new At(u,1)),J.setAttribute("aPhase",new At(d,1)),J.setAttribute("aTierNorm",new At(f,1)),J.setAttribute("aBranchOut",new At(v,1)),J.setAttribute("aGiftPart",new At(g,1)),J.setAttribute("aKind",new At(m,1)),this.particleMaterial=new zt({vertexShader:u1,fragmentShader:d1,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uGrowTime:{value:0},uGiftMorph:{value:0},uHeartMorph:{value:0},uRibbonUntie:{value:0},uGiftHover:{value:0},uMorphDir:{value:1},uBass:{value:0},uMid:{value:0},uTreble:{value:0},uBeatPulse:{value:0},uPixelRatio:{value:t}}});const st=new Zi(J,this.particleMaterial);st.frustumCulled=!1,this.group.add(st);const pt=new ei(26,26);pt.rotateX(-Math.PI/2),this.floorRippleMat=new zt({vertexShader:f1,fragmentShader:p1,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:le,uniforms:{uTime:{value:0},uHeartAlpha:{value:0},uBass:{value:0}}}),this.floorRippleMesh=new W(pt,this.floorRippleMat),this.floorRippleMesh.position.set(0,.16,0),this.floorRippleMesh.renderOrder=2,this.floorRippleMesh.visible=!1,this.group.add(this.floorRippleMesh),this.giftBoxHitTarget=new W(new ke(5.2,5.4,5.2),new ti({visible:!1})),this.giftBoxHitTarget.position.set(0,3.1,0),this.group.add(this.giftBoxHitTarget),this.heartHitTarget=new W(new ie(3.4,14,14),new ti({visible:!1})),this.heartHitTarget.position.set(0,5.15,0),this.group.add(this.heartHitTarget),this.createGrowthComet(t,0,"#fff7de","#5eead4"),this.starGroup.position.set(0,9.55,0);const Ct=M1();this.starSculptureMat=new zt({vertexShader:m1,fragmentShader:g1,transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uOpacity:{value:0},uHover:{value:0}}}),this.starSculptureMesh=new W(Ct,this.starSculptureMat),this.starGroup.add(this.starSculptureMesh),this.starFlareMaterial=new zt({vertexShader:v1,fragmentShader:_1,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uOpacity:{value:0},uTreble:{value:0},uHover:{value:0}}});const Gt=new W(new ei(3.2,1.8),this.starFlareMaterial);Gt.name="starFlare",this.starGroup.add(Gt),this.northStarHitTarget=new W(new ie(.85,16,16),new ti({visible:!1})),this.starGroup.add(this.northStarHitTarget),this.group.add(this.starGroup),this.seedHitTarget=new W(new ie(.1,8,8),new ti({visible:!1})),this.seedGroup.visible=!1,this.seedGroup.add(this.seedHitTarget),this.group.add(this.seedGroup)}createGrowthComet(t,e,i,n){const o=new Float32Array(270),a=new Float32Array(90),l=new Float32Array(90);for(let d=0;d<90;d++){const f=d/89;a[d]=f,l[d]=.65+f*f*2.8}const c=new Jt;c.setAttribute("position",new At(o,3)),c.setAttribute("aTrailFrac",new At(a,1)),c.setAttribute("aSize",new At(l,1));const h=new zt({vertexShader:x1,fragmentShader:y1,transparent:!0,depthWrite:!1,blending:le,uniforms:{uPixelRatio:{value:t},uHeadColor:{value:new Q(i)},uTailColor:{value:new Q(n)},uOpacity:{value:0}}}),u=new Zi(c,h);u.frustumCulled=!1,this.group.add(u),this.growthComets.push({points:u,material:h,angleOffset:e})}setMorphDirection(t){this.particleMaterial.uniforms.uMorphDir.value=t}setPixelRatio(t){this.particleMaterial.uniforms.uPixelRatio.value=t,this.growthComets.forEach(e=>{e.material.uniforms.uPixelRatio.value=t})}update(t,e,i,n,s,o,a,l,c,h){const u=this.particleMaterial.uniforms;u.uTime.value=t,u.uGrowTime.value=s,u.uGiftMorph.value=o,u.uHeartMorph.value=a,u.uRibbonUntie.value=l;const d=u.uGiftHover.value;u.uGiftHover.value=d+((h?1:0)-d)*.12,u.uBass.value=n.bass,u.uMid.value=n.mid,u.uTreble.value=n.treble,u.uBeatPulse.value=n.beatPulse;const f=a>.5?.11:o>.5?.085:.064;this.group.rotation.y+=e*f;const v=Yt.smoothstep(a,.35,.92);this.floorRippleMesh.visible=v>.004,this.floorRippleMesh.visible&&(this.floorRippleMat.uniforms.uTime.value=t,this.floorRippleMat.uniforms.uHeartAlpha.value=v,this.floorRippleMat.uniforms.uBass.value=n.bass);const g=Yt.smoothstep(s,.02,.66),m=Yt.smoothstep(s,.01,.08),p=1-Yt.smoothstep(s,.6,.72),x=m*p*.85;for(const w of this.growthComets){if(w.material.uniforms.uOpacity.value=x,x<=.005)continue;const A=w.points.geometry.getAttribute("position"),M=.24,b=A.count;for(let R=0;R<b;R++){const U=R/(b-1),I=Math.max(0,g-(1-U)*M),V=.45+I*9.1,k=3.65*Math.pow(1-I*.96,.9)*(.25+.75*Math.min(1,I*5)),O=I*Math.PI*2*3.8+w.angleOffset,G=(1-U)*.14;A.setXYZ(R,Math.cos(O)*k+Math.sin(R*1.7+t*10)*G,V+Math.cos(R*1.3)*G*.5,Math.sin(O)*k+Math.cos(R*1.9+t*10)*G)}A.needsUpdate=!0}const y=Math.max(o,a),_=Yt.smoothstep(s,.61,.7),S=1-Yt.smoothstep(y,0,.38),T=_*S;if(this.starGroup.visible=T>.01,this.starGroup.visible){this.starSculptureMesh.rotation.y=t*.65;const w=this.starSculptureMat.uniforms.uHover.value,A=w+((c?1:0)-w)*.12;this.starSculptureMat.uniforms.uHover.value=A,this.starSculptureMat.uniforms.uTime.value=t,this.starSculptureMat.uniforms.uOpacity.value=T;const b=(.65+.35*Yt.smoothstep(s,.61,.74))*(1+A*.22)*(.98+.03*Math.sin(t*2.5));this.starGroup.scale.setScalar(b),this.starFlareMaterial.uniforms.uTime.value=t,this.starFlareMaterial.uniforms.uOpacity.value=T*.82,this.starFlareMaterial.uniforms.uTreble.value=n.treble,this.starFlareMaterial.uniforms.uHover.value=A;const R=this.starGroup.getObjectByName("starFlare");R&&R.lookAt(i.position)}}}const T1=`
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,E1=`
  uniform float uTime;
  uniform float uVisited;
  uniform float uHover;
  uniform float uOpacity;
  uniform float uPhase;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

    // Ultra-crisp lead-crystal Fresnel profile: glassy clear center, luminous prismatic edge!
    float fresnelSharp = pow(max(1.0 - ndotv, 0.0001), 3.2);
    float fresnelSoft  = pow(max(1.0 - ndotv, 0.0001), 1.65);

    // Prismatic chromatic dispersion along the curved glass rim (subtle sapphire -> aqua -> pearl -> rose)
    float dispPhase = vLocalPos.y * 9.0 + vLocalPos.x * 5.0 + uTime * 1.15 + uPhase;
    vec3 prismA = vec3(0.46, 0.96, 0.94); // arctic diamond aqua
    vec3 prismB = vec3(0.98, 0.62, 0.88); // sakura rose-quartz fire
    vec3 prismC = vec3(0.84, 0.88, 1.00); // pure optical ice-white
    vec3 unvisitedRim = mix(mix(prismA, prismB, 0.5 + 0.5 * sin(dispPhase)), prismC, fresnelSharp * 0.55);

    vec3 visitedRim = mix(vec3(1.0, 0.88, 0.58), vec3(1.0, 0.96, 0.84), 0.5 + 0.5 * sin(dispPhase));
    vec3 rimCol = mix(unvisitedRim, visitedRim, uVisited);

    // Twin optical studio key-light reflections on curved blown glass
    vec3 L1 = normalize(vec3(0.55, 0.72, 0.65));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0001), 96.0);

    vec3 L2 = normalize(vec3(-0.62, -0.35, 0.70));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 0.0001), 42.0) * 0.45;

    // Subtle internal caustic band across lower crystal bowl (100% NaN-safe!)
    float cDy = (vLocalPos.y + 0.09) * 14.0;
    float caustic = exp(-(cDy * cDy)) * fresnelSoft * 0.35;

    float pulse = 0.88 + 0.12 * sin(uTime * 2.1 + uPhase);
    vec3 col = rimCol * (fresnelSharp * 1.08 + fresnelSoft * 0.20 + caustic) * pulse
             + vec3(1.0, 0.98, 0.96) * (spec1 * 1.25 + spec2 * 0.55);
    col *= (1.0 + uHover * 0.38);

    float alpha = (fresnelSharp * 0.78 + fresnelSoft * 0.14 + spec1 * 0.85 + spec2 * 0.35 + caustic * 0.4) * (1.0 + uHover * 0.25) * uOpacity;
    gl_FragColor = vec4(min(col, vec3(1.55)), clamp(alpha, 0.0, 0.92));
  }
`,A1=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uVisited;
  uniform float uHover;
  uniform float uPhase;

  attribute float aRadius;
  attribute float aAngle;
  attribute float aY;
  attribute float aSpeed;
  attribute float aSize;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float ang = aAngle + uTime * aSpeed + uPhase;
    vec3 p = vec3(
      cos(ang) * aRadius,
      aY + sin(uTime * 1.7 + aAngle * 2.0) * 0.015,
      sin(ang) * aRadius
    );

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.0, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (20.0 / dist), 1.2, 6.2);

    vec3 cUnvisited = mix(vec3(0.45, 0.96, 0.92), vec3(0.98, 0.62, 0.88), 0.5 + 0.5 * sin(aAngle + uPhase));
    vec3 cVisited = mix(vec3(1.0, 0.92, 0.64), vec3(1.0, 0.80, 0.88), 0.5 + 0.5 * cos(aAngle));
    vColor = mix(cUnvisited, cVisited, uVisited) * (1.18 + uHover * 0.42);
    vAlpha = 0.80 + 0.20 * sin(uTime * 3.4 + aAngle * 4.0);
  }
`,C1=`
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = exp(-d * d * 24.0);
    gl_FragColor = vec4(min(vColor * (0.92 + core * 0.55), vec3(1.55)), core * vAlpha * uOpacity);
  }
`,P1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,R1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uVisited;
  uniform float uHover;
  uniform float uPhase;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p);
    float core = exp(-r * r * 150.0);
    float rayH = exp(-abs(p.y) * 72.0) * exp(-abs(p.x) * 8.5);
    float rayV = exp(-abs(p.x) * 72.0) * exp(-abs(p.y) * 8.5);

    float twinkle = 0.62 + 0.38 * sin(uTime * 2.4 + uPhase);
    float lum = (core * 0.88 + (rayH + rayV) * (0.42 + uHover * 0.55)) * twinkle;

    vec3 cUnvisited = vec3(0.90, 0.96, 1.0);
    vec3 cVisited = vec3(1.0, 0.93, 0.72);
    vec3 col = mix(cUnvisited, cVisited, uVisited);

    gl_FragColor = vec4(min(col * lum * 0.95, vec3(1.38)), clamp(lum, 0.0, 0.85) * uOpacity);
  }
`;function D1(r){const t=new ta(r),e=new Ec;e.background=new Q("#040612"),[{pos:[6,5,4],scale:[6.5,2.8,.2],color:"#5eead4"},{pos:[-6,6,3],scale:[7.5,2.8,.2],color:"#c084fc"},{pos:[0,7,-6],scale:[9.5,3.2,.2],color:"#f472b6"},{pos:[4,-2,6],scale:[4.5,1.4,.2],color:"#ffe9b0"},{pos:[-5,1,-5],scale:[5.5,1.6,.2],color:"#38bdf8"},{pos:[0,8,2],scale:[3.5,3.5,.2],color:"#fff8e6"}].forEach(({pos:s,scale:o,color:a})=>{const l=new W(new ke(1,1,1),new ti({color:a}));l.position.set(...s),l.scale.set(...o),l.lookAt(0,0,0),e.add(l)});const n=t.fromScene(e,.04);return t.dispose(),n.texture}function L1(r){const t=new Yr(r,0);return t.scale(.82,1.42,.82),t}function I1(){const r=[new et(.001,-.095),new et(.024,-.068),new et(.032,-.042),new et(.022,-.015),new et(.006,.002),new et(.001,.002)];return new An(r,8)}class O1{group=new ne;nodes=[];hitMeshes=[];envMap;pluckedOrbId=null;constructor(t,e,i){this.envMap=D1(e);const n=.238,s=new ie(n,48,48),o=new ie(n+.004,48,48),a=new te(n+.011,.0048,10,56),l=new te(n+.009,.0054,10,56),c=new ie(.011,10,10),h=new te(.078,.011,10,28),u=new Ue(.058,.084,.036,12),d=new Ue(.032,.052,.044,16),f=new te(.025,.006,10,22),v=new Ue(.0038,.0038,.36,6),g=new Un(.052,.048,12),m=new te(.015,.004,8,16),p=I1(),x=L1(.072),y=new te(.095,.0035,8,36),_=new ei(.76,.76),S=new ie(.5,14,14),T=t.length;t.forEach((w,A)=>{const M=(A+.55)/(T+.55),b=1.45+M*6.9,R=3.44*Math.pow(1-(b-.5)/9.1,.92),U=Math.max(.74,R+.2),I=A*2.34+.55,V=new E(Math.cos(I)*U,b,Math.sin(I)*U),k=new ne;k.position.copy(V);const O=new ar({color:new Q("#d8f0ff"),emissive:new Q("#283c68"),emissiveIntensity:.14,roughness:.02,metalness:.04,ior:1.54,reflectivity:1,clearcoat:1,clearcoatRoughness:.02,iridescence:1,iridescenceIOR:1.42,iridescenceThicknessRange:[160,480],envMap:this.envMap,envMapIntensity:2.2,transparent:!0,opacity:0,depthWrite:!1}),G=new W(s,O);G.renderOrder=3,G.frustumCulled=!1,k.add(G);const B=new zt({vertexShader:T1,fragmentShader:E1,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uVisited:{value:0},uHover:{value:0},uOpacity:{value:0},uPhase:{value:A*1.25}}}),J=new W(o,B);J.renderOrder=4,J.frustumCulled=!1,k.add(J);const st=64,pt=new Float32Array(st*3),Ct=new Float32Array(st),Gt=new Float32Array(st),Y=new Float32Array(st),K=new Float32Array(st),mt=new Float32Array(st);for(let Lt=0;Lt<st;Lt++){const lt=Lt%2===0?0:Math.PI,dt=Lt/st,It=.042+Math.sin(dt*Math.PI)*.135,Ut=dt*Math.PI*4+lt+(Math.random()-.5)*.45,Mt=(dt-.5)*.25+(Math.random()-.5)*.03;pt[Lt*3]=Math.cos(Ut)*It,pt[Lt*3+1]=Mt,pt[Lt*3+2]=Math.sin(Ut)*It,Ct[Lt]=It,Gt[Lt]=Ut,Y[Lt]=Mt,K[Lt]=(.42+Math.random()*.65)*(Lt%2===0?1:-1),mt[Lt]=.55+Math.random()*1.05}const ot=new Jt;ot.setAttribute("position",new At(pt,3)),ot.setAttribute("aRadius",new At(Ct,1)),ot.setAttribute("aAngle",new At(Gt,1)),ot.setAttribute("aY",new At(Y,1)),ot.setAttribute("aSpeed",new At(K,1)),ot.setAttribute("aSize",new At(mt,1));const bt=new zt({vertexShader:A1,fragmentShader:C1,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uPixelRatio:{value:i},uVisited:{value:0},uHover:{value:0},uOpacity:{value:0},uPhase:{value:A*1.37}}});k.add(new Zi(ot,bt));const wt=new Lc({color:new Q("#f2d69b"),metalness:.94,roughness:.16,envMap:this.envMap,envMapIntensity:2.2,emissive:new Q("#704e18"),emissiveIntensity:.34,transparent:!0,opacity:0}),St=new ne,Qt=new W(l,wt);Qt.rotation.x=Math.PI/2,St.add(Qt);for(let Lt=0;Lt<12;Lt++){const lt=Lt/12*Math.PI*2,dt=new W(c,wt);dt.position.set(Math.cos(lt)*(n+.011),0,Math.sin(lt)*(n+.011)),St.add(dt)}const qt=new W(a,wt);qt.rotation.y=Math.PI*.25,qt.rotation.x=.18;const kt=new W(a,wt);kt.rotation.y=-Math.PI*.25,kt.rotation.x=-.18,St.add(qt,kt),k.add(St);const L=new W(h,wt);L.rotation.x=Math.PI/2,L.position.y=n-.012;const me=new W(u,wt);me.position.y=n+.008;const Et=new W(d,wt);Et.position.y=n+.044;const Pt=new W(f,wt);Pt.position.y=n+.082;const _t=new W(v,wt);_t.position.y=n+.275,k.add(L,me,Et,Pt,_t);const Kt=new W(g,wt);Kt.rotation.x=Math.PI,Kt.position.y=-.25;const Tt=new W(m,wt);Tt.position.y=-.283,k.add(Kt,Tt);const D=new ar({color:new Q("#c8f6ff"),emissive:new Q("#80d4f8"),emissiveIntensity:.48,roughness:.06,metalness:.18,clearcoat:1,iridescence:1,envMap:this.envMap,envMapIntensity:2.2,transparent:!0,opacity:0}),C=new W(p,D);C.position.y=-.294,k.add(C);const H=new ne,tt=new W(x,D),rt=new W(x,D);rt.rotation.z=Math.PI/2;const $=new W(y,wt);$.rotation.x=Math.PI*.35,H.add(tt,rt,$),k.add(H);const ut=new zt({vertexShader:P1,fragmentShader:R1,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uOpacity:{value:0},uVisited:{value:0},uHover:{value:0},uPhase:{value:A*1.25}}}),ht=new W(_,ut);ht.position.set(.085,.105,.105),k.add(ht);const yt=new W(S,new ti({visible:!1}));yt.userData={memoryId:w.id},k.add(yt),this.group.add(k),this.hitMeshes.push(yt),this.nodes.push({item:w,pivot:k,hitMesh:yt,glassMaterial:O,rimMaterial:B,coreMaterial:D,nebulaMaterial:bt,glintMesh:ht,glintMaterial:ut,goldMaterial:wt,filigreeGroup:St,innerStarGroup:H,basePos:V,tierNorm:M,phase:A*1.25,visited:!1,hoverAmount:0})})}setPixelRatio(t){this.nodes.forEach(e=>{e.nebulaMaterial.uniforms.uPixelRatio.value=t})}setPluckedOrbId(t){this.pluckedOrbId=t}markVisited(t){const e=this.nodes.find(s=>s.item.id===t);let i=!1;e&&!e.visited&&(e.visited=!0,i=!0,e.glassMaterial.color.set("#ffe8b8"),e.glassMaterial.emissive.set("#8a5a1e"),e.coreMaterial.color.set("#fff3cc"),e.coreMaterial.emissive.set("#f2be68"));const n=this.nodes.filter(s=>s.visited).length;return{newlyVisited:i,visitedCount:n}}getNodeById(t){return this.nodes.find(e=>e.item.id===t)}getOrbScreenPosition(t,e){const i=this.getNodeById(t);if(!i||!i.pivot.visible)return null;const n=new E;return i.pivot.getWorldPosition(n),n.project(e),n.z>1?null:{x:(n.x*.5+.5)*window.innerWidth,y:(-n.y*.5+.5)*window.innerHeight}}update(t,e,i,n,s,o,a){this.group.rotation.y+=e*(o>.5?.12:.064);const l=Yt.smoothstep(s,.66,.98),c=1-Yt.smoothstep(o,.02,.34);this.nodes.forEach(h=>{const u=1-h.tierNorm,d=Yt.smoothstep(l,u*.72,u*.72+.28),f=d*c,v=this.pluckedOrbId===h.item.id;if(h.pivot.visible=!v&&f>.01,!h.pivot.visible)return;const g=a===h.item.id;h.hoverAmount+=((g?1:0)-h.hoverAmount)*.14,h.pivot.position.y=h.basePos.y+Math.sin(t*1.45+h.phase)*.028+h.hoverAmount*.065,h.pivot.rotation.z=Math.sin(t*1.15+h.phase)*.035,h.filigreeGroup.rotation.y=t*.22+h.phase,h.innerStarGroup.rotation.y=-t*1.15+h.phase,h.innerStarGroup.rotation.x=Math.sin(t*.85+h.phase)*.32;const m=(.72+.28*d)*(1+h.hoverAmount*.26);h.pivot.scale.setScalar(m);const p=h.nebulaMaterial.uniforms.uVisited.value,x=p+((h.visited?1:0)-p)*.08;h.glassMaterial.opacity=f*(.2+h.hoverAmount*.1),h.glassMaterial.emissiveIntensity=(h.visited?.28:.14)+h.hoverAmount*.28+n.mid*.12,h.rimMaterial.uniforms.uTime.value=t,h.rimMaterial.uniforms.uVisited.value=x,h.rimMaterial.uniforms.uHover.value=h.hoverAmount,h.rimMaterial.uniforms.uOpacity.value=f,h.goldMaterial.opacity=f*.98,h.coreMaterial.opacity=f*(.86+h.hoverAmount*.14),h.nebulaMaterial.uniforms.uTime.value=t,h.nebulaMaterial.uniforms.uVisited.value=x,h.nebulaMaterial.uniforms.uHover.value=h.hoverAmount,h.nebulaMaterial.uniforms.uOpacity.value=f,h.glintMesh.lookAt(i.position),h.glintMaterial.uniforms.uTime.value=t,h.glintMaterial.uniforms.uOpacity.value=f*(.68+h.hoverAmount*.3),h.glintMaterial.uniforms.uVisited.value=x,h.glintMaterial.uniforms.uHover.value=h.hoverAmount})}}const U1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,F1=`
  uniform vec3 uColorHead;
  uniform vec3 uColorTail;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    // vUv.x: 0.0 at tail end -> 1.0 at bright meteor head
    // vUv.y: 0.0 .. 1.0 across ribbon width (0.5 is centerline)
    float along = clamp(vUv.x, 0.0, 1.0);
    float across = abs(vUv.y - 0.5) * 2.0; // 0 at center, 1 at edge

    // Taper width gracefully from sleek pinpoint head into whisper-thin tail
    float widthProfile = mix(0.18, 1.0, pow(max(along, 0.0001), 0.75));
    float radial = smoothstep(widthProfile, 0.0, across);

    // Safe pow() clamp eliminates NaN poisoning in UnrealBloomPass!
    float tailFalloff = pow(max(along, 0.0001), 2.4);
    float headCore = exp(-pow((along - 0.96) * 14.0, 2.0)) * exp(-across * across * 10.0);

    vec3 col = mix(uColorTail, uColorHead, pow(max(along, 0.0001), 1.3));
    col += vec3(1.0, 0.98, 0.96) * headCore * 0.85;

    float alpha = (radial * tailFalloff * 0.82 + headCore * 0.95) * clamp(uOpacity, 0.0, 1.0);
    // Keep peak luminance bounded so Bloom stays silky and NEVER flashes or turns black
    gl_FragColor = vec4(min(col * (0.95 + headCore * 0.55), vec3(2.2)), clamp(alpha, 0.0, 1.0));
  }
`;class N1{group=new ne;meteors=[];showerIntensity=0;showerTimer=0;finaleDirectedMode=!1;ambientTimer=1.6;windowScenicMode=!1;tmpDir=new E;tmpToCam=new E;tmpSide=new E;tmpMid=new E;tmpTail=new E;constructor(t=24){const e=[["#fff9ed","#5eead4"],["#fff5f8","#f472b6"],["#f5f3ff","#c084fc"],["#fef3c7","#60a5fa"]];for(let i=0;i<t;i++){const n=new Float32Array(12),s=new Float32Array([0,0,0,1,1,0,1,1]),o=[0,2,1,1,2,3],a=new Jt;a.setAttribute("position",new At(n,3)),a.setAttribute("uv",new At(s,2)),a.setIndex(o);const[l,c]=e[i%e.length],h=new zt({vertexShader:U1,fragmentShader:F1,transparent:!0,depthWrite:!1,side:Pe,blending:le,uniforms:{uColorHead:{value:new Q(l)},uColorTail:{value:new Q(c)},uOpacity:{value:0}}}),u=new W(a,h);u.visible=!0,u.frustumCulled=!1,this.group.add(u),this.meteors.push({mesh:u,material:h,head:new E(0,-100,0),velocity:new E(-1,-.5,0),tailLength:5.5,width:.14,age:0,life:1.2,active:!1})}}setWindowScenicMode(t){this.windowScenicMode=t,t&&(this.ambientTimer=.45,this.spawnMeteor("window"))}triggerGrandShower(t=18,e=!1){this.showerIntensity=t,this.finaleDirectedMode=e;for(let i=0;i<6;i++)this.spawnMeteor("shower")}spawnMeteor(t){const e=this.meteors.find(i=>!i.active);if(e){if(t==="window"){const i=4.5+Math.random()*8.5,n=12.5+Math.random()*7.5,s=-18-Math.random()*14;e.head.set(i,n,s);const o=11.5+Math.random()*5;e.velocity.set(-(.92+Math.random()*.1),-(.46+Math.random()*.08),(Math.random()-.5)*.06).normalize().multiplyScalar(o),e.tailLength=5.6+Math.random()*3.2,e.width=.15+Math.random()*.05,e.life=1.15+Math.random()*.65}else if(t==="shower"&&this.finaleDirectedMode){const i=-4+Math.random()*28,n=14.5+Math.random()*11.5,s=-22-Math.random()*16;e.head.set(i,n,s);const o=15.5+Math.random()*7.5;e.velocity.set(-(.86+Math.random()*.1),-(.52+Math.random()*.08),-.18+(Math.random()-.5)*.06).normalize().multiplyScalar(o),e.tailLength=6.8+Math.random()*4.4,e.width=.17+Math.random()*.07,e.life=1.15+Math.random()*.75}else{const i=t==="shower",n=-2+Math.random()*34,s=14.5+Math.random()*13.5,o=-14-Math.random()*22;e.head.set(n,s,o);const a=i?17+Math.random()*9:14+Math.random()*6;e.velocity.set(-(.92+Math.random()*.1),-(.46+Math.random()*.08),(Math.random()-.5)*.08).normalize().multiplyScalar(a),e.tailLength=i?6.4+Math.random()*4.2:4.8+Math.random()*2.6,e.width=i?.16+Math.random()*.07:.13+Math.random()*.05,e.life=1+Math.random()*.85}e.age=0,e.active=!0,e.mesh.visible=!0}}update(t,e,i){this.showerIntensity>0?(this.showerIntensity=Math.max(0,this.showerIntensity-t),this.showerTimer-=t,this.showerTimer<=0&&(this.spawnMeteor("shower"),this.showerTimer=.16+Math.random()*.22)):this.windowScenicMode?(this.ambientTimer-=t,this.ambientTimer<=0&&(this.spawnMeteor("window"),this.ambientTimer=1.15+Math.random()*1.15)):i&&(this.ambientTimer-=t,this.ambientTimer<=0&&(this.spawnMeteor("ambient"),this.ambientTimer=5.5+Math.random()*5));for(const n of this.meteors){if(!n.active){n.material.uniforms.uOpacity.value!==0&&(n.material.uniforms.uOpacity.value=0);continue}if(n.age+=t,n.age>=n.life){n.active=!1,n.material.uniforms.uOpacity.value=0;continue}n.head.addScaledVector(n.velocity,t),this.tmpDir.copy(n.velocity).normalize(),this.tmpTail.copy(n.head).addScaledVector(this.tmpDir,-n.tailLength),this.tmpMid.copy(n.head).add(this.tmpTail).multiplyScalar(.5),this.tmpToCam.copy(e.position).sub(this.tmpMid),this.tmpToCam.lengthSq()<1e-4?this.tmpToCam.set(0,0,1):this.tmpToCam.normalize(),this.tmpSide.crossVectors(this.tmpDir,this.tmpToCam),this.tmpSide.lengthSq()<1e-5?this.tmpSide.set(0,1,0):this.tmpSide.normalize(),this.tmpSide.multiplyScalar(n.width);const s=n.mesh.geometry.getAttribute("position");s.setXYZ(0,this.tmpTail.x-this.tmpSide.x,this.tmpTail.y-this.tmpSide.y,this.tmpTail.z-this.tmpSide.z),s.setXYZ(1,this.tmpTail.x+this.tmpSide.x,this.tmpTail.y+this.tmpSide.y,this.tmpTail.z+this.tmpSide.z),s.setXYZ(2,this.tmpHeadX(n)-this.tmpSide.x,this.tmpHeadY(n)-this.tmpSide.y,this.tmpHeadZ(n)-this.tmpSide.z),s.setXYZ(3,this.tmpHeadX(n)+this.tmpSide.x,this.tmpHeadY(n)+this.tmpSide.y,this.tmpHeadZ(n)+this.tmpSide.z),s.needsUpdate=!0;const o=n.age/n.life,a=Yt.smoothstep(o,0,.14),l=1-Yt.smoothstep(o,.56,1);n.material.uniforms.uOpacity.value=a*l}}tmpHeadX(t){return t.head.x}tmpHeadY(t){return t.head.y}tmpHeadZ(t){return t.head.z}}function B1(r){const t=new ta(r),e=new Ec;e.background=new Q("#020104"),[{pos:[12,9,10],scale:[14,1.1,.2],color:"#ffffff"},{pos:[-11,7,9],scale:[12,.9,.2],color:"#ffd6ee"},{pos:[0,13,4],scale:[18,.8,.2],color:"#ff9fd2"},{pos:[11,-8,9],scale:[11,1,.2],color:"#f472b6"},{pos:[-10,-7,6],scale:[10,.9,.2],color:"#a5f3fc"},{pos:[0,4,-14],scale:[16,1.2,.2],color:"#e9d5ff"},{pos:[7,11,-8],scale:[9,.8,.2],color:"#fde68a"}].forEach(({pos:s,scale:o,color:a})=>{const l=new W(new ke(1,1,1),new ti({color:a}));l.position.set(...s),l.scale.set(...o),l.lookAt(0,0,0),e.add(l)});const n=t.fromScene(e,.015);return t.dispose(),n.texture}const z1=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 localPos = vec4(position, 1.0);
    vec3 localNormal = normal;
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localNormal = mat3(instanceMatrix) * localNormal;
    #endif
    vec4 wp = modelMatrix * localPos;
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
    vec4 mvPos = viewMatrix * wp;
    vViewNormal = normalize(mat3(viewMatrix) * vWorldNormal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,k1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uEnergy;
  uniform vec3 uCoreTint;      // Rich sheer internal gem body hue
  uniform vec3 uEdgeTint;      // Luminous grazing chromatic rim hue
  uniform vec3 uAbsorption;    // Beer-Lambert optical density
  uniform float uClarity;      // Higher = clearer diamond glass, lower = deeper jewel tone

  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  vec3 safeNormalize(vec3 v, vec3 fallback) {
    float len = length(v);
    return len > 0.0001 ? (v / len) : fallback;
  }

  vec3 sampleCrystalStudio(vec3 dir, float t) {
    vec3 d = safeNormalize(dir, vec3(0.0, 0.0, 1.0));
    vec3 env = vec3(0.018, 0.005, 0.024);

    float sb1 = pow(max(dot(d, normalize(vec3( 0.56,  0.74,  0.38))), 0.0001), 36.0);
    float sb2 = pow(max(dot(d, normalize(vec3(-0.74,  0.32,  0.58))), 0.0001), 24.0);
    float sb3 = pow(max(dot(d, normalize(vec3( 0.24, -0.82,  0.52))), 0.0001), 26.0);
    float sb4 = pow(max(dot(d, normalize(vec3(-0.32, -0.40, -0.86))), 0.0001), 16.0);

    float dy1 = d.y - 0.26 * sin(d.x * 2.2 + t * 0.28);
    float dx2 = d.x + 0.30 * cos(d.y * 2.5 - t * 0.24);
    float tube1 = exp(-(dy1 * dy1) * 115.0);
    float tube2 = exp(-(dx2 * dx2) * 125.0) * 0.78;

    // Rich multi-chromatic studio light strips for layered crystal color depth (pearl, sakura rose, orchid, ice-cyan)
    env += vec3(1.00, 0.97, 0.99) * (sb1 * 3.1 + tube1 * 1.25);
    env += vec3(1.00, 0.62, 0.86) * (sb2 * 2.5 + tube2 * 1.15);
    env += vec3(0.80, 0.56, 1.00) * (sb3 * 2.0);
    env += vec3(0.66, 0.94, 1.00) * (sb4 * 1.6);
    return env;
  }

  void main() {
    vec3 N = safeNormalize(vViewNormal, vec3(0.0, 0.0, 1.0));
    vec3 V = safeNormalize(vViewDir, vec3(0.0, 0.0, 1.0));
    if (!gl_FrontFacing) N = -N;

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float invN = max(1.0 - ndotv, 0.0001);

    // Physical crystal Fresnel: very transparent face-on, razor-bright along beveled facets!
    float fresnel = 0.05 + 0.95 * pow(invN, 3.1);
    float bevelEdge = pow(invN, 4.6);

    vec3 WN = safeNormalize(vWorldNormal, vec3(0.0, 0.0, 1.0));
    if (!gl_FrontFacing) WN = -WN;
    vec3 WV = safeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));

    // 1. First-bounce mirror reflection
    vec3 R1 = reflect(-WV, WN);
    vec3 refl1 = sampleCrystalStudio(R1, uTime);

    // 2. 100% NaN-Safe RGB Cauchy Chromatic Dispersion Refraction
    vec3 rawTr = refract(-WV, WN, 1.0 / 1.50);
    vec3 rawTg = refract(-WV, WN, 1.0 / 1.62);
    vec3 rawTb = refract(-WV, WN, 1.0 / 1.76);
    vec3 T_r = dot(rawTr, rawTr) > 0.0001 ? rawTr : R1;
    vec3 T_g = dot(rawTg, rawTg) > 0.0001 ? rawTg : R1;
    vec3 T_b = dot(rawTb, rawTb) > 0.0001 ? rawTb : R1;

    vec3 backN = safeNormalize(mix(-WN, vec3(0.0, 0.0, 1.0), 0.25), -WN);
    vec3 dispInternal = vec3(
      sampleCrystalStudio(T_r, uTime).r * 0.55 + sampleCrystalStudio(reflect(T_r, backN), uTime).r * 0.55,
      sampleCrystalStudio(T_g, uTime).g * 0.55 + sampleCrystalStudio(reflect(T_g, backN), uTime).g * 0.55,
      sampleCrystalStudio(T_b, uTime).b * 0.55 + sampleCrystalStudio(reflect(T_b, backN), uTime).b * 0.55
    );

    float pathLen = mix(0.95, 0.22, ndotv);
    vec3 transmittance = exp(-uAbsorption * pathLen);
    vec3 glassInterior = (uCoreTint * 0.36 + dispInternal * 1.22) * transmittance;

    // 3. Sharp micro-facet diamond fire (strictly controlled -> jewel glint, ZERO neon blowout!)
    vec3 l1 = normalize(vec3( 0.48,  0.82,  0.50));
    vec3 l2 = normalize(vec3(-0.70, -0.32,  0.64));
    vec3 h1 = safeNormalize(l1 + V, N);
    vec3 h2 = safeNormalize(l2 + V, N);
    float spec1 = pow(max(dot(N, h1), 0.0001), 130.0) * 1.95;
    float spec2 = pow(max(dot(N, h2), 0.0001), 95.0) * 1.15;

    // Subtle iridescent prismatic edge shift (rose -> orchid -> pale ice)
    vec3 prismShift = mix(uEdgeTint, vec3(0.86, 0.96, 1.0), pow(invN, 2.2) * 0.35);

    vec3 col = mix(glassInterior, refl1, clamp(fresnel * 0.88, 0.0, 0.94));
    col += prismShift * bevelEdge * (1.28 + uEnergy * 0.35);
    col += vec3(1.0, 0.96, 0.99) * (spec1 + spec2);

    // Filmic shoulder keeps highlights jewel-clean & prevents Bloom overexposure!
    col = col / (1.0 + col * 0.46);

    // TRUE CRYSTAL TRANSPARENCY: sheer luminous interior (~0.24..0.36) -> gleaming bevel edges (~0.92)!
    float baseAlpha = mix(0.36, 0.22, uClarity);
    float alpha = (gl_FrontFacing ? (baseAlpha + fresnel * 0.58 + spec1 * 0.32) : (baseAlpha * 0.55 + fresnel * 0.30)) * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.90));
  }
`,G1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,H1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uEnergy;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float breath = 0.88 + 0.12 * sin(uTime * 1.75);
    float boost = breath * (1.0 + uEnergy * 0.45);

    // 1. Razor-pure optical inverse-square star nucleus + subtle Mie blush aureole
    float rc = r / 0.022;
    float psfCore = 1.0 / (1.0 + rc * rc);
    float rm = r / 0.10;
    float mieHalo = (0.20 / (1.0 + rm * rm)) * exp(-r * 3.8);

    // 2. Crisp optical 4-point diffraction needles (pure light physics, ZERO cartoon polygon!)
    float ax = max(abs(p.x), 0.0001);
    float ay = max(abs(p.y), 0.0001);
    float spikeH = (1.0 / (1.0 + pow(ay * 110.0, 1.85))) * (1.0 / (1.0 + pow(ax * 3.8, 1.85))) * 0.88;
    float spikeV = (1.0 / (1.0 + pow(ax * 110.0, 1.85))) * (1.0 / (1.0 + pow(ay * 3.4, 1.85))) * 0.88;

    // Subtle 45° micro crystal scintillation rays
    vec2 d45 = vec2(p.x + p.y, p.x - p.y) * 0.70710678;
    float adx = max(abs(d45.x), 0.0001);
    float ady = max(abs(d45.y), 0.0001);
    float spikeDiag = (
      (1.0 / (1.0 + pow(ady * 155.0, 1.85))) * (1.0 / (1.0 + pow(adx * 10.5, 1.9))) +
      (1.0 / (1.0 + pow(adx * 155.0, 1.85))) * (1.0 / (1.0 + pow(ady * 10.5, 1.9)))
    ) * 0.22;

    vec3 cHotCore   = vec3(1.00, 0.99, 1.00);
    vec3 cMidPearl  = vec3(1.00, 0.80, 0.92);
    vec3 cOuterRose = vec3(0.90, 0.38, 0.72);

    vec3 col = cHotCore * psfCore * 1.25
             + mix(cMidPearl, cOuterRose, smoothstep(0.03, 0.36, r)) * mieHalo
             + mix(cHotCore, cMidPearl, clamp(r * 1.5, 0.0, 1.0)) * (spikeH + spikeV + spikeDiag) * 0.96;
    col *= boost;

    float edgeFade = smoothstep(1.0, 0.56, r);
    vec3 finalRgb = col / (1.0 + col * 0.40);
    float alpha = clamp((psfCore + mieHalo * 0.85 + (spikeH + spikeV + spikeDiag) * 0.85) * boost * edgeFade * uOpacity, 0.0, 0.94);
    gl_FragColor = vec4(finalRgb, alpha);
  }
`,V1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,W1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uEnergy;
  uniform float uSpeed;
  uniform float uPhase;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    float across = abs(vUv.y - 0.5) * 2.0; // 0 at center, 1 at ribbon edges
    float ang = vUv.x * 6.2831853;
    vec2 ringDir = vec2(cos(ang), sin(ang));

    float nBreak = noise(ringDir * 2.6 + vec2(uPhase * 1.7, -uPhase * 0.9));
    float nFine  = noise(ringDir * 7.0 + vec2(-uTime * uSpeed * 0.14, uPhase));

    // Clean shattered breaks along each ring
    float gapWave1 = sin(ang * 2.0 + uPhase * 1.3 + nBreak * 1.7);
    float gapWave2 = cos(ang * 3.0 - uPhase * 2.1 + nFine * 1.1);
    float intactMask = smoothstep(-0.18, 0.44, gapWave1 * 0.70 + gapWave2 * 0.36);

    // ULTRA-FINE gossamer light filament + tight subtle optical aureole (ZERO blurry wide smudge!)
    float dCore = across - (nBreak - 0.5) * 0.12;
    float razorThread = exp(-(dCore * dCore) * 145.0) * (0.65 + 0.35 * nFine);
    float tightAura   = exp(-(dCore * dCore) * 18.0) * 0.24;

    float pulse = 0.58 + 0.42 * sin(ang * 2.0 - uTime * uSpeed + uPhase);

    vec3 cRose   = vec3(0.92, 0.42, 0.72);
    vec3 cSilver = vec3(1.00, 0.90, 0.96);

    vec3 col = cRose * tightAura * (0.75 + 0.35 * pulse) + cSilver * razorThread * (0.85 + 0.35 * pulse);
    col *= (0.95 + uEnergy * 0.22);

    vec3 finalRgb = col / (1.0 + col * 0.65);
    float alpha = clamp((razorThread * 0.72 + tightAura * 0.42) * intactMask * uOpacity, 0.0, 0.66);
    gl_FragColor = vec4(finalRgb, alpha);
  }
`,X1=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uOpacity;
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(2.0, -mvPos.z);
    float twinkle = pow(max(0.5 + 0.5 * sin(uTime * (2.0 + fract(aPhase) * 2.6) + aPhase * 6.283), 0.0001), 2.4);
    gl_PointSize = clamp(aSize * uPixelRatio * (46.0 / dist) * (0.55 + 0.45 * twinkle), 2.0, 11.0);
    vColor = aColor;
    vAlpha = (0.24 + 0.76 * twinkle) * uOpacity;
  }
`,Y1=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;
    float core = exp(-r * r * 82.0) * 0.95;
    float rayH = exp(-abs(p.y) * 40.0) * exp(-abs(p.x) * 4.8) * 0.78;
    float rayV = exp(-abs(p.x) * 40.0) * exp(-abs(p.y) * 4.8) * 0.78;
    float shape = core + rayH + rayV;
    vec3 col = mix(vColor, vec3(1.0, 0.98, 0.99), clamp(core * 0.75, 0.0, 1.0));
    gl_FragColor = vec4(min(col * shape, vec3(1.05)), clamp(shape * vAlpha, 0.0, 0.82));
  }
`;function q1(r,t,e,i,n,s,o,a=28){const l=[[.5,0],[.3,.5],[-.3,.5],[-.5,0],[-.3,-.5],[.3,-.5]],c=l.length,h=[];for(let x=0;x<c;x++){const y=(x+1)%c,_=(l[y][0]-l[x][0])*i,S=(l[y][1]-l[x][1])*n,T=Math.hypot(_,S)||1;let w=S/T,A=-_/T;const M=(l[x][0]+l[y][0])*.5,b=(l[x][1]+l[y][1])*.5;w*M+A*b<0&&(w=-w,A=-A),h.push([w,A])}const u=[];for(let x=0;x<=a;x++){const y=x/a,_=.65+.35*Math.sin(y*Math.PI*.8+.3),S=t+y*e,T=[];for(let w=0;w<c;w++){const A=l[w][0],M=(1-y)*(A*s)+y*(A*o),b=S+M,R=r+A*i*_,U=l[w][1]*n;T.push(new E(Math.cos(b)*R,Math.sin(b)*R,U))}u.push({pts:T,cosA:Math.cos(S),sinA:Math.sin(S)})}const d=[],f=[];for(let x=0;x<c;x++){const y=(x+1)%c,[_,S]=h[x];for(let T=0;T<a;T++){const w=u[T],A=u[T+1],M=w.cosA*_,b=w.sinA*_,R=S,U=A.cosA*_,I=A.sinA*_,V=S,k=w.pts[x],O=A.pts[x],G=A.pts[y],B=w.pts[y];d.push(k.x,k.y,k.z,O.x,O.y,O.z,G.x,G.y,G.z),f.push(M,b,R,U,I,V,U,I,V),d.push(k.x,k.y,k.z,G.x,G.y,G.z,B.x,B.y,B.z),f.push(M,b,R,U,I,V,M,b,R)}}const v=(x,y,_)=>{const S=new E().subVectors(y,x),T=new E().subVectors(_,x),w=new E().crossVectors(S,T);w.lengthSq()<1e-8?w.set(0,0,1):w.normalize(),d.push(x.x,x.y,x.z,y.x,y.y,y.z,_.x,_.y,_.z),f.push(w.x,w.y,w.z,w.x,w.y,w.z,w.x,w.y,w.z)},g=new E,m=new E;for(let x=0;x<c;x++)g.add(u[0].pts[x]),m.add(u[a].pts[x]);g.divideScalar(c),m.divideScalar(c);for(let x=0;x<c;x++){const y=(x+1)%c;v(g,u[0].pts[y],u[0].pts[x]),v(m,u[a].pts[x],u[a].pts[y])}const p=new Jt;return p.setAttribute("position",new Ot(d,3)),p.setAttribute("normal",new Ot(f,3)),p}function Ou(r,t){const e=r*.5,i=r*.22,n=6,s=new E(e,0,0),o=new E(-e,0,0),a=[],l=[];for(let d=0;d<n;d++){const f=d/n*Math.PI*2;a.push(new E(i,Math.cos(f)*t,Math.sin(f)*t*.72)),l.push(new E(-i,Math.cos(f)*t,Math.sin(f)*t*.72))}const c=[],h=(d,f,v)=>{c.push(d.x,d.y,d.z,f.x,f.y,f.z,v.x,v.y,v.z)};for(let d=0;d<n;d++){const f=(d+1)%n;h(l[d],a[d],a[f]),h(l[d],a[f],l[f]),h(s,a[f],a[d]),h(o,l[d],l[f])}const u=new Jt;return u.setAttribute("position",new Ot(c,3)),u.computeVertexNormals(),u}function Uu(r,t,e){const i=new E(r*.62,0,0),n=new E(-r*.38,-t*.18,0),s=new E(-r*.04,t*.56,0),o=new E(r*.1,-t*.44,0),a=new E(r*.04,t*.04,e*.5),l=new E(r*.04,t*.04,-e*.5),c=[i,s,n,o],h=[],u=(f,v,g)=>{h.push(f.x,f.y,f.z,v.x,v.y,v.z,g.x,g.y,g.z)};for(let f=0;f<4;f++){const v=(f+1)%4;u(a,c[f],c[v]),u(l,c[v],c[f])}const d=new Jt;return d.setAttribute("position",new Ot(h,3)),d.computeVertexNormals(),d}function j1(r,t,e){const i=new Rc(1,0).toNonIndexed();return i.scale(r,t,e),i.computeVertexNormals(),i}function Z1(r,t,e){const i=[],n=[],s=[];for(let a=0;a<=e;a++){const l=a/e,c=l*Math.PI*2,h=Math.cos(c),u=Math.sin(c),d=Math.sin(c*2)*.14;if(i.push(h*r,u*r,d),n.push(l,0),i.push(h*t,u*t,-d),n.push(l,1),a<e){const f=a*2;s.push(f,f+1,f+2,f+1,f+3,f+2)}}const o=new Jt;return o.setAttribute("position",new Ot(i,3)),o.setAttribute("uv",new Ot(n,2)),o.setIndex(s),o}class K1{group=new ne;hitTarget;orbits=[];crystalMaterials=[];glintMaterial;coreStarMaterial;coreStarPlane;lastElapsed=0;state={opacity:1,coreOpacity:1,energy:0,alignFlat:0,expand:0};constructor(t,e){this.group.position.set(0,5.2,22);const i=(A,M,b,R,U=!1)=>new zt({vertexShader:z1,fragmentShader:k1,transparent:!0,depthWrite:U,side:Pe,blending:or,uniforms:{uTime:{value:0},uOpacity:{value:1},uEnergy:{value:0},uCoreTint:{value:new Q(A)},uEdgeTint:{value:new Q(M)},uAbsorption:{value:b},uClarity:{value:R}}}),n=i("#fff5fb","#e2f4ff",new E(.06,.14,.08),.92),s=i("#f472b6","#ffb8e2",new E(.18,1.05,.42),.72),o=i("#a855f7","#e9d5ff",new E(.45,1.15,.25),.65),a=i("#fde68a","#ffd6ec",new E(.1,.32,.28),.84),l=[s,n,o,a];this.crystalMaterials.push(...l);const c=Ou(.56,.11),h=Ou(.38,.082),u=Uu(.5,.16,.055),d=Uu(.34,.11,.042),f=j1(.085,.045,.028),v=[{r:4.55,aspectX:1.44,offset:new E(-.18,.04,2.15),tilt:new bi(.22,-.09,.06),speed:.12,trailHalfW:.26,shards:[[.15,.3,.04,.07,.22],[.72,.22,-.07,-.05,.19],[1.52,.32,.06,.08,.23],[2.12,.2,-.05,-.04,.18],[2.88,.28,.05,.06,.21],[3.62,.24,-.08,-.06,.19],[4.38,.34,.03,.05,.22],[5.18,.22,-.06,-.04,.18]],crystalCount:28,chipCount:58},{r:3.74,aspectX:1.4,offset:new E(.16,.06,0),tilt:new bi(.18,.08,-.05),speed:-.16,trailHalfW:.22,shards:[[.42,.3,.05,.07,.2],[1.18,.22,-.06,-.05,.17],[1.98,.28,.04,.06,.19],[2.78,.24,-.05,-.04,.18],[3.56,.32,.05,.05,.2],[4.48,.2,-.07,-.05,.16],[5.32,.28,.04,.04,.18]],crystalCount:24,chipCount:54},{r:2.94,aspectX:1.36,offset:new E(-.08,-.02,-2.35),tilt:new bi(.25,-.05,.03),speed:.2,trailHalfW:.19,shards:[[.12,.28,.04,.05,.17],[1.15,.26,-.05,-.04,.16],[2.28,.3,.05,.05,.18],[3.42,.24,-.04,-.05,.16],[4.62,.28,.04,.04,.17]],crystalCount:20,chipCount:48}],g=[],m=[],p=[],x=[],y=[new Q("#ffffff"),new Q("#ffe0f2"),new Q("#e0f2fe"),new Q("#f5d0fe")];let _=7919;const S=()=>(_=_*16807%2147483647,(_-1)/2147483646);v.forEach((A,M)=>{const b=new ne;b.position.copy(A.offset),b.rotation.copy(A.tilt),b.scale.set(A.aspectX,1,1);const R=new zt({vertexShader:V1,fragmentShader:W1,transparent:!0,depthWrite:!1,side:Pe,blending:le,uniforms:{uTime:{value:0},uOpacity:{value:1},uEnergy:{value:0},uSpeed:{value:A.speed*2.2},uPhase:{value:M*2.25}}}),U=Z1(A.r-A.trailHalfW,A.r+A.trailHalfW,144);b.add(new W(U,R));const I=[];A.shards.forEach(([O,G,B,J,st],pt)=>{I.push(O,O+G);const Ct=pt%2===0?.085:-.075,Gt=pt%2===0?-.09:.08,Y=q1(A.r+B,O,G,st,.088,Ct,Gt,28),K=l[(pt+M)%l.length],mt=new W(Y,K);mt.position.z=J,mt.rotation.x=(pt%2===0?1:-1)*.08,b.add(mt),[O,O+G].forEach(ot=>{const bt=new E(Math.cos(ot)*(A.r+B)*A.aspectX,Math.sin(ot)*(A.r+B),J);bt.applyEuler(A.tilt).add(A.offset),g.push(bt.x,bt.y,bt.z),m.push(.58+S()*.42),p.push(S()*Math.PI*2);const wt=y[Math.floor(S()*y.length)];x.push(wt.r,wt.g,wt.b)})});for(let O=0;O<A.crystalCount;O++){const B=O<Math.floor(A.crystalCount*.74)?I[O%I.length]+(S()-.5)*.24:S()*Math.PI*2,J=A.r+(S()-.5)*.58,st=O%4===0?c:O%4===1?u:O%4===2?h:d,pt=l[(O+M*2)%l.length],Ct=new W(st,pt);Ct.position.set(Math.cos(B)*J,Math.sin(B)*J,(S()-.5)*.54),Ct.rotation.set((S()-.5)*.9,(S()-.5)*.9,B+Math.PI*.5+(S()-.5)*.68),b.add(Ct)}const V=l.map(()=>[]),k=new Fe;for(let O=0;O<A.chipCount;O++){const G=O<Math.floor(A.chipCount*.7)?I[O%I.length]+(S()-.5)*.44:S()*Math.PI*2,B=A.r+(S()-.5)*1.15;k.position.set(Math.cos(G)*B,Math.sin(G)*B,(S()-.5)*.92),k.rotation.set(S()*Math.PI,S()*Math.PI,S()*Math.PI);const J=(O%5===0?1.35:O%2===0?1:.72)*(.68+S()*.88);k.scale.set(J,J*.85,J*.75),k.updateMatrix(),V[O%l.length].push(k.matrix.clone())}V.forEach((O,G)=>{if(O.length===0)return;const B=new s0(f,l[G],O.length);O.forEach((J,st)=>B.setMatrixAt(st,J)),B.instanceMatrix.needsUpdate=!0,b.add(B)}),this.group.add(b),this.orbits.push({group:b,baseTilt:A.tilt.clone(),baseOffset:A.offset.clone(),aspectX:A.aspectX,spinSpeed:A.speed*.45,spinAngle:A.tilt.z,trailMat:R})}),this.coreStarMaterial=new zt({vertexShader:G1,fragmentShader:H1,transparent:!0,depthWrite:!1,side:Pe,blending:le,uniforms:{uTime:{value:0},uOpacity:{value:1},uEnergy:{value:0}}}),this.coreStarPlane=new W(new ei(3.4,3.4),this.coreStarMaterial),this.coreStarPlane.position.set(0,0,-.32),this.coreStarPlane.renderOrder=3,this.group.add(this.coreStarPlane);for(let A=0;A<190;A++){const M=2+S()*4,b=S()*Math.PI*2;g.push(Math.cos(b)*M*1.42,Math.sin(b)*M,(S()-.5)*5.2),m.push(.4+S()*.62),p.push(S()*Math.PI*2);const R=y[A%y.length];x.push(R.r,R.g,R.b)}const T=new Jt;T.setAttribute("position",new Ot(g,3)),T.setAttribute("aSize",new Ot(m,1)),T.setAttribute("aPhase",new Ot(p,1)),T.setAttribute("aColor",new Ot(x,3)),this.glintMaterial=new zt({vertexShader:X1,fragmentShader:Y1,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uOpacity:{value:.9}}});const w=new Zi(T,this.glintMaterial);w.frustumCulled=!1,this.group.add(w),this.hitTarget=new W(new Pc(6.6,32),new ti({visible:!1,side:Pe})),this.hitTarget.position.z=2.2,this.group.add(this.hitTarget)}setPixelRatio(t){this.glintMaterial.uniforms.uPixelRatio.value=t}update(t,e){const i=Math.min(Math.max(t-this.lastElapsed,0),.05);this.lastElapsed=t;const n=this.state.opacity>.004;if(this.group.visible=n,!n)return;this.crystalMaterials.forEach(a=>{a.uniforms.uTime.value=t,a.uniforms.uOpacity.value=this.state.opacity,a.uniforms.uEnergy.value=this.state.energy+e.mid*.2}),this.coreStarPlane.visible=this.state.coreOpacity>.005,this.coreStarPlane.visible&&(this.coreStarMaterial.uniforms.uTime.value=t,this.coreStarMaterial.uniforms.uOpacity.value=this.state.opacity*this.state.coreOpacity,this.coreStarMaterial.uniforms.uEnergy.value=this.state.energy+e.mid*.25);const s=1+this.state.energy*.75,o=1+this.state.expand*1.08;this.orbits.forEach((a,l)=>{const c=Math.sin(t*.36+l*1.6)*.016;a.spinAngle+=i*a.spinSpeed*s,a.group.rotation.x=Yt.lerp(a.baseTilt.x+c,0,this.state.alignFlat),a.group.rotation.y=Yt.lerp(a.baseTilt.y-c,0,this.state.alignFlat),a.group.rotation.z=a.spinAngle,a.group.position.lerpVectors(a.baseOffset,new E(0,0,a.baseOffset.z),this.state.alignFlat),a.group.scale.set(a.aspectX*o,o,o),a.trailMat.uniforms.uTime.value=t,a.trailMat.uniforms.uOpacity.value=this.state.opacity,a.trailMat.uniforms.uEnergy.value=this.state.energy+e.mid*.2}),this.glintMaterial.uniforms.uTime.value=t,this.glintMaterial.uniforms.uOpacity.value=this.state.opacity*.88}}function $1(r,t=1,e=76,i=14){const n=[],s=[],o=[];for(let c=0;c<=e;c++){const h=c/e,u=Yt.lerp(-5,25.5,h),d=1.4+Math.pow(h,1.44)*11.4,f=Math.pow(h,.72),v=(Math.sin(h*Math.PI*3.1+r)*.95+Math.cos(h*Math.PI*5.2-r*.65)*.44)*f,g=(Math.sin(h*Math.PI*2.7-r*.5)*.25+Math.cos(h*Math.PI*4.8+r*.8)*.11)*f,m=r+h*3.05+g,p=Yt.lerp(.84,1.92*t,Math.pow(h,.8));for(let x=0;x<=i;x++){const y=x/i,_=(y-.5)*2,S=m+_*p*.5,T=Math.sin(h*Math.PI*4+y*Math.PI*2+r)*(.24+h*.78),w=d+v+Math.sin(y*Math.PI)*(.44+h*1.35)+T,A=u+_*(.38+h*1.42)+Math.cos(h*Math.PI*3.4+y*2.2)*.36*h,M=Math.cos(S)*w*1.2,b=Math.sin(S)*w*.94;n.push(M,b,A),s.push(h,y)}}const a=i+1;for(let c=0;c<e;c++)for(let h=0;h<i;h++){const u=c*a+h,d=(c+1)*a+h,f=(c+1)*a+(h+1),v=c*a+(h+1);o.push(u,d,f,u,f,v)}const l=new Jt;return l.setAttribute("position",new Ot(n,3)),l.setAttribute("uv",new Ot(s,2)),l.setIndex(o),l}const J1=`
  uniform float uTime;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vUv = uv;
    vec3 p = position;
    // Subtle living silk undulation along the 3D ribbon surface
    float wave = sin(uv.x * 8.0 - uTime * 1.6 + uv.y * 4.0) * 0.18 * uv.x;
    p.x += wave;
    p.y += cos(uv.x * 7.0 - uTime * 1.3 + uv.y * 3.0) * 0.14 * uv.x;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,Q1=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uAuroraShift;
  uniform float uPhase;

  varying vec2 vUv;
  varying float vDepth;

  void main() {
    if (uIntensity <= 0.002) discard;

    // Soft feathered edges along both ribbon width (v) and far/near tunnel ends (u)
    float edgeV = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    float edgeU = smoothstep(0.02, 0.22, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float nearFade = smoothstep(0.8, 3.8, vDepth);

    // Ultra-fast silky analytic organic flow (ZERO expensive per-pixel hash noise -> locked 60 FPS!)
    float flow1 = 0.5 + 0.5 * sin(vUv.x * 9.5 - uTime * 1.35 + vUv.y * 5.2 + uPhase);
    float flow2 = 0.5 + 0.5 * cos(vUv.x * 16.0 - uTime * 2.10 - vUv.y * 9.0 - uPhase);

    // 6 CRISP, LAYERED TRANSLUCENT SILK CONTOUR STRATA curving naturally in 3D perspective!
    float strataCoord = vUv.y * 6.0 + (flow1 - 0.5) * 0.72 + sin(vUv.x * 4.5 - uTime * 0.85) * 0.34;
    float wave = sin(strataCoord * 3.14159265);
    float terraceBody = 0.38 + 0.62 * smoothstep(-0.55, 0.65, wave);
    float fCrest = 0.5 + 0.5 * sin(strataCoord * 6.2831853);
    float f2 = fCrest * fCrest;
    float crispFoldLine = (f2 * f2 * f2) * 0.75;

    // Brighter leading silk edges (pure multiplication -> zero pow overhead!)
    float de1 = (vUv.y - 0.20) * 12.0;
    float de2 = (vUv.y - 0.80) * 14.0;
    float leadEdge1 = exp(-(de1 * de1)) * 0.68;
    float leadEdge2 = exp(-(de2 * de2)) * 0.48;
    float satinFlow = 0.68 + 0.32 * sin(vUv.x * 7.0 - uTime * 1.35 + flow2 * 2.0);

    // Palette 0: Deep Wine-Plum & Luminous Rose-Orchid Silk
    vec3 roseDeep  = vec3(0.50, 0.08, 0.34);
    vec3 roseMid   = vec3(0.88, 0.26, 0.62);
    vec3 rosePearl = vec3(1.00, 0.82, 0.95);

    // Palette 1: Signature Aurora Emerald-Cyan & Orchid-Lavender
    vec3 aurDeep   = vec3(0.08, 0.40, 0.52);
    vec3 aurMid    = vec3(0.24, 0.84, 0.84);
    vec3 aurPearl  = vec3(0.86, 0.76, 1.00);

    vec3 cDeep  = mix(roseDeep,  aurDeep,  uAuroraShift);
    vec3 cMid   = mix(roseMid,   aurMid,   uAuroraShift);
    vec3 cPearl = mix(rosePearl, aurPearl, uAuroraShift);

    vec3 col = mix(cDeep, cMid, clamp(terraceBody * 0.82 + flow2 * 0.24, 0.0, 1.0));
    col += cPearl * (crispFoldLine * 0.72 + leadEdge1 * 0.80 + leadEdge2 * 0.58) * satinFlow;

    vec3 finalRgb = col / (1.0 + col * 0.44);

    float alpha = edgeV * edgeU * nearFade * (0.42 + terraceBody * 0.42 + crispFoldLine * 0.34 + leadEdge1 * 0.38) * uIntensity;
    gl_FragColor = vec4(finalRgb, clamp(alpha, 0.0, 0.84));
  }
`;function tM(r=160){const t=[],e=[],i=[];for(let s=0;s<=r;s++){const o=s/r,a=o*Math.PI*2,l=Math.cos(a),c=Math.sin(a);if(t.push(l*.9,c*.9,0),e.push(o,0),t.push(l*1.1,c*1.1,0),e.push(o,1),s<r){const h=s*2;i.push(h,h+1,h+2,h+1,h+3,h+2)}}const n=new Jt;return n.setAttribute("position",new Ot(t,3)),n.setAttribute("uv",new Ot(e,2)),n.setIndex(i),n}const eM=`
  uniform float uTime;
  uniform float uProgress;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 p = position;
    float ang = uv.x * 6.2831853;

    // Pronounced asymmetric convex/concave organic ripple ("有凹凸的圆环", NOT a uniform circle!)
    float ripple = 0.115 * sin(ang * 2.0 + 0.75 + uTime * 1.45 + uProgress * 2.1)
                 + 0.088 * cos(ang * 3.0 - 1.15 - uTime * 1.15)
                 + 0.056 * sin(ang * 5.0 + 2.10 + uTime * 1.85)
                 + 0.032 * cos(ang * 7.0 - 0.55 - uTime * 1.40);
    float radScale = 1.0 + ripple;
    p.xy *= radScale;
    p.z += (sin(ang * 3.0 - uTime * 1.5) * 0.12 + cos(ang * 4.0 + uTime * 1.2) * 0.06);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,iM=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uAuroraShift;
  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.002) discard;

    // Razor-delicate slim energy thread + varied asymmetric luminance around perimeter (bright crests & misty troughs!)
    float d = abs(vUv.y - 0.5) * 2.0; // 0 at exact center line, 1 at ribbon edges
    float ang = vUv.x * 6.2831853;

    // Uneven brightness variation around different sections of the ring (like real aurora energy!)
    float brightWave1 = 0.5 + 0.5 * sin(ang * 2.0 - uTime * 1.25 + 0.8);
    float brightWave2 = 0.5 + 0.5 * cos(ang * 3.0 + uTime * 0.90 - 1.3);
    float brightSpot  = pow(max(0.5 + 0.5 * sin(ang + uTime * 0.7 - 0.4), 0.0001), 2.5);
    float lumVar = 0.24 + 0.76 * (brightWave1 * 0.58 + brightWave2 * 0.30 + brightSpot * 0.42);

    float thinWire = exp(-(d * d) * 34.0) * 1.22;
    float softEdge = exp(-(d * d) * 7.2) * 0.34;

    vec3 cRose  = vec3(0.98, 0.58, 0.84);
    vec3 cPearl = vec3(1.00, 0.95, 0.99);
    vec3 cAur   = vec3(0.62, 0.96, 0.95);

    vec3 tint = mix(cRose, cAur, uAuroraShift);
    vec3 col = (tint * softEdge + mix(tint, cPearl, clamp(0.45 + lumVar * 0.45, 0.0, 0.92)) * thinWire) * lumVar;
    col = col / (1.0 + col * 0.38);

    float alpha = clamp((thinWire * 0.90 + softEdge * 0.44) * (0.36 + 0.64 * lumVar) * uOpacity, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`,nM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,rM=`
  uniform float uOpacity;
  uniform float uAuroraShift;
  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.002) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Serene small pearlescent star (exact soft glowing point in the center of screenshot #3!)
    float rc = r / 0.11;
    float core = 0.92 / (1.0 + rc * rc);
    float halo = exp(-r * 4.2) * 0.30;
    float edgeFade = smoothstep(1.0, 0.55, r);

    vec3 cCore = vec3(1.00, 0.97, 0.99);
    vec3 cTint = mix(vec3(0.98, 0.62, 0.86), vec3(0.60, 0.96, 0.94), uAuroraShift);
    vec3 col = mix(cTint, cCore, clamp(core * 0.9, 0.0, 1.0)) * (core + halo);
    col = col / (1.0 + col * 0.38);

    gl_FragColor = vec4(col, clamp((core + halo) * edgeFade * uOpacity, 0.0, 0.92));
  }
`,sM=`
  uniform float uTime;
  uniform float uProgress;
  attribute float aZOffset;
  attribute float aSpeed;
  attribute float aEnd;       // 0 = head, 1 = tail
  varying float vEnd;
  varying float vFade;

  void main() {
    vec3 p = position;
    // Continuous smooth forward flow along the 3D Z tunnel!
    float cycle = fract(aZOffset + uProgress * aSpeed * 1.4 + uTime * aSpeed * 0.18);
    float zBase = mix(-4.0, 25.0, cycle);
    float streakLen = 1.6 + aSpeed * 1.8;
    p.z = zBase - aEnd * streakLen;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    vEnd = aEnd;
    vFade = smoothstep(0.0, 0.18, cycle) * smoothstep(1.0, 0.80, cycle);
  }
`,oM=`
  uniform float uOpacity;
  uniform float uAuroraShift;
  varying float vEnd;
  varying float vFade;

  void main() {
    float taper = 1.0 - vEnd;
    vec3 col = mix(vec3(1.0, 0.88, 0.96), vec3(0.82, 0.98, 1.0), uAuroraShift);
    gl_FragColor = vec4(col, taper * taper * vFade * uOpacity * 0.88);
  }
`,aM=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uProgress;
  uniform float uOpacity;
  uniform float uAuroraShift;

  attribute vec3 aBurstPos;
  attribute vec3 aTreeGatherPos;
  attribute float aSize;
  attribute float aPhase;
  attribute float aTier;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vTier;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float expand = 1.0 - pow(max(1.0 - min(1.0, uProgress * 2.2), 0.0001), 2.1);
    float gather = smoothstep(0.48, 0.98, uProgress);

    vec3 center = vec3(0.0, 4.9, 2.0);
    vec3 outPos = center + aBurstPos * (0.28 + 0.72 * expand);
    vec3 pos = mix(outPos, aTreeGatherPos, gather);

    vec3 rel = pos - center;
    float spinAmt = (uProgress * 1.1 + uTime * 0.12) * (aTier > 1.5 ? 1.0 : 0.62);
    rel.xz = rot2(spinAmt) * rel.xz;
    pos = center + rel;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(2.2, -mvPos.z);
    float twinkle = 0.56 + 0.44 * sin(uTime * (2.4 + fract(aPhase) * 3.2) + aPhase * 6.283);

    float sizeScale = aTier < 0.5 ? 160.0 : (aTier < 1.5 ? 140.0 : 84.0);
    float maxPx = aTier < 0.5 ? 26.0 : (aTier < 1.5 ? 20.0 : 9.0);
    float minPx = aTier < 0.5 ? 7.0 : (aTier < 1.5 ? 5.0 : 2.5);
    gl_PointSize = clamp(aSize * uPixelRatio * (sizeScale / dist) * (0.60 + 0.40 * expand), minPx, maxPx);

    vec3 cRoseStar = mix(vec3(1.0, 0.94, 0.98), vec3(0.98, 0.64, 0.86), fract(aPhase * 3.7));
    vec3 cAuroraStar = mix(vec3(0.58, 0.96, 0.92), vec3(0.84, 0.68, 1.0), fract(aPhase * 5.3));
    if (fract(aPhase * 9.1) > 0.78) {
      cAuroraStar = vec3(1.0, 0.94, 0.78);
    }

    vColor = mix(cRoseStar, cAuroraStar, uAuroraShift);
    float tierAlpha = aTier < 0.5 ? 0.96 : (aTier < 1.5 ? 0.42 : 0.86);
    float ndcR = length(gl_Position.xy / max(gl_Position.w, 0.001));
    float centerSafe = mix(0.38, 1.0, smoothstep(0.02, 0.16, ndcR));
    vAlpha = twinkle * uOpacity * tierAlpha * centerSafe * smoothstep(0.0, 0.12, uProgress) * (1.0 - smoothstep(0.78, 1.0, uProgress));
    vTier = aTier;
  }
`,lM=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vTier;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;

    float shape = 0.0;
    float coreMix = 0.0;

    if (vTier < 0.5) {
      float core = exp(-r * r * 68.0) * 1.02;
      float bokehHalo = smoothstep(0.46, 0.12, r) * 0.18;
      float rayH = exp(-abs(p.y) * 34.0) * exp(-abs(p.x) * 3.8) * 0.94;
      float rayV = exp(-abs(p.x) * 34.0) * exp(-abs(p.y) * 3.8) * 0.94;
      shape = core + bokehHalo + rayH + rayV;
      coreMix = clamp(core * 0.78 + (rayH + rayV) * 0.35, 0.0, 1.0);
    } else if (vTier < 1.5) {
      float disc = smoothstep(0.50, 0.22, r) * 0.62 + exp(-r * r * 14.0) * 0.26;
      float drRim = (r - 0.34) * 16.0;
      float subtleRim = exp(-(drRim * drRim)) * 0.26;
      shape = disc + subtleRim;
      coreMix = 0.24;
    } else {
      float core = exp(-r * r * 84.0) * 1.0;
      float rayH = exp(-abs(p.y) * 40.0) * exp(-abs(p.x) * 4.8) * 0.68;
      float rayV = exp(-abs(p.x) * 40.0) * exp(-abs(p.y) * 4.8) * 0.68;
      shape = core + rayH + rayV;
      coreMix = clamp(core * 0.80, 0.0, 1.0);
    }

    vec3 col = mix(vColor, vec3(1.0, 0.98, 0.99), coreMix);
    gl_FragColor = vec4(min(col * shape, vec3(1.15)), clamp(shape * vAlpha, 0.0, 0.86));
  }
`;class cM{group=new ne;vortexGroup=new ne;ribbonMaterials=[];energyRingMesh;energyRingMat;corePearlMesh;corePearlMat;streaksLines;streaksMat;bokehPoints;bokehMaterial;state={curtainIntensity:0,bokehProgress:0,bokehOpacity:0,auroraShift:0};constructor(t){this.vortexGroup.position.set(0,4.9,0),this.group.add(this.vortexGroup),[{phase:0,widthBias:.88},{phase:Math.PI,widthBias:1.18}].forEach(({phase:p,widthBias:x},y)=>{const _=new zt({vertexShader:J1,fragmentShader:Q1,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:le,uniforms:{uTime:{value:0},uIntensity:{value:0},uAuroraShift:{value:0},uPhase:{value:y*3.14159}}});this.ribbonMaterials.push(_);const S=$1(p,x,76,14),T=new W(S,_);T.frustumCulled=!1,T.renderOrder=1,this.vortexGroup.add(T)}),this.energyRingMat=new zt({vertexShader:eM,fragmentShader:iM,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:le,uniforms:{uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uAuroraShift:{value:0}}}),this.energyRingMesh=new W(tM(160),this.energyRingMat),this.energyRingMesh.position.set(0,4.9,7.8),this.energyRingMesh.frustumCulled=!1,this.energyRingMesh.renderOrder=2,this.group.add(this.energyRingMesh),this.corePearlMat=new zt({vertexShader:nM,fragmentShader:rM,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:le,uniforms:{uOpacity:{value:0},uAuroraShift:{value:0}}}),this.corePearlMesh=new W(new ei(2.6,2.6),this.corePearlMat),this.corePearlMesh.position.set(0,4.9,4.2),this.corePearlMesh.renderOrder=2,this.group.add(this.corePearlMesh);const i=86,n=new Float32Array(i*2*3),s=new Float32Array(i*2),o=new Float32Array(i*2),a=new Float32Array(i*2);for(let p=0;p<i;p++){const x=Math.random()*Math.PI*2,y=1.3+Math.pow(Math.random(),.7)*8.2,_=Math.cos(x)*y*1.25,S=4.9+Math.sin(x)*y*.92,T=Math.random(),w=.55+Math.random()*.85;for(let A=0;A<2;A++){const M=p*2+A;n[M*3]=_,n[M*3+1]=S,n[M*3+2]=0,s[M]=T,o[M]=w,a[M]=A}}const l=new Jt;l.setAttribute("position",new At(n,3)),l.setAttribute("aZOffset",new At(s,1)),l.setAttribute("aSpeed",new At(o,1)),l.setAttribute("aEnd",new At(a,1)),this.streaksMat=new zt({vertexShader:sM,fragmentShader:oM,transparent:!0,depthTest:!1,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uAuroraShift:{value:0}}}),this.streaksLines=new h0(l,this.streaksMat),this.streaksLines.frustumCulled=!1,this.streaksLines.renderOrder=2,this.group.add(this.streaksLines);const c=480,h=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*3),f=new Float32Array(c),v=new Float32Array(c),g=new Float32Array(c);for(let p=0;p<c;p++){const x=p*3,y=Math.random(),_=y<.18?0:y<.44?1:2;g[p]=_;const S=Math.random()*Math.PI*2,T=Math.acos(2*Math.random()-1),w=_<1.5?1.8:.9,A=_<1.5?9.4:8.2,M=w+Math.pow(Math.random(),.65)*A;u[x]=Math.sin(T)*Math.cos(S)*M*1.38,u[x+1]=Math.cos(T)*M*.86,u[x+2]=Math.sin(T)*Math.sin(S)*M*1.15;const b=Math.random(),R=3.55*Math.pow(1-b,.9)*(.35+.72*Math.random()),U=Math.random()*Math.PI*2;d[x]=Math.cos(U)*R,d[x+1]=.4+b*9,d[x+2]=Math.sin(U)*R,_<.5?f[p]=1.15+Math.random()*1:_<1.5?f[p]=1.05+Math.random()*1.2:f[p]=.56+Math.random()*.86,v[p]=Math.random()*Math.PI*2}const m=new Jt;m.setAttribute("position",new At(h,3)),m.setAttribute("aBurstPos",new At(u,3)),m.setAttribute("aTreeGatherPos",new At(d,3)),m.setAttribute("aSize",new At(f,1)),m.setAttribute("aPhase",new At(v,1)),m.setAttribute("aTier",new At(g,1)),this.bokehMaterial=new zt({vertexShader:aM,fragmentShader:lM,transparent:!0,depthTest:!1,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uProgress:{value:0},uOpacity:{value:0},uAuroraShift:{value:0}}}),this.bokehPoints=new Zi(m,this.bokehMaterial),this.bokehPoints.frustumCulled=!1,this.bokehPoints.renderOrder=3,this.group.add(this.bokehPoints)}setAspect(t){}setPixelRatio(t){this.bokehMaterial.uniforms.uPixelRatio.value=t}update(t){const e=this.state.curtainIntensity>.003,i=this.state.bokehOpacity>.003&&this.state.bokehProgress>.001&&this.state.bokehProgress<.999;if(this.vortexGroup.visible=e,this.energyRingMesh.visible=e,this.corePearlMesh.visible=e,this.streaksLines.visible=e,e){const n=this.state.bokehProgress;this.vortexGroup.rotation.x=.08-n*.04,this.vortexGroup.rotation.y=-.14+n*.08,this.vortexGroup.rotation.z=-.25+n*1.65;const s=.85+Math.pow(n,1.35)*1.15;this.vortexGroup.scale.set(s,s,1),this.ribbonMaterials.forEach(c=>{c.uniforms.uTime.value=t,c.uniforms.uIntensity.value=this.state.curtainIntensity,c.uniforms.uAuroraShift.value=this.state.auroraShift});const o=.65+Yt.smoothstep(n,0,.85)*3.2;this.energyRingMesh.scale.set(o*1.12,o,1),this.energyRingMesh.rotation.z=-n*.45;const a=Yt.smoothstep(n,0,.12)*(1-Yt.smoothstep(n,.62,.94));this.energyRingMat.uniforms.uTime.value=t,this.energyRingMat.uniforms.uProgress.value=n,this.energyRingMat.uniforms.uOpacity.value=this.state.curtainIntensity*a,this.energyRingMat.uniforms.uAuroraShift.value=this.state.auroraShift;const l=1-Yt.smoothstep(n,.5,.88);this.corePearlMat.uniforms.uOpacity.value=this.state.curtainIntensity*l,this.corePearlMat.uniforms.uAuroraShift.value=this.state.auroraShift,this.streaksMat.uniforms.uTime.value=t,this.streaksMat.uniforms.uProgress.value=n,this.streaksMat.uniforms.uOpacity.value=this.state.curtainIntensity*(1-Yt.smoothstep(n,.6,.95)),this.streaksMat.uniforms.uAuroraShift.value=this.state.auroraShift}this.bokehPoints.visible=i,i&&(this.bokehMaterial.uniforms.uTime.value=t,this.bokehMaterial.uniforms.uProgress.value=this.state.bokehProgress,this.bokehMaterial.uniforms.uOpacity.value=this.state.bokehOpacity,this.bokehMaterial.uniforms.uAuroraShift.value=this.state.auroraShift)}}class hM{group=new ne;materials=[];constructor(t){[{x:-3.35,y:0,z:.95,rotY:.36,shape:"box",w:.88,h:.62,d:.82,bodyColor:"#3a142a",ribbonColor:"#ecd094",sheenColor:"#a84478"},{x:-3.32,y:.64,z:.92,rotY:.12,shape:"box",w:.52,h:.36,d:.5,bodyColor:"#bfb6ce",ribbonColor:"#c98ca7",sheenColor:"#f5eefc"},{x:-2.62,y:0,z:1.42,rotY:-.25,shape:"hatbox",w:.62,h:.44,d:.62,bodyColor:"#15203d",ribbonColor:"#f2d99f",sheenColor:"#4c75c4"},{x:-3.95,y:0,z:.25,rotY:.62,shape:"box",w:.68,h:.78,d:.66,bodyColor:"#123a40",ribbonColor:"#e8d4a6",sheenColor:"#4bc0b8"},{x:-2.68,y:0,z:.22,rotY:.85,shape:"box",w:.54,h:.32,d:.46,bodyColor:"#2d1c48",ribbonColor:"#e6e8f4",sheenColor:"#8d64d4"},{x:3.45,y:0,z:.82,rotY:-.42,shape:"box",w:.82,h:.56,d:.78,bodyColor:"#142340",ribbonColor:"#f0d49a",sheenColor:"#5688d6"},{x:3.48,y:.58,z:.8,rotY:-.15,shape:"hatbox",w:.46,h:.32,d:.46,bodyColor:"#441630",ribbonColor:"#f5dfad",sheenColor:"#c45288"},{x:2.88,y:0,z:1.25,rotY:.28,shape:"box",w:.58,h:.34,d:.54,bodyColor:"#bfb6ce",ribbonColor:"#d9b775",sheenColor:"#f5eefc"},{x:4.05,y:0,z:.08,rotY:-.7,shape:"box",w:.64,h:.7,d:.6,bodyColor:"#2b1944",ribbonColor:"#ebd098",sheenColor:"#986ae0"},{x:2.85,y:0,z:.05,rotY:-.2,shape:"box",w:.48,h:.3,d:.44,bodyColor:"#133d42",ribbonColor:"#f5b8d4",sheenColor:"#5eead4"},{x:1.85,y:0,z:-2.45,rotY:.48,shape:"box",w:.86,h:.6,d:.8,bodyColor:"#3f132c",ribbonColor:"#f2d99f",sheenColor:"#c44b86"},{x:1.82,y:.62,z:-2.42,rotY:.18,shape:"hatbox",w:.5,h:.36,d:.5,bodyColor:"#c2b9d1",ribbonColor:"#d4a668",sheenColor:"#f5eefc"},{x:2.68,y:0,z:-1.95,rotY:-.32,shape:"box",w:.62,h:.76,d:.6,bodyColor:"#113b40",ribbonColor:"#f0d8a8",sheenColor:"#52c8be"},{x:.92,y:0,z:-2.85,rotY:.75,shape:"hatbox",w:.66,h:.46,d:.66,bodyColor:"#1a2548",ribbonColor:"#f5c2dc",sheenColor:"#6b94e0"},{x:-1.35,y:0,z:-2.68,rotY:-.55,shape:"box",w:.74,h:.52,d:.68,bodyColor:"#2e1a4a",ribbonColor:"#f0d49a",sheenColor:"#9d6ee6"}].forEach(i=>this.buildGift(i,t))}buildGift(t,e){const i=new ne;i.position.set(t.x,t.y,t.z),i.rotation.y=t.rotY;const n=new ar({color:new Q(t.bodyColor),emissive:new Q(t.bodyColor),emissiveIntensity:.12,roughness:.78,metalness:.03,sheen:.75,sheenRoughness:.52,sheenColor:new Q(t.sheenColor),envMap:e,envMapIntensity:.65,transparent:!0,opacity:0}),s=new ar({color:new Q(t.ribbonColor),emissive:new Q(t.ribbonColor),emissiveIntensity:.24,roughness:.2,metalness:.88,clearcoat:.65,clearcoatRoughness:.16,envMap:e,envMapIntensity:2.1,transparent:!0,opacity:0});this.materials.push(n,s);const o=Math.min(.11,t.h*.24),a=t.h-o*.55,l=Math.max(.045,Math.min(t.w,t.d)*.11);if(t.shape==="hatbox"){const p=t.w*.5,x=new W(new Ue(p,p,a,32),n);x.position.y=a*.5,i.add(x);const y=new W(new Ue(p+.022,p+.022,o,32),n);y.position.y=t.h-o*.5,i.add(y);const _=new W(new te(p+.023,.008,10,36),s);_.rotation.x=Math.PI/2,_.position.y=t.h-o+.012,i.add(_);const S=new W(new ke(t.w+.055,t.h+.014,l),s);S.position.y=t.h*.5;const T=new W(new ke(l,t.h+.014,t.w+.055),s);T.position.y=t.h*.5,i.add(S,T)}else{const p=new W(new ke(t.w,a,t.d),n);p.position.y=a*.5,i.add(p);const x=new W(new ke(t.w+.036,o,t.d+.036),n);x.position.y=t.h-o*.5,i.add(x);const y=new W(new ke(t.w+.048,t.h+.014,l),s);y.position.y=t.h*.5;const _=new W(new ke(l,t.h+.014,t.d+.048),s);_.position.y=t.h*.5,i.add(y,_)}const c=new ne;c.position.y=t.h+.01;const h=Math.max(.065,Math.min(t.w,t.d)*.14),u=new te(h,l*.28,12,24);u.scale(1.25,.72,.65),[.25,Math.PI-.25,Math.PI*.5+.25,-Math.PI*.5-.25].forEach((p,x)=>{const y=new W(u,s),_=h*.85;y.position.set(Math.cos(p)*_,h*.45,Math.sin(p)*_),y.rotation.y=-p,y.rotation.z=x<2?.35:.28,c.add(y)});const f=new W(new ie(l*.52,14,14),s);f.position.y=l*.38,c.add(f);const v=new ke(h*1.45,.008,l*.75),g=new W(v,s);g.position.set(h*.85,.012,h*.45),g.rotation.y=-.45;const m=new W(v,s);m.position.set(-h*.8,.012,h*.55),m.rotation.y=.55,c.add(g,m),i.add(c),this.group.add(i)}update(t,e,i){const n=Yt.smoothstep(e,.7,.96)*(1-Yt.smoothstep(i,0,.32));this.group.visible=n>.01,this.group.visible&&this.materials.forEach(s=>{s.opacity=n;const o=n<.985;s.transparent!==o&&(s.transparent=o,s.depthWrite=!o,s.needsUpdate=!0)})}}const uM=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;   // 0 = dispersed stardust, 1 = crisp sculpted Santa & Reindeer (summon)
  uniform float uDissolve; // 0 = intact sculpture, 1 = poetic bottom-to-top aurora firefly ascension exit!
  uniform float uPose;     // 0 = idle, 1 = gallop up ribbon, 2 = joyful run/glide down ribbon
  uniform float uHandReach;// 0 = normal ride, 1 = Santa reaches arm forward to pluck / hand orb to Girl!

  attribute vec3 aColor;
  attribute float aSize;
  attribute float aSeed;
  attribute float aPart;   // 0 = body/santa/antlers, 1..4 = reindeer legs, 5 = cape/hat/reins, 6 = Santa reaching right arm!
  attribute vec3 aPivot;   // local joint pivot for articulated leg/arm animation

  varying vec3 vColor;
  varying float vAlpha;
  varying float vBokeh;

  void main() {
    vec3 pos = position;
    float origY = pos.y;

    // 1. Articulated GPU Leg & Body Motion
    float runWeight = clamp(1.0 - abs(uPose - 1.0), 0.0, 1.0);
    float slideWeight = clamp(uPose - 1.0, 0.0, 1.0);

    if (aPart >= 0.5 && aPart <= 4.5) {
      float stride = uTime * 19.0;
      float phaseSign = (aPart < 1.5 || aPart > 3.5) ? 1.0 : -1.0;
      float runAngle = sin(stride) * 0.68 * phaseSign;
      float isFront = step(aPart, 2.5);
      float slideAngle = mix(0.62, -0.68, isFront);
      float idleAngle = sin(uTime * 2.4 + aPart * 1.3) * 0.05;

      float ang = idleAngle * (1.0 - max(runWeight, slideWeight))
                + runAngle * runWeight
                + slideAngle * slideWeight;

      vec3 rel = pos - aPivot;
      float c = cos(ang);
      float s = sin(ang);
      pos.y = aPivot.y + rel.y * c - rel.z * s;
      pos.z = aPivot.z + rel.y * s + rel.z * c;
    } else if (aPart > 5.5) {
      float reach = clamp(uHandReach, 0.0, 1.0);
      vec3 rel = pos - aPivot;
      float ang = -reach * 0.65;
      float c = cos(ang);
      float s = sin(ang);
      pos.y = aPivot.y + rel.y * c - rel.z * s + reach * 0.04;
      pos.z = aPivot.z + rel.y * s + rel.z * c + reach * 0.14;
    } else if (aPart > 4.5) {
      float flutter = sin(uTime * 10.0 + aSeed * 12.0 - pos.z * 8.0) * (0.012 + 0.022 * max(runWeight, slideWeight));
      pos.x += flutter;
      pos.y += abs(flutter) * 0.5;
    }

    float gallopBob = abs(sin(uTime * 19.0)) * 0.055 * runWeight;
    pos.y += gallopBob;

    // 2. Magical Spiral Stardust Summon (uReveal: 0 -> 1)
    float rev = clamp(uReveal, 0.0, 1.0);
    float disperse = 1.0 - rev;
    float disperseSq = disperse * disperse;
    if (disperse > 0.001) {
      float swirlAng = disperse * (4.2 + aSeed * 3.5);
      float cs = cos(swirlAng);
      float sn = sin(swirlAng);
      vec2 xz = vec2(pos.x * cs - pos.z * sn, pos.x * sn + pos.z * cs);
      float expand = 1.0 + disperseSq * (1.4 + aSeed * 1.1);
      pos.x = xz.x * expand + sin(aSeed * 25.0 + uTime * 3.0) * disperseSq * 0.35;
      pos.z = xz.y * expand + cos(aSeed * 19.0 + uTime * 2.6) * disperseSq * 0.35;
      pos.y += disperseSq * (0.45 + aSeed * 0.95);
    }

    // 3. POETIC FAIRY-TALE EXIT: Bottom-to-Top Aurora Firefly Ascension (uDissolve: 0 -> 1)!
    // Hooves unravel FIRST into golden embers; crown antlers & Santa's hat linger a half-beat longer before ascending!
    float dis = clamp(uDissolve, 0.0, 1.0);
    float pDis = 0.0;
    if (dis > 0.001) {
      float hNorm = clamp(origY / 1.25, 0.0, 1.0);
      float delay = hNorm * 0.38 + aSeed * 0.22;
      pDis = smoothstep(delay, min(0.99, delay + 0.44), dis);

      // Silky helical Arctic night breeze curling upward into a ribbon of fireflies!
      float p2 = pDis * pDis;
      float ribbonAng = pDis * (2.6 + aSeed * 2.8) + aSeed * 6.2831;
      float windSpread = pDis * (0.18 + aSeed * 0.48) + p2 * 0.55;
      pos.x += cos(ribbonAng) * windSpread + sin(uTime * 2.8 + aSeed * 14.0) * pDis * 0.14;
      pos.z += sin(ribbonAng) * windSpread * 0.72 - p2 * 0.42;
      pos.y += pDis * (0.55 + aSeed * 0.75) + p2 * (1.25 + aSeed * 1.15);
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.2, -mvPos.z);
    float twinkle = 0.84 + 0.16 * sin(uTime * 7.2 + aSeed * 31.4);
    // Released fireflies stay fine & airy (no additive white blowout!) so individual gold/cyan/rose sparks shimmer clearly!
    float fireflySwell = 1.0 + sin(pDis * 3.14159) * (0.18 + aSeed * 0.28);
    float exitShrink = 1.0 - smoothstep(0.55, 1.0, pDis) * 0.55;
    gl_PointSize = clamp(
      aSize * uPixelRatio * (34.0 / dist) * (0.75 + 0.25 * rev) * fireflySwell * exitShrink,
      1.35,
      8.0
    );

    // Color metamorphosis during poetic exit: sculpture tones -> airy champagne-gold, arctic-cyan & rose fireflies!
    vec3 magicTint = mix(vec3(1.0, 0.90, 0.62), vec3(0.45, 0.96, 0.92), fract(aSeed * 7.3));
    vec3 baseCol = mix(magicTint * 1.12, aColor * twinkle, smoothstep(0.15, 0.85, rev));
    vec3 fireflyPalette = (aSeed < 0.40)
      ? vec3(1.00, 0.88, 0.56)   // warm champagne-gold ember
      : (aSeed < 0.74)
      ? vec3(0.38, 0.95, 0.92)   // arctic aurora cyan firefly
      : vec3(0.98, 0.58, 0.84);  // dreamcore rose stardust
    float sparkleTwinkle = 0.65 + 0.35 * sin(uTime * 13.0 + aSeed * 40.0);
    vColor = mix(baseCol, fireflyPalette * (0.72 + 0.28 * sparkleTwinkle), smoothstep(0.05, 0.50, pDis));

    // Soften additive density smoothly as particles release so zero white clump ever forms!
    float densityThin = mix(1.0, 0.38, smoothstep(0.04, 0.32, pDis));
    float exitAlpha = (1.0 - smoothstep(0.36, 1.0, pDis)) * densityThin;
    vAlpha = smoothstep(0.0, 0.35, rev) * exitAlpha * (0.86 + 0.14 * twinkle);
    vBokeh = smoothstep(0.12, 0.60, pDis);
  }
`,dM=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vBokeh;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;

    float core = exp(-d * d * 28.0);
    float halo = smoothstep(0.5, 0.05, d) * 0.34;
    // Delicate airy bokeh firefly dot + ultra-fine 4-point star glint!
    float softOrb = smoothstep(0.5, 0.14, d) * 0.42;
    float starGlint = (exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 4.8) + exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 4.8)) * 0.34;
    float shape = mix(core * 0.82 + halo, core * 0.72 + softOrb + starGlint, vBokeh);
    gl_FragColor = vec4(min(vColor * (0.88 + core * 0.28), vec3(1.08)), clamp(shape * vAlpha, 0.0, 0.88));
  }
`;function ir(r,t,e,i,n,s,o=0,a=0,l=0,c=0){r.positions.push(t,e,i),r.colors.push(n.r,n.g,n.b),r.sizes.push(s),r.seeds.push(Math.random()),r.parts.push(o),r.pivots.push(a,l,c)}function rn(r,t,e,i,n,s,o,a,l,c,h,u,d=0,f=[0,0,0],v=0){const g=new Q,m=Math.cos(v),p=Math.sin(v);for(let x=0;x<t;x++){const y=Math.random()*Math.PI*2,_=Math.acos(2*Math.random()-1),S=.84+Math.random()*.16,T=Math.sin(_)*Math.cos(y)*s*S,w=Math.cos(_)*o*S,A=Math.sin(_)*Math.sin(y)*a*S,M=w*m-A*p,b=w*p+A*m;g.copy(l).lerp(c,Math.random()),ir(r,e+T,i+M,n+b,g,h+Math.random()*(u-h),d,f[0],f[1],f[2])}}function qe(r,t,e,i,n,s,o,a,l,c=0,h=[0,0,0]){const u=new da(t),d=new E,f=new E,v=new E,g=new E,m=new E(0,1,0),p=new Q;for(let x=0;x<e;x++){const y=Math.random();u.getPoint(y,d),u.getTangent(y,f).normalize(),Math.abs(f.dot(m))>.94?v.set(1,0,0).cross(f).normalize():v.copy(m).cross(f).normalize(),g.copy(f).cross(v).normalize();const _=Yt.lerp(i,n,y)*(.76+Math.random()*.24),S=Math.random()*Math.PI*2,T=(v.x*Math.cos(S)+g.x*Math.sin(S))*_,w=(v.y*Math.cos(S)+g.y*Math.sin(S))*_,A=(v.z*Math.cos(S)+g.z*Math.sin(S))*_;p.copy(s).lerp(o,y),ir(r,d.x+T,d.y+w,d.z+A,p,a+Math.random()*(l-a),c,h[0],h[1],h[2])}}class fM{points;material;constructor(t){const e={positions:[],colors:[],sizes:[],seeds:[],parts:[],pivots:[]},i=new Q("#d89362"),n=new Q("#f0bc88"),s=new Q("#fae4cc"),o=new Q("#543528"),a=new Q("#ffe599"),l=new Q("#fff7d6"),c=new Q("#ff3868"),h=new Q("#eb2f52"),u=new Q("#b8193b"),d=new Q("#fff6f2"),f=new Q("#ffdcc8"),v=new Q("#2c2438"),g=new Q("#6ef5eb");qe(e,[new E(0,.43,-.28),new E(0,.4,-.1),new E(0,.43,.12),new E(0,.47,.25)],480,.135,.15,i,n,.85,1.35),rn(e,140,0,.34,.02,.11,.065,.23,s,n,.75,1.15),qe(e,[new E(0,.46,.2),new E(0,.6,.27),new E(0,.74,.32)],280,.11,.068,i,n,.82,1.32),rn(e,190,0,.78,.35,.082,.078,.105,n,i,.82,1.28),qe(e,[new E(0,.77,.39),new E(0,.74,.49),new E(0,.73,.54)],120,.062,.036,n,s,.75,1.15),rn(e,72,0,.74,.565,.036,.034,.034,c,new Q("#ff8aa6"),1.05,1.65),[-1,1].forEach(x=>{qe(e,[new E(x*.06,.83,.31),new E(x*.12,.89,.29),new E(x*.15,.92,.28)],48,.028,.01,i,s,.7,1.05)}),[-1,1].forEach(x=>{qe(e,[new E(x*.045,.84,.34),new E(x*.11,.96,.3),new E(x*.19,1.08,.26),new E(x*.23,1.2,.31)],150,.018,.008,a,l,.92,1.5),qe(e,[new E(x*.085,.92,.32),new E(x*.12,.99,.4),new E(x*.11,1.05,.44)],65,.013,.006,a,l,.85,1.35),qe(e,[new E(x*.15,1.02,.28),new E(x*.23,1.09,.35),new E(x*.26,1.15,.38)],65,.013,.006,a,l,.85,1.35),qe(e,[new E(x*.2,1.12,.28),new E(x*.27,1.21,.24)],48,.011,.006,a,l,.82,1.32)}),qe(e,[new E(0,.46,-.32),new E(0,.54,-.38),new E(0,.6,-.37)],68,.044,.022,i,d,.85,1.35),[{part:1,x:-.092,z:.18,isFront:!0},{part:2,x:.092,z:.18,isFront:!0},{part:3,x:-.095,z:-.22,isFront:!1},{part:4,x:.095,z:-.22,isFront:!1}].forEach(({part:x,x:y,z:_,isFront:S})=>{const T=[y,.36,_],w=S?[new E(y,.36,_),new E(y,.22,_+.02),new E(y,.08,_+.01),new E(y,.02,_+.03)]:[new E(y,.38,_),new E(y,.24,_-.04),new E(y,.1,_-.01),new E(y,.02,_+.01)];qe(e,w,145,.048,.02,i,n,.78,1.2,x,T),rn(e,28,y,.02,_+(S?.03:.01),.026,.022,.032,o,a,.78,1.15,x,T)}),rn(e,165,0,.45,-.03,.165,.1,.155,h,u,.85,1.3);for(let x=0;x<64;x++){const y=x/64*Math.PI*2;ir(e,Math.cos(y)*.168,.41+Math.sin(y*2)*.015,-.03+Math.sin(y)*.155,a,1.15)}for(let x=0;x<64;x++){const y=x/64*Math.PI*2,_=x%10===0;ir(e,Math.cos(y)*.115,.53+Math.sin(y)*.03,.24+Math.sin(y)*.105,_?l:h,_?1.75:1.05)}[-1,1].forEach(x=>{qe(e,[new E(x*.04,.73,.48),new E(x*.13,.68,.25),new E(x*.12,.76,.05)],52,.008,.008,a,g,.75,1.15,5)}),qe(e,[new E(0,.54,-.04),new E(0,.68,-.03),new E(0,.84,-.02)],380,.165,.115,u,h,.88,1.38),qe(e,[new E(0,.82,-.08),new E(0,.72,-.24),new E(0,.65,-.4)],220,.11,.18,h,u,.82,1.3,5);for(let x=0;x<84;x++){const y=x/84*Math.PI*2;ir(e,Math.cos(y)*.168,.545+(Math.random()-.5)*.025,-.04+Math.sin(y)*.158,d,1.22)}for(let x=0;x<56;x++){const y=x/56*Math.PI*2,_=Math.abs(y-Math.PI*.5)<.24;ir(e,Math.cos(y)*.148,.655,-.03+Math.sin(y)*.142,_?l:v,_?1.55:1.05)}qe(e,[new E(-.12,.8,-.02),new E(-.15,.75,.05),new E(-.12,.76,.11)],90,.045,.035,h,d,.82,1.2),qe(e,[new E(.12,.8,-.02),new E(.16,.88,.06),new E(.14,.94,.14)],110,.045,.036,h,d,.85,1.26,6,[.12,.8,-.02]),rn(e,130,0,.93,-.01,.092,.092,.09,f,new Q("#ffbca8"),.85,1.25),rn(e,190,0,.85,.055,.096,.105,.068,d,new Q("#eef6ff"),.92,1.38),[-1,1].forEach(x=>{rn(e,32,x*.042,.9,.082,.042,.02,.024,d,d,.85,1.2)});for(let x=0;x<84;x++){const y=x/84*Math.PI*2;ir(e,Math.cos(y)*.102,1+(Math.random()-.5)*.022,-.01+Math.sin(y)*.102,d,1.25)}qe(e,[new E(0,1.01,-.01),new E(0,1.13,-.04),new E(.02,1.21,-.13),new E(.04,1.18,-.22)],195,.098,.018,h,u,.85,1.32,5),rn(e,72,.04,1.17,-.24,.046,.046,.046,d,l,1,1.55,5);const p=new Jt;p.setAttribute("position",new Ot(e.positions,3)),p.setAttribute("aColor",new Ot(e.colors,3)),p.setAttribute("aSize",new Ot(e.sizes,1)),p.setAttribute("aSeed",new Ot(e.seeds,1)),p.setAttribute("aPart",new Ot(e.parts,1)),p.setAttribute("aPivot",new Ot(e.pivots,3)),this.material=new zt({vertexShader:uM,fragmentShader:dM,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uReveal:{value:0},uDissolve:{value:0},uPose:{value:0},uHandReach:{value:0}}}),this.points=new Zi(p,this.material),this.points.frustumCulled=!1,this.points.renderOrder=4}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}setReveal(t){this.material.uniforms.uReveal.value=t}setDissolve(t){this.material.uniforms.uDissolve.value=t}setPose(t){this.material.uniforms.uPose.value=t}setHandReach(t){this.material.uniforms.uHandReach.value=t}update(t){this.material.uniforms.uTime.value=t}}const pM=`
  uniform float uPixelRatio;
  attribute float aFrac;
  attribute float aSize;
  varying float vFrac;
  void main() {
    vFrac = aFrac;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(1.2, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (44.0 / dist), 1.5, 14.0);
  }
`,mM=`
  uniform float uOpacity;
  uniform float uSliding;
  varying float vFrac;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;
    float core = exp(-r * r * 30.0);
    float fade = vFrac * vFrac;
    vec3 cGold = vec3(1.00, 0.90, 0.65);
    vec3 cCyan = vec3(0.45, 0.96, 0.92);
    vec3 cRose = vec3(1.00, 0.64, 0.86);
    vec3 col = mix(mix(cRose, cGold, vFrac), mix(cCyan, cGold, vFrac), uSliding);
    gl_FragColor = vec4(min(col * (0.95 + core * 0.7), vec3(1.6)), core * fade * uOpacity);
  }
`,Oo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,gM=`
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    if (uOpacity <= 0.002) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;
    float core = exp(-r * r * 26.0) * 0.48;
    float halo = exp(-r * r * 5.2) * 0.28;
    float rayH = exp(-abs(p.y) * 30.0) * exp(-abs(p.x) * 3.0) * 0.52;
    float rayV = exp(-abs(p.x) * 30.0) * exp(-abs(p.y) * 3.0) * 0.52;
    float dr = (r - 0.58) * 20.0;
    float ring = exp(-(dr * dr)) * 0.42;
    vec3 col = mix(vec3(0.45, 0.95, 0.92), vec3(1.0, 0.88, 0.68), 0.5 + 0.5 * sin(uTime * 3.0 + r * 4.0));
    col = mix(col, vec3(1.0, 0.96, 0.99), clamp(core * 0.6, 0.0, 1.0));
    float lum = core + halo + rayH + rayV + ring;
    gl_FragColor = vec4(min(col * lum, vec3(1.05)), clamp(lum * smoothstep(1.0, 0.65, r) * uOpacity, 0.0, 0.82));
  }
`,vM=`
  uniform float uProgress;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    if (uOpacity <= 0.002) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;
    float r1 = 0.14 + uProgress * 0.78;
    float r2 = 0.06 + max(0.0, uProgress - 0.26) * 0.80;
    float d1 = (r - r1) * 28.0;
    float d2 = (r - r2) * 30.0;
    float ring1 = exp(-(d1 * d1)) * smoothstep(1.0, 0.14, uProgress);
    float ring2 = exp(-(d2 * d2)) * smoothstep(0.26, 0.38, uProgress) * smoothstep(1.0, 0.28, uProgress);
    vec3 col = mix(vec3(1.0, 0.88, 0.58), vec3(0.45, 0.94, 0.92), smoothstep(0.14, 0.85, r));
    float lum = ring1 * 0.62 + ring2 * 0.48;
    gl_FragColor = vec4(min(col * lum, vec3(0.76)), clamp(lum * uOpacity, 0.0, 0.78));
  }
`,_M=`
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,xM=`
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    float ndotv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.8);
    vec3 rimCol = mix(
      vec3(0.36, 0.92, 0.88),
      vec3(0.95, 0.56, 0.84),
      0.5 + 0.5 * sin(uTime * 1.8 + vLocalPos.y * 8.0)
    );
    // Clamped cleanly below bloom threshold -> razor-crisp crystal glass rim with ZERO light pollution!
    gl_FragColor = vec4(min(rimCol * 0.88, vec3(0.72)), clamp(fresnel * 0.76, 0.0, 0.78));
  }
`;function sn(r,t,e,i){const a=r*Math.PI*2*5.5+t,l=3.45*Math.pow(Math.max(.04,1-r*.94),.92)+.22,c=-.22*(1-Math.abs(Math.sin(a*3.5)))*(1-r*.65),h=a-e,u=.62+r*(9.05-.55)+c;return i.set(Math.cos(h)*l,u,Math.sin(h)*l),i}function Es(r,t,e,i,n=.58,s=14,o=10){const a=new da(r),l=a.computeFrenetFrames(s,!1),c=[],h=[],u=new E,d=new E;for(let g=0;g<=s;g++){const m=g/s;a.getPointAt(m,u);const p=l.normals[g],x=l.binormals[g],y=m<.42?Yt.lerp(t,e,Math.sin(m/.42*Math.PI*.5)):Yt.lerp(e,i,Math.pow((m-.42)/.58,1.35));for(let _=0;_<=o;_++){const S=_/o*Math.PI*2,T=Math.cos(S)*y*1.28,w=Math.sin(S)*y*n;d.copy(u).addScaledVector(p,w).addScaledVector(x,T),c.push(d.x,d.y,d.z)}}const f=o+1;for(let g=0;g<s;g++)for(let m=0;m<o;m++){const p=g*f+m,x=(g+1)*f+m,y=(g+1)*f+(m+1),_=g*f+(m+1);h.push(p,x,_,x,y,_)}const v=new Jt;return v.setAttribute("position",new Ot(c,3)),v.setIndex(h),v.computeVertexNormals(),v}function Fu(r){const t=[];for(let i=0;i<=20;i++){const n=i/20,s=(n-.5)*Math.PI;let o=Math.cos(s)*r;const a=Math.sin(s)*r*.97;if(n<.42){const l=n/.42;o*=.85+.15*Math.sin(l*Math.PI*.5)}else n<.62&&(o*=1.02);t.push(new et(Math.max(.001,o),a))}return new An(t,32)}function Uo(r,t,e,i,n){const s=new E().subVectors(t,r),o=s.length(),a=new Ue(e,i,o,14),l=new W(a,n);return l.position.copy(r).add(t).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new E(0,-1,0),s.normalize()),l}function Nu(r,t,e,i,n){const s=e*.92,o=e*.34,a=t-e*.05;[-1,1].forEach(h=>{const u=new W(new ie(e*.15,12,10),n.skin);u.scale.set(.55,.92,.62),u.position.set(h*e*.94,t-e*.07,-e*.04),r.add(u)}),[-1,1].forEach(h=>{const u=h*o,d=new ne;d.position.set(u,a,s),d.rotation.y=h*.24;const f=e*(i?.162:.142),v=new W(new ie(f,16,14),n.iris);v.scale.set(.92,1.12,.42),d.add(v);const g=new W(new te(f*1.02,e*(i?.026:.02),8,16,Math.PI*.92),n.lash);if(g.rotation.z=.12,g.position.set(0,f*.14,f*.32),d.add(g),i){const _=new W(new Un(e*.02,e*.07,6),n.lash);_.position.set(h*f*.98,f*.42,f*.22),_.rotation.z=-h*.85,d.add(_)}const m=new W(new ie(f*.32,10,10),n.catchlight);m.scale.set(1,1,.45),m.position.set(-f*.28,f*.34,f*.42),d.add(m);const p=new W(new ie(f*.16,8,8),n.catchlight);p.scale.set(1,1,.45),p.position.set(f*.24,-f*.3,f*.4),d.add(p);const x=new W(new te(f*1.15,e*.016,6,14,Math.PI*.58),n.brow);x.rotation.z=Math.PI*.21,x.position.set(0,f*1.12,f*.12),d.add(x),r.add(d);const y=new W(new ie(e*(i?.15:.115),12,10),n.blush);y.scale.set(1.25,.65,.22),y.position.set(h*e*.54,t-e*.25,e*.82),y.rotation.y=h*.42,r.add(y)});const l=new W(new ie(e*.055,12,10),n.skin);l.scale.set(.95,.85,1.15),l.position.set(0,t-e*.17,e*.99),r.add(l);const c=new W(new te(e*.15,e*.018,8,16,Math.PI*.72),n.lip);c.rotation.z=Math.PI+Math.PI*.14,c.position.set(0,t-e*.25,e*.935),r.add(c)}class yM{group=new ne;coupleGroup=new ne;boyGroup=new ne;girlGroup=new ne;girlOuterArm=new ne;boyOuterArm=new ne;coupleMaterials=[];catchlightMat;lanternGlowMat;clearingGlowMat;handHeartMat;handHeartPlane;whistleWaveMat;whistleWavePlane;coupleSpotLight;courierGroup=new ne;particleCourier;carriedOrbGroup=new ne;carriedOrbRimMat;carriedOrbCoreGem;carriedOrbGalaxy;carriedOrbBloomMat;carriedOrbPlane;trailPoints;trailPositions;trailMat;trailHistory=[];trailLen=58;isCoupleUnlocked=!1;isFetching=!1;coupleReveal=0;courierReveal=0;courierDissolve=0;courierPoseVal=0;santaHandReachVal=0;courierPose="idle";girlReceiveAmount=0;boyWhistleAmount=0;boyLookUpAmount=0;finalePointTarget=0;finalePointAmount=0;summonCourierPos=new E(1.42,.08,2.55);girlReceiveWorldPos=new E(.58,.88,2.96);santaLocalHandOffset=new E(.18,1.18,.24);tmpVecA=new E;tmpVecB=new E;tmpVecC=new E;tmpHandWorld=new E;constructor(t,e){const i=(X,it={})=>{const at=new ar({color:new Q(X),emissive:new Q(it.emissive??X),emissiveIntensity:it.emissiveIntensity??.14,roughness:it.roughness??.62,metalness:it.metalness??.04,sheen:it.sheen??.65,sheenRoughness:.48,sheenColor:new Q(it.sheenColor??"#fff0f6"),clearcoat:it.clearcoat??.12,envMap:t,envMapIntensity:.5,transparent:!0,opacity:0});return this.coupleMaterials.push(at),at};this.coupleGroup.position.set(0,.04,2.75),this.coupleGroup.visible=!1,this.group.add(this.coupleGroup);const n=i("#ecc4ae",{roughness:.52,emissive:"#784e3d",emissiveIntensity:.07,sheen:.25,clearcoat:.15}),s=i("#1a2342",{roughness:.12,emissive:"#0e1630",emissiveIntensity:.15,clearcoat:1}),o=i("#2a1c3b",{roughness:.12,emissive:"#1d1030",emissiveIntensity:.16,clearcoat:1}),a=i("#1b121c",{roughness:.42,emissive:"#100a12",emissiveIntensity:.06}),l=i("#ea8fa8",{roughness:.72,emissive:"#b55678",emissiveIntensity:.1}),c=i("#d46d7a",{roughness:.45,emissive:"#943c4a",emissiveIntensity:.1});this.catchlightMat=new ti({color:"#ffffff",transparent:!0,opacity:0});const h=i("#241a2e",{roughness:.46,emissive:"#171020",emissiveIntensity:.12,sheen:.85,sheenColor:"#8d7db5",clearcoat:.25}),u=i("#422733",{roughness:.44,emissive:"#26141e",emissiveIntensity:.13,sheen:.9,sheenColor:"#c88ba2",clearcoat:.28}),d=i("#182b56",{roughness:.74,emissive:"#101f42",emissiveIntensity:.19,sheenColor:"#6da0f5"}),f=i("#132245",{roughness:.68,emissive:"#0c1836",emissiveIntensity:.18,sheenColor:"#8eb5ff"}),v=i("#e3d7ce",{roughness:.8,emissive:"#75685e",emissiveIntensity:.1,sheenColor:"#fff5ec"}),g=i("#9e2046",{roughness:.8,emissive:"#6e1432",emissiveIntensity:.22,sheenColor:"#f7a4c6"}),m=i("#222638",{roughness:.72,emissive:"#141724",emissiveIntensity:.12}),p=i("#2c1d22",{roughness:.42,emissive:"#180f12",emissiveIntensity:.1,clearcoat:.35}),x=i("#c8b2ba",{roughness:.8,emissive:"#594850",emissiveIntensity:.06,sheenColor:"#f5cde0"}),y=i("#baa0ac",{roughness:.78,emissive:"#54424c",emissiveIntensity:.07,sheenColor:"#f5c2dc"}),_=i("#cf5e8c",{roughness:.72,emissive:"#7d2f50",emissiveIntensity:.14,sheenColor:"#ffbdd8"}),S=i("#d6c8ce",{roughness:.86,emissive:"#665a60",emissiveIntensity:.07,sheenColor:"#ffeef6"}),T=i("#6b2d47",{roughness:.56,emissive:"#42192b",emissiveIntensity:.15,sheenColor:"#e88eb2"}),w=i("#e5c47c",{roughness:.22,metalness:.86,emissive:"#8f6620",emissiveIntensity:.24,clearcoat:.7});this.boyGroup.position.set(-.29,0,0),this.boyGroup.rotation.y=.09,[-.075,.075].forEach(X=>{const it=new W(new Ue(.056,.048,.26,14),m);it.position.set(X,.27,0),this.boyGroup.add(it);const at=new W(new Ue(.05,.046,.14,14),p);at.position.set(X,.08,.005),this.boyGroup.add(at);const ct=new W(new ie(.052,14,12),p);ct.scale.set(.95,.65,1.45),ct.position.set(X,.035,.036),this.boyGroup.add(ct);const Rt=new W(new te(.049,.014,8,16),v);Rt.rotation.x=Math.PI/2,Rt.position.set(X,.15,.005),this.boyGroup.add(Rt)});const A=[new et(.001,.3),new et(.225,.3),new et(.195,.48),new et(.155,.64),new et(.172,.8),new et(.162,.91),new et(.092,.96),new et(.001,.96)];this.boyGroup.add(new W(new An(A,28),d));const M=new W(new Ue(.072,.082,.09,18),v);M.position.y=.975;const b=new W(new Ue(.045,.052,.12,18),n);b.position.y=1.035,this.boyGroup.add(M,b),[-1,1].forEach(X=>{const it=new W(new ke(.068,.21,.024),f);it.position.set(X*.062,.83,.148),it.rotation.z=X*.24,it.rotation.y=X*.28,this.boyGroup.add(it),[.54,.66,.77].forEach(at=>{const ct=new W(new ie(.017,10,10),w);ct.scale.set(1,1,.55),ct.position.set(X*.052,at,.168-(at-.54)*.04),this.boyGroup.add(ct)})});const R=new W(new te(.158,.018,10,28),p);R.rotation.x=Math.PI/2,R.position.y=.63;const U=new W(new ke(.056,.044,.02),w);U.position.set(0,.63,.168),this.boyGroup.add(R,U);const I=new W(new te(.114,.04,14,28),g);I.rotation.x=Math.PI/2,I.position.y=.96;const V=new da([new E(.075,.935,.125),new E(.095,.8,.168),new E(.115,.66,.162)]),k=new W(new Dc(V,14,.032,10,!1),g);k.scale.set(1.25,1,.52),this.boyGroup.add(I,k);const O=1.195,G=.168,B=new W(Fu(G),n);B.position.y=O,this.boyGroup.add(B),Nu(this.boyGroup,O,G,!1,{skin:n,iris:s,lash:a,catchlight:this.catchlightMat,blush:l,lip:c,brow:h});const J=new W(new ie(G*1.075,28,22,0,Math.PI*2,0,Math.PI*.62),h);J.scale.set(1.03,1.04,1.04),J.position.set(0,O+.018,-.02),J.rotation.x=-.3,this.boyGroup.add(J);const st=new W(new ie(G*1.06,22,18),h);st.scale.set(1.04,.94,.88),st.position.set(0,O+.004,-.052),this.boyGroup.add(st),[{pts:[[-.052,.148,.068],[.025,.132,.148],[.07,.068,.174],[.032,.025,.168]],r0:.03,rm:.038,r1:.007},{pts:[[-.042,.152,.058],[.062,.136,.134],[.124,.072,.144],[.106,.018,.145]],r0:.032,rm:.04,r1:.008},{pts:[[-.028,.156,.028],[.096,.14,.095],[.164,.062,.088],[.154,-.026,.08]],r0:.032,rm:.04,r1:.008},{pts:[[-.05,.146,.072],[-.018,.118,.16],[-.008,.052,.176]],r0:.024,rm:.028,r1:.006},{pts:[[-.058,.148,.062],[-.118,.124,.13],[-.142,.054,.14],[-.112,.014,.146]],r0:.03,rm:.038,r1:.007},{pts:[[-.062,.154,.026],[-.148,.126,.076],[-.174,.042,.068],[-.16,-.038,.062]],r0:.032,rm:.039,r1:.008},{pts:[[-.155,.035,.04],[-.164,-.045,.042],[-.145,-.105,.028]],r0:.024,rm:.024,r1:.006},{pts:[[.155,.035,.04],[.164,-.045,.042],[.145,-.105,.028]],r0:.024,rm:.024,r1:.006},{pts:[[-.095,.04,-.148],[-.102,-.08,-.152],[-.085,-.165,-.128]],r0:.034,rm:.036,r1:.009},{pts:[[0,.05,-.165],[0,-.08,-.168],[0,-.172,-.135]],r0:.038,rm:.04,r1:.01},{pts:[[.095,.04,-.148],[.102,-.08,-.152],[.085,-.165,-.128]],r0:.034,rm:.036,r1:.009}].forEach(({pts:X,r0:it,rm:at,r1:ct})=>{const Rt=X.map(([Nt,Dt,$t])=>new E(Nt,O+Dt,$t));this.boyGroup.add(new W(Es(Rt,it,at,ct,.62,12,9),h))}),this.boyOuterArm.position.set(-.168,.885,.01);const Ct=Uo(new E(0,0,0),new E(-.025,-.32,.025),.048,.042,d),Gt=new W(new te(.044,.012,8,16),f);Gt.rotation.x=Math.PI/2,Gt.position.set(-.025,-.32,.025);const Y=new W(new ie(.044,12,12),g);Y.scale.set(.92,1.12,.88),Y.position.set(-.028,-.365,.032),this.boyOuterArm.add(Ct,Gt,Y),this.boyGroup.add(this.boyOuterArm);const K=new E(.158,.885,.01),mt=new E(.275,.545,.088),ot=Uo(K,mt,.047,.04,d),bt=new W(new te(.042,.011,8,16),f);bt.rotation.x=Math.PI/2,bt.position.copy(mt).add(new E(-.012,.028,-.008)),this.boyGroup.add(ot,bt),this.whistleWaveMat=new zt({vertexShader:Oo,fragmentShader:vM,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:le,uniforms:{uProgress:{value:0},uOpacity:{value:0}}}),this.whistleWavePlane=new W(new ei(1.75,1.75),this.whistleWaveMat),this.whistleWavePlane.position.set(.22,O+.18,.28),this.whistleWavePlane.renderOrder=6,this.boyGroup.add(this.whistleWavePlane);const wt=new ne;wt.position.set(-.34,0,.18);const St=new W(new Ue(.065,.078,.035,14),w);St.position.y=.018;const Qt=new W(new Un(.072,.055,14),w);Qt.position.y=.165;const qt=new W(new te(.042,.007,8,16,Math.PI),w);qt.position.y=.195,this.lanternGlowMat=new ti({color:"#ffe3a3",transparent:!0,opacity:0});const kt=new W(new Ue(.046,.046,.11,14),this.lanternGlowMat);kt.position.y=.088,wt.add(St,Qt,qt,kt),this.boyGroup.add(wt),this.coupleGroup.add(this.boyGroup),this.girlGroup.position.set(.29,0,0),this.girlGroup.rotation.y=-.09,[-.068,.068].forEach(X=>{const it=new W(new Ue(.044,.038,.25,14),v);it.position.set(X,.24,0),this.girlGroup.add(it);const at=new W(new Ue(.044,.04,.13,14),T);at.position.set(X,.075,.004),this.girlGroup.add(at);const ct=new W(new ie(.045,14,12),T);ct.scale.set(.95,.65,1.42),ct.position.set(X,.032,.032),this.girlGroup.add(ct);const Rt=new W(new te(.045,.015,8,16),S);Rt.rotation.x=Math.PI/2,Rt.position.set(X,.145,.004),this.girlGroup.add(Rt)});const L=[new et(.001,.26),new et(.275,.26),new et(.245,.4),new et(.185,.56),new et(.132,.68),new et(.148,.8),new et(.136,.89),new et(.078,.935),new et(.001,.935)];this.girlGroup.add(new W(new An(L,30),x));const me=[new et(.068,.915),new et(.062,.955),new et(.056,.992),new et(.052,1.005),new et(.042,1.005)],Et=new W(new An(me,22),v),Pt=new W(new te(.054,.013,10,22),v);Pt.rotation.x=Math.PI/2,Pt.position.y=.998;const _t=new W(new te(.062,.004,8,22),w);_t.rotation.x=Math.PI/2+.18,_t.position.set(0,.968,.006);const Kt=new W(new ie(.014,12,10),w);Kt.position.set(0,.956,.068);const Tt=new W(new Ue(.039,.044,.11,20),n);Tt.position.y=1.032,this.girlGroup.add(Et,Pt,_t,Kt,Tt);const D=[new et(.078,.925),new et(.175,.84),new et(.215,.72)];this.girlGroup.add(new W(new An(D,28),y));const C=new W(new te(.212,.02,10,28),S);C.rotation.x=Math.PI/2,C.position.y=.72,this.girlGroup.add(C);const H=new W(new te(.095,.032,12,24),S);H.rotation.x=Math.PI/2,H.position.y=.932,this.girlGroup.add(H);const tt=new W(new te(.272,.028,12,32),S);tt.rotation.x=Math.PI/2,tt.position.y=.265,this.girlGroup.add(tt);const rt=new W(new te(.136,.022,10,28),_);rt.rotation.x=Math.PI/2,rt.position.y=.675,this.girlGroup.add(rt);const $=new ne;$.position.set(.04,.675,.142),[-1,1].forEach(X=>{const it=new W(new te(.028,.011,8,16),_);it.scale.set(1.25,.75,.7),it.position.set(X*.028,.004,.006),it.rotation.z=X*.22,$.add(it);const at=new W(new ke(.022,.105,.008),_);at.position.set(X*.024,-.055,.005),at.rotation.z=-X*.22,$.add(at)}),$.add(new W(new ie(.018,10,10),w)),this.girlGroup.add($);const ut=1.155,ht=.162,yt=new W(Fu(ht),n);yt.position.y=ut,this.girlGroup.add(yt),Nu(this.girlGroup,ut,ht,!0,{skin:n,iris:o,lash:a,catchlight:this.catchlightMat,blush:l,lip:c,brow:u});const Lt=new W(new ie(ht*1.06,26,20,0,Math.PI*2,0,Math.PI*.62),u);Lt.position.set(0,ut+.022,-.018),Lt.rotation.x=-.26,this.girlGroup.add(Lt),[{pts:[[-.015,.152,.058],[-.09,.126,.136],[-.126,.056,.146],[-.132,.004,.134]],r0:.028,rm:.034,r1:.007},{pts:[[-.012,.154,.064],[-.058,.122,.154],[-.074,.046,.165]],r0:.025,rm:.031,r1:.006},{pts:[[-.004,.156,.068],[-.018,.12,.162],[-.022,.044,.172]],r0:.024,rm:.03,r1:.006},{pts:[[.008,.156,.068],[.024,.12,.162],[.026,.045,.172]],r0:.024,rm:.03,r1:.006},{pts:[[.015,.154,.062],[.064,.122,.152],[.08,.048,.162]],r0:.025,rm:.031,r1:.006},{pts:[[.018,.152,.054],[.096,.126,.134],[.128,.056,.144],[.134,.004,.132]],r0:.028,rm:.034,r1:.007}].forEach(({pts:X,r0:it,rm:at,r1:ct})=>{const Rt=X.map(([Nt,Dt,$t])=>new E(Nt,ut+Dt,$t));this.girlGroup.add(new W(Es(Rt,it,at,ct,.52,12,9),u))}),[-1,1].forEach(X=>{const it=[new E(X*.135,ut+.075,.042),new E(X*.172,ut-.055,.062),new E(X*.162,ut-.195,.078),new E(X*.138,ut-.305,.092)];this.girlGroup.add(new W(Es(it,.032,.036,.008,.58,14,10),u));const at=[new E(X*.148,ut+.045,-.015),new E(X*.188,ut-.105,-.01),new E(X*.196,ut-.255,.022),new E(X*.165,ut-.385,.045)];this.girlGroup.add(new W(Es(at,.034,.04,.01,.6,14,10),u))}),[-.135,-.09,-.045,0,.045,.09,.135].forEach((X,it)=>{const at=(it%2===0?1:-1)*.02,ct=[new E(X*.92,ut+.065,-.098),new E(X*1.12,ut-.095,-.158+at*.5),new E(X*1.24,ut-.255,-.148-at),new E(X*1.32,ut-.405,-.182+at),new E(X*1.22,ut-.505,-.165)];this.girlGroup.add(new W(Es(ct,.038,.048,.011,.62,16,10),u))});const dt=new ne;dt.position.set(.03,ut+.142,-.016),dt.rotation.z=-.22,dt.rotation.x=-.1;const It=new W(new te(.14,.021,10,26),_);It.rotation.x=Math.PI/2,It.position.y=-.015;const Ut=new W(new ie(.178,24,16),_);Ut.scale.set(1.08,.46,1.08),Ut.position.y=.022;const Mt=new W(new ie(.038,12,12),S);Mt.position.set(0,.11,0);const jt=new W(new Yr(.025,0),w);jt.scale.set(1,1,.45),jt.position.set(.115,.015,.125),dt.add(It,Ut,Mt,jt),this.girlGroup.add(dt);const Ht=new E(-.142,.84,.01),he=new E(-.275,.545,.088),F=Uo(Ht,he,.042,.036,x),ft=new W(new te(.039,.013,8,16),S);ft.rotation.x=Math.PI/2,ft.position.copy(he).add(new E(.012,.026,-.008)),this.girlGroup.add(F,ft),this.girlOuterArm.position.set(.148,.84,.01);const Z=Uo(new E(0,0,0),new E(.03,-.29,.025),.042,.036,x),nt=new W(new te(.039,.014,8,16),S);nt.rotation.x=Math.PI/2,nt.position.set(.03,-.29,.025);const xt=new W(new ie(.04,12,12),_);xt.scale.set(.92,1.1,.88),xt.position.set(.034,-.33,.03),this.girlOuterArm.add(Z,nt,xt),this.girlGroup.add(this.girlOuterArm),this.coupleGroup.add(this.girlGroup);const vt=new ne;vt.position.set(0,.535,.092);const Bt=new W(new ie(.044,14,12),g);Bt.scale.set(1.12,.92,.92),Bt.position.set(-.022,0,.005);const ve=new W(new ie(.041,14,12),_);ve.scale.set(1.1,.9,.92),ve.position.set(.022,-.004,.012),vt.add(Bt,ve),this.coupleGroup.add(vt),this.handHeartMat=new zt({vertexShader:Oo,fragmentShader:`
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          if (uOpacity <= 0.002) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;
          float core = exp(-r * r * 18.0) * 0.52;
          float rayH = exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 3.5) * 0.35;
          float rayV = exp(-abs(p.x) * 24.0) * exp(-abs(p.y) * 3.5) * 0.35;
          float pulse = 0.72 + 0.28 * sin(uTime * 2.6);
          vec3 col = mix(vec3(1.0, 0.72, 0.86), vec3(1.0, 0.92, 0.72), core);
          float lum = (core + rayH + rayV) * pulse;
          gl_FragColor = vec4(col * lum, clamp(lum * uOpacity, 0.0, 0.65));
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1,blending:le,uniforms:{uOpacity:{value:0},uTime:{value:0}}}),this.handHeartPlane=new W(new ei(.42,.42),this.handHeartMat),this.handHeartPlane.position.set(0,.62,.14),this.handHeartPlane.renderOrder=4,this.coupleGroup.add(this.handHeartPlane),this.coupleSpotLight=new pd("#ffdca8",0,6.2,1.6),this.coupleSpotLight.position.set(0,2.35,2.25),this.coupleGroup.add(this.coupleSpotLight),this.clearingGlowMat=new zt({vertexShader:Oo,fragmentShader:`
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          if (uOpacity <= 0.002) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;
          float pool = exp(-r * r * 4.5) * 0.24;
          float dr = (r - 0.72) * 26.0;
          float rim = exp(-(dr * dr)) * 0.20 * (0.85 + 0.15 * sin(uTime * 2.0));
          vec3 col = mix(vec3(1.0, 0.88, 0.68), vec3(0.56, 0.92, 0.94), smoothstep(0.3, 0.9, r));
          gl_FragColor = vec4(col * (pool + rim), clamp((pool + rim) * uOpacity, 0.0, 0.48));
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1,blending:le,uniforms:{uOpacity:{value:0},uTime:{value:0}}});const Ae=new W(new ei(3.2,3.2),this.clearingGlowMat);Ae.rotation.x=-Math.PI/2,Ae.position.set(0,.03,.02),Ae.renderOrder=1,this.coupleGroup.add(Ae),this.particleCourier=new fM(e),this.courierGroup.add(this.particleCourier.points),this.courierGroup.position.copy(this.summonCourierPos),this.courierGroup.scale.setScalar(1.22),this.courierGroup.visible=!1,this.group.add(this.courierGroup),this.carriedOrbGroup.visible=!1;const Zt=.142,ri=new W(new ie(Zt,36,32),new ar({color:new Q("#d8f0ff"),emissive:new Q("#283c68"),emissiveIntensity:.14,roughness:.02,metalness:.04,ior:1.54,clearcoat:1,clearcoatRoughness:.02,iridescence:1,iridescenceIOR:1.42,envMap:t,envMapIntensity:1.8,transparent:!0,opacity:.22,depthWrite:!1}));ri.renderOrder=4,this.carriedOrbGroup.add(ri),this.carriedOrbRimMat=new zt({vertexShader:_M,fragmentShader:xM,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0}}});const Ei=new W(new ie(Zt+.003,32,28),this.carriedOrbRimMat);Ei.renderOrder=5,this.carriedOrbGroup.add(Ei);const us=new Yr(.046,0);us.scale(.82,1.38,.82);const ds=new ar({color:new Q("#c8f6ff"),emissive:new Q("#80d4f8"),emissiveIntensity:.44,roughness:.06,metalness:.22,clearcoat:1,iridescence:1,envMap:t,envMapIntensity:1.9});this.carriedOrbCoreGem=new W(us,ds),this.carriedOrbGroup.add(this.carriedOrbCoreGem);const Oi=40,_n=new Float32Array(Oi*3),kn=new Float32Array(Oi*3),Js=new Q("#67e8f9"),xr=new Q("#f472b6"),Qs=new Q("#fde68a"),$i=new Q;for(let X=0;X<Oi;X++){const it=.032+Math.random()*.078,at=Math.random()*Math.PI*2,ct=(Math.random()-.5)*.14;_n[X*3]=Math.cos(at)*it,_n[X*3+1]=ct,_n[X*3+2]=Math.sin(at)*it,$i.copy(X%3===0?Js:X%3===1?xr:Qs),kn[X*3]=$i.r,kn[X*3+1]=$i.g,kn[X*3+2]=$i.b}const yr=new Jt;yr.setAttribute("position",new At(_n,3)),yr.setAttribute("color",new At(kn,3)),this.carriedOrbGalaxy=new Zi(yr,new cd({size:.02,vertexColors:!0,transparent:!0,opacity:.9,blending:le,depthWrite:!1})),this.carriedOrbGroup.add(this.carriedOrbGalaxy);const Hi=new Lc({color:new Q("#f2d69b"),metalness:.94,roughness:.16,envMap:t,envMapIntensity:2,emissive:new Q("#704e18"),emissiveIntensity:.3}),to=new W(new te(Zt+.006,.0036,8,42),Hi);to.rotation.x=Math.PI/2;const fs=new W(new te(Zt+.007,.0032,8,42),Hi);fs.rotation.y=Math.PI*.25,fs.rotation.x=.18;const ps=new W(new te(Zt+.007,.0032,8,42),Hi);ps.rotation.y=-Math.PI*.25,ps.rotation.x=-.18;const ms=new W(new te(.048,.008,10,24),Hi);ms.rotation.x=Math.PI/2,ms.position.y=Zt-.006;const eo=new W(new Ue(.024,.046,.042,14),Hi);eo.position.y=Zt+.014;const io=new W(new te(.017,.0045,8,18),Hi);io.position.y=Zt+.044;const P=new W(new Un(.032,.03,10),Hi);P.rotation.x=Math.PI,P.position.y=-.15;const N=new W(new Yr(.022,0),ds);N.scale.set(.75,1.55,.75),N.position.y=-.188,this.carriedOrbGroup.add(to,fs,ps,ms,eo,io,P,N),this.carriedOrbBloomMat=new zt({vertexShader:Oo,fragmentShader:gM,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:le,uniforms:{uOpacity:{value:0},uTime:{value:0}}}),this.carriedOrbPlane=new W(new ei(1.75,1.75),this.carriedOrbBloomMat),this.carriedOrbPlane.renderOrder=6,this.carriedOrbGroup.add(this.carriedOrbPlane),this.group.add(this.carriedOrbGroup),this.trailPositions=new Float32Array(this.trailLen*3);const q=new Float32Array(this.trailLen),j=new Float32Array(this.trailLen);for(let X=0;X<this.trailLen;X++){const it=X/(this.trailLen-1);q[X]=it,j[X]=.55+it*it*2.2,this.trailHistory.push(this.summonCourierPos.clone())}const z=new Jt;z.setAttribute("position",new At(this.trailPositions,3)),z.setAttribute("aFrac",new At(q,1)),z.setAttribute("aSize",new At(j,1)),this.trailMat=new zt({vertexShader:pM,fragmentShader:mM,transparent:!0,depthWrite:!1,blending:le,uniforms:{uPixelRatio:{value:e},uOpacity:{value:0},uSliding:{value:0}}}),this.trailPoints=new Zi(z,this.trailMat),this.trailPoints.frustumCulled=!1,this.trailPoints.renderOrder=4,this.trailPoints.visible=!1,this.group.add(this.trailPoints)}setPixelRatio(t){this.trailMat.uniforms.uPixelRatio.value=t,this.particleCourier.setPixelRatio(t)}getSantaHandWorldPos(t){return t.copy(this.santaLocalHandOffset),this.courierGroup.localToWorld(t),t}unlockCouple(){if(this.isCoupleUnlocked)return;this.isCoupleUnlocked=!0;const t={v:0};Le.to(t,{v:1,duration:1.5,ease:"back.out(1.22)",onUpdate:()=>{this.coupleReveal=t.v}})}dispatchFetchOrb(t,e,i,n){if(this.isFetching)return;this.isFetching=!0,this.courierGroup.position.copy(this.summonCourierPos),this.courierGroup.lookAt(0,this.summonCourierPos.y,0),this.courierGroup.visible=!1,this.courierReveal=0,this.courierDissolve=0,this.particleCourier.setReveal(0),this.particleCourier.setDissolve(0),this.courierPoseVal=0,this.santaHandReachVal=0,this.trailPoints.visible=!1;for(let O=0;O<this.trailLen;O++)this.trailHistory[O].copy(this.summonCourierPos);const s=e(),o=i(),a=Yt.clamp((s.y-.62)/8.5,.1,.9),l=sn(a,0,o,new E),c=sn(a,Math.PI,o,new E),h=l.distanceToSquared(s)<=c.distanceToSquared(s)?0:Math.PI,u=1.18,d=1.65+a*2.85,f=u+d,g=f+.5,m=1.5+a*2.35,p=g+m,y=p+.8,_=1.15,S=y+.84,T=.38,w=S+T,A=new E(1.16,.04,3.42),M=Le.timeline(),b={v:0},R={v:0},U={p:0};M.call(()=>{this.courierPose="whistle",this.whistleWaveMat.uniforms.uOpacity.value=.92,this.whistleWaveMat.uniforms.uProgress.value=0,n.onBoyWhistle()},void 0,0),M.to(U,{p:1,duration:.96,ease:"power1.out",onUpdate:()=>{this.whistleWaveMat.uniforms.uProgress.value=U.p},onComplete:()=>{this.whistleWaveMat.uniforms.uOpacity.value=0}},.08),M.call(()=>{this.courierPose="summon",this.courierGroup.visible=!0,this.trailPoints.visible=!0,this.trailMat.uniforms.uSliding.value=0},void 0,.5),M.to(b,{v:1,duration:.64,ease:"power2.out",onUpdate:()=>{this.courierReveal=b.v}},.5);const I={p:0};M.call(()=>{this.courierPose="run_up"},void 0,u),M.to(this.trailMat.uniforms.uOpacity,{value:.85,duration:.32},u),M.to(I,{p:1,duration:d,ease:"none",onUpdate:()=>{const O=i();if(I.p<.09){const G=I.p/.09;sn(.02,h,O,this.tmpVecA),this.courierGroup.position.lerpVectors(this.summonCourierPos,this.tmpVecA,G),this.courierGroup.position.y+=Math.sin(G*Math.PI)*.45,this.courierGroup.lookAt(this.tmpVecA.x,this.courierGroup.position.y,this.tmpVecA.z)}else if(I.p<.91){const G=(I.p-.09)/.82,B=Yt.lerp(.02,a,G),J=Math.min(.98,B+.018);sn(B,h,O,this.tmpVecA),sn(J,h,O,this.tmpVecB),this.courierGroup.position.copy(this.tmpVecA);const st=Yt.clamp(this.tmpVecB.y-this.tmpVecA.y,-.14,.14);this.courierGroup.lookAt(this.tmpVecB.x,this.tmpVecA.y+st,this.tmpVecB.z)}else{const G=(I.p-.91)/.09,B=e();sn(a,h,O,this.tmpVecA),this.tmpVecC.copy(B),this.tmpVecC.y-=.78,this.courierGroup.position.lerpVectors(this.tmpVecA,this.tmpVecC,G),this.courierGroup.lookAt(B.x,this.courierGroup.position.y,B.z)}}},u),M.call(()=>{this.courierPose="pluck";const O=e();this.carriedOrbGroup.position.copy(O),this.carriedOrbGroup.scale.setScalar(1),this.carriedOrbGroup.visible=!0,this.carriedOrbBloomMat.uniforms.uOpacity.value=.32,n.onPlucked()},void 0,f+.08);const V={k:0};M.to(V,{k:1,duration:.36,ease:"power2.out",onUpdate:()=>{this.getSantaHandWorldPos(this.tmpHandWorld),this.carriedOrbGroup.position.lerp(this.tmpHandWorld,V.k)}},f+.1),M.to(this.carriedOrbBloomMat.uniforms.uOpacity,{value:0,duration:.24},f+.18);const k={p:0};M.call(()=>{this.courierPose="slide_down",this.trailMat.uniforms.uSliding.value=1},void 0,g),M.to(k,{p:1,duration:m,ease:"none",onUpdate:()=>{const O=i();if(k.p<.84){const G=k.p/.84,B=Yt.lerp(a,.02,G),J=Math.max(0,B-.018);sn(B,h,O,this.tmpVecA),sn(J,h,O,this.tmpVecB),this.courierGroup.position.copy(this.tmpVecA);const st=Yt.clamp(this.tmpVecB.y-this.tmpVecA.y,-.14,.14);this.courierGroup.lookAt(this.tmpVecB.x,this.tmpVecA.y+st,this.tmpVecB.z)}else{const G=(k.p-.84)/.16,B=1-Math.pow(1-G,2);sn(.02,h,O,this.tmpVecA),this.courierGroup.position.lerpVectors(this.tmpVecA,A,B),this.courierGroup.position.y+=Math.sin(G*Math.PI)*.22*(1-G),this.courierGroup.lookAt(this.girlReceiveWorldPos.x,this.courierGroup.position.y,this.girlReceiveWorldPos.z),G>.65&&(this.courierPose="deliver")}this.getSantaHandWorldPos(this.carriedOrbGroup.position)}},g),M.call(()=>{this.courierPose="deliver",this.courierGroup.position.copy(A),this.courierGroup.lookAt(this.girlReceiveWorldPos.x,A.y,this.girlReceiveWorldPos.z),n.onDelivered()},void 0,p),M.to(this.trailMat.uniforms.uOpacity,{value:0,duration:.35},p-.08),M.to(this.carriedOrbGroup.position,{x:this.girlReceiveWorldPos.x,y:this.girlReceiveWorldPos.y+.04,z:this.girlReceiveWorldPos.z,duration:.56,ease:"power2.inOut"},p+.08),M.call(()=>{this.courierPose="dissolve"},void 0,y),M.to(R,{v:1,duration:_,ease:"power1.inOut",onUpdate:()=>{this.courierDissolve=R.v},onComplete:()=>{this.courierReveal=0,this.courierDissolve=0,this.courierGroup.visible=!1}},y),M.call(()=>{this.courierPose="bloom"},void 0,S),M.to(this.carriedOrbGroup.position,{x:.34,y:1.54,z:4.1,duration:T,ease:"power2.in"},S),M.to(this.carriedOrbGroup.scale,{x:2.35,y:2.35,z:2.35,duration:T,ease:"power2.in"},S),M.to(this.carriedOrbBloomMat.uniforms.uOpacity,{value:.82,duration:.26,ease:"power2.out"},S),M.call(()=>{this.carriedOrbGroup.visible=!1,this.carriedOrbBloomMat.uniforms.uOpacity.value=0,this.trailPoints.visible=!1,n.onOpenReady()},void 0,w)}enterFinaleBackViewPose(){if(!this.isCoupleUnlocked){this.isCoupleUnlocked=!0;const t={v:this.coupleReveal};Le.to(t,{v:1,duration:1.2,ease:"power2.out",onUpdate:()=>{this.coupleReveal=t.v}})}Le.to(this.coupleGroup.rotation,{y:Math.PI,duration:1.5,ease:"power2.inOut"})}setPointingAtMeteors(t){this.finalePointTarget=t?1:0}resetCoupleToFront(){this.finalePointTarget=0,Le.to(this.coupleGroup.rotation,{y:0,duration:1.25,ease:"power2.inOut"})}finishDelivery(){this.isFetching=!1,this.courierPose="idle",this.courierReveal=0,this.courierDissolve=0,this.particleCourier.setReveal(0),this.particleCourier.setDissolve(0),this.courierGroup.visible=!1,this.carriedOrbGroup.visible=!1,this.trailPoints.visible=!1,this.whistleWaveMat.uniforms.uOpacity.value=0}update(t,e,i){const n=1-Yt.smoothstep(i,.02,.34),s=this.coupleReveal*n;if(this.coupleGroup.visible=s>.01,this.coupleSpotLight.intensity=s*.62,this.lanternGlowMat.opacity=s*(.85+.15*Math.sin(t*3.6)),this.catchlightMat.opacity=s*.96,this.clearingGlowMat.uniforms.uOpacity.value=s,this.clearingGlowMat.uniforms.uTime.value=t,this.handHeartMat.uniforms.uOpacity.value=s*.72,this.handHeartMat.uniforms.uTime.value=t,this.handHeartPlane.lookAt(e.position),this.whistleWavePlane.lookAt(e.position),this.coupleGroup.visible){const a=.35+.65*Math.min(1,this.coupleReveal);this.coupleGroup.scale.setScalar(a*1.15),this.coupleMaterials.forEach(f=>{f.opacity=s;const v=s<.985;f.transparent!==v&&(f.transparent=v,f.depthWrite=!v,f.needsUpdate=!0)});const l=this.courierPose==="whistle"?1:0,c=this.courierPose==="deliver"||this.courierPose==="dissolve"||this.courierPose==="bloom"?1:0,h=this.courierPose==="run_up"||this.courierPose==="pluck"||this.courierPose==="slide_down"?1:0;this.boyWhistleAmount+=(l-this.boyWhistleAmount)*.36,this.girlReceiveAmount+=(c-this.girlReceiveAmount)*.14,this.boyLookUpAmount+=(h-this.boyLookUpAmount)*.12,this.finalePointAmount+=(this.finalePointTarget-this.finalePointAmount)*.07;const u=Math.sin(t*1.45)*.008;this.boyGroup.position.y=u,this.girlGroup.position.y=u;const d=this.finalePointAmount;this.boyOuterArm.rotation.x=-this.boyWhistleAmount*1.72-this.boyLookUpAmount*.48-d*2.22,this.boyOuterArm.rotation.z=-.04+this.boyWhistleAmount*.62-this.boyLookUpAmount*.12+d*.76,this.boyGroup.rotation.y=.09-this.boyWhistleAmount*.12+this.girlReceiveAmount*.2+d*.28,this.girlOuterArm.rotation.x=-this.girlReceiveAmount*1.08,this.girlOuterArm.rotation.z=.04+this.girlReceiveAmount*.16,this.girlGroup.rotation.y=-.09+this.girlReceiveAmount*.28+d*.24}const o=this.courierReveal*n;if(this.courierGroup.visible=o>.005&&this.courierDissolve<.998,this.courierGroup.visible){const a=this.courierPose==="run_up"?1:this.courierPose==="slide_down"?1.72:0,l=this.courierPose==="pluck"||this.courierPose==="deliver"?1:0,c=this.courierPose==="deliver"?.34:.18;this.courierPoseVal+=(a-this.courierPoseVal)*c,this.santaHandReachVal+=(l-this.santaHandReachVal)*.22,this.particleCourier.setReveal(o),this.particleCourier.setDissolve(this.courierDissolve),this.particleCourier.setPose(this.courierPoseVal),this.particleCourier.setHandReach(this.santaHandReachVal),this.particleCourier.update(t)}if(this.carriedOrbGroup.visible&&(this.carriedOrbRimMat.uniforms.uTime.value=t,this.carriedOrbCoreGem.rotation.y=t*2.2,this.carriedOrbCoreGem.rotation.x=Math.sin(t*1.4)*.4,this.carriedOrbGalaxy.rotation.y=-t*1.6,this.carriedOrbBloomMat.uniforms.uTime.value=t,this.carriedOrbPlane.lookAt(e.position)),this.trailPoints.visible){for(let a=0;a<this.trailLen-1;a++)this.trailHistory[a].copy(this.trailHistory[a+1]);this.trailHistory[this.trailLen-1].copy(this.courierGroup.position),this.trailHistory[this.trailLen-1].y+=.36;for(let a=0;a<this.trailLen;a++){const l=this.trailHistory[a];this.trailPositions[a*3]=l.x,this.trailPositions[a*3+1]=l.y,this.trailPositions[a*3+2]=l.z}this.trailPoints.geometry.getAttribute("position").needsUpdate=!0}}}const MM=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;
  uniform float uHover;

  attribute float aSize;
  attribute float aPhase;
  attribute float aDelay;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float localVis = smoothstep(aDelay, min(0.99, aDelay + 0.36), uReveal);
    vec3 pos = position;
    // Whisper-gentle mountain air shimmer
    pos.y += sin(uTime * 1.4 + aPhase) * 0.08 * localVis;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(8.0, -mvPos.z);
    float twinkle = 0.55 + 0.45 * sin(uTime * (2.2 + fract(aPhase) * 2.4) + aPhase * 12.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (92.0 / dist) * (1.0 + uHover * 0.32), 1.8, 12.0);

    vColor = aColor * (0.95 + twinkle * 0.45 + uHover * 0.28);
    vAlpha = localVis * (0.45 + 0.55 * twinkle);
  }
`,bM=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;
    float core = exp(-d * d * 24.0);
    float crossRay = (exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 4.5) + exp(-abs(p.x) * 24.0) * exp(-abs(p.y) * 4.5)) * 0.42;
    float shape = core * 0.88 + crossRay;
    gl_FragColor = vec4(min(vColor * (0.95 + core * 0.4), vec3(1.45)), clamp(shape * vAlpha, 0.0, 0.96));
  }
`,SM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,wM=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uHover;
  varying vec2 vUv;

  void main() {
    if (uReveal <= 0.005) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float pulse = 0.78 + 0.22 * sin(uTime * 2.1);
    float core = exp(-r * r * 18.0) * 0.72;
    float rayH = exp(-abs(p.y) * 28.0) * exp(-abs(p.x) * 2.6) * (0.58 + uHover * 0.35);
    float rayV = exp(-abs(p.x) * 28.0) * exp(-abs(p.y) * 2.6) * (0.58 + uHover * 0.35);

    // Delicate breathing interactive sonar ring inviting a click!
    float ringPhase = fract(uTime * 0.42);
    float rRing = 0.22 + ringPhase * 0.68;
    float dr = (r - rRing) * 24.0;
    float ring = exp(-(dr * dr)) * (1.0 - smoothstep(0.45, 1.0, ringPhase)) * (0.42 + uHover * 0.42);

    vec3 col = mix(vec3(1.0, 0.90, 0.68), vec3(0.98, 0.64, 0.86), smoothstep(0.12, 0.82, r));
    col = mix(col, vec3(0.55, 0.95, 0.92), uHover * 0.35);
    float lum = (core + rayH + rayV + ring) * pulse;
    gl_FragColor = vec4(min(col * lum, vec3(1.25)), clamp(lum * uReveal, 0.0, 0.88));
  }
`;class TM{group=new ne;hitTarget;beaconWorldPos=new E(-15,3.65,-33.2);motesMat;haloMat;haloPlane;reveal=0;hoverAmount=0;isInteractive=!1;constructor(t){const e=new Un(12.5,5.2,7);e.scale(1.35,1,.65);const i=new ti({color:new Q("#070b1a"),transparent:!0,opacity:.92,depthWrite:!0}),n=new W(e,i);n.position.set(-15.2,2.1,-35.8),n.rotation.y=.45,this.group.add(n);const s=new Un(9.5,3.5,6);s.scale(1.5,1,.6);const o=new W(s,i);o.position.set(-22.5,1.35,-37.2),o.rotation.y=-.3,this.group.add(o);const a=130,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a),f=new Q("#ffe8a6"),v=new Q("#fff4e4"),g=new Q("#ffb0d8"),m=new Q("#7cf5eb"),p=new Q;for(let _=0;_<a;_++){const S=Math.pow(Math.random(),1.35),T=Math.random()*Math.PI*2,w=S*4.8,A=(Math.random()-.52)*2.4*(1-S*.35);l[_*3]=this.beaconWorldPos.x+Math.cos(T)*w,l[_*3+1]=Math.max(1.25,this.beaconWorldPos.y+A-S*.85),l[_*3+2]=this.beaconWorldPos.z+Math.sin(T)*(w*.35);const M=Math.random();M<.48?p.copy(f):M<.72?p.copy(v):M<.88?p.copy(g):p.copy(m),c[_*3]=p.r,c[_*3+1]=p.g,c[_*3+2]=p.b,h[_]=_<18?2.4+Math.random()*1.8:.95+Math.random()*1.45,u[_]=Math.random()*Math.PI*2,d[_]=S*.58+Math.random()*.14}const x=new Jt;x.setAttribute("position",new At(l,3)),x.setAttribute("aColor",new At(c,3)),x.setAttribute("aSize",new At(h,1)),x.setAttribute("aPhase",new At(u,1)),x.setAttribute("aDelay",new At(d,1)),this.motesMat=new zt({vertexShader:MM,fragmentShader:bM,transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uReveal:{value:0},uHover:{value:0}}});const y=new Zi(x,this.motesMat);y.frustumCulled=!1,y.renderOrder=3,this.group.add(y),this.haloMat=new zt({vertexShader:SM,fragmentShader:wM,transparent:!0,depthWrite:!1,side:Pe,blending:le,uniforms:{uTime:{value:0},uReveal:{value:0},uHover:{value:0}}}),this.haloPlane=new W(new ei(5.8,5.8),this.haloMat),this.haloPlane.position.copy(this.beaconWorldPos),this.haloPlane.renderOrder=4,this.group.add(this.haloPlane),this.hitTarget=new W(new ie(4.4,14,14),new ti({visible:!1})),this.hitTarget.position.copy(this.beaconWorldPos),this.group.add(this.hitTarget)}setPixelRatio(t){this.motesMat.uniforms.uPixelRatio.value=t}ignite(){this.isInteractive=!0;const t={v:this.reveal};Le.to(t,{v:1,duration:2.4,ease:"power2.out",onUpdate:()=>{this.reveal=t.v}})}getScreenPosition(t){if(!this.isInteractive||this.reveal<.25)return null;const e=this.beaconWorldPos.clone().project(t);return e.z>1?null:{x:(e.x*.5+.5)*window.innerWidth,y:(-e.y*.5+.5)*window.innerHeight}}update(t,e,i){this.hoverAmount+=((i&&this.isInteractive?1:0)-this.hoverAmount)*.14,this.motesMat.uniforms.uTime.value=t,this.motesMat.uniforms.uReveal.value=this.reveal,this.motesMat.uniforms.uHover.value=this.hoverAmount,this.haloMat.uniforms.uTime.value=t,this.haloMat.uniforms.uReveal.value=this.reveal,this.haloMat.uniforms.uHover.value=this.hoverAmount,this.haloPlane.lookAt(e.position)}}class EM{constructor(t,e,i,n){this.canvas=t,this.audioEngine=i,this.callbacks=n;const s=window.innerWidth,o=window.innerHeight,a=Math.min(window.devicePixelRatio,this.isMobileDevice?1.25:1.5);this.renderer=new gx({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(s,o),this.renderer.setPixelRatio(a),this.renderer.toneMapping=Hu,this.renderer.toneMappingExposure=1.02,this.scene=new Ec,this.scene.fog=new Tc("#04050e",.008);const l=new R0("#b8c8f8",.72),c=new Co("#fff4f9",2.4);c.position.set(10,16,40);const h=new Co("#67e8f9",1.25);h.position.set(-12,12,14);const u=new Co("#f472b6",1.85);u.position.set(-10,-8,34);const d=new Co("#ffd6ee",1.65);d.position.set(12,-6,16);const f=new pd("#ffe8b5",2.6,16,1.4);f.position.set(0,3.6,4.8),this.scene.add(l,c,h,u,d,f);const v=this.getPortraitMetrics();this.camera=new vi(46+v.fovBoost*.75,s/o,.1,240),this.camera.position.set(0,5.2,35.6+v.pull*1.15),this.controls=new _x(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.minDistance=6,this.controls.maxDistance=36+v.pull*1.5,this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=Math.PI*.495,this.controls.target.set(0,5.2,22),this.controls.enabled=!1,this.composer=new Ux(this.renderer),this.composer.addPass(new Fx(this.scene,this.camera));const g=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        varying vec2 vUv;
        void main() {
          vec4 texel = texture2D(tDiffuse, vUv);
          vec3 c = texel.rgb;
          vec3 safe = vec3(
            (c.r >= 0.0 && c.r <= 32.0) ? c.r : 0.0,
            (c.g >= 0.0 && c.g <= 32.0) ? c.g : 0.0,
            (c.b >= 0.0 && c.b <= 32.0) ? c.b : 0.0
          );
          gl_FragColor = vec4(safe, clamp(texel.a, 0.0, 1.0));
        }
      `});this.composer.addPass(g),this.bloomPass=new ns(new et(s,o),.34,.58,.74),this.composer.addPass(this.bloomPass);const m=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        varying vec2 vUv;
        void main() {
          vec4 texel = texture2D(tDiffuse, vUv);
          vec3 col = max(texel.rgb, vec3(0.0));
          vec2 uvCentered = vUv - 0.5;
          float vig = 1.0 - dot(uvCentered, uvCentered) * 0.46;
          col *= clamp(vig, 0.72, 1.0);
          col = mix(col, smoothstep(0.0, 1.0, col), 0.10);
          gl_FragColor = vec4(col, texel.a);
        }
      `});this.composer.addPass(m);const p=B1(this.renderer);this.auroraSky=new s1,this.auroraSky.mesh.renderOrder=0,this.scene.add(this.auroraSky.mesh),this.snowEnv=new h1(a),this.snowEnv.group.renderOrder=0,this.scene.add(this.snowEnv.group),this.meteorShower=new N1(24),this.meteorShower.setWindowScenicMode(!1),this.meteorShower.group.renderOrder=0,this.scene.add(this.meteorShower.group),this.portal=new K1(a,p),this.scene.add(this.portal.group),this.radialCurtain=new cM(a),this.scene.add(this.radialCurtain.group),this.treeSystem=new w1(a),this.treeSystem.group.traverse(x=>{x.renderOrder=2}),this.scene.add(this.treeSystem.group),this.giftCluster=new hM(p),this.giftCluster.group.traverse(x=>{x.renderOrder=2}),this.scene.add(this.giftCluster.group),this.fairytaleCourier=new yM(p,a),this.scene.add(this.fairytaleCourier.group),this.distantMountain=new TM(a),this.scene.add(this.distantMountain.group),this.memoryOrbs=new O1(e,this.renderer,a),this.scene.add(this.memoryOrbs.group),this.isMobileDevice&&(this.treeSystem.northStarHitTarget.scale.multiplyScalar(1.45),this.distantMountain.hitTarget.scale.multiplyScalar(1.45),this.memoryOrbs.hitMeshes.forEach(x=>x.scale.multiplyScalar(1.38))),this.controls.update(),this.renderer.compile(this.scene,this.camera),this.composer.render(),this.bindEvents(),this.animate()}renderer;scene;camera;composer;bloomPass;controls;auroraSky;snowEnv;portal;radialCurtain;giftCluster;fairytaleCourier;distantMountain;treeSystem;memoryOrbs;meteorShower;raycaster=new L0;pointer=new et(-99,-99);pointerDownPos={x:0,y:0};clock=new md;rafId=0;state={reveal:.98,windowView:1,roseIntro:1,groundAlpha:0,growTime:0,giftMorph:0,heartMorph:0,lidOpen:0,camRoll:0};interactionStage="stargate";morphStage="tree";isMorphing=!1;isModalOpen=!1;hasReturnedFromHeartOnce=!1;hoveredOrbId=null;isNorthStarHovered=!1;isGiftBoxHovered=!1;isMountainHovered=!1;isStargateHovered=!1;gateParallaxTarget={x:0,y:0};gateParallaxCur={x:0,y:0};savedCameraPos=new E(0,5.05,16.2);savedTarget=new E(0,4.35,0);isMobileDevice=window.matchMedia("(pointer: coarse)").matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<640;getPortraitMetrics(){const t=window.innerWidth/Math.max(1,window.innerHeight);if(t>=.92)return{pull:0,fovBoost:0};const e=Yt.clamp((.92-t)/.48,0,1);return{pull:e*6.8,fovBoost:e*9}}bindEvents(){window.addEventListener("resize",this.handleResize),window.addEventListener("pointermove",this.handleGlobalPointerMove),this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointerup",this.handlePointerUp)}handleResize=()=>{const t=window.innerWidth,e=window.innerHeight,i=Math.min(window.devicePixelRatio,this.isMobileDevice?1.25:1.5),n=this.getPortraitMetrics();this.camera.aspect=t/e,this.interactionStage==="explore"?this.camera.fov=42+n.fovBoost:this.interactionStage==="stargate"&&(this.camera.fov=46+n.fovBoost*.75),this.controls.maxDistance=36+n.pull*1.5,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.renderer.setPixelRatio(i),this.composer.setSize(t,e),this.bloomPass.setSize(t,e),this.snowEnv.setPixelRatio(i),this.portal.setPixelRatio(i),this.radialCurtain.setPixelRatio(i),this.radialCurtain.setAspect(t/Math.max(1,e)),this.treeSystem.setPixelRatio(i),this.memoryOrbs.setPixelRatio(i),this.fairytaleCourier.setPixelRatio(i),this.distantMountain.setPixelRatio(i)};updatePointer(t){const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1}handleGlobalPointerMove=t=>{if(this.updatePointer(t),this.interactionStage==="stargate"){this.gateParallaxTarget.x=(t.clientX/window.innerWidth-.5)*2,this.gateParallaxTarget.y=(t.clientY/window.innerHeight-.5)*2,this.raycaster.setFromCamera(this.pointer,this.camera);const e=this.raycaster.intersectObject(this.portal.hitTarget,!1);this.isStargateHovered=e.length>0,this.canvas.style.cursor=this.isStargateHovered?"pointer":"default";return}if(this.isModalOpen||this.fairytaleCourier.isFetching||this.interactionStage!=="explore"){this.canvas.style.cursor="default",this.hoveredOrbId!==null&&(this.hoveredOrbId=null,this.callbacks.onMemoryOrbHover(null,null)),this.isMountainHovered&&(this.isMountainHovered=!1,this.callbacks.onMountainBeaconHover(null)),this.isNorthStarHovered=!1;return}if(this.raycaster.setFromCamera(this.pointer,this.camera),this.morphStage==="tree"){this.isGiftBoxHovered=!1;const e=this.raycaster.intersectObject(this.treeSystem.northStarHitTarget,!1);this.isNorthStarHovered=e.length>0;const i=this.raycaster.intersectObjects(this.memoryOrbs.hitMeshes,!1),n=i.length>0?i[0].object.userData.memoryId:null;if(this.hoveredOrbId=n,n!==null){const s=this.memoryOrbs.getNodeById(n),o=this.memoryOrbs.getOrbScreenPosition(n,this.camera);this.callbacks.onMemoryOrbHover(s?s.item:null,o)}else this.callbacks.onMemoryOrbHover(null,null);if(this.distantMountain.isInteractive&&n===null){const s=this.raycaster.intersectObject(this.distantMountain.hitTarget,!1);this.isMountainHovered=s.length>0,this.callbacks.onMountainBeaconHover(this.isMountainHovered?this.distantMountain.getScreenPosition(this.camera):null)}else this.isMountainHovered&&(this.isMountainHovered=!1,this.callbacks.onMountainBeaconHover(null));this.canvas.style.cursor=this.hoveredOrbId!==null||this.isNorthStarHovered||this.isMountainHovered?"pointer":"grab"}else if(this.morphStage==="giftbox"){this.hoveredOrbId!==null&&(this.hoveredOrbId=null,this.callbacks.onMemoryOrbHover(null,null)),this.isNorthStarHovered=!1;const e=this.raycaster.intersectObject(this.treeSystem.giftBoxHitTarget,!1);this.isGiftBoxHovered=!this.isMorphing&&e.length>0,this.canvas.style.cursor=this.isGiftBoxHovered?"pointer":"grab"}else{this.hoveredOrbId!==null&&(this.hoveredOrbId=null,this.callbacks.onMemoryOrbHover(null,null)),this.isNorthStarHovered=!1,this.isGiftBoxHovered=!1;const e=this.raycaster.intersectObject(this.treeSystem.heartHitTarget,!1);this.canvas.style.cursor=!this.isMorphing&&e.length>0?"pointer":"grab"}};handlePointerDown=t=>{this.pointerDownPos={x:t.clientX,y:t.clientY}};handlePointerUp=t=>{if(this.isModalOpen||this.fairytaleCourier.isFetching)return;const e=t.clientX-this.pointerDownPos.x,i=t.clientY-this.pointerDownPos.y,n=t.pointerType==="touch"?16:8;if(!(Math.hypot(e,i)>n)){if(this.updatePointer(t),this.raycaster.setFromCamera(this.pointer,this.camera),this.interactionStage==="stargate"){this.raycaster.intersectObject(this.portal.hitTarget,!1).length>0&&this.activateStargateOneTake();return}if(this.interactionStage==="explore"&&this.morphStage==="tree"){if(this.raycaster.intersectObject(this.treeSystem.northStarHitTarget,!1).length>0){this.callbacks.onNorthStarClick();return}const o=this.raycaster.intersectObjects(this.memoryOrbs.hitMeshes,!1);if(o.length>0){const a=o[0].object.userData.memoryId,l=this.memoryOrbs.getNodeById(a);l&&(this.callbacks.onMemoryOrbHover(null,null),this.callbacks.onMemoryOrbClick(l.item));return}this.distantMountain.isInteractive&&this.raycaster.intersectObject(this.distantMountain.hitTarget,!1).length>0&&(this.isMountainHovered=!1,this.callbacks.onMountainBeaconHover(null),this.callbacks.onMountainBeaconClick())}else this.interactionStage==="explore"&&this.morphStage==="giftbox"&&!this.isMorphing?this.raycaster.intersectObject(this.treeSystem.giftBoxHitTarget,!1).length>0&&this.callbacks.onGiftBoxClick():this.interactionStage==="explore"&&this.morphStage==="heart"&&!this.isMorphing&&this.raycaster.intersectObject(this.treeSystem.heartHitTarget,!1).length>0&&this.callbacks.onGiftBoxClick()}};activateStargateOneTake(){if(this.interactionStage!=="stargate")return;this.interactionStage="transiting",this.canvas.style.cursor="default",this.callbacks.onStargateActivate();const t=this.portal.state,e=this.radialCurtain.state,i=Le.timeline();i.to(t,{coreOpacity:0,duration:.48,ease:"power2.in"},.06),i.to(t,{energy:1,duration:1,ease:"power2.inOut"},0),i.to(t,{alignFlat:1,duration:.95,ease:"power2.inOut"},.05),i.to(t,{expand:1.18,duration:1.3,ease:"power2.in"},.08),i.to(t,{opacity:0,duration:.5,ease:"power2.in"},.88),i.to(this.camera.position,{x:0,y:5,z:14.2,duration:1.35,ease:"power2.inOut"},0),i.to(this.controls.target,{x:0,y:4.9,z:0,duration:1.3,ease:"power2.inOut"},0),i.to(this.state,{camRoll:-.065,duration:1.15,ease:"power2.inOut"},.18),i.to(this.state,{camRoll:0,duration:1.8,ease:"power2.out"},1.45);const n=this.getPortraitMetrics(),s={fov:this.camera.fov};i.to(s,{fov:58+n.fovBoost*.5,duration:1.25,ease:"power2.inOut",onUpdate:()=>{this.camera.fov=s.fov,this.camera.updateProjectionMatrix()}},.12),i.to(s,{fov:42+n.fovBoost,duration:2.6,ease:"power2.out",onUpdate:()=>{this.camera.fov=s.fov,this.camera.updateProjectionMatrix()}},1.45),i.call(()=>this.callbacks.onStargateAlign(),void 0,.95),i.call(()=>this.callbacks.onWormholeLaunch(),void 0,1.25),i.to(e,{curtainIntensity:.94,duration:.56,ease:"power2.out"},.88),i.to(e,{curtainIntensity:0,duration:1.65,ease:"power2.inOut"},2.48),i.to(e,{bokehOpacity:.96,duration:.42,ease:"power2.out"},.95),i.to(e,{bokehProgress:1,duration:3.3,ease:"power1.inOut"},.95),i.to(e,{bokehOpacity:0,duration:.95,ease:"power2.inOut"},3.35),i.to(this.camera.position,{x:0,y:5.15,z:18.6,duration:1.5,ease:"power2.out"},1.38),i.to(e,{auroraShift:1,duration:1.7,ease:"power2.inOut"},2.15),i.to(this.state,{roseIntro:0,duration:1.85,ease:"power2.inOut"},2.05),i.to(this.bloomPass,{strength:.36,radius:.6,threshold:.74,duration:.55,ease:"power2.out"},1),i.to(this.bloomPass,{strength:.32,radius:.56,threshold:.74,duration:1.85,ease:"power2.inOut"},2.35),i.to(this.state,{windowView:0,groundAlpha:1,duration:2,ease:"power2.inOut"},2),i.to(this.camera.position,{x:0,y:5.05,z:16.2+n.pull,duration:2.45,ease:"power2.inOut"},2.9),i.to(this.controls.target,{x:0,y:4.35,z:0,duration:2.45,ease:"power2.inOut"},2.9);let o=!1;i.to(this.state,{growTime:1,duration:3.6,ease:"power1.inOut",onUpdate:()=>{!o&&this.state.growTime>=.64&&(o=!0,this.callbacks.onGrowthStarIgnite())},onComplete:()=>{this.interactionStage="explore",this.controls.enabled=!0,this.callbacks.onExploreReady()}},1.85)}advanceMorphStage(){if(this.interactionStage!=="explore"||this.isMorphing||this.fairytaleCourier.isFetching)return this.morphStage;if(this.isMorphing=!0,this.hoveredOrbId=null,this.isGiftBoxHovered=!1,this.callbacks.onMemoryOrbHover(null,null),this.morphStage==="tree"){this.morphStage="giftbox",this.treeSystem.setMorphDirection(1),this.state.lidOpen=0;const n=Math.atan2(this.camera.position.x,this.camera.position.z)-.58,s=this.treeSystem.group.rotation.y,o=Math.atan2(Math.sin(n-s),Math.cos(n-s)),a=Le.timeline({onComplete:()=>{this.isMorphing=!1,this.callbacks.onGiftFormed()}});return a.to(this.treeSystem.group.rotation,{y:s+o,duration:1.95,ease:"power3.inOut"},0),a.to(this.state,{giftMorph:1,heartMorph:0,lidOpen:0,duration:1.95,ease:"power3.inOut"},0),a.to(this.controls.target,{x:0,y:3.45,z:0,duration:1.85,ease:"power3.inOut"},0),this.morphStage}if(this.morphStage==="giftbox"){this.morphStage="heart",this.treeSystem.setMorphDirection(1);const i=Math.atan2(this.camera.position.x,this.camera.position.z),n=this.treeSystem.group.rotation.y,s=Math.atan2(Math.sin(i-n),Math.cos(i-n));let o=!1;const a=Le.timeline({onComplete:()=>{this.isMorphing=!1}});return a.to(this.state,{lidOpen:1,duration:.95,ease:"power2.out"},0),a.to(this.treeSystem.group.rotation,{y:n+s,duration:2.15,ease:"power2.inOut"},.35),a.to(this.state,{heartMorph:1,duration:2.1,ease:"power2.out",onUpdate:()=>{!o&&this.state.heartMorph>=.88&&(o=!0,this.callbacks.onHeartFormed())}},.48),a.to(this.controls.target,{x:0,y:4.3,z:0,duration:2,ease:"power2.out"},.4),this.morphStage}this.morphStage="tree",this.treeSystem.setMorphDirection(-1);const t=Le.timeline({onComplete:()=>{this.state.lidOpen=0,this.isMorphing=!1,this.hasReturnedFromHeartOnce||(this.hasReturnedFromHeartOnce=!0,this.fairytaleCourier.unlockCouple(),this.callbacks.onCoupleArrived())}}),e=this.getPortraitMetrics();return t.to(this.state,{giftMorph:0,heartMorph:0,duration:2.6,ease:"power2.inOut"},0),t.to(this.camera.position,{x:0,y:5.2,z:17+e.pull,duration:2.4,ease:"power2.inOut"},0),t.to(this.controls.target,{x:0,y:3.78,z:.55,duration:2.3,ease:"power2.inOut"},0),this.morphStage}getMorphStage(){return this.morphStage}flyToMemoryOrb(t,e){const i=this.memoryOrbs.getNodeById(t);if(!i||this.fairytaleCourier.isFetching)return;this.isModalOpen=!0,this.controls.enabled=!1,this.hoveredOrbId=null,this.callbacks.onMemoryOrbHover(null,null),this.savedCameraPos.copy(this.camera.position),this.savedTarget.copy(this.controls.target),Le.to(this.camera.position,{x:.15,y:5.05,z:16.8,duration:.95,ease:"power2.out"}),Le.to(this.controls.target,{x:0,y:3.72,z:.75,duration:.95,ease:"power2.out"});const n=new E;this.fairytaleCourier.dispatchFetchOrb(t,()=>(i.pivot.getWorldPosition(n),n),()=>this.treeSystem.group.rotation.y,{onBoyWhistle:()=>{this.callbacks.onBoyWhistle()},onPlucked:()=>{this.memoryOrbs.setPluckedOrbId(t),this.callbacks.onCourierPluck()},onDelivered:()=>{this.callbacks.onCourierDeliver(),Le.to(this.camera.position,{x:.28,y:1.72,z:6.15,duration:.68,ease:"power2.out"}),Le.to(this.controls.target,{x:.24,y:1.06,z:2.78,duration:.68,ease:"power2.out"})},onOpenReady:()=>{e()}})}returnFromMemoryOrb(){this.isModalOpen=!1,this.memoryOrbs.setPluckedOrbId(null),this.fairytaleCourier.finishDelivery(),Le.to(this.camera.position,{x:this.savedCameraPos.x,y:this.savedCameraPos.y,z:this.savedCameraPos.z,duration:1.1,ease:"power2.inOut"}),Le.to(this.controls.target,{x:this.savedTarget.x,y:this.savedTarget.y,z:this.savedTarget.z,duration:1.1,ease:"power2.inOut",onComplete:()=>{this.isModalOpen||(this.controls.enabled=!0)}})}playFinalePanorama(){this.isModalOpen=!0,this.controls.enabled=!1,this.memoryOrbs.setPluckedOrbId(null),this.fairytaleCourier.finishDelivery(),this.fairytaleCourier.enterFinaleBackViewPose();const t=Le.timeline(),e=this.getPortraitMetrics();t.to(this.camera.position,{x:1.65,y:4.15,z:21.2+e.pull*1.1,duration:2.35,ease:"power2.inOut"},0),t.to(this.controls.target,{x:-2.4,y:4.45,z:-8,duration:2.35,ease:"power2.inOut"},0),t.call(()=>{this.meteorShower.triggerGrandShower(24,!0),this.fairytaleCourier.setPointingAtMeteors(!0),this.callbacks.onFinaleMeteorsStart()},void 0,2.45),t.call(()=>{this.distantMountain.ignite(),this.isModalOpen=!1,this.controls.enabled=!0,this.callbacks.onFinaleMountainIgnite()},void 0,5.3)}resetViewAndCouple(){if(this.interactionStage!=="explore"||this.isMorphing||this.fairytaleCourier.isFetching||this.isModalOpen)return!1;this.fairytaleCourier.resetCoupleToFront();const t=this.getPortraitMetrics(),e=this.morphStage==="giftbox"?3.45:this.morphStage==="heart"?4.3:3.8,i=this.morphStage==="tree"?.55:0,n=(this.morphStage==="tree"?16.8:16.2)+t.pull;return Le.to(this.camera.position,{x:0,y:5.15,z:n,duration:1.35,ease:"power2.inOut"}),Le.to(this.controls.target,{x:0,y:e,z:i,duration:1.35,ease:"power2.inOut"}),!0}setModalOpen(t){this.isModalOpen=t,!t&&this.interactionStage==="explore"?this.controls.enabled=!0:t&&(this.controls.enabled=!1)}animate=()=>{this.rafId=window.requestAnimationFrame(this.animate);const t=Math.min(this.clock.getDelta(),.05),e=this.clock.getElapsedTime(),i=this.audioEngine.update(e);if(this.interactionStage==="stargate"&&(this.gateParallaxCur.x+=(this.gateParallaxTarget.x-this.gateParallaxCur.x)*.05,this.gateParallaxCur.y+=(this.gateParallaxTarget.y-this.gateParallaxCur.y)*.05,this.camera.position.x=this.gateParallaxCur.x*.85,this.camera.position.y=5.2-this.gateParallaxCur.y*.52,this.controls.target.set(0,5.2,22)),this.hoveredOrbId!==null&&this.interactionStage==="explore"&&!this.isModalOpen){const s=this.memoryOrbs.getNodeById(this.hoveredOrbId),o=this.memoryOrbs.getOrbScreenPosition(this.hoveredOrbId,this.camera);this.callbacks.onMemoryOrbHover(s?s.item:null,o)}this.isMountainHovered&&this.interactionStage==="explore"&&!this.isModalOpen&&this.callbacks.onMountainBeaconHover(this.distantMountain.getScreenPosition(this.camera));const n=Math.max(this.state.giftMorph,this.state.heartMorph);this.auroraSky.update(e,i,this.state.reveal,n,this.state.windowView,this.state.roseIntro),this.portal.update(e,i),this.radialCurtain.update(e),this.snowEnv.group.visible=this.state.groundAlpha>.01,this.snowEnv.update(e,i,Yt.smoothstep(this.state.growTime,.15,.75),n,this.state.groundAlpha),this.giftCluster.update(t,this.state.growTime,n),this.fairytaleCourier.update(e,this.camera,n),this.distantMountain.update(e,this.camera,this.isMountainHovered),this.treeSystem.update(e,t,this.camera,i,this.state.growTime,this.state.giftMorph,this.state.heartMorph,this.state.lidOpen,this.isNorthStarHovered,this.isGiftBoxHovered),this.memoryOrbs.update(e,t,this.camera,i,this.state.growTime,n,this.hoveredOrbId),this.meteorShower.update(t,this.camera,this.state.growTime>.85),!this.isMorphing&&this.interactionStage==="explore"&&(this.bloomPass.strength=.3+i.bass*.1+i.beatPulse*.06),this.controls.update(),Math.abs(this.state.camRoll)>5e-4&&this.camera.rotateZ(this.state.camRoll),this.composer.render()};dispose(){window.cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),window.removeEventListener("pointermove",this.handleGlobalPointerMove),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),this.canvas.removeEventListener("pointerup",this.handlePointerUp),this.controls.dispose(),this.renderer.dispose()}}const Bu=new Map;function AM(r){const t=Bu.get(r.id);if(t)return t;const e=document.createElement("canvas");e.width=760,e.height=570;const i=e.getContext("2d");if(!i)return"";const n=[["#151924","#1f2536","#2c2938"],["#141c26","#1e2c3a","#2b2c3d"],["#132024","#1d3236","#28363c"],["#1b1824","#2a2234","#382a38"],["#191b26","#262538","#352d3c"],["#121d28","#1b2c3d","#293544"],["#161b29","#232940","#333146"],["#1c1822","#2d2130","#3c2b38"],["#121d24","#1b2e35","#2a3342"]],[s,o,a]=n[(r.id-1)%n.length],l=i.createLinearGradient(0,0,e.width,e.height);l.addColorStop(0,s),l.addColorStop(.55,o),l.addColorStop(1,a),i.fillStyle=l,i.fillRect(0,0,e.width,e.height);const c=i.createRadialGradient(e.width*.56,e.height*.36,20,e.width*.52,e.height*.44,e.width*.62);c.addColorStop(0,"rgba(222, 214, 198, 0.14)"),c.addColorStop(.45,"rgba(154, 186, 196, 0.08)"),c.addColorStop(1,"rgba(18, 22, 34, 0.0)"),i.fillStyle=c,i.fillRect(0,0,e.width,e.height);let h=r.id*9973+131;const u=()=>(h=h*16807%2147483647,(h-1)/2147483646);for(let p=0;p<42;p++){const x=44+u()*(e.width-88),y=44+u()*(e.height-120),_=.6+u()*1.15,S=.18+u()*.45;i.fillStyle=`rgba(244, 238, 226, ${S.toFixed(3)})`,i.beginPath(),i.arc(x,y,_,0,Math.PI*2),i.fill()}for(let p=0;p<1800;p++){const x=u()*e.width,y=u()*e.height,_=u()>.5?255:0;i.fillStyle=`rgba(${_}, ${_}, ${_}, ${(.015+u()*.025).toFixed(3)})`,i.fillRect(x,y,1.3,1.3)}const d=28;i.strokeStyle="rgba(235, 225, 206, 0.18)",i.lineWidth=1,i.strokeRect(d,d,e.width-d*2,e.height-d*2);const f=8;i.strokeStyle="rgba(235, 225, 206, 0.36)",[[d,d],[e.width-d,d],[d,e.height-d],[e.width-d,e.height-d]].forEach(([p,x])=>{i.beginPath(),i.moveTo(p-f,x),i.lineTo(p+f,x),i.moveTo(p,x-f),i.lineTo(p,x+f),i.stroke()});const v=String(r.id).padStart(2,"0");i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(222, 204, 174, 0.72)",i.font='400 13px "Cinzel", "Cormorant Garamond", serif',i.fillText(`PLATE  NO. ${v}`,e.width/2,e.height/2-44),i.strokeStyle="rgba(222, 204, 174, 0.32)",i.beginPath(),i.moveTo(e.width/2-22,e.height/2-22),i.lineTo(e.width/2+22,e.height/2-22),i.stroke(),i.fillStyle="rgba(246, 240, 230, 0.92)",i.font='400 24px "Noto Serif SC", serif',i.fillText(r.title,e.width/2,e.height/2+8),i.fillStyle="rgba(222, 204, 174, 0.62)",i.font='italic 400 16px "Cormorant Garamond", serif',i.fillText(r.date,e.width/2,e.height/2+44),i.fillStyle="rgba(232, 224, 212, 0.42)",i.font='300 12px "Noto Serif SC", sans-serif',i.fillText(`放置照片至 public/photos/${r.id}.jpg 即可冲印替换`,e.width/2,e.height-52);const g=i.createRadialGradient(e.width/2,e.height/2,e.width*.25,e.width/2,e.height/2,e.width*.68);g.addColorStop(0,"rgba(0, 0, 0, 0)"),g.addColorStop(1,"rgba(8, 10, 16, 0.46)"),i.fillStyle=g,i.fillRect(0,0,e.width,e.height);const m=e.toDataURL("image/png");return Bu.set(r.id,m),m}class CM{memoryModal=document.getElementById("memory-modal");orbOpenBurst=document.getElementById("orb-open-burst");polaroidCard=document.getElementById("polaroid-card");memoryImg=document.getElementById("memory-img");memoryIndex=document.getElementById("memory-index");memoryDate=document.getElementById("memory-date");memoryTitle=document.getElementById("memory-title");memoryCaption=document.getElementById("memory-caption");memoryCloseBtn=document.getElementById("memory-close-btn");envelopeModal=document.getElementById("envelope-modal");mountainRevealModal=document.getElementById("mountain-reveal-modal");mountainRevealCard=document.getElementById("mountain-reveal-card");mountainRevealMessage=document.getElementById("mountain-reveal-message");mountainRevealSub=document.getElementById("mountain-reveal-sub");mountainRevealCloseBtn=document.getElementById("mountain-reveal-close-btn");mountainOpenLetterBtn=document.getElementById("mountain-open-letter-btn");envelopeStage=document.getElementById("envelope-stage");waxEnvelopeBtn=document.getElementById("wax-envelope-btn");envelopeTo=document.getElementById("envelope-to");letterPaper=document.getElementById("letter-paper");letterHeading=document.getElementById("letter-heading");letterDateLine=document.getElementById("letter-date-line");letterContent=document.getElementById("letter-content");letterFooter=document.querySelector(".letter-footer");letterSignature=document.getElementById("letter-signature");letterCloseBtn=document.getElementById("letter-close-btn");toastEl=document.getElementById("toast");toastTimer=null;typewriterTimer=null;onMemoryClosedCb=null;onLetterClosedCb=null;onEnvelopeOpenedCb=null;onMountainClosedCb=null;onMountainOpenLetterCb=null;constructor(){this.syncFromConfig(),this.memoryCloseBtn.addEventListener("click",()=>this.closeMemoryModal()),this.memoryModal.addEventListener("click",t=>{t.target===this.memoryModal&&this.closeMemoryModal()}),this.waxEnvelopeBtn.addEventListener("click",()=>this.openLetterFromEnvelope()),this.letterCloseBtn.addEventListener("click",()=>this.closeLetterModal()),this.envelopeModal.addEventListener("click",t=>{t.target===this.envelopeModal&&!this.letterPaper.classList.contains("hidden")&&this.closeLetterModal()}),this.mountainRevealCloseBtn.addEventListener("click",()=>this.closeMountainReveal()),this.mountainRevealModal.addEventListener("click",t=>{t.target===this.mountainRevealModal&&this.closeMountainReveal()}),this.mountainOpenLetterBtn.addEventListener("click",()=>{const t=this.onMountainOpenLetterCb;this.onMountainClosedCb=null,this.onMountainOpenLetterCb=null,this.mountainRevealModal.classList.add("hidden"),this.mountainRevealModal.setAttribute("aria-hidden","true"),t&&t()}),window.addEventListener("keydown",t=>{t.key==="Escape"&&(this.memoryModal.classList.contains("hidden")?this.mountainRevealModal.classList.contains("hidden")?!this.envelopeModal.classList.contains("hidden")&&!this.letterPaper.classList.contains("hidden")&&this.closeLetterModal():this.closeMountainReveal():this.closeMemoryModal())})}syncFromConfig(){this.mountainRevealMessage.textContent=ye.mountainReveal.message,this.mountainRevealSub.textContent=ye.mountainReveal.subtitle,this.envelopeTo.textContent=`致 ${ye.recipientName}`,this.letterHeading.textContent=ye.loveLetter.heading,this.letterDateLine.textContent=ye.loveLetter.dateLine,this.letterSignature.textContent=ye.loveLetter.signature}showToast(t,e=3400){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.add("hidden")},e)}openMemoryModal(t,e){this.onMemoryClosedCb=e;const i=String(t.id).padStart(2,"0");this.memoryIndex.textContent=`NO. ${i} / 09`,this.memoryDate.textContent=t.date,this.memoryTitle.textContent=t.title,this.memoryCaption.textContent=t.caption,this.polaroidCard.classList.remove("is-landscape","is-portrait","is-tall"),this.polaroidCard.style.width="";const n=()=>{const o=this.memoryImg.naturalWidth,a=this.memoryImg.naturalHeight;if(!o||!a)return;const l=o/a,c=window.innerHeight,h=window.innerWidth;if(this.polaroidCard.classList.remove("is-landscape","is-portrait","is-tall"),l<.64&&h>=540)this.polaroidCard.classList.add("is-tall"),this.polaroidCard.style.width="";else if(l<1.12){this.polaroidCard.classList.add("is-portrait");const u=Math.min(c*.54,450),d=Math.min(372,Math.max(250,Math.round(u*l))),f=Math.floor(h*.9);this.polaroidCard.style.width=`${Math.min(d+36,f)}px`}else{this.polaroidCard.classList.add("is-landscape");const u=Math.min(c*.54,390),d=Math.min(520,Math.max(320,Math.round(u*l))),f=Math.floor(h*.9);this.polaroidCard.style.width=`${Math.min(d+36,f)}px`}},s=AM(t);this.memoryImg.onload=n,this.memoryImg.onerror=()=>{this.memoryImg.onerror=null,this.memoryImg.src=s},this.memoryImg.src=t.photo,this.memoryImg.complete&&this.memoryImg.naturalWidth>0&&n(),this.memoryModal.classList.remove("hidden"),this.memoryModal.setAttribute("aria-hidden","false"),this.orbOpenBurst.classList.remove("active"),this.polaroidCard.classList.remove("orb-opening"),this.polaroidCard.offsetWidth,this.orbOpenBurst.classList.add("active"),this.polaroidCard.classList.add("orb-opening")}closeMemoryModal(){if(this.memoryModal.classList.contains("hidden"))return;this.orbOpenBurst.classList.remove("active"),this.polaroidCard.classList.remove("orb-opening"),this.memoryModal.classList.add("hidden"),this.memoryModal.setAttribute("aria-hidden","true");const t=this.onMemoryClosedCb;this.onMemoryClosedCb=null,t&&t()}openMountainReveal(t,e){this.onMountainOpenLetterCb=t,this.onMountainClosedCb=e,this.mountainRevealModal.classList.remove("hidden"),this.mountainRevealModal.setAttribute("aria-hidden","false"),this.mountainRevealCard.classList.remove("revealing"),this.mountainRevealCard.offsetWidth,this.mountainRevealCard.classList.add("revealing")}closeMountainReveal(){if(this.mountainRevealModal.classList.contains("hidden"))return;this.mountainRevealModal.classList.add("hidden"),this.mountainRevealModal.setAttribute("aria-hidden","true"),this.mountainRevealCard.classList.remove("revealing");const t=this.onMountainClosedCb;this.onMountainClosedCb=null,this.onMountainOpenLetterCb=null,t&&t()}openFinaleEnvelope(t,e){this.onEnvelopeOpenedCb=t,this.onLetterClosedCb=e,this.envelopeStage.classList.remove("hidden"),this.letterPaper.classList.add("hidden"),this.envelopeModal.classList.remove("hidden"),this.envelopeModal.setAttribute("aria-hidden","false")}reopenLetterDirectly(t){this.onLetterClosedCb=t,this.envelopeStage.classList.add("hidden"),this.letterPaper.classList.remove("hidden"),this.envelopeModal.classList.remove("hidden"),this.envelopeModal.setAttribute("aria-hidden","false"),this.renderLetterImmediately()}openLetterFromEnvelope(){this.onEnvelopeOpenedCb&&(this.onEnvelopeOpenedCb(),this.onEnvelopeOpenedCb=null),this.envelopeStage.classList.add("hidden"),this.letterPaper.classList.remove("hidden"),this.startTypewriter()}startTypewriter(){this.typewriterTimer!==null&&window.clearInterval(this.typewriterTimer),this.letterContent.innerHTML="",this.letterFooter.classList.remove("visible");const t=ye.loveLetter.paragraphs;let e=0,i=0,n=document.createElement("p");this.letterContent.appendChild(n),this.typewriterTimer=window.setInterval(()=>{if(e>=t.length){this.typewriterTimer!==null&&(window.clearInterval(this.typewriterTimer),this.typewriterTimer=null),this.letterFooter.classList.add("visible");return}const s=t[e];i++,n.textContent=s.slice(0,i),i>=s.length&&(e++,i=0,e<t.length&&(n=document.createElement("p"),this.letterContent.appendChild(n)))},46)}renderLetterImmediately(){this.typewriterTimer!==null&&(window.clearInterval(this.typewriterTimer),this.typewriterTimer=null),this.letterContent.innerHTML="",ye.loveLetter.paragraphs.forEach(t=>{const e=document.createElement("p");e.textContent=t,this.letterContent.appendChild(e)}),this.letterFooter.classList.add("visible")}closeLetterModal(){this.typewriterTimer!==null&&(window.clearInterval(this.typewriterTimer),this.typewriterTimer=null),this.envelopeModal.classList.add("hidden"),this.envelopeModal.setAttribute("aria-hidden","true");const t=this.onLetterClosedCb;this.onLetterClosedCb=null,t&&t()}isAnyModalOpen(){return!this.memoryModal.classList.contains("hidden")||!this.mountainRevealModal.classList.contains("hidden")||!this.envelopeModal.classList.contains("hidden")}}const cl="aurora_vault_pass_v1";async function PM(r,t){const e=new Uint8Array(r);if(e.byteLength<44)throw new Error("Invalid vault");const i=e.slice(0,16),n=e.slice(16,28),s=e.slice(28),o=new TextEncoder,a=await window.crypto.subtle.importKey("raw",o.encode(t),"PBKDF2",!1,["deriveKey"]),l=await window.crypto.subtle.deriveKey({name:"PBKDF2",salt:i,iterations:12e4,hash:"SHA-256"},a,{name:"AES-GCM",length:256},!1,["decrypt"]),c=await window.crypto.subtle.decrypt({name:"AES-GCM",iv:n},l,s),h=new TextDecoder().decode(c);return JSON.parse(h)}function RM(r,t="image/jpeg"){const e=window.atob(r),i=new Uint8Array(e.length);for(let s=0;s<e.length;s++)i[s]=e.charCodeAt(s);const n=new Blob([i],{type:t});return URL.createObjectURL(n)}function DM(r){ye.recipientName=r.recipientName,ye.senderName=r.senderName,ye.mountainReveal.message=r.mountainReveal.message,ye.mountainReveal.subtitle=r.mountainReveal.subtitle,ye.loveLetter.heading=r.loveLetter.heading,ye.loveLetter.dateLine=r.loveLetter.dateLine,ye.loveLetter.paragraphs=[...r.loveLetter.paragraphs],ye.loveLetter.signature=r.loveLetter.signature;for(const t of r.memories){const e=ye.memories.find(i=>i.id===t.id);if(e){e.title=t.title,e.date=t.date,e.caption=t.caption;const i=r.photos[String(t.id)];i&&(e.photo=RM(i))}}}class LM{constructor(t){this.onUnlocked=t,this.formEl.addEventListener("submit",i=>{i.preventDefault(),this.tryUnlock(this.inputEl.value.trim())});const e=window.sessionStorage.getItem(cl);e?this.tryUnlock(e,!0):window.setTimeout(()=>this.inputEl.focus(),250)}gateEl=document.getElementById("vault-gate");formEl=document.getElementById("vault-form");inputEl=document.getElementById("vault-input");submitBtn=document.getElementById("vault-submit-btn");errorEl=document.getElementById("vault-error");cachedVaultBuf=null;unlocked=!1;isLocked(){return!this.unlocked}async loadVaultBuffer(){if(this.cachedVaultBuf)return this.cachedVaultBuf;const t=await fetch("./vault.enc");if(!t.ok)throw new Error("Failed to load encrypted vault");return this.cachedVaultBuf=await t.arrayBuffer(),this.cachedVaultBuf}async tryUnlock(t,e=!1){if(!(!t||this.unlocked)){this.submitBtn.disabled=!0,this.errorEl.textContent=e?"":"正在解锁星光记忆…",this.errorEl.classList.remove("is-error");try{const i=await this.loadVaultBuffer(),n=await PM(i,t);DM(n),this.unlocked=!0,window.sessionStorage.setItem(cl,t),this.gateEl.classList.add("unlocked"),this.gateEl.setAttribute("aria-hidden","true"),this.onUnlocked()}catch{this.submitBtn.disabled=!1,e?window.sessionStorage.removeItem(cl):(this.errorEl.textContent="暗号不对哦，再想想我们的专属暗号 ✦",this.errorEl.classList.add("is-error"),this.inputEl.classList.remove("shake"),this.inputEl.offsetWidth,this.inputEl.classList.add("shake"),this.inputEl.select())}}}}const IM=document.getElementById("preloader"),OM=document.getElementById("webgl-canvas"),UM=document.getElementById("stargate-ui"),FM=document.getElementById("stargate-enter-btn"),NM=document.getElementById("hud"),hl=document.getElementById("orb-counter"),yf=document.getElementById("orb-count-text"),Fo=document.getElementById("orb-tooltip"),BM=document.getElementById("orb-tooltip-num"),zM=document.getElementById("orb-tooltip-title"),Rs=document.getElementById("mountain-tooltip"),kM=document.getElementById("audio-toggle-btn"),GM=document.getElementById("audio-bars"),Mf=document.getElementById("audio-label"),qo=document.getElementById("hud-tip"),bf=document.getElementById("hud-whisper-bar"),No=document.getElementById("reset-view-btn"),on=document.getElementById("merry-christmas-banner"),eh=window.matchMedia("(pointer: coarse)").matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);eh&&(bf.classList.add("is-mobile-action"),qo.textContent="单指旋转 · 拾枝间九枚水晶 · 点此或北极星启封礼盒");const xe=new Af(ye.bgmPath),Ve=new CM,Sf=new LM(()=>{Ve.syncFromConfig()});let wf=!1,fc=!1,_a=!1,ul=null;async function Tf(){const{mode:r}=await xe.unlockAndStart();Mf.textContent=r==="file"?"圣诞旋律":"星夜八音盒"}function zu(r=4600){on.classList.remove("hidden","dissolving"),on.setAttribute("aria-hidden","false"),on.offsetWidth,on.classList.add("showing"),ul!==null&&window.clearTimeout(ul),ul=window.setTimeout(()=>{on.classList.remove("showing"),on.classList.add("dissolving"),window.setTimeout(()=>{on.classList.add("hidden"),on.classList.remove("dissolving"),on.setAttribute("aria-hidden","true")},1050)},r)}function Qn(r){qo.classList.add("fading"),window.setTimeout(()=>{qo.textContent=r,qo.classList.remove("fading")},200)}function HM(r){if(eh){Qn(r==="giftbox"?"轻点眼前礼盒或点此 · 解开缎带，唤醒心底炽热":r==="heart"?"单指旋赏极光之心 · 轻点爱心或点此重聚星树":"单指旋转 · 拾枝间九枚水晶 · 点此或北极星启封礼盒");return}Qn(r==="giftbox"?"轻触眼前礼盒或按空格 · 解开缎带，唤醒心底炽热":r==="heart"?"旋赏跃动极光之心 · 轻触爱心或按空格重聚星树":"旋镜赏星芒 · 拾枝间九枚水晶 · 轻触北极星或空格启封冬夜礼盒")}function ha(){if(!_a||Ve.isAnyModalOpen())return;const r=Qe.getMorphStage(),t=Qe.advanceMorphStage();t!==r&&(xe.playChime(t==="heart"?1.28:1.12),HM(t),t==="heart"?Ve.showToast("♥ 丝带轻解，跃动的极光之心为你而出 ♥",3400):t==="tree"&&Ve.showToast("❄ 万千星尘回旋，重聚在你的极光树下 ❄",2800))}function Ef(){wf=!0,fc=!1,xe.playChime(1.22),Ve.showToast("✦ 九枚星光已尽数珍藏 · 与他共望极光夜空 ✦",3200),Qe.playFinalePanorama()}function VM(r){if(!r){Rs.classList.add("hidden");return}Rs.style.left=`${r.x.toFixed(1)}px`,Rs.style.top=`${r.y.toFixed(1)}px`,Rs.classList.remove("hidden")}function WM(){Ve.isAnyModalOpen()||(Rs.classList.add("hidden"),xe.playChime(1.38),Qe.setModalOpen(!0),Qe.meteorShower.triggerGrandShower(14,!0),Ve.openMountainReveal(()=>{Ve.openFinaleEnvelope(()=>{xe.playChime(1),Qe.meteorShower.triggerGrandShower(14,!0)},()=>{Qe.setModalOpen(!1),Ve.showToast("✦ 轻触远处山巅微光，可随时重温星光告白与信笺 ✦",3400)})},()=>{Qe.setModalOpen(!1)}))}function XM(r){if(Ve.isAnyModalOpen())return;xe.playChime(.95+r.id*.04);const{newlyVisited:t,visitedCount:e}=Qe.memoryOrbs.markVisited(r.id);yf.textContent=`${e} / ${ye.memories.length}`,t&&(hl.classList.remove("orb-pulse"),hl.offsetWidth,hl.classList.add("orb-pulse")),t&&e===ye.memories.length&&!wf&&(fc=!0),Qe.flyToMemoryOrb(r.id,()=>{xe.playChime(1.34),Ve.openMemoryModal(r,()=>{fc?Ef():Qe.returnFromMemoryOrb()})})}function YM(r,t){if(!r||!t){Fo.classList.add("hidden");return}BM.textContent=`✦ ${String(r.id).padStart(2,"0")}`,zM.textContent=r.title,Fo.style.left=`${t.x.toFixed(1)}px`,Fo.style.top=`${t.y.toFixed(1)}px`,Fo.classList.remove("hidden")}const Qe=new EM(OM,ye.memories,xe,{onStargateActivate:()=>{Tf(),xe.playChime(.92),UM.classList.add("hidden")},onStargateAlign:()=>{xe.playChime(1.26)},onWormholeLaunch:()=>{xe.playChime(1.48)},onGrowthStarIgnite:()=>{xe.playChime(1.32)},onExploreReady:()=>{_a=!0,NM.classList.remove("hidden"),new URLSearchParams(window.location.search).get("previewFinale")==="1"?(ye.memories.forEach(r=>Qe.memoryOrbs.markVisited(r.id)),yf.textContent=`${ye.memories.length} / ${ye.memories.length}`,zu(2400),window.setTimeout(()=>Ef(),650)):zu(4800)},onGiftFormed:()=>{xe.playChime(1.18)},onHeartFormed:()=>{xe.playChime(1.32)},onCoupleArrived:()=>{xe.playChime(1.22),Ve.showToast("✦ 星雪落下，树下多了一对牵手看极光的身影 · 点一颗水晶球听他吹口哨召唤小鹿吧 ✦",5200)},onBoyWhistle:()=>{xe.playWhistle()},onCourierPluck:()=>{xe.playChime(1.42)},onCourierDeliver:()=>{xe.playChime(1.18)},onFinaleMeteorsStart:()=>{xe.playChime(1.35),Ve.showToast("✦ 极光流星雨正悄然划落天际，顺着他指的方向看去… ✦",3200)},onFinaleMountainIgnite:()=>{xe.playChime(1.44),Qn("顺着流星坠落的远方 · 轻触山巅点点微光"),Ve.showToast("✦ 远处山巅亮起了点点微光 · 轻触那束星光看看吧 ✦",5200)},onMountainBeaconHover:VM,onMountainBeaconClick:WM,onNorthStarClick:ha,onGiftBoxClick:ha,onMemoryOrbClick:XM,onMemoryOrbHover:YM});FM.addEventListener("click",()=>{Sf.isLocked()||Qe.activateStargateOneTake()});window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{IM.classList.add("hidden")})});bf.addEventListener("click",()=>{eh&&ha()});kM.addEventListener("click",()=>{Tf().then(()=>{const r=xe.toggleMute();GM.classList.toggle("muted",r),Mf.textContent=r?"音乐已静音":xe.getModeLabel()})});No.addEventListener("click",()=>{!_a||Ve.isAnyModalOpen()||Qe.resetViewAndCouple()&&(No.classList.remove("spinning"),No.offsetWidth,No.classList.add("spinning"),xe.playChime(1.15),Ve.showToast("✦ 视角与牵手身影已轻柔归位 ✦",2400))});window.addEventListener("keydown",r=>{Sf.isLocked()||r.code==="Space"&&_a&&!Ve.isAnyModalOpen()&&(r.preventDefault(),ha())});window.addEventListener("pagehide",()=>{xe.dispose(),Qe.dispose()});
