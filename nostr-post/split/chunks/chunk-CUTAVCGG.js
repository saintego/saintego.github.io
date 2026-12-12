import{d as y}from"./chunk-IEJ2UUB2.js";import{a as v}from"./chunk-OZMAW6F5.js";import{L as g,N as _,a as h,b as n,f as m,h as f,i as l,j as c,k as b}from"./chunk-YBRLNX5A.js";var s=function(p,t,e,o){var i=arguments.length,r=i<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(p,t,e,o);else for(var u=p.length-1;u>=0;u--)(d=p[u])&&(r=(i<3?d(r):i>3?d(t,e,r):d(t,e))||r);return i>3&&r&&Object.defineProperty(t,e,r),r},a=class extends _{constructor(){super(...arguments),this.auto=!1,this.messages=v,this._state="idle"}static{this.styles=[...g,h`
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
    `]}connectedCallback(){super.connectedCallback(),this.auto&&!this._url&&this.requestUpdate()}updated(){this.auto&&this.isConnected&&this._state==="idle"&&!this._url&&this._load()}async _load(){let{chat:t,message:e,attachment:o}=this;if(!t||!e||!o||this._state==="loading")return;this._state="loading";let i=await y(t,e,o);i.success&&(this._url=i.data),this._state=i.success?"idle":"failed"}render(){let{attachment:t,messages:e,_url:o}=this;if(!t)return m;let i=t.name??e.file;return o?t.type.startsWith("image/")&&t.type!=="image/svg+xml"?n`<button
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
      </button>`}};s([l({attribute:!1})],a.prototype,"chat",void 0);s([l({attribute:!1})],a.prototype,"message",void 0);s([l({attribute:!1})],a.prototype,"attachment",void 0);s([l({type:Boolean})],a.prototype,"auto",void 0);s([l({attribute:!1})],a.prototype,"messages",void 0);s([c()],a.prototype,"_url",void 0);s([c()],a.prototype,"_state",void 0);s([b("np-lightbox")],a.prototype,"_lightbox",void 0);a=s([f("np-chat-file")],a);
//# sourceMappingURL=chunk-CUTAVCGG.js.map
