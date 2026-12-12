import{e as U,f,h as b,i as S,j as L,m as C,n as F,o as B,p as z,q as A}from"./chunk-O7F5WAIU.js";import{a as I}from"./chunk-KI32AWVW.js";import{g as N}from"./chunk-TK4JHKX4.js";import{a as M,b as D,c as O}from"./chunk-VIQ7L2FZ.js";import{g as q}from"./chunk-OJ232SAX.js";import{a as P}from"./chunk-P3T2ZQMY.js";import{L as g,N as v,a as R,b as l,e as T,f as d,h as y,i as p,j as E,k as j}from"./chunk-YBRLNX5A.js";var $={play:o=>`\u25B6 Play on ${o}`,loadsFrom:o=>`Loads the player from ${o}`,providers:{},more:"More",qrCode:"QR code",copy:"Copy link",copied:"Copied",share:"Share",open:"Open",placeholder:"A link: YouTube, Spotify, Ko-fi, any site (https:// may be left out)",addLink:"Add link",edit:"Edit",done:"Done",details:"Label and description",remove:"Remove",labelPlaceholder:"Label (optional)",iconPlaceholder:"Emoji",descriptionPlaceholder:"Description (optional)",bandcampHint:"For a player, paste Bandcamp's embed code instead (on the album's page: Share / Embed)"};var _=R`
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

`;var k=function(o,t,e,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(o,t,e,r);else for(var a=o.length-1;a>=0;a--)(s=o[a])&&(n=(i<3?s(n):i>3?s(t,e,n):s(t,e))||n);return i>3&&n&&Object.defineProperty(t,e,n),n},h=class extends v{constructor(){super(...arguments),this.url="",this.autoplayLoad=!1,this.messages={},this._loaded=!1}static{this.styles=[...g,_]}get _m(){return{...$,...this.messages}}updated(t){t.has("url")&&t.get("url")!==void 0&&(this._loaded=!1)}render(){let t=f(this.url,this.rules??b());return t.format!=="embed"?this.url?l`<a class="link" href=${this.url} target="_blank" rel="noopener noreferrer"
            >${this.url}</a
          >`:d:l`${this._player(t)}${S(void 0,this.showUrl)?l`<a class="link source" href=${this.url} target="_blank" rel="noopener noreferrer"
            >${L(this.url)} ↗</a
          >`:d}`}_player(t){let e=this._m,r=t.rule?.provider??"",i=e.providers[r]??t.rule?.name??r,n=t.height?`height: ${t.height}px`:"";return!this._loaded&&!this.autoplayLoad?l`<button
        type="button"
        class=${`placeholder ${t.height?"":"video"}`}
        style=${t.height?`min-height: ${Math.min(t.height,152)}px`:""}
        @click=${()=>{this._loaded=!0}}
      >
        <span>${e.play(i)}</span>
        <span class="note">${e.loadsFrom(i)}</span>
      </button>`:l`<iframe
      class=${`frame ${t.height?"":"video"}`}
      style=${n}
      src=${t.src}
      title=${i}
      loading="lazy"
      referrerpolicy="strict-origin-when-cross-origin"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      allowfullscreen
    ></iframe>`}};k([p()],h.prototype,"url",void 0);k([p({type:Boolean,attribute:"autoplay-load"})],h.prototype,"autoplayLoad",void 0);k([p({type:Object})],h.prototype,"messages",void 0);k([p({attribute:!1})],h.prototype,"rules",void 0);k([p({attribute:"show-url",converter:o=>o===null?void 0:o!=="false"})],h.prototype,"showUrl",void 0);k([E()],h.prototype,"_loaded",void 0);h=k([y("np-embed")],h);var K="important",W=" !"+K,G=D(class extends O{constructor(o){if(super(o),o.type!==M.ATTRIBUTE||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((t,e)=>{let r=o[e];return r==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(o,[t]){let{style:e}=o.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let r of this.ft)t[r]==null&&(this.ft.delete(r),r.includes("-")?e.removeProperty(r):e[r]=null);for(let r in t){let i=t[r];if(i!=null){this.ft.add(r);let n=typeof i=="string"&&i.endsWith(W);r.includes("-")||n?e.setProperty(r,n?i.slice(0,-11):i,n?K:""):e[r]=i}}return T}});var c=function(o,t,e,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(o,t,e,r);else for(var a=o.length-1;a>=0;a--)(s=o[a])&&(n=(i<3?s(n):i>3?s(t,e,n):s(t,e))||n);return i>3&&n&&Object.defineProperty(t,e,n),n},V=(o,t)=>o.icon??t.rule?.icon??(t.format==="qr"?"\u25A6":"\u{1F517}"),u=class extends v{constructor(){super(...arguments),this.url="",this.card=!1,this.hideMenu=!1,this.messages={},this._copied=!1}static{this.styles=[...g,_]}get _m(){return{...$,...this.messages}}get _entry(){return this.entry??{url:this.url}}async _copy(t){this._copied=await I(t),setTimeout(()=>{this._copied=!1},1500)}_menu(t,e){if(this.hideMenu)return d;let r=this._m,i=typeof navigator<"u"&&typeof navigator.share=="function",n=/^https?:/i.test(t.url);return l`<np-menu-button .label=${r.more} exportparts="button, menu">
        ${t.format==="qr"?d:l`<button type="button" class="np-menu-item" role="menuitem" @click=${()=>this._qrDialog?.showModal()}>
                ▦ ${r.qrCode}
              </button>`}
        <button type="button" class="np-menu-item" role="menuitem" @click=${()=>{this._copy(t.url)}}>
          ⧉ ${this._copied?r.copied:r.copy}
        </button>
        ${i?l`<button
                type="button"
                class="np-menu-item"
                role="menuitem"
                @click=${()=>{navigator.share({title:e,url:t.url}).catch(()=>{})}}
              >
                ⇪ ${r.share}
              </button>`:d}
        <a
          class="np-menu-item"
          role="menuitem"
          href=${t.url}
          target=${n?"_blank":d}
          rel="noopener noreferrer"
          >↗ ${r.open}</a
        >
      </np-menu-button>
      <np-dialog heading=${e} backdrop-close>
        <np-qr .text=${t.url}></np-qr>
      </np-dialog>`}_body(t,e,r,i){let n=V(t,e);switch(e.format){case"embed":return l`<np-embed
          .url=${e.url}
          .rules=${i}
          .showUrl=${S(this.field)}
          .messages=${this.messages}
        ></np-embed>`;case"qr":return l`<np-qr .text=${e.url}></np-qr>`;case"button":{let s=e.rule?.brand;return l`<a
          class="np-button link-button ${s?"brand":"np-filled"}"
          part="link"
          style=${s?G({"--np-brand-background":s.background,"--np-brand-color":s.color}):d}
          href=${e.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span aria-hidden="true">${n}</span> ${r} ↗
        </a>`}default:return l`<a class="link" part="link" href=${e.url} target="_blank" rel="noopener noreferrer">
          ${t.icon?l`<span aria-hidden="true">${t.icon}</span> `:d}${t.label??L(e.url)}
          ↗
        </a>`}}render(){let t=this._entry;if(!t.url.trim())return d;let e=this.rules??b(this.field),r=f(t.url,e),i=t.label??r.rule?.name??L(r.url),n=this._body(t,r,i,e);return this.card?l`<div class="np-card np-outlined card" part="card">
      <div class="card-head">
        <div class="np-card-header">
          <span class="np-card-icon" aria-hidden="true">${V(t,r)}</span>
          <div>
            <p class="np-card-title">${i}</p>
            <p class="np-card-subtitle">${t.description??L(r.url)}</p>
          </div>
        </div>
        ${this._menu(r,i)}
      </div>
      ${n}
    </div>`:l`<div class="link-line">
        <div class="link-body">${n}</div>
        ${this._menu(r,i)}
      </div>`}};c([p()],u.prototype,"url",void 0);c([p({attribute:!1})],u.prototype,"entry",void 0);c([p({attribute:!1})],u.prototype,"field",void 0);c([p({attribute:!1})],u.prototype,"rules",void 0);c([p({type:Boolean,reflect:!0})],u.prototype,"card",void 0);c([p({type:Boolean,attribute:"hide-menu"})],u.prototype,"hideMenu",void 0);c([p({attribute:!1})],u.prototype,"messages",void 0);c([E()],u.prototype,"_copied",void 0);c([j("np-dialog")],u.prototype,"_qrDialog",void 0);u=c([y("np-link")],u);var m=function(o,t,e,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(o,t,e,r);else for(var a=o.length-1;a>=0;a--)(s=o[a])&&(n=(i<3?s(n):i>3?s(t,e,n):s(t,e))||n);return i>3&&n&&Object.defineProperty(t,e,n),n},x=class extends v{constructor(){super(...arguments),this.messages={},this.gridItems=!1}static{this.styles=[...g,_]}render(){let t=B(this.value,this.field);if(t.length===0)return d;let e=this.gridItems||this.field?.metadata?.layout==="cards";return l`<div class=${e?"cards":"embeds"}>
      ${t.map(r=>l`<np-link
          .entry=${r}
          .field=${this.field}
          .card=${e}
          .messages=${this.messages}
          exportparts="card, link, button, menu"
        ></np-link>`)}
    </div>`}};m([p({attribute:!1})],x.prototype,"value",void 0);m([p({attribute:!1})],x.prototype,"field",void 0);m([p({attribute:!1})],x.prototype,"messages",void 0);m([p({type:Boolean,reflect:!0,attribute:"grid-items"})],x.prototype,"gridItems",void 0);x=m([y("np-links-view")],x);var w=class extends v{constructor(){super(...arguments),this.messages={}}static{this.styles=[...g,_]}get _m(){return{...$,...this.messages}}get _multiple(){return this.field?.metadata?.multiple===!0}get _current(){if(this._rows)return this._rows;let t=(Array.isArray(this.value)?this.value:[this.value]).map(F).filter(e=>e!==void 0).map(e=>({...e,editing:!1}));return t.length>0?t:[{url:"",editing:!0}]}_emit(t){this._rows=t;let e=t.filter(i=>i.url.trim()).map(({editing:i,details:n,...s})=>z(s)),r=e.length===0?void 0:this._multiple?e:e[0];this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:r},bubbles:!0,composed:!0}))}_update(t,e,r){this._emit(t.map((i,n)=>{if(n!==e)return i;let s={...i,...r};for(let a of["label","icon","description"])s[a]?.trim()||delete s[a];return s}))}_preview(t,e,r){let i=this._m,n=f(e.url,b(this.field));return l`<div class="link-row" part="item">
      <np-link .entry=${e} .field=${this.field} .messages=${this.messages} hide-menu></np-link>
      ${n.rule?.provider==="bandcamp"&&n.format!=="embed"?l`<p class="np-hint">${i.bandcampHint}</p>`:d}
      <div class="np-toolbar">
        <button
          type="button"
          class="np-button np-small"
          part="button"
          @click=${()=>this._update(t,r,{editing:!0})}
        >
          ${i.edit}
        </button>
        <button
          type="button"
          class="np-button np-small np-text np-danger"
          part="button"
          @click=${()=>this._emit(t.filter((s,a)=>a!==r))}
        >
          ${i.remove}
        </button>
      </div>
    </div>`}_editor(t,e,r){let i=this._m,n=(s,a,H="")=>l`<input
        class="np-input ${H}"
        part="input"
        placeholder=${a}
        aria-label=${a}
        .value=${N(e[s]??"")}
        @change=${Q=>this._update(t,r,{[s]:Q.target.value.trim()})}
      />`;return l`<div class="link-row">
      <div class="row">
        <input
          class="np-input"
          part="input"
          type="text"
          inputmode="url"
          placeholder=${i.placeholder}
          .value=${N(e.url)}
          @change=${s=>{let a=U(C(s.target.value));this._update(t,r,{url:a,editing:!a||e.details===!0})}}
          @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),s.target.blur())}}
        />
      </div>
      ${e.details?l`<div class="details">
              ${n("icon",i.iconPlaceholder)} ${n("label",i.labelPlaceholder)}
              ${n("description",i.descriptionPlaceholder,"wide")}
            </div>`:d}
      <div class="np-toolbar">
        ${e.details?d:l`<button
                type="button"
                class="np-button np-small np-text"
                part="button"
                @click=${()=>this._update(t,r,{details:!0})}
              >
                ${i.details}
              </button>`}
        ${e.url.trim()?l`<button
                type="button"
                class="np-button np-small"
                part="button"
                @click=${()=>this._update(t,r,{editing:!1,details:!1})}
              >
                ${i.done}
              </button>`:d}
        ${t.length>1?l`<button
                type="button"
                class="np-button np-small np-text np-danger"
                part="button"
                @click=${()=>this._emit(t.filter((s,a)=>a!==r))}
              >
                ${i.remove}
              </button>`:d}
      </div>
    </div>`}render(){let t=this._m,e=this._current;return l`<div class="embeds">
      ${e.map((r,i)=>r.url.trim()&&!r.editing?this._preview(e,r,i):this._editor(e,r,i))}
      ${this._multiple&&e.every(r=>r.url.trim())?l`<div>
              <button
                type="button"
                class="np-button np-small"
                part="button"
                @click=${()=>{this._rows=[...e,{url:"",editing:!0}]}}
              >
                ${t.addLink}
              </button>
            </div>`:d}
    </div>`}};m([p({attribute:!1})],w.prototype,"value",void 0);m([p({attribute:!1})],w.prototype,"field",void 0);m([p({attribute:!1})],w.prototype,"messages",void 0);m([E()],w.prototype,"_rows",void 0);w=m([y("np-links-input")],w);P.register({...A,inputTagName:"np-links-input",viewTagName:"np-links-view"});q({matches:o=>f(o,b()).format==="embed",tagName:"np-embed"});export{$ as a,h as b,u as c,x as d,w as e};
/*! Bundled license information:

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=chunk-JO6ISRPT.js.map
