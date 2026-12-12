import{a as g}from"./chunk-K3FL5ZX2.js";import{a as _,e as E}from"./chunk-24S3KNDJ.js";import"./chunk-IEJ2UUB2.js";import"./chunk-LDWVVMVQ.js";import"./chunk-Z55WHPNZ.js";import{a as $}from"./chunk-PSMCOWU3.js";import{e as v,f as b}from"./chunk-CW4CE3CE.js";import{a as w}from"./chunk-OZMAW6F5.js";import"./chunk-22OR2IUW.js";import"./chunk-EVUUJJQ3.js";import"./chunk-LWT66XP4.js";import"./chunk-CZVQ5RHV.js";import"./chunk-Z76QEYHF.js";import"./chunk-DK523ZSQ.js";import"./chunk-JE5SCA6J.js";import"./chunk-UEFROF55.js";import"./chunk-IUAXS7KH.js";import"./chunk-2QHUSHEF.js";import"./chunk-EK7NM6EV.js";import{L as d,N as y,b as u,f,h as m,i as l,j as c}from"./chunk-YBRLNX5A.js";import"./chunk-V7ZTH4LS.js";import"./chunk-KVMUXFPB.js";var n=function(h,r,s,i){var t=arguments.length,e=t<3?r:i===null?i=Object.getOwnPropertyDescriptor(r,s):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(h,r,s,i);else for(var p=h.length-1;p>=0;p--)(a=h[p])&&(e=(t<3?a(e):t>3?a(r,s,e):a(r,s))||e);return t>3&&e&&Object.defineProperty(r,s,e),e},o=class extends y{constructor(){super(...arguments),this.level="public",this.messages=w,this._list=[],this._query="",this._busy=!1,this._error=""}static{this.styles=[...d]}async firstUpdated(){this._list=await this.chat?.list()??[]}async _forward({conversation:r,level:s}){let{chat:i,entry:t,messages:e}=this;if(!i||!t||!_(s,this.level)&&!confirm(e.forwardLess))return;this._busy=!0,this._error="";let a=await g(i,t.message,r.id,t.text);this._busy=!1,a.success?this.dispatchEvent(new Event("close")):this._error=e.failed(a.error.message)}render(){let{chat:r,messages:s}=this;if(!r)return f;let i=this._list.filter(t=>E(t,this._query,r.pubkey));return u`<input
        class="np-input"
        part="input"
        type="search"
        aria-label=${s.search}
        placeholder=${s.search}
        @input=${t=>{this._query=t.target.value}}
      />
      ${this._error?u`<div class="np-message np-error" part="error" role="alert">${this._error}</div>`:f}
      ${i.map(t=>{let{conversation:e,level:a}=t,p=v(e,r.pubkey,s.you);return u`<button
          type="button"
          class="np-list-item"
          part="card"
          aria-label=${s.forwardTo(p)}
          ?disabled=${this._busy}
          @click=${()=>{this._forward(t)}}
        >
          ${$(p,b(e,r.pubkey))}
          <span>${p}<br /><span class="np-hint">${s.levels[a]}</span></span>
        </button>`})}`}};n([l({attribute:!1})],o.prototype,"chat",void 0);n([l({attribute:!1})],o.prototype,"entry",void 0);n([l({attribute:!1})],o.prototype,"level",void 0);n([l({attribute:!1})],o.prototype,"messages",void 0);n([c()],o.prototype,"_list",void 0);n([c()],o.prototype,"_query",void 0);n([c()],o.prototype,"_busy",void 0);n([c()],o.prototype,"_error",void 0);o=n([m("np-chat-forward")],o);export{o as NpChatForward};
//# sourceMappingURL=forwardElement-KS62KDZC.js.map
