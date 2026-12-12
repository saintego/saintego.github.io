(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{b as E,c as C}from"./chunk-UE63PUEL.js";import{a as $}from"./chunk-4VHSBECI.js";import{c,g as u,m as y,n as v,o as b,p as h,q as _}from"./chunk-AS4TUA32.js";import{a as d}from"./chunk-YKWON64D.js";import"./chunk-5TDOFC73.js";import"./chunk-HH2S3UYE.js";import{b as m,d as f}from"./chunk-4N2U576B.js";import"./chunk-2GQXHVVD.js";import"./chunk-ZHUS66SM.js";import"./chunk-AWPY6VAO.js";var i=function(p,e,r,o){var n=arguments.length,t=n<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,r):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(p,e,r,o);else for(var l=p.length-1;l>=0;l--)(a=p[l])&&(t=(n<3?a(t):n>3?a(e,r,t):a(e,r))||t);return n>3&&t&&Object.defineProperty(e,r,t),t},s=class extends v{constructor(){super(...arguments),this.conversation="",this.messages=$,this._query=""}static{this.styles=[...y]}render(){let{chat:e,messages:r,_query:o}=this;if(!e)return u;let n=f(m(e.messages(this.conversation),e.pubkey),o);return c`<input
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
                >${d(t.pubkey)} · ${C(t.created_at,r)}
                ${E(t.created_at)}</span
              ><br />${a.slice(0,200)}</span
            >
          </button>`)}
      ${o.trim()&&n.length===0?c`<div class="np-empty">${r.nothingFound}</div>`:u}`}};i([h({attribute:!1})],s.prototype,"chat",void 0);i([h()],s.prototype,"conversation",void 0);i([h({attribute:!1})],s.prototype,"messages",void 0);i([_()],s.prototype,"_query",void 0);s=i([b("np-chat-search")],s);export{s as NpChatSearch};
//# sourceMappingURL=searchElement-IKHPWCZL.js.map
