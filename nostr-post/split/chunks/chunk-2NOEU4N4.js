import{c as R,d as E,e as Q,f as A,g as q}from"./chunk-ACSSHPWU.js";import{a as x}from"./chunk-LJX647Q5.js";import{a as _}from"./chunk-P3T2ZQMY.js";import{L as v,N as b,a as $,b as a,f as l,h as g,i as p,j as S,k}from"./chunk-YBRLNX5A.js";var w={qrCode:"QR code",fullScreen:"Show the QR code full screen",openInApp:"Open in wallet",openLink:"Open link",tooLong:"Too long for a QR code",placeholder:"lightning:\u2026, bitcoin:\u2026, nostr:\u2026 or https://\u2026",add:"Add",remove:"Remove"};var y=$`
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
`;var u=function(s,t,e,r){var o=arguments.length,i=o<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(s,t,e,r);else for(var h=s.length-1;h>=0;h--)(n=s[h])&&(i=(o<3?n(i):o>3?n(t,e,i):n(t,e))||i);return o>3&&i&&Object.defineProperty(t,e,i),i},L=48,N=s=>s.length<=L?s:`${s.slice(0,30)}\u2026${s.slice(-14)}`,T=s=>Math.max(12,s*.25),m=class extends b{constructor(){super(...arguments),this.text="",this.showText=!0,this.showLink=!0,this.messages={}}static{this.styles=[...v,y]}get _m(){return{...w,...this.messages}}_link(t){let e=R(t);if(!this.showLink||!e)return l;let r=this._m;return e==="https:"?a`<a class="np-button np-small" part="link" href=${t} target="_blank" rel="noopener noreferrer"
          >${r.openLink}</a
        >`:a`<a class="np-button np-small np-filled" part="link" href=${t}>${r.openInApp}</a>`}_fullScreen(t,e){return a`<np-dialog heading=${this._m.qrCode} backdrop-close>
      <div class="qr-large">${x(t)}</div>
      <p class="qr-text qr-large-text">${e}</p>
    </np-dialog>`}render(){let t=this.text.trim();if(!t)return l;let e=this._m,r=Q(t,{label:e.qrCode});if(!r.success)return a`<p class="np-message np-error">${e.tooLong}</p>`;let o=E(t),i=o.success?T(o.data.size):12,n=this.caption?.trim()||t;return a`<div class="qr">
      <button
        type="button"
        class="qr-image"
        part="image"
        style="width: ${i}rem"
        title=${e.fullScreen}
        aria-label=${e.fullScreen}
        @click=${()=>this._dialog?.showModal()}
      >
        ${x(r.data)}
      </button>
      ${this.showText?a`<span class="qr-text" part="text" title=${n}>${N(n)}</span>`:l}
      <div class="qr-actions">
        <np-copy .text=${n} exportparts="button"></np-copy>
        ${this._link(t)}
      </div>
      ${this._fullScreen(r.data,n)}
    </div>`}};u([p()],m.prototype,"text",void 0);u([p()],m.prototype,"caption",void 0);u([p({type:Boolean,attribute:"show-text"})],m.prototype,"showText",void 0);u([p({type:Boolean,attribute:"show-link"})],m.prototype,"showLink",void 0);u([p({attribute:!1})],m.prototype,"messages",void 0);u([k("np-dialog")],m.prototype,"_dialog",void 0);m=u([g("np-qr")],m);var c=function(s,t,e,r){var o=arguments.length,i=o<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(s,t,e,r);else for(var h=s.length-1;h>=0;h--)(n=s[h])&&(i=(o<3?n(i):o>3?n(t,e,i):n(t,e))||i);return o>3&&i&&Object.defineProperty(t,e,i),i},f=class extends b{constructor(){super(...arguments),this.messages={}}static{this.styles=[...v,y]}render(){let t=A(this.value);return t.length===0?l:a`<div class="qrs">
      ${t.map(e=>a`<np-qr .text=${e} .messages=${this.messages}></np-qr>`)}
    </div>`}};c([p({attribute:!1})],f.prototype,"value",void 0);c([p({attribute:!1})],f.prototype,"field",void 0);c([p({attribute:!1})],f.prototype,"messages",void 0);f=c([g("np-qr-view")],f);var d=class extends b{constructor(){super(...arguments),this.messages={},this._blank=0}static{this.styles=[...v,y]}get _m(){return{...w,...this.messages}}get _multiple(){return this.field?.metadata?.multiple===!0}get _rows(){let e=[...(Array.isArray(this.value)?this.value:[this.value]).filter(r=>typeof r=="string"),...Array(this._blank).fill("")];return e.length>0?e:[""]}_emit(t){this._blank=t.filter(o=>!o.trim()).length;let e=t.map(o=>o.trim()).filter(Boolean),r=e.length===0?void 0:this._multiple?e:e[0];this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:r},bubbles:!0,composed:!0}))}_set(t,e,r){let o=[...t];o[e]=r,this._emit(o)}render(){let t=this._m,e=this._rows;return a`<div class="qrs">
      ${e.map((r,o)=>a`<div>
          <div class="qr-row">
            <input
              class="np-input"
              part="input"
              .value=${r}
              placeholder=${t.placeholder}
              @change=${i=>this._set(e,o,i.target.value)}
            />
            ${e.length>1?a`<button
                    type="button"
                    class="np-button np-small"
                    part="button"
                    @click=${()=>this._emit(e.filter((i,n)=>n!==o))}
                  >
                    ${t.remove}
                  </button>`:l}
          </div>
          ${r.trim()?a`<np-qr .text=${r.trim()} .messages=${this.messages}></np-qr>`:l}
        </div>`)}
      ${this._multiple&&e.every(r=>r.trim())?a`<button
              type="button"
              class="np-button np-small"
              part="button"
              @click=${()=>{this._blank+=1}}
            >
              ${t.add}
            </button>`:l}
    </div>`}};c([p({attribute:!1})],d.prototype,"value",void 0);c([p({attribute:!1})],d.prototype,"field",void 0);c([p({attribute:!1})],d.prototype,"messages",void 0);c([S()],d.prototype,"_blank",void 0);d=c([g("np-qr-input")],d);_.register({...q,inputTagName:"np-qr-input",viewTagName:"np-qr-view"});export{w as a,N as b,T as c,m as d,f as e,d as f};
//# sourceMappingURL=chunk-2NOEU4N4.js.map
