import{b as v,d as b}from"./chunk-QTH4MPLA.js";import"./chunk-Z55WHPNZ.js";import{b as E,c as C}from"./chunk-PSMCOWU3.js";import{a as _}from"./chunk-CW4CE3CE.js";import{a as $}from"./chunk-OZMAW6F5.js";import"./chunk-EVUUJJQ3.js";import"./chunk-LWT66XP4.js";import"./chunk-JE5SCA6J.js";import{L as d,N as y,b as c,f as u,h as m,i as h,j as f}from"./chunk-YBRLNX5A.js";import"./chunk-V7ZTH4LS.js";import"./chunk-KVMUXFPB.js";var i=function(p,e,r,o){var n=arguments.length,t=n<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,r):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(p,e,r,o);else for(var l=p.length-1;l>=0;l--)(a=p[l])&&(t=(n<3?a(t):n>3?a(e,r,t):a(e,r))||t);return n>3&&t&&Object.defineProperty(e,r,t),t},s=class extends y{constructor(){super(...arguments),this.conversation="",this.messages=$,this._query=""}static{this.styles=[...d]}render(){let{chat:e,messages:r,_query:o}=this;if(!e)return u;let n=b(v(e.messages(this.conversation),e.pubkey),o);return c`<input
        class="np-input"
        part="input"
        type="search"
        autofocus
        aria-label=${r.searchChat}
        placeholder=${r.searchChat}
        @input=${t=>{this._query=t.target.value}}
      />
      ${n.map(({message:t,text:a})=>c`<button
            type="button"
            class="np-list-item"
            part="card"
            @click=${()=>this.dispatchEvent(new CustomEvent("chat-jump",{detail:t.id}))}
          >
            <span
              ><span class="np-hint"
                >${_(t.pubkey)} · ${C(t.created_at,r)}
                ${E(t.created_at)}</span
              ><br />${a.slice(0,200)}</span
            >
          </button>`)}
      ${o.trim()&&n.length===0?c`<div class="np-empty">${r.nothingFound}</div>`:u}`}};i([h({attribute:!1})],s.prototype,"chat",void 0);i([h()],s.prototype,"conversation",void 0);i([h({attribute:!1})],s.prototype,"messages",void 0);i([f()],s.prototype,"_query",void 0);s=i([m("np-chat-search")],s);export{s as NpChatSearch};
//# sourceMappingURL=searchElement-OO2YHAAB.js.map
