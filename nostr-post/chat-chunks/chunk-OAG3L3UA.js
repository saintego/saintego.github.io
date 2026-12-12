(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{e as h}from"./chunk-V3E6Q6WS.js";import{a as v}from"./chunk-4VHSBECI.js";import{b as m,c as n,g as f,m as b,n as g,o as _,p as l,q as c,r as y}from"./chunk-AS4TUA32.js";var s=function(p,t,e,o){var i=arguments.length,r=i<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(p,t,e,o);else for(var u=p.length-1;u>=0;u--)(d=p[u])&&(r=(i<3?d(r):i>3?d(t,e,r):d(t,e))||r);return i>3&&r&&Object.defineProperty(t,e,r),r},a=class extends g{constructor(){super(...arguments),this.auto=!1,this.messages=v,this._state="idle"}static{this.styles=[...b,m`
      :host {
        display: block;
      }
      img,
      video {
        display: block;
        max-width: 100%;
        max-height: 20rem;
        border-radius: var(--np-radius-md);
      }
      .photo {
        padding: 0;
        border: 0;
        background: none;
        cursor: zoom-in;
      }
    `]}connectedCallback(){super.connectedCallback(),this.auto&&!this._url&&this.requestUpdate()}updated(){this.auto&&this.isConnected&&this._state==="idle"&&!this._url&&this._load()}async _load(){let{chat:t,message:e,attachment:o}=this;if(!t||!e||!o||this._state==="loading")return;this._state="loading";let i=await h(t,e,o);i.success&&(this._url=i.data),this._state=i.success?"idle":"failed"}render(){let{attachment:t,messages:e,_url:o}=this;if(!t)return f;let i=t.name??e.file;return o?t.type.startsWith("image/")&&t.type!=="image/svg+xml"?n`<button
          type="button"
          class="photo"
          aria-label=${i}
          @click=${()=>{this._lightbox?.open()}}
        >
          <img part="media" src=${o} alt=${t.name??""} />
        </button>
        <np-lightbox .slides=${[{url:o,media:"image"}]}></np-lightbox>`:t.type.startsWith("video/")?n`<video part="media" src=${o} controls playsinline></video>`:t.type.startsWith("audio/")?n`<audio part="media" src=${o} controls></audio>`:n`<a class="np-button np-tonal" part="button" href=${o} download=${i}
      >${e.download(i)}</a
    >`:n`<button
        type="button"
        class="np-button np-tonal"
        part="button"
        title=${e.loadHint}
        ?disabled=${this._state==="loading"}
        @click=${()=>{this._load()}}
      >
        ${this._state==="loading"?e.loading:this._state==="failed"?e.retry:e.load(i)}
      </button>`}};s([l({attribute:!1})],a.prototype,"chat",void 0);s([l({attribute:!1})],a.prototype,"message",void 0);s([l({attribute:!1})],a.prototype,"attachment",void 0);s([l({type:Boolean})],a.prototype,"auto",void 0);s([l({attribute:!1})],a.prototype,"messages",void 0);s([c()],a.prototype,"_url",void 0);s([c()],a.prototype,"_state",void 0);s([y("np-lightbox")],a.prototype,"_lightbox",void 0);a=s([_("np-chat-file")],a);
//# sourceMappingURL=chunk-OAG3L3UA.js.map
