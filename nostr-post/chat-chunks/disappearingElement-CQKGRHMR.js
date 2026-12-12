(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as $}from"./chunk-4VHSBECI.js";import{b as v,c,g as m,m as g,n as y,o as b,p as d,q as f}from"./chunk-AS4TUA32.js";import{b as _}from"./chunk-CJN5ZZLF.js";import"./chunk-AWPY6VAO.js";var o=function(h,e,t,a){var r=arguments.length,s=r<3?e:a===null?a=Object.getOwnPropertyDescriptor(e,t):a,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(h,e,t,a);else for(var n=h.length-1;n>=0;n--)(p=h[n])&&(s=(r<3?p(s):r>3?p(e,t,s):p(e,t))||s);return r>3&&s&&Object.defineProperty(e,t,s),s},i=class extends y{constructor(){super(...arguments),this.conversation="",this.messages=$,this._busy=!1,this._error=""}static{this.styles=[...g,v`
      p {
        margin: 0 0 var(--np-space-3);
      }
      fieldset {
        display: flex;
        flex-direction: column;
        gap: var(--np-space-2);
        margin: 0 0 var(--np-space-3);
        padding: 0;
        border: 0;
      }
      .option {
        display: flex;
        align-items: center;
        gap: var(--np-space-2);
      }
    `]}updated(e){(e.has("chat")||e.has("conversation"))&&this._load()}async _load(){this._state=await this.chat?.disappearing(this.conversation)}async _choose(e){this._busy=!0,this._error="";let t=await this.chat?.setDisappearing(this.conversation,e);t&&!t.success&&(this._error=this.messages.failed(t.error.message)),await this._load(),this._busy=!1}render(){let{_state:e,messages:t,chat:a}=this;if(!e||!a)return m;let{after:r=0,scope:s,canChange:p}=e,n=t.duration(r),u=s==="chat",C=r?u?t.disappearChat(n):t.disappearOwn(n):u?t.disappearOff:t.disappearOffOwn,O=a.conversation(this.conversation)?.transport,E=a.transports.find(l=>l.id===O)?.level==="public";return c`<p>${C}</p>
      ${p?c`<fieldset ?disabled=${this._busy} aria-label=${t.disappearing}>
              ${_.map(l=>c`<label class="option"
                    ><input
                      type="radio"
                      name="after"
                      .checked=${l===r}
                      @change=${()=>{this._choose(l)}}
                    />${t.duration(l)}</label
                  >`)}
            </fieldset>`:c`<p class="np-hint">${t.historyAdmins}</p>`}
      <p class="np-hint">${E?t.disappearPublic:t.disappearKept}</p>
      ${this._error?c`<div class="np-message np-error" part="error" role="alert">${this._error}</div>`:m}`}};o([d({attribute:!1})],i.prototype,"chat",void 0);o([d()],i.prototype,"conversation",void 0);o([d({attribute:!1})],i.prototype,"messages",void 0);o([f()],i.prototype,"_state",void 0);o([f()],i.prototype,"_busy",void 0);o([f()],i.prototype,"_error",void 0);i=o([b("np-chat-disappearing")],i);export{i as NpChatDisappearing};
//# sourceMappingURL=disappearingElement-CQKGRHMR.js.map
