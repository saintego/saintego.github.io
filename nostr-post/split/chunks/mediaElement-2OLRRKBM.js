import"./chunk-CUTAVCGG.js";import{b as y}from"./chunk-QTH4MPLA.js";import"./chunk-IEJ2UUB2.js";import"./chunk-LDWVVMVQ.js";import"./chunk-Z55WHPNZ.js";import{a as b}from"./chunk-OZMAW6F5.js";import"./chunk-22OR2IUW.js";import"./chunk-MSWOGABT.js";import"./chunk-CZVQ5RHV.js";import"./chunk-Z76QEYHF.js";import"./chunk-DK523ZSQ.js";import"./chunk-DU374IZA.js";import"./chunk-UEFROF55.js";import"./chunk-IUAXS7KH.js";import"./chunk-2QHUSHEF.js";import"./chunk-EK7NM6EV.js";import{L as v,N as g,a as h,b as c,f as u,h as d,i as m}from"./chunk-YBRLNX5A.js";import"./chunk-V7ZTH4LS.js";import"./chunk-KVMUXFPB.js";var l=function(p,t,r,o){var n=arguments.length,s=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(p,t,r,o);else for(var e=p.length-1;e>=0;e--)(i=p[e])&&(s=(n<3?i(s):n>3?i(t,r,s):i(t,r))||s);return n>3&&s&&Object.defineProperty(t,r,s),s},a=class extends g{constructor(){super(...arguments),this.conversation="",this.messages=b}static{this.styles=[...v,h`
      .files {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
        gap: var(--np-space-2);
        align-items: center;
      }
    `]}render(){let{chat:t,messages:r}=this;if(!t)return u;let o=y(t.messages(this.conversation),t.pubkey),n=t.conversation(this.conversation)?.transport,s=t.transports.find(e=>e.id===n)?.level==="public"||o.some(e=>e.message.pubkey===t.pubkey),i=o.filter(e=>!e.deleted).reverse().flatMap(({message:e})=>t.attachments(e).map(f=>({message:e,file:f})));return i.length===0?c`<div class="np-empty">${r.noMedia}</div>`:c`<div class="files">
      ${i.map(({message:e,file:f})=>c`<np-chat-file
            exportparts="media, button"
            .chat=${t}
            .message=${e}
            .attachment=${f}
            .messages=${r}
            ?auto=${s}
          ></np-chat-file>`)}
    </div>`}};l([m({attribute:!1})],a.prototype,"chat",void 0);l([m()],a.prototype,"conversation",void 0);l([m({attribute:!1})],a.prototype,"messages",void 0);a=l([d("np-chat-media")],a);export{a as NpChatMedia};
//# sourceMappingURL=mediaElement-2OLRRKBM.js.map
