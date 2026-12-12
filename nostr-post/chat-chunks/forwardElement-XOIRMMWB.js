(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as d}from"./chunk-OZZRNVRF.js";import{a as E}from"./chunk-UE63PUEL.js";import"./chunk-V3E6Q6WS.js";import"./chunk-FGJBIK3J.js";import"./chunk-T2NDYMVM.js";import{a as g}from"./chunk-4VHSBECI.js";import{c as u,g as f,m as b,n as w,o as $,p as l,q as c}from"./chunk-AS4TUA32.js";import{a as m,e as v}from"./chunk-VAJLBSTI.js";import{e as y,f as _}from"./chunk-YKWON64D.js";import"./chunk-5TDOFC73.js";import"./chunk-HH2S3UYE.js";import"./chunk-U62336CV.js";import"./chunk-I5QENR7G.js";import"./chunk-SJXM6AWM.js";import"./chunk-GKO6YHAL.js";import"./chunk-2GQXHVVD.js";import"./chunk-ZHUS66SM.js";import"./chunk-AWPY6VAO.js";var n=function(h,r,s,i){var t=arguments.length,e=t<3?r:i===null?i=Object.getOwnPropertyDescriptor(r,s):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(h,r,s,i);else for(var p=h.length-1;p>=0;p--)(a=h[p])&&(e=(t<3?a(e):t>3?a(r,s,e):a(r,s))||e);return t>3&&e&&Object.defineProperty(r,s,e),e},o=class extends w{constructor(){super(...arguments),this.level="public",this.messages=g,this._list=[],this._query="",this._busy=!1,this._error=""}static{this.styles=[...b]}async firstUpdated(){this._list=await this.chat?.list()??[]}async _forward({conversation:r,level:s}){let{chat:i,entry:t,messages:e}=this;if(!i||!t||!m(s,this.level)&&!confirm(e.forwardLess))return;this._busy=!0,this._error="";let a=await d(i,t.message,r.id,t.text);this._busy=!1,a.success?this.dispatchEvent(new Event("close")):this._error=e.failed(a.error.message)}render(){let{chat:r,messages:s}=this;if(!r)return f;let i=this._list.filter(t=>v(t,this._query,r.pubkey));return u`<input
        class="np-input"
        part="input"
        type="search"
        aria-label=${s.search}
        placeholder=${s.search}
        @input=${t=>{this._query=t.target.value}}
      />
      ${this._error?u`<div class="np-message np-error" part="error" role="alert">${this._error}</div>`:f}
      ${i.map(t=>{let{conversation:e,level:a}=t,p=y(e,r.pubkey,s.you);return u`<button
          type="button"
          class="np-list-item"
          part="card"
          aria-label=${s.forwardTo(p)}
          ?disabled=${this._busy}
          @click=${()=>{this._forward(t)}}
        >
          ${E(p,_(e,r.pubkey))}
          <span>${p}<br /><span class="np-hint">${s.levels[a]}</span></span>
        </button>`})}`}};n([l({attribute:!1})],o.prototype,"chat",void 0);n([l({attribute:!1})],o.prototype,"entry",void 0);n([l({attribute:!1})],o.prototype,"level",void 0);n([l({attribute:!1})],o.prototype,"messages",void 0);n([c()],o.prototype,"_list",void 0);n([c()],o.prototype,"_query",void 0);n([c()],o.prototype,"_busy",void 0);n([c()],o.prototype,"_error",void 0);o=n([$("np-chat-forward")],o);export{o as NpChatForward};
//# sourceMappingURL=forwardElement-XOIRMMWB.js.map
