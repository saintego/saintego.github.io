(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as B}from"./chunk-KI3FDJC5.js";import{b as V,c as f,g as m,m as $,n as q,o as P,p,q as Q,r as G}from"./chunk-AS4TUA32.js";import{a as W}from"./chunk-PIYJS5AJ.js";var y=(s=>(s[s.Border=-1]="Border",s[s.Data=0]="Data",s[s.Function=1]="Function",s[s.Position=2]="Position",s[s.Timing=3]="Timing",s[s.Alignment=4]="Alignment",s))(y||{}),ut=[0,1],Y=[1,0],X=[2,3],Z=[3,2],ft={L:ut,M:Y,Q:X,H:Z},pt=/^\d*$/,dt=/^[A-Z0-9 $%*+./:-]*$/,I="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",U=1,j=40,K=3,mt=3,C=40,gt=10,J=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],tt=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],F=class{constructor(t,e,r,n){if(this.version=t,this.ecc=e,t<U||t>j)throw new RangeError("Version value out of range");if(n<-1||n>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let o=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(o.slice()),this.types.push(o.map(()=>0));this.drawFunctionPatterns();let i=this.addEccAndInterleave(r);if(this.drawCodewords(i),n===-1){let a=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<a&&(n=l,a=c),this.applyMask(l)}}this.mask=n,this.applyMask(n),this.drawFormatBits(n)}size;mask;modules=[];types=[];getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let r=0;r<this.size;r++)this.setFunctionModule(6,r,r%2===0,y.Timing),this.setFunctionModule(r,6,r%2===0,y.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let r=0;r<e;r++)for(let n=0;n<e;n++)r===0&&n===0||r===0&&n===e-1||r===e-1&&n===0||this.drawAlignmentPattern(t[r],t[n]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,r=e;for(let o=0;o<10;o++)r=r<<1^(r>>>9)*1335;let n=(e<<10|r)^21522;for(let o=0;o<=5;o++)this.setFunctionModule(8,o,g(n,o));this.setFunctionModule(8,7,g(n,6)),this.setFunctionModule(8,8,g(n,7)),this.setFunctionModule(7,8,g(n,8));for(let o=9;o<15;o++)this.setFunctionModule(14-o,8,g(n,o));for(let o=0;o<8;o++)this.setFunctionModule(this.size-1-o,8,g(n,o));for(let o=8;o<15;o++)this.setFunctionModule(8,this.size-15+o,g(n,o));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let r=0;r<12;r++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let r=0;r<18;r++){let n=g(e,r),o=this.size-11+r%3,i=Math.floor(r/3);this.setFunctionModule(o,i,n),this.setFunctionModule(i,o,n)}}drawFinderPattern(t,e){for(let r=-4;r<=4;r++)for(let n=-4;n<=4;n++){let o=Math.max(Math.abs(n),Math.abs(r)),i=t+n,a=e+r;i>=0&&i<this.size&&a>=0&&a<this.size&&this.setFunctionModule(i,a,o!==2&&o!==4,y.Position)}}drawAlignmentPattern(t,e){for(let r=-2;r<=2;r++)for(let n=-2;n<=2;n++)this.setFunctionModule(t+n,e+r,Math.max(Math.abs(n),Math.abs(r))!==1,y.Alignment)}setFunctionModule(t,e,r,n=y.Function){this.modules[e][t]=r,this.types[e][t]=n}addEccAndInterleave(t){let e=this.version,r=this.ecc;if(t.length!==N(e,r))throw new RangeError("Invalid argument");let n=tt[r[0]][e],o=J[r[0]][e],i=Math.floor(T(e)/8),a=n-i%n,l=Math.floor(i/n),c=[],d=xt(o);for(let u=0,x=0;u<n;u++){let _=t.slice(x,x+l-o+(u<a?0:1));x+=_.length;let ht=$t(_,d);u<a&&_.push(0),c.push(_.concat(ht))}let h=[];for(let u=0;u<c[0].length;u++)c.forEach((x,_)=>{(u!==l-o||_>=a)&&h.push(x[u])});return h}drawCodewords(t){if(t.length!==Math.floor(T(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let r=this.size-1;r>=1;r-=2){r===6&&(r=5);for(let n=0;n<this.size;n++)for(let o=0;o<2;o++){let i=r-o,l=(r+1&2)===0?this.size-1-n:n;!this.types[l][i]&&e<t.length*8&&(this.modules[l][i]=g(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let r=0;r<this.size;r++){let n;switch(t){case 0:n=(r+e)%2===0;break;case 1:n=e%2===0;break;case 2:n=r%3===0;break;case 3:n=(r+e)%3===0;break;case 4:n=(Math.floor(r/3)+Math.floor(e/2))%2===0;break;case 5:n=r*e%2+r*e%3===0;break;case 6:n=(r*e%2+r*e%3)%2===0;break;case 7:n=((r+e)%2+r*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][r]&&n&&(this.modules[e][r]=!this.modules[e][r])}}getPenaltyScore(){let t=0;for(let o=0;o<this.size;o++){let i=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[o][c]===i?(a++,a===5?t+=K:a>5&&t++):(this.finderPenaltyAddHistory(a,l),i||(t+=this.finderPenaltyCountPatterns(l)*C),i=this.modules[o][c],a=1);t+=this.finderPenaltyTerminateAndCount(i,a,l)*C}for(let o=0;o<this.size;o++){let i=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][o]===i?(a++,a===5?t+=K:a>5&&t++):(this.finderPenaltyAddHistory(a,l),i||(t+=this.finderPenaltyCountPatterns(l)*C),i=this.modules[c][o],a=1);t+=this.finderPenaltyTerminateAndCount(i,a,l)*C}for(let o=0;o<this.size-1;o++)for(let i=0;i<this.size-1;i++){let a=this.modules[o][i];a===this.modules[o][i+1]&&a===this.modules[o+1][i]&&a===this.modules[o+1][i+1]&&(t+=mt)}let e=0;for(let o of this.modules)e=o.reduce((i,a)=>i+(a?1:0),e);let r=this.size*this.size,n=Math.ceil(Math.abs(e*20-r*10)/r)-1;return t+=n*gt,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,r=[6];for(let n=this.size-7;r.length<t;n-=e)r.splice(1,0,n);return r}}finderPenaltyCountPatterns(t){let e=t[1],r=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(r&&t[0]>=e*4&&t[6]>=e?1:0)+(r&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,r){return t&&(this.finderPenaltyAddHistory(e,r),e=0),e+=this.size,this.finderPenaltyAddHistory(e,r),this.finderPenaltyCountPatterns(r)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function w(s,t,e){if(t<0||t>31||s>>>t)throw new RangeError("Value out of range");for(let r=t-1;r>=0;r--)e.push(s>>>r&1)}function g(s,t){return(s>>>t&1)!==0}var R=class{constructor(t,e,r){if(this.mode=t,this.numChars=e,this.bitData=r,e<0)throw new RangeError("Invalid argument");this.bitData=r.slice()}getData(){return this.bitData.slice()}},wt=[1,10,12,14],bt=[2,9,11,13],vt=[4,8,16,16];function et(s,t){return s[Math.floor((t+7)/17)+1]}function rt(s){let t=[];for(let e of s)w(e,8,t);return new R(vt,s.length,t)}function yt(s){if(!st(s))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<s.length;){let r=Math.min(s.length-e,3);w(Number.parseInt(s.substring(e,e+r),10),r*3+1,t),e+=r}return new R(wt,s.length,t)}function At(s){if(!nt(s))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=s.length;e+=2){let r=I.indexOf(s.charAt(e))*45;r+=I.indexOf(s.charAt(e+1)),w(r,11,t)}return e<s.length&&w(I.indexOf(s.charAt(e)),6,t),new R(bt,s.length,t)}function Et(s){return s===""?[]:st(s)?[yt(s)]:nt(s)?[At(s)]:[rt(Mt(s))]}function st(s){return pt.test(s)}function nt(s){return dt.test(s)}function _t(s,t){let e=0;for(let r of s){let n=et(r.mode,t);if(r.numChars>=1<<n)return Number.POSITIVE_INFINITY;e+=4+n+r.bitData.length}return e}function Mt(s){s=encodeURI(s);let t=[];for(let e=0;e<s.length;e++)s.charAt(e)!=="%"?t.push(s.charCodeAt(e)):(t.push(Number.parseInt(s.substring(e+1,e+3),16)),e+=2);return t}function T(s){if(s<U||s>j)throw new RangeError("Version number out of range");let t=(16*s+128)*s+64;if(s>=2){let e=Math.floor(s/7)+2;t-=(25*e-10)*e-55,s>=7&&(t-=36)}return t}function N(s,t){return Math.floor(T(s)/8)-J[t[0]][s]*tt[t[0]][s]}function xt(s){if(s<1||s>255)throw new RangeError("Degree out of range");let t=[];for(let r=0;r<s-1;r++)t.push(0);t.push(1);let e=1;for(let r=0;r<s;r++){for(let n=0;n<t.length;n++)t[n]=O(t[n],e),n+1<t.length&&(t[n]^=t[n+1]);e=O(e,2)}return t}function $t(s,t){let e=t.map(r=>0);for(let r of s){let n=r^e.shift();e.push(0),t.forEach((o,i)=>e[i]^=O(o,n))}return e}function O(s,t){if(s>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let r=7;r>=0;r--)e=e<<1^(e>>>7)*285,e^=(t>>>r&1)*s;return e}function qt(s,t,e=1,r=40,n=-1,o=!0){if(!(U<=e&&e<=r&&r<=j)||n<-1||n>7)throw new RangeError("Invalid value");let i,a;for(i=e;;i++){let h=N(i,t)*8,u=_t(s,i);if(u<=h){a=u;break}if(i>=r)throw new RangeError("Data too long")}for(let h of[Y,X,Z])o&&a<=N(i,h)*8&&(t=h);let l=[];for(let h of s){w(h.mode[0],4,l),w(h.numChars,et(h.mode,i),l);for(let u of h.getData())l.push(u)}let c=N(i,t)*8;w(0,Math.min(4,c-l.length),l),w(0,(8-l.length%8)%8,l);for(let h=236;l.length<c;h^=253)w(h,8,l);let d=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((h,u)=>d[u>>>3]|=h<<7-(u&7)),new F(i,t,d,n)}function ot(s,t){let{ecc:e="L",boostEcc:r=!1,minVersion:n=1,maxVersion:o=40,maskPattern:i=-1,border:a=1}=t||{},l=typeof s=="string"?Et(s):Array.isArray(s)?[rt(s)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof s}`);let c=qt(l,ft[e],n,o,i,r),d=Pt({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},a);return t?.invert&&(d.data=d.data.map(h=>h.map(u=>!u))),t?.onEncoded?.(d),d}function Pt(s,t=1){if(!t)return s;let{size:e}=s,r=e+t*2;s.size=r,s.data.forEach(o=>{for(let i=0;i<t;i++)o.unshift(!1),o.push(!1)});for(let o=0;o<t;o++)s.data.unshift(Array.from({length:r},i=>!1)),s.data.push(Array.from({length:r},i=>!1));let n=y.Border;s.types.forEach(o=>{for(let i=0;i<t;i++)o.unshift(n),o.push(n)});for(let o=0;o<t;o++)s.types.unshift(Array.from({length:r},i=>n)),s.types.push(Array.from({length:r},i=>n));return s}var Rt=["lightning:","bitcoin:","nostr:","https:"];var it=s=>{let t=s.trim().toLowerCase();return Rt.find(e=>t.startsWith(e)&&t.length>e.length)},D=s=>s.replace(/[<>&"']/g,t=>`&#${t.charCodeAt(0)};`),S=(s,t={})=>{if(!s)return{success:!1,error:{code:"empty",message:"Nothing to encode"}};try{let{size:e,data:r}=ot(s,{ecc:t.ecc??"M",border:t.border??2});return{success:!0,data:{size:e,data:r}}}catch{return{success:!1,error:{code:"too-long",message:"Too long for a QR code"}}}},at=(s,t={})=>{let e=S(s,t);if(!e.success)return e;let{size:r,data:n}=e.data,o=n.flatMap((c,d)=>c.map((h,u)=>h?`M${u} ${d}h1v1h-1z`:"")).join(""),i=t.label?` role="img" aria-label="${D(t.label)}"`:"",a=D(t.light??"#fff"),l=D(t.dark??"#000");return{success:!0,data:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${r}" shape-rendering="crispEdges"${i}><rect width="${r}" height="${r}" fill="${a}"/><path fill="${l}" d="${o}"/></svg>`}};var L=s=>(Array.isArray(s)?s:[s]).filter(t=>typeof t=="string"&&t.trim()!==""),H={id:"qr",type:"string",validate:(s,t)=>(Array.isArray(s)?s:[s]).every(n=>typeof n=="string")?L(s).find(n=>!S(n.trim()).success)===void 0?{success:!0,data:void 0}:{success:!1,error:{field:t.id,message:"Too long for a QR code",code:"TOO_LONG"}}:{success:!1,error:{field:t.id,message:"Must be text",code:"INVALID_TYPE"}},jsonSchema:s=>{let t={type:"string",description:"A lightning:, bitcoin:, nostr: or https: URI"};return s.metadata?.multiple===!0?{type:"array",items:t}:t},formatValue:s=>L(s).join(", ")};var z={qrCode:"QR code",fullScreen:"Show the QR code full screen",openInApp:"Open in wallet",openLink:"Open link",tooLong:"Too long for a QR code",placeholder:"lightning:\u2026, bitcoin:\u2026, nostr:\u2026 or https://\u2026",add:"Add",remove:"Remove"};var k=V`
  /* Never wider than its container: a long invoice's code shrinks to fit (it stays scannable) */
  :host {
    display: block;
    min-width: 0;
    max-width: 100%;
  }

  .qr {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--np-space-2);
    width: 100%;
    min-width: 0;
  }

  /* QR codes scan best dark on light, so the image keeps its own white square in dark themes */
  .qr-image {
    max-width: 100%;
    padding: 0;
    border: 0;
    line-height: 0;
    border-radius: var(--np-radius-sm);
    overflow: hidden;
    background: none;
    cursor: zoom-in;
  }

  .qr-image:focus-visible {
    outline: 2px solid var(--np-color-primary);
    outline-offset: 2px;
  }

  np-dialog::part(dialog) {
    width: min(100vw - 1rem, 100dvh - 7rem);
  }

  .qr-large {
    line-height: 0;
    border-radius: var(--np-radius-sm);
    overflow: hidden;
  }

  .qr-large svg {
    width: 100%;
    height: auto;
  }

  .qr-large-text {
    display: block;
    margin: var(--np-space-3) 0 0;
  }

  .qr-image svg {
    width: 100%;
    height: auto;
  }

  .qr-text {
    max-width: 100%;
    font-family: var(--np-font-family-mono);
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
    overflow-wrap: anywhere;
    text-align: center;
  }

  .qr-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-2);
    justify-content: center;
  }

  .qrs {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-4);
  }

  .qr-row {
    display: flex;
    gap: var(--np-space-2);
    align-items: center;
  }

  .qr-row input {
    flex: 1;
    min-width: 0;
  }
`;var A=function(s,t,e,r){var n=arguments.length,o=n<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,t,e,r);else for(var a=s.length-1;a>=0;a--)(i=s[a])&&(o=(n<3?i(o):n>3?i(t,e,o):i(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},St=48,lt=s=>s.length<=St?s:`${s.slice(0,30)}\u2026${s.slice(-14)}`,ct=s=>Math.max(12,s*.25),b=class extends q{constructor(){super(...arguments),this.text="",this.showText=!0,this.showLink=!0,this.messages={}}static{this.styles=[...$,k]}get _m(){return{...z,...this.messages}}_link(t){let e=it(t);if(!this.showLink||!e)return m;let r=this._m;return e==="https:"?f`<a class="np-button np-small" part="link" href=${t} target="_blank" rel="noopener noreferrer"
          >${r.openLink}</a
        >`:f`<a class="np-button np-small np-filled" part="link" href=${t}>${r.openInApp}</a>`}_fullScreen(t,e){return f`<np-dialog heading=${this._m.qrCode} backdrop-close>
      <div class="qr-large">${B(t)}</div>
      <p class="qr-text qr-large-text">${e}</p>
    </np-dialog>`}render(){let t=this.text.trim();if(!t)return m;let e=this._m,r=at(t,{label:e.qrCode});if(!r.success)return f`<p class="np-message np-error">${e.tooLong}</p>`;let n=S(t),o=n.success?ct(n.data.size):12,i=this.caption?.trim()||t;return f`<div class="qr">
      <button
        type="button"
        class="qr-image"
        part="image"
        style="width: ${o}rem"
        title=${e.fullScreen}
        aria-label=${e.fullScreen}
        @click=${()=>this._dialog?.showModal()}
      >
        ${B(r.data)}
      </button>
      ${this.showText?f`<span class="qr-text" part="text" title=${i}>${lt(i)}</span>`:m}
      <div class="qr-actions">
        <np-copy .text=${i} exportparts="button"></np-copy>
        ${this._link(t)}
      </div>
      ${this._fullScreen(r.data,i)}
    </div>`}};A([p()],b.prototype,"text",void 0);A([p()],b.prototype,"caption",void 0);A([p({type:Boolean,attribute:"show-text"})],b.prototype,"showText",void 0);A([p({type:Boolean,attribute:"show-link"})],b.prototype,"showLink",void 0);A([p({attribute:!1})],b.prototype,"messages",void 0);A([G("np-dialog")],b.prototype,"_dialog",void 0);b=A([P("np-qr")],b);var v=function(s,t,e,r){var n=arguments.length,o=n<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,t,e,r);else for(var a=s.length-1;a>=0;a--)(i=s[a])&&(o=(n<3?i(o):n>3?i(t,e,o):i(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},M=class extends q{constructor(){super(...arguments),this.messages={}}static{this.styles=[...$,k]}render(){let t=L(this.value);return t.length===0?m:f`<div class="qrs">
      ${t.map(e=>f`<np-qr .text=${e} .messages=${this.messages}></np-qr>`)}
    </div>`}};v([p({attribute:!1})],M.prototype,"value",void 0);v([p({attribute:!1})],M.prototype,"field",void 0);v([p({attribute:!1})],M.prototype,"messages",void 0);M=v([P("np-qr-view")],M);var E=class extends q{constructor(){super(...arguments),this.messages={},this._blank=0}static{this.styles=[...$,k]}get _m(){return{...z,...this.messages}}get _multiple(){return this.field?.metadata?.multiple===!0}get _rows(){let e=[...(Array.isArray(this.value)?this.value:[this.value]).filter(r=>typeof r=="string"),...Array(this._blank).fill("")];return e.length>0?e:[""]}_emit(t){this._blank=t.filter(n=>!n.trim()).length;let e=t.map(n=>n.trim()).filter(Boolean),r=e.length===0?void 0:this._multiple?e:e[0];this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:r},bubbles:!0,composed:!0}))}_set(t,e,r){let n=[...t];n[e]=r,this._emit(n)}render(){let t=this._m,e=this._rows;return f`<div class="qrs">
      ${e.map((r,n)=>f`<div>
          <div class="qr-row">
            <input
              class="np-input"
              part="input"
              .value=${r}
              placeholder=${t.placeholder}
              @change=${o=>this._set(e,n,o.target.value)}
            />
            ${e.length>1?f`<button
                    type="button"
                    class="np-button np-small"
                    part="button"
                    @click=${()=>this._emit(e.filter((o,i)=>i!==n))}
                  >
                    ${t.remove}
                  </button>`:m}
          </div>
          ${r.trim()?f`<np-qr .text=${r.trim()} .messages=${this.messages}></np-qr>`:m}
        </div>`)}
      ${this._multiple&&e.every(r=>r.trim())?f`<button
              type="button"
              class="np-button np-small"
              part="button"
              @click=${()=>{this._blank+=1}}
            >
              ${t.add}
            </button>`:m}
    </div>`}};v([p({attribute:!1})],E.prototype,"value",void 0);v([p({attribute:!1})],E.prototype,"field",void 0);v([p({attribute:!1})],E.prototype,"messages",void 0);v([Q()],E.prototype,"_blank",void 0);E=v([P("np-qr-input")],E);W.register({...H,inputTagName:"np-qr-input",viewTagName:"np-qr-view"});export{H as a,z as b,lt as c,ct as d,b as e,M as f,E as g};
//# sourceMappingURL=chunk-ICYA3CSD.js.map
