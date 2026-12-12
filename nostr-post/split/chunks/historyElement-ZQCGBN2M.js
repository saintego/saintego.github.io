import{h as y}from"./chunk-YCKDJRB4.js";import"./chunk-ILJ7KQAD.js";import"./chunk-QEUBGJQG.js";import"./chunk-Z55WHPNZ.js";import"./chunk-QP2N4DKY.js";import{a as v}from"./chunk-OZMAW6F5.js";import"./chunk-7N5NXUB7.js";import"./chunk-D5ZH46QQ.js";import"./chunk-6FFPCOS2.js";import"./chunk-VRZDX2EP.js";import"./chunk-TW2ZKLBI.js";import"./chunk-LFMJBBEF.js";import"./chunk-4LHBBRQZ.js";import"./chunk-UEFROF55.js";import"./chunk-IUAXS7KH.js";import"./chunk-MMFXEE5Z.js";import"./chunk-HNWBY2CC.js";import"./chunk-2QHUSHEF.js";import"./chunk-EK7NM6EV.js";import{L as b,N as _,a as f,b as a,f as u,h as m,i as c,j as d}from"./chunk-YBRLNX5A.js";import"./chunk-V7ZTH4LS.js";import"./chunk-KVMUXFPB.js";var n=function(h,t,s,e){var r=arguments.length,o=r<3?t:e===null?e=Object.getOwnPropertyDescriptor(t,s):e,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(h,t,s,e);else for(var l=h.length-1;l>=0;l--)(p=h[l])&&(o=(r<3?p(o):r>3?p(t,s,o):p(t,s))||o);return r>3&&o&&Object.defineProperty(t,s,o),o},i=class extends _{constructor(){super(...arguments),this.conversation="",this.messages=v,this._error="",this._busy=!1}static{this.styles=[...b,f`
      p {
        margin: 0 0 var(--np-space-3);
      }
    `]}willUpdate(t){t.has("chat")&&(this._stop?.(),this._stop=this.chat?.subscribe(()=>this.requestUpdate()))}disconnectedCallback(){super.disconnectedCallback(),this._stop?.()}async _share(t){this._busy=!0;let s=await y(this.chat?.pubkey??"")?.setShared(this.conversation,t);this._busy=!1,this._error=s&&!s.success?this.messages.failed(s.error.message):""}render(){let t=this.messages,s=y(this.chat?.pubkey??""),e=s?.shared(this.conversation);if(!s||!e)return u;let r=e.since!==void 0;return a`<p>${r?t.historyShared:t.historyNotShared}</p>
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
      ${this._error?a`<div class="np-message np-error" part="error" role="alert">${this._error}</div>`:u}`}};n([c({attribute:!1})],i.prototype,"chat",void 0);n([c()],i.prototype,"conversation",void 0);n([c({attribute:!1})],i.prototype,"messages",void 0);n([d()],i.prototype,"_error",void 0);n([d()],i.prototype,"_busy",void 0);i=n([m("np-chat-history")],i);export{i as NpChatHistory};
//# sourceMappingURL=historyElement-ZQCGBN2M.js.map
