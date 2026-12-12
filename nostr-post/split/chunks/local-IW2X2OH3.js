import"./chunk-W5VMDVJ2.js";import{a as E}from"./chunk-4QTB5WZC.js";import"./chunk-ZXHZK7DE.js";import"./chunk-DU374IZA.js";import"./chunk-LFMJBBEF.js";import"./chunk-AAX2KD5R.js";import"./chunk-IUAXS7KH.js";import{m as x,o as b}from"./chunk-HNWBY2CC.js";import"./chunk-2QHUSHEF.js";import"./chunk-EK7NM6EV.js";import{L as u,N as y,a as d,b as a,f as m,h,i as f,x as s}from"./chunk-YBRLNX5A.js";import"./chunk-V7ZTH4LS.js";import"./chunk-KVMUXFPB.js";var $=function(e,t,o,n){var p=arguments.length,r=p<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,o):n,c;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,o,n);else for(var l=e.length-1;l>=0;l--)(c=e[l])&&(r=(p<3?c(r):p>3?c(t,o,r):c(t,o))||r);return p>3&&r&&Object.defineProperty(t,o,r),r},i=class extends y{constructor(){super(...arguments),this.noEdit=!1}static{this.styles=[...u,d`
      .sections {
        display: grid;
        gap: var(--np-space-6);
      }
    `]}connectedCallback(){super.connectedCallback(),this._stop=b(()=>this.requestUpdate())}disconnectedCallback(){this._stop?.(),super.disconnectedCallback()}render(){let{cache:t,sync:o}=x();return a`<div class="sections" part="container">
      <nostr-post-outbox exportparts=${s} ?no-edit=${this.noEdit}></nostr-post-outbox>
      ${o?a`<nostr-post-sync exportparts=${s} .sync=${o}></nostr-post-sync>`:m}
      <nostr-post-storage exportparts=${s} .cache=${t}></nostr-post-storage>
      ${t?a`<nostr-post-relay-health
              exportparts=${s}
              show-status
              .store=${t.store}
            ></nostr-post-relay-health>`:m}
    </div>`}};$([f({type:Boolean,attribute:"no-edit"})],i.prototype,"noEdit",void 0);i=$([h("nostr-post-local")],i);export{E as DEFAULT_LOCAL_MESSAGES,i as NostrPostLocal};
//# sourceMappingURL=local-IW2X2OH3.js.map
