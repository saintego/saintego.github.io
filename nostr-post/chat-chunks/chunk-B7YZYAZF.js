(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as Q}from"./chunk-R5BGWEVQ.js";import{g as U}from"./chunk-UFSYTJUK.js";import{g as Y}from"./chunk-UGYCQWNO.js";import{a as G,b as W,c as J}from"./chunk-DXRK5S27.js";import{b as H,c as l,f as K,g as c,m as y,n as g,o as v,p,q as E,r as V}from"./chunk-AS4TUA32.js";import{a as q}from"./chunk-PIYJS5AJ.js";var X=["www.youtube-nocookie.com","open.spotify.com","w.soundcloud.com","player.vimeo.com","bandcamp.com"],O="(?:www\\.|m\\.|music\\.)?youtube(?:-nocookie)?\\.com",F="https://www.youtube-nocookie.com/embed/{id}",P=[{id:"youtube-short-link",match:"^https?://youtu\\.be/(?<id>[\\w-]{6,})(?:[?#/]|$)",format:"embed",provider:"youtube",name:"YouTube",src:F},{id:"youtube-watch",match:`^https?://${O}/watch\\?(?:[^#]*&)?v=(?<id>[\\w-]{6,})(?:[&#]|$)`,format:"embed",provider:"youtube",name:"YouTube",src:F},{id:"youtube-video",match:`^https?://${O}/(?:embed|shorts|live)/(?<id>[\\w-]{6,})(?:[?#/]|$)`,format:"embed",provider:"youtube",name:"YouTube",src:F},{id:"youtube-playlist",match:`^https?://${O}/playlist\\?(?:[^#]*&)?list=(?<list>[\\w-]+)`,format:"embed",provider:"youtube",name:"YouTube",src:"https://www.youtube-nocookie.com/embed/videoseries?list={list|uri}"},{id:"spotify-single",match:"^https?://open\\.spotify\\.com/(?:intl-[\\w-]+/)?(?:embed/)?(?<type>track|episode)/(?<id>\\w+)",format:"embed",provider:"spotify",name:"Spotify",src:"https://open.spotify.com/embed/{type}/{id}",height:152},{id:"spotify-list",match:"^https?://open\\.spotify\\.com/(?:intl-[\\w-]+/)?(?:embed/)?(?<type>album|playlist|artist|show)/(?<id>\\w+)",format:"embed",provider:"spotify",name:"Spotify",src:"https://open.spotify.com/embed/{type}/{id}",height:352},{id:"soundcloud-set",match:"^https?://(?:www\\.|m\\.)?soundcloud\\.com/(?<path>[^/?#]+/sets/[^?#]+)",format:"embed",provider:"soundcloud",name:"SoundCloud",src:"https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2F{path|uri}&visual=false",height:450},{id:"soundcloud-track",match:"^https?://(?:www\\.|m\\.)?soundcloud\\.com/(?<path>[^/?#]+/[^?#]+)",format:"embed",provider:"soundcloud",name:"SoundCloud",src:"https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2F{path|uri}&visual=false",height:166},{id:"vimeo",match:"^https?://(?:www\\.)?vimeo\\.com/(?<id>\\d+)",format:"embed",provider:"vimeo",name:"Vimeo",src:"https://player.vimeo.com/video/{id}"},{id:"bandcamp-track",match:"^https?://(?:www\\.)?bandcamp\\.com/EmbeddedPlayer/(?!.*album=).*track=",format:"embed",provider:"bandcamp",name:"Bandcamp",src:"{url}",height:120},{id:"bandcamp-album",match:"^https?://(?:www\\.)?bandcamp\\.com/EmbeddedPlayer/",format:"embed",provider:"bandcamp",name:"Bandcamp",src:"{url}",height:472},{id:"bandcamp-page",match:"^https?://(?:[\\w-]+\\.)?bandcamp\\.com/",format:"link",provider:"bandcamp",name:"Bandcamp"},{id:"buymeacoffee",match:"^https://(?:www\\.)?(?:buymeacoffee\\.com|coff\\.ee)/",format:"button",name:"Buy Me a Coffee",icon:"\u2615",brand:{background:"#ffdd00",color:"#000000"}},{id:"github-sponsors",match:"^https://(?:www\\.)?github\\.com/sponsors/",format:"button",name:"GitHub Sponsors",icon:"\u{1F49C}",brand:{background:"#bf3989",color:"#ffffff"}},{id:"ko-fi",match:"^https://(?:www\\.)?ko-fi\\.com/",format:"button",name:"Ko-fi",icon:"\u2615",brand:{background:"#29abe0",color:"#ffffff"}},{id:"patreon",match:"^https://(?:www\\.)?patreon\\.com/",format:"button",name:"Patreon",icon:"\u{1F3A8}",brand:{background:"#ff424d",color:"#ffffff"}},{id:"liberapay",match:"^https://(?:www\\.)?liberapay\\.com/",format:"button",name:"Liberapay",icon:"\u{1F91D}",brand:{background:"#f6c915",color:"#1a171b"}},{id:"opencollective",match:"^https://(?:www\\.)?opencollective\\.com/",format:"button",name:"Open Collective",icon:"\u{1F91D}",brand:{background:"#1f87ff",color:"#ffffff"}},{id:"paypal",match:"^https://(?:www\\.)?paypal\\.me/",format:"button",name:"PayPal",icon:"\u{1F4B3}",brand:{background:"#003087",color:"#ffffff"}},{id:"scan-uri",match:"^(?:bitcoin|lightning|nostr):",format:"qr"}];var ut=r=>{try{let t=new URL(r.trim());return t.protocol==="https:"||t.protocol==="http:"?t:void 0}catch{return}},Z=/^[\w.-]+$/,mt={soundcloud:["discover","search","stream","you","upload","charts","pages","tags"],instagram:["p","reel","reels","explore","stories","accounts","tv","direct"],facebook:["events","groups","pages","watch","share","sharer","photo","photos","story.php","permalink.php","login","marketplace","hashtag"]},M=(r,t,e)=>{let o=e?.toLowerCase();if(!(!o||!Z.test(o)||mt[r].includes(o)))return{platform:r,url:`${t}/${o}`,handle:o}},ft=(r,t)=>{if(t==="profile.php"){let e=r.searchParams.get("id");return e&&/^\d+$/.test(e)?{platform:"facebook",url:`https://www.facebook.com/profile.php?id=${e}`}:void 0}return M("facebook","https://www.facebook.com",t)},ht=(r,t)=>{if(r?.startsWith("@")&&Z.test(r.slice(1))){let e=r.slice(1).toLowerCase();return{platform:"youtube",url:`https://www.youtube.com/@${e}`,handle:e}}return r==="channel"&&t&&/^[\w-]+$/.test(t)?{platform:"youtube",url:`https://www.youtube.com/channel/${t}`}:void 0},D=r=>{let t=ut(r);if(!t)return;let e=t.hostname.toLowerCase().replace(/^(www|m|web|mobile)\./,""),[o,n]=t.pathname.split("/").filter(Boolean),i=e.match(/^([a-z0-9-]+)\.bandcamp\.com$/)?.[1];if(i&&i!=="daily")return{platform:"bandcamp",url:`https://${i}.bandcamp.com`,handle:i};switch(e){case"open.spotify.com":{let[s,a]=t.pathname.split("/").filter(T=>T&&!T.startsWith("intl-"));return s==="artist"&&a&&/^\w+$/.test(a)?{platform:"spotify",url:`https://open.spotify.com/artist/${a}`}:void 0}case"soundcloud.com":return M("soundcloud","https://soundcloud.com",o);case"instagram.com":return M("instagram","https://www.instagram.com",o);case"facebook.com":case"fb.com":return ft(t,o);case"youtube.com":return ht(o,n);default:return}},tt=r=>[...new Set(r.flatMap(t=>D(t)?.url??[]))];var ot=/^[a-z][a-z\d+.-]*:/i,bt=/^(?:www\.)?[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)*\.[a-z]{2,}(?:[/?#]\S*)?$/i,et=/^#[\da-f]{3,8}$/i,w=r=>{let t=r.trim();return!t||ot.test(t)||t.includes("@")?t:bt.test(t)?`https://${t}`:t},C=(r,t)=>{let e=w(r);return/^https?:\/\/[^\s/?#]+\.[^\s/?#]+/i.test(e)&&!/\s/.test(e)?!0:ot.test(e)&&!/^(javascript|data|vbscript|file):/i.test(e)&&nt(e,t)!==void 0},rt=new Map,yt=r=>{let t=rt.get(r);if(t===void 0){try{t=new RegExp(r,"i")}catch{t=null}rt.set(r,t)}return t},nt=(r,t)=>{for(let e of t){let o=yt(e.match)?.exec(r);if(o)return{rule:e,groups:{...o.groups??{}}}}},gt=(r,t,e)=>r.replace(/\{(\w+)(\|uri)?\}/g,(o,n,i)=>{let s=n==="url"?t:e[n]??"";return i?encodeURIComponent(s):s}),it=(...r)=>{let t=new Set,e=[];for(let o of r.flatMap(n=>n??[]))t.has(o.id)||(t.add(o.id),e.push(o));return e},vt=r=>r.match(/^https:\/\/([a-z\d.-]+)(?:[/?#:]|$)/i)?.[1]?.toLowerCase(),wt=(r,t)=>t.some(e=>r===e.toLowerCase()||r.endsWith(`.${e.toLowerCase()}`)),kt=(r,t)=>{let e=typeof r.src=="string"?vt(r.src):void 0;if(!e||!wt(e,t))return;let o=typeof r.height=="number"&&r.height>0&&r.height<=2e3?{height:r.height}:{};return{src:r.src,...o,...typeof r.provider=="string"?{provider:r.provider}:{}}},$t=["embed","button","qr","link"],_t=r=>r&&et.test(r.background)&&et.test(r.color)?{brand:{background:r.background,color:r.color}}:{},xt=r=>({...typeof r.name=="string"?{name:r.name}:{},...typeof r.icon=="string"?{icon:r.icon}:{}}),Lt=(r,t)=>{let e=r;if(!e||typeof e.id!="string"||typeof e.match!="string"||typeof e.format!="string"||!$t.includes(e.format))return;let o=e.format==="embed"?kt(e,t):{};if(o)return{id:e.id,match:e.match,format:e.format,...xt(e),..._t(e.brand),...o}},st=(r,t=[])=>(Array.isArray(r)?r:[]).map(e=>Lt(e,t)).filter(e=>e!==void 0),h=(r,t)=>{let e=w(r),o=nt(e,t);if(!o)return{url:e,format:"link"};let{rule:n,groups:i}=o;if(n.format!=="embed")return{url:e,format:n.format,rule:n};let s=n.src?gt(n.src,e,i):void 0;return!s||!/^https:\/\//i.test(s)?{url:e,format:"link",rule:n}:{url:e,format:"embed",rule:n,src:s,...n.height?{height:n.height}:{}}};var j={};var u=r=>it(st(r?.metadata?.rules,j.embedHosts??X),j.rules,P),R=(r,t)=>t??r?.metadata?.showUrl??j.showUrl??!0,S=r=>r.replace(/^https?:\/\/(www\.)?/i,"").replace(/\/$/,"");var at=r=>{let t=r.match(/<iframe\b[^>]*\bsrc=["']([^"']+)["']/i)?.[1];return t?t.replace(/&amp;/g,"&"):r},A=r=>{let t=r;if(typeof r=="string"){let a=r.trim();if(!a.startsWith("{"))return a?{url:w(a)}:void 0;try{t=JSON.parse(a)}catch{return}}if(!t||typeof t!="object")return;let{url:e,label:o,icon:n,description:i}=t;if(typeof e!="string"||!e.trim())return;let s=a=>typeof a=="string"&&a.trim()?a.trim():void 0;return{url:w(e),...s(o)?{label:s(o)}:{},...s(n)?{icon:s(n)}:{},...s(i)?{description:s(i)}:{}}},I=(r,t)=>{let e=u(t);return(Array.isArray(r)?r:[r]).map(A).filter(o=>o!==void 0&&C(o.url,e))},z=(r,t)=>I(r,t).map(e=>e.url),N=r=>r.label||r.icon||r.description?r:r.url,B={id:"links",type:["string","object"],validate:(r,t)=>{let e=u(t);return(Array.isArray(r)?r:[r]).every(i=>{let s=A(i);return s!==void 0&&C(s.url,e)})?{success:!0,data:void 0}:{success:!1,error:{field:t.id,message:"Enter a web link (https://\u2026)",code:"INVALID_URL"}}},jsonSchema:r=>{let t={type:"string",description:"A web link (https://\u2026)"};return r.metadata?.multiple===!0?{type:"array",items:t}:t},formatValue:r=>z(r).join(", "),serializeValue:r=>{let t=A(r);if(!t)return"";let e=N(t);return typeof e=="string"?e:JSON.stringify(e)},deserializeValue:r=>{let t=A(r);return t?N(t):r},qualifiers:r=>[...new Set(z(r).flatMap(t=>D(t)?.handle??[]))],extraTags:r=>tt(z(r)).map(t=>["i",t])};var k={play:r=>`\u25B6 Play on ${r}`,loadsFrom:r=>`Loads the player from ${r}`,providers:{},more:"More",qrCode:"QR code",copy:"Copy link",copied:"Copied",share:"Share",open:"Open",placeholder:"A link: YouTube, Spotify, Ko-fi, any site (https:// may be left out)",addLink:"Add link",edit:"Edit",done:"Done",details:"Label and description",remove:"Remove",labelPlaceholder:"Label (optional)",iconPlaceholder:"Emoji",descriptionPlaceholder:"Description (optional)",bandcampHint:"For a player, paste Bandcamp's embed code instead (on the album's page: Share / Embed)"};var $=H`
  :host {
    display: block;
  }

  .embeds {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .frame {
    width: 100%;
    border: 0;
    border-radius: var(--np-radius-sm);
    display: block;
  }

  .video {
    aspect-ratio: 16 / 9;
    max-width: 40rem;
  }

  .placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    width: 100%;
    border: 1px dashed var(--np-color-outline-variant);
    border-radius: var(--np-radius-sm);
    background: var(--np-color-surface-container-low);
    color: var(--np-color-on-surface);
    font: inherit;
    cursor: pointer;
  }

  .placeholder .note {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }

  .link {
    color: var(--np-color-primary);
    word-break: break-all;
  }

  /* A player's link, under it */
  .source {
    display: block;
    margin-top: 0.25rem;
    font-size: var(--np-text-sm);
  }

  .row {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }

  .row .np-input {
    flex: 1;
  }

  .link-row {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  /* <np-link>: a link and its ⋯ menu */
  .link-line {
    display: flex;
    align-items: flex-start;
    gap: var(--np-space-2);
    min-width: 0;
  }

  .link-body {
    flex: 1;
    min-width: 0;
  }

  .link-button {
    justify-content: center;
    width: 100%;
    text-decoration: none;
    font-weight: 600;
  }

  /* A site's own colours (its rule's data, e.g. Buy Me a Coffee's yellow) */
  .link-button.brand {
    background: var(--np-brand-background);
    color: var(--np-brand-color);
    border-color: transparent;
  }

  .link-button.brand:hover {
    filter: brightness(0.95);
  }

  .card {
    min-width: 0;
  }

  .card-head {
    display: flex;
    align-items: flex-start;
    gap: var(--np-space-2);
  }

  .card-head .np-card-header {
    flex: 1;
  }

  /* Links as cards of one shape in a grid; with grid-items they join the parent's grid */
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
    gap: var(--np-space-4);
    align-items: start;
  }

  :host([grid-items]) {
    display: contents;
  }

  :host([grid-items]) .cards {
    display: contents;
  }

  .details {
    display: grid;
    grid-template-columns: 4rem minmax(0, 1fr);
    gap: var(--np-space-2);
  }

  .details .wide {
    grid-column: 1 / -1;
  }

  np-dialog::part(dialog) {
    width: min(100vw - 1rem, 100dvh - 7rem, 32rem);
  }

`;var _=function(r,t,e,o){var n=arguments.length,i=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(r,t,e,o);else for(var a=r.length-1;a>=0;a--)(s=r[a])&&(i=(n<3?s(i):n>3?s(t,e,i):s(t,e))||i);return n>3&&i&&Object.defineProperty(t,e,i),i},b=class extends g{constructor(){super(...arguments),this.url="",this.autoplayLoad=!1,this.messages={},this._loaded=!1}static{this.styles=[...y,$]}get _m(){return{...k,...this.messages}}updated(t){t.has("url")&&t.get("url")!==void 0&&(this._loaded=!1)}render(){let t=h(this.url,this.rules??u());return t.format!=="embed"?this.url?l`<a class="link" href=${this.url} target="_blank" rel="noopener noreferrer"
            >${this.url}</a
          >`:c:l`${this._player(t)}${R(void 0,this.showUrl)?l`<a class="link source" href=${this.url} target="_blank" rel="noopener noreferrer"
            >${S(this.url)} ↗</a
          >`:c}`}_player(t){let e=this._m,o=t.rule?.provider??"",n=e.providers[o]??t.rule?.name??o,i=t.height?`height: ${t.height}px`:"";return!this._loaded&&!this.autoplayLoad?l`<button
        type="button"
        class=${`placeholder ${t.height?"":"video"}`}
        style=${t.height?`min-height: ${Math.min(t.height,152)}px`:""}
        @click=${()=>{this._loaded=!0}}
      >
        <span>${e.play(n)}</span>
        <span class="note">${e.loadsFrom(n)}</span>
      </button>`:l`<iframe
      class=${`frame ${t.height?"":"video"}`}
      style=${i}
      src=${t.src}
      title=${n}
      loading="lazy"
      referrerpolicy="strict-origin-when-cross-origin"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      allowfullscreen
    ></iframe>`}};_([p()],b.prototype,"url",void 0);_([p({type:Boolean,attribute:"autoplay-load"})],b.prototype,"autoplayLoad",void 0);_([p({type:Object})],b.prototype,"messages",void 0);_([p({attribute:!1})],b.prototype,"rules",void 0);_([p({attribute:"show-url",converter:r=>r===null?void 0:r!=="false"})],b.prototype,"showUrl",void 0);_([E()],b.prototype,"_loaded",void 0);b=_([v("np-embed")],b);var lt="important",Et=" !"+lt,pt=W(class extends J{constructor(r){if(super(r),r.type!==G.ATTRIBUTE||r.name!=="style"||r.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(r){return Object.keys(r).reduce((t,e)=>{let o=r[e];return o==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(r,[t]){let{style:e}=r.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?e.removeProperty(o):e[o]=null);for(let o in t){let n=t[o];if(n!=null){this.ft.add(o);let i=typeof n=="string"&&n.endsWith(Et);o.includes("-")||i?e.setProperty(o,i?n.slice(0,-11):n,i?lt:""):e[o]=n}}return K}});var m=function(r,t,e,o){var n=arguments.length,i=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(r,t,e,o);else for(var a=r.length-1;a>=0;a--)(s=r[a])&&(i=(n<3?s(i):n>3?s(t,e,i):s(t,e))||i);return n>3&&i&&Object.defineProperty(t,e,i),i},ct=(r,t)=>r.icon??t.rule?.icon??(t.format==="qr"?"\u25A6":"\u{1F517}"),d=class extends g{constructor(){super(...arguments),this.url="",this.card=!1,this.hideMenu=!1,this.messages={},this._copied=!1}static{this.styles=[...y,$]}get _m(){return{...k,...this.messages}}get _entry(){return this.entry??{url:this.url}}async _copy(t){this._copied=await Q(t),setTimeout(()=>{this._copied=!1},1500)}_menu(t,e){if(this.hideMenu)return c;let o=this._m,n=typeof navigator<"u"&&typeof navigator.share=="function",i=/^https?:/i.test(t.url);return l`<np-menu-button .label=${o.more} exportparts="button, menu">
        ${t.format==="qr"?c:l`<button type="button" class="np-menu-item" role="menuitem" @click=${()=>this._qrDialog?.showModal()}>
                ▦ ${o.qrCode}
              </button>`}
        <button type="button" class="np-menu-item" role="menuitem" @click=${()=>{this._copy(t.url)}}>
          ⧉ ${this._copied?o.copied:o.copy}
        </button>
        ${n?l`<button
                type="button"
                class="np-menu-item"
                role="menuitem"
                @click=${()=>{navigator.share({title:e,url:t.url}).catch(()=>{})}}
              >
                ⇪ ${o.share}
              </button>`:c}
        <a
          class="np-menu-item"
          role="menuitem"
          href=${t.url}
          target=${i?"_blank":c}
          rel="noopener noreferrer"
          >↗ ${o.open}</a
        >
      </np-menu-button>
      <np-dialog heading=${e} backdrop-close>
        <np-qr .text=${t.url}></np-qr>
      </np-dialog>`}_body(t,e,o,n){let i=ct(t,e);switch(e.format){case"embed":return l`<np-embed
          .url=${e.url}
          .rules=${n}
          .showUrl=${R(this.field)}
          .messages=${this.messages}
        ></np-embed>`;case"qr":return l`<np-qr .text=${e.url}></np-qr>`;case"button":{let s=e.rule?.brand;return l`<a
          class="np-button link-button ${s?"brand":"np-filled"}"
          part="link"
          style=${s?pt({"--np-brand-background":s.background,"--np-brand-color":s.color}):c}
          href=${e.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span aria-hidden="true">${i}</span> ${o} ↗
        </a>`}default:return l`<a class="link" part="link" href=${e.url} target="_blank" rel="noopener noreferrer">
          ${t.icon?l`<span aria-hidden="true">${t.icon}</span> `:c}${t.label??S(e.url)}
          ↗
        </a>`}}render(){let t=this._entry;if(!t.url.trim())return c;let e=this.rules??u(this.field),o=h(t.url,e),n=t.label??o.rule?.name??S(o.url),i=this._body(t,o,n,e);return this.card?l`<div class="np-card np-outlined card" part="card">
      <div class="card-head">
        <div class="np-card-header">
          <span class="np-card-icon" aria-hidden="true">${ct(t,o)}</span>
          <div>
            <p class="np-card-title">${n}</p>
            <p class="np-card-subtitle">${t.description??S(o.url)}</p>
          </div>
        </div>
        ${this._menu(o,n)}
      </div>
      ${i}
    </div>`:l`<div class="link-line">
        <div class="link-body">${i}</div>
        ${this._menu(o,n)}
      </div>`}};m([p()],d.prototype,"url",void 0);m([p({attribute:!1})],d.prototype,"entry",void 0);m([p({attribute:!1})],d.prototype,"field",void 0);m([p({attribute:!1})],d.prototype,"rules",void 0);m([p({type:Boolean,reflect:!0})],d.prototype,"card",void 0);m([p({type:Boolean,attribute:"hide-menu"})],d.prototype,"hideMenu",void 0);m([p({attribute:!1})],d.prototype,"messages",void 0);m([E()],d.prototype,"_copied",void 0);m([V("np-dialog")],d.prototype,"_qrDialog",void 0);d=m([v("np-link")],d);var f=function(r,t,e,o){var n=arguments.length,i=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(r,t,e,o);else for(var a=r.length-1;a>=0;a--)(s=r[a])&&(i=(n<3?s(i):n>3?s(t,e,i):s(t,e))||i);return n>3&&i&&Object.defineProperty(t,e,i),i},x=class extends g{constructor(){super(...arguments),this.messages={},this.gridItems=!1}static{this.styles=[...y,$]}render(){let t=I(this.value,this.field);if(t.length===0)return c;let e=this.gridItems||this.field?.metadata?.layout==="cards";return l`<div class=${e?"cards":"embeds"}>
      ${t.map(o=>l`<np-link
          .entry=${o}
          .field=${this.field}
          .card=${e}
          .messages=${this.messages}
          exportparts="card, link, button, menu"
        ></np-link>`)}
    </div>`}};f([p({attribute:!1})],x.prototype,"value",void 0);f([p({attribute:!1})],x.prototype,"field",void 0);f([p({attribute:!1})],x.prototype,"messages",void 0);f([p({type:Boolean,reflect:!0,attribute:"grid-items"})],x.prototype,"gridItems",void 0);x=f([v("np-links-view")],x);var L=class extends g{constructor(){super(...arguments),this.messages={}}static{this.styles=[...y,$]}get _m(){return{...k,...this.messages}}get _multiple(){return this.field?.metadata?.multiple===!0}get _current(){if(this._rows)return this._rows;let t=(Array.isArray(this.value)?this.value:[this.value]).map(A).filter(e=>e!==void 0).map(e=>({...e,editing:!1}));return t.length>0?t:[{url:"",editing:!0}]}_emit(t){this._rows=t;let e=t.filter(n=>n.url.trim()).map(({editing:n,details:i,...s})=>N(s)),o=e.length===0?void 0:this._multiple?e:e[0];this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:o},bubbles:!0,composed:!0}))}_update(t,e,o){this._emit(t.map((n,i)=>{if(i!==e)return n;let s={...n,...o};for(let a of["label","icon","description"])s[a]?.trim()||delete s[a];return s}))}_preview(t,e,o){let n=this._m,i=h(e.url,u(this.field));return l`<div class="link-row" part="item">
      <np-link .entry=${e} .field=${this.field} .messages=${this.messages} hide-menu></np-link>
      ${i.rule?.provider==="bandcamp"&&i.format!=="embed"?l`<p class="np-hint">${n.bandcampHint}</p>`:c}
      <div class="np-toolbar">
        <button
          type="button"
          class="np-button np-small"
          part="button"
          @click=${()=>this._update(t,o,{editing:!0})}
        >
          ${n.edit}
        </button>
        <button
          type="button"
          class="np-button np-small np-text np-danger"
          part="button"
          @click=${()=>this._emit(t.filter((s,a)=>a!==o))}
        >
          ${n.remove}
        </button>
      </div>
    </div>`}_editor(t,e,o){let n=this._m,i=(s,a,T="")=>l`<input
        class="np-input ${T}"
        part="input"
        placeholder=${a}
        aria-label=${a}
        .value=${U(e[s]??"")}
        @change=${dt=>this._update(t,o,{[s]:dt.target.value.trim()})}
      />`;return l`<div class="link-row">
      <div class="row">
        <input
          class="np-input"
          part="input"
          type="text"
          inputmode="url"
          placeholder=${n.placeholder}
          .value=${U(e.url)}
          @change=${s=>{let a=w(at(s.target.value));this._update(t,o,{url:a,editing:!a||e.details===!0})}}
          @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),s.target.blur())}}
        />
      </div>
      ${e.details?l`<div class="details">
              ${i("icon",n.iconPlaceholder)} ${i("label",n.labelPlaceholder)}
              ${i("description",n.descriptionPlaceholder,"wide")}
            </div>`:c}
      <div class="np-toolbar">
        ${e.details?c:l`<button
                type="button"
                class="np-button np-small np-text"
                part="button"
                @click=${()=>this._update(t,o,{details:!0})}
              >
                ${n.details}
              </button>`}
        ${e.url.trim()?l`<button
                type="button"
                class="np-button np-small"
                part="button"
                @click=${()=>this._update(t,o,{editing:!1,details:!1})}
              >
                ${n.done}
              </button>`:c}
        ${t.length>1?l`<button
                type="button"
                class="np-button np-small np-text np-danger"
                part="button"
                @click=${()=>this._emit(t.filter((s,a)=>a!==o))}
              >
                ${n.remove}
              </button>`:c}
      </div>
    </div>`}render(){let t=this._m,e=this._current;return l`<div class="embeds">
      ${e.map((o,n)=>o.url.trim()&&!o.editing?this._preview(e,o,n):this._editor(e,o,n))}
      ${this._multiple&&e.every(o=>o.url.trim())?l`<div>
              <button
                type="button"
                class="np-button np-small"
                part="button"
                @click=${()=>{this._rows=[...e,{url:"",editing:!0}]}}
              >
                ${t.addLink}
              </button>
            </div>`:c}
    </div>`}};f([p({attribute:!1})],L.prototype,"value",void 0);f([p({attribute:!1})],L.prototype,"field",void 0);f([p({attribute:!1})],L.prototype,"messages",void 0);f([E()],L.prototype,"_rows",void 0);L=f([v("np-links-input")],L);q.register({...B,inputTagName:"np-links-input",viewTagName:"np-links-view"});Y({matches:r=>h(r,u()).format==="embed",tagName:"np-embed"});export{h as a,u as b,B as c,k as d,b as e,d as f,x as g,L as h};
/*! Bundled license information:

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=chunk-B7YZYAZF.js.map
