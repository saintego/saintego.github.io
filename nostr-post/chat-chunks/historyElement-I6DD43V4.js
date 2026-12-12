(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{h as u}from"./chunk-BCKXJMGY.js";import"./chunk-6MB4YYUX.js";import"./chunk-C7CLT3FV.js";import{a as v}from"./chunk-4VHSBECI.js";import{b as f,c as a,g as d,m,n as b,o as _,p as c,q as y}from"./chunk-AS4TUA32.js";import"./chunk-GMNBLYZ6.js";import"./chunk-WUJQ3G2Y.js";import"./chunk-H6IM7W6A.js";import"./chunk-CJN5ZZLF.js";import"./chunk-SJXM6AWM.js";import"./chunk-GKO6YHAL.js";import"./chunk-2GQXHVVD.js";import"./chunk-ZHUS66SM.js";import"./chunk-YU6FPAGW.js";import"./chunk-D4SA55RI.js";import"./chunk-AWPY6VAO.js";var n=function(h,t,s,e){var r=arguments.length,o=r<3?t:e===null?e=Object.getOwnPropertyDescriptor(t,s):e,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(h,t,s,e);else for(var l=h.length-1;l>=0;l--)(p=h[l])&&(o=(r<3?p(o):r>3?p(t,s,o):p(t,s))||o);return r>3&&o&&Object.defineProperty(t,s,o),o},i=class extends b{constructor(){super(...arguments),this.conversation="",this.messages=v,this._error="",this._busy=!1}static{this.styles=[...m,f`
      p {
        margin: 0 0 var(--np-space-3);
      }
    `]}willUpdate(t){t.has("chat")&&(this._stop?.(),this._stop=this.chat?.subscribe(()=>this.requestUpdate()))}disconnectedCallback(){super.disconnectedCallback(),this._stop?.()}async _share(t){this._busy=!0;let s=await u(this.chat?.pubkey??"")?.setShared(this.conversation,t);this._busy=!1,this._error=s&&!s.success?this.messages.failed(s.error.message):""}render(){let t=this.messages,s=u(this.chat?.pubkey??""),e=s?.shared(this.conversation);if(!s||!e)return d;let r=e.since!==void 0;return a`<p>${r?t.historyShared:t.historyNotShared}</p>
      ${e.canChange?a`<p>
              <button
                type="button"
                class="np-button np-tonal"
                part="button"
                ?disabled=${this._busy}
                @click=${()=>{this._share(!r)}}
              >
                ${r?t.historyStop:t.historyShare}
              </button>
            </p>`:a`<p class="np-hint">${t.historyAdmins}</p>`}
      <p>${s.isOwn()?t.historyOwn:t.historyDevice}</p>
      ${this._error?a`<div class="np-message np-error" part="error" role="alert">${this._error}</div>`:d}`}};n([c({attribute:!1})],i.prototype,"chat",void 0);n([c()],i.prototype,"conversation",void 0);n([c({attribute:!1})],i.prototype,"messages",void 0);n([y()],i.prototype,"_error",void 0);n([y()],i.prototype,"_busy",void 0);i=n([_("np-chat-history")],i);export{i as NpChatHistory};
//# sourceMappingURL=historyElement-I6DD43V4.js.map
