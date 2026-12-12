(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import"./chunk-OAG3L3UA.js";import"./chunk-V3E6Q6WS.js";import"./chunk-277L2BOK.js";import"./chunk-FGJBIK3J.js";import"./chunk-T2NDYMVM.js";import"./chunk-SLAA3OMC.js";import{a as b}from"./chunk-4VHSBECI.js";import{b as u,c,g as d,m as v,n as g,o as y,p as m}from"./chunk-AS4TUA32.js";import"./chunk-U62336CV.js";import"./chunk-I5QENR7G.js";import"./chunk-SJXM6AWM.js";import"./chunk-GKO6YHAL.js";import{b as h}from"./chunk-4N2U576B.js";import"./chunk-2GQXHVVD.js";import"./chunk-ZHUS66SM.js";import"./chunk-AWPY6VAO.js";var l=function(p,t,r,o){var n=arguments.length,s=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(p,t,r,o);else for(var e=p.length-1;e>=0;e--)(i=p[e])&&(s=(n<3?i(s):n>3?i(t,r,s):i(t,r))||s);return n>3&&s&&Object.defineProperty(t,r,s),s},a=class extends g{constructor(){super(...arguments),this.conversation="",this.messages=b}static{this.styles=[...v,u`
      .files {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
        gap: var(--np-space-2);
        align-items: center;
      }
    `]}render(){let{chat:t,messages:r}=this;if(!t)return d;let o=h(t.messages(this.conversation),t.pubkey),n=t.conversation(this.conversation)?.transport,s=t.transports.find(e=>e.id===n)?.level==="public"||o.some(e=>e.message.pubkey===t.pubkey),i=o.filter(e=>!e.deleted).reverse().flatMap(({message:e})=>t.attachments(e).map(f=>({message:e,file:f})));return i.length===0?c`<div class="np-empty">${r.noMedia}</div>`:c`<div class="files">
      ${i.map(({message:e,file:f})=>c`<np-chat-file
            exportparts="media, button"
            .chat=${t}
            .message=${e}
            .attachment=${f}
            .messages=${r}
            ?auto=${s}
          ></np-chat-file>`)}
    </div>`}};l([m({attribute:!1})],a.prototype,"chat",void 0);l([m()],a.prototype,"conversation",void 0);l([m({attribute:!1})],a.prototype,"messages",void 0);a=l([y("np-chat-media")],a);export{a as NpChatMedia};
//# sourceMappingURL=mediaElement-QOXCW4UA.js.map
