import{a as Kt}from"./chunk-LJX647Q5.js";import{a as Wt}from"./chunk-2IMXTCOH.js";import{a as C,b as y,c as _}from"./chunk-SEJYDMPU.js";import{g as se}from"./chunk-TK4JHKX4.js";import{$ as Tt,A as Ee,B as pt,C as dt,D as ct,E as yt,G as oe,I as _t,J as $t,K as wt,L as xt,M as St,X as Et,Z as Pt,_ as kt,a as K,aa as Ft,b as Ze,ca as Dt,ga as Mt,ha as Rt,ia as At,ja as Ct,l as et,la as Nt,m as B,ma as Lt,n as at,na as Ot,oa as It,z as lt}from"./chunk-MQAJVXYV.js";import{d as ht}from"./chunk-ECYVHMWA.js";import{e as tt,f as rt,g as ie,h as it,i as nt,j as ot,l as st}from"./chunk-7N5NXUB7.js";import{a as ft,b as gt,c as Pe,d as ne}from"./chunk-DK523ZSQ.js";import{d as ut,e as mt}from"./chunk-JE5SCA6J.js";import{d as bt}from"./chunk-76U4BQK3.js";import{b as Gt,d as Te,f as qt,h as Ht}from"./chunk-OJ232SAX.js";import{a as $,b as vt}from"./chunk-P3T2ZQMY.js";import{f as Xe,i as Je}from"./chunk-UEFROF55.js";import{p as Qe}from"./chunk-IUAXS7KH.js";import{a as Bt,h as zt,j as W,l as Vt}from"./chunk-HNWBY2CC.js";import{L as M,N as k,a as P,b as a,f as p,h as x,i as d,j as u,k as ke,q as Ut,r as jt}from"./chunk-YBRLNX5A.js";import{C as je,Da as _e,Fa as $e,Ia as we,Ja as xe,Ka as re,L as Be,Oa as Se,Q as ze,Ra as Ye,T as Ve,a as q,b as he,d as Z,e as Ie,ea as ge,f as Ue,fa as ve,g as H,ga as be,h as ee,ia as ye,ja as Ge,k as fe,ma as O,na as qe,oa as He,pa as Ke,sa as D,ta as te,va as We}from"./chunk-V7ZTH4LS.js";var ai=P`
  :host {
    display: block;
  }

  /* Messages: the same look as np-message */
  .error,
  .success {
    margin: var(--np-space-2) 0;
    padding: var(--np-space-3) var(--np-space-4);
    border: 1px solid;
    border-radius: var(--np-radius-sm);
    font-size: var(--np-text-md);
  }

  .error {
    background: var(--np-color-error-container);
    border-color: color-mix(in srgb, var(--np-color-error) 35%, transparent);
    color: var(--np-color-on-error-container);
  }

  .success {
    background: var(--np-color-success-container);
    border-color: color-mix(in srgb, var(--np-color-success) 35%, transparent);
    color: var(--np-color-on-success-container);
  }

  .loading {
    padding: var(--np-space-8) var(--np-space-4);
    color: var(--np-color-on-surface-variant);
    text-align: center;
  }

  /* Form fields: the same look as np-field / np-input */
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-1);
    margin-bottom: var(--np-space-4);
  }

  .field label {
    color: var(--np-color-on-surface);
    font-size: var(--np-text-sm);
    font-weight: 500;
  }

  .field input:not([type='checkbox']),
  .field textarea {
    width: 100%;
    min-height: 2.75em;
    padding: var(--np-space-2) var(--np-space-3);
    border: 1px solid var(--np-color-outline);
    border-radius: var(--np-radius-xs);
    background: var(--np-color-surface-container-lowest);
    color: var(--np-color-on-surface);
    font: inherit;
    font-size: var(--np-text-md);
    transition:
      border-color var(--np-motion-duration) var(--np-motion-easing),
      box-shadow var(--np-motion-duration) var(--np-motion-easing);
  }

  .field input:focus,
  .field textarea:focus {
    outline: none;
    border-color: var(--np-color-primary);
    box-shadow: inset 0 0 0 1px var(--np-color-primary);
  }

  /* A yes/no field: its box at the start, its own size */
  .field input[type='checkbox'] {
    align-self: flex-start;
    width: 1.25em;
    height: 1.25em;
    margin: 0;
    accent-color: var(--np-color-primary);
  }

  .field textarea {
    min-height: 6em;
    resize: vertical;
  }

  .field-error {
    color: var(--np-color-error);
    font-size: var(--np-text-sm);
  }

  /* Buttons without a primitive class: the look of np-button (outlined), .primary filled */
  button:not([class*='np-']) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--np-space-2);
    min-height: 2.5em;
    padding: 0 var(--np-space-4);
    border: 1px solid var(--np-color-outline-variant);
    border-radius: var(--np-radius-full);
    background: transparent;
    color: var(--np-color-primary);
    font: inherit;
    font-size: var(--np-text-md);
    font-weight: 500;
    cursor: pointer;
    transition:
      background-color var(--np-motion-duration) var(--np-motion-easing),
      box-shadow var(--np-motion-duration) var(--np-motion-easing);
  }

  button:not([class*='np-']):hover:not(:disabled) {
    background: color-mix(in srgb, currentColor 8%, transparent);
  }

  button:not([class*='np-']):focus-visible {
    outline: none;
    box-shadow: var(--np-focus-ring);
  }

  button:not([class*='np-']):disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  button:not([class*='np-']).primary {
    background: var(--np-color-primary);
    border-color: var(--np-color-primary);
    color: var(--np-color-on-primary);
  }

  button:not([class*='np-']).primary:hover:not(:disabled) {
    background: color-mix(in srgb, var(--np-color-on-primary) 10%, var(--np-color-primary));
    box-shadow: var(--np-elevation-1);
  }

  .required::after {
    content: ' *';
    color: var(--np-color-error);
  }
`,Y=[...M,ai];var z=class extends k{dispatchCustomEvent(e,r,i={}){let n=new CustomEvent(e,{detail:r,bubbles:!0,composed:!0,...i});return this.dispatchEvent(n),n}showError(e){this.dispatchCustomEvent("nostr-post-error",{message:e})}};var Fe={};function Mn(t){Fe={...Fe,...t}}var ae=()=>Fe;var le={completionSearching:"Searching\u2026",completionNone:t=>`Nothing found for \u201C${t}\u201D`,mentionOf:(t,e)=>`${t} is mentioned (${e})`};var X={...xt,...le,submit:"Create Post",submitting:"Creating...",loadingManifest:"Loading Manifest...",published:t=>`Published to ${t} event(s)!`,created:"Post created successfully!",doneWithoutPost:"Done!",sendAt:"Publish at",sendAtHint:"Empty: now. Signed now, sent at that time while the app is open, else when it opens",scheduled:t=>`Saved to the outbox: published at ${t.toLocaleString()}`,saveDraft:"Save draft",draftSaved:"Draft saved in the outbox",queued:"Saved to the outbox: the photos upload on wifi or when you choose, then the post is published",afterPublishFailed:t=>`Published, but: ${t.join("; ")}`,stepSigning:"Waiting for your signer to approve\u2026",stepSigner:"Asking your signer who you are\u2026",savingDraft:"Saving the draft\u2026",signInToPublish:"Sign in to publish: posts are signed with your Nostr key.",invalidFields:"Please fix these fields:",unknownError:"Unknown error occurred",notLaterInSpace:"Posts in a private space are published now, with their files uploaded first.",filesElsewhere:"Photos of this draft are on another device: publish it there, or remove those photos to publish it here."};var Yt={identifier:()=>import("./web-6RGV3C2F.js"),stars:()=>import("./web-GVMGILIB.js"),geo:()=>import("./web-SYEDE4TD.js"),date:()=>import("./web-RARZQ2D5.js"),profile:()=>import("./web-ERCZMKIW.js"),venue:()=>import("./web-4P5WOSU7.js"),media:()=>import("./web-ZZKHWUC7.js"),reference:()=>import("./web-6VPOC7FA.js"),markdown:()=>import("./web-OY2PPCOV.js"),hashtag:()=>import("./web-G33A2UR7.js"),list:()=>import("./web-6NGGHHZV.js"),qr:()=>import("./web-DS6MVMLU.js"),links:()=>import("./web-AD4U7WNK.js"),payment:()=>import("./web-OIF37QK6.js")},De=new Map,li=async t=>{let e=$.get(t);if(e&&(e.inputTagName||!Yt[t]))return;let r=De.get(t);if(r){await r;return}let i=Yt[t];if(!i||typeof window>"u")return;let n=i().finally(()=>{De.delete(t)});De.set(t,n),await n},I=async t=>{if(!t||typeof window>"u")return;let e=Array.from(new Set(t.fields.map(r=>r.uiPlugin).filter(Boolean)));await Promise.all(e.map(r=>li(r)))};vt(I);var Xt={heading:t=>t===1?"Publish 1 event":`Publish ${t} events`,explanation:"This post was published in test mode: it is signed and only logged. These events go to the relays they were meant for, with the pages it created or linked.",kinds:{0:"profile",1:"note",20:"photo",21:"video",22:"short video",1111:"comment",30023:"article",30078:"app data",30818:"wiki page",31922:"event",31923:"event",31925:"RSVP"},kind:t=>`kind ${t}`,thisPost:"this post",newer:"relays already have a newer version: not sent",checking:"Checking the relays\u2026",publish:t=>t===1?"Publish 1 event":`Publish ${t} events`,publishing:"Publishing\u2026",published:"published",failed:t=>`not published: ${t}`,notLogged:"This post is not in the test-mode log.",close:"Close"};var Jt=P`
  :host {
    display: block;
    font-size: var(--np-text-md);
    color: var(--np-color-on-surface);
  }
  h3 {
    margin: 0 0 0.5rem;
    font-size: var(--np-text-lg);
  }
  p {
    margin: 0 0 0.75rem;
    color: var(--np-color-on-surface-variant);
  }
  ul {
    margin: 0 0 0.75rem;
    padding-left: 1.25rem;
  }
  li {
    margin: 0.25rem 0;
  }
  .kind,
  .note {
    color: var(--np-color-on-surface-variant);
  }
  .ok {
    color: var(--np-color-success);
  }
  .error {
    color: var(--np-color-error);
  }
`;var U=function(t,e,r,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,i);else for(var l=t.length-1;l>=0;l--)(s=t[l])&&(o=(n<3?s(o):n>3?s(e,r,o):s(e,r))||o);return n>3&&o&&Object.defineProperty(e,r,o),o},N=class extends k{constructor(){super(...arguments),this.eventId="",this.messages={},this._bundle=[],this._publishing=!1}static{this.styles=[...M,Jt]}get _m(){return{...Xt,...this.messages}}willUpdate(e){if(!e.has("eventId"))return;let r=ge(this.eventId);this._bundle=r,this._results=void 0,this._newer=void 0,ve(r).then(i=>{this._bundle===r&&(this._newer=i)})}get _toSend(){return this._bundle.filter(e=>!this._newer?.has(e.event.id))}async _publish(){this._publishing=!0;let e=await be(this._toSend);this._publishing=!1,this._results=e,this.dispatchEvent(new CustomEvent("dry-run-published",{detail:e,bubbles:!0,composed:!0}))}_status(e){let r=this._m;if(this._newer?.has(e))return a`<span class="note">· ${r.newer}</span>`;let i=this._results?.find(n=>n.id===e);return i?i.ok?a`<span class="ok">· ${r.published}</span>`:a`<span class="error">· ${r.failed(i.error??"")}</span>`:p}render(){let e=this._m;if(this._bundle.length===0&&!this._results)return a`<p>${e.notLogged}</p>`;let r=this._toSend.length;return a`
      <h3>${e.heading(r)}</h3>
      <p>${e.explanation}</p>
      <ul>
        ${this._bundle.map(({event:i},n)=>a`<li>
            <span class="kind">${e.kinds[i.kind]??e.kind(i.kind)}:</span>
            ${Ct(i)||i.id.slice(0,8)}
            ${n===0?a`<span class="note">(${e.thisPost})</span>`:p}
            ${this._status(i.id)}
          </li>`)}
      </ul>
      ${this._results?p:a`<button
              type="button"
              class="np-button np-filled"
              part="button primary"
              ?disabled=${this._publishing||!this._newer||r===0}
              @click=${()=>{this._publish()}}
            >
              ${this._publishing?e.publishing:this._newer?e.publish(r):e.checking}
            </button>`}
    `}};U([d({attribute:"event-id"})],N.prototype,"eventId",void 0);U([d({type:Object,attribute:!1})],N.prototype,"messages",void 0);U([u()],N.prototype,"_bundle",void 0);U([u()],N.prototype,"_newer",void 0);U([u()],N.prototype,"_publishing",void 0);U([u()],N.prototype,"_results",void 0);N=U([x("nostr-dry-run-publish")],N);var Qt={menu:"More",copyNpub:"Copy author's npub",copyPointer:t=>`Copy ${t}`,copyJson:"Copy event JSON",rawData:"Raw data",publishForReal:"Publish for real\u2026",copied:"Copied",copyFailed:"Couldn't copy",close:"Close",author:"Author",kind:"Kind",dTag:"d tag",pointer:"Link",relays:"Found on",noRelays:"Not fetched from a relay in this session",tags:"Tags",json:"JSON",signature:"Signature"};var Zt=(t,e)=>e==="npub"?t.npub:e==="pointer"?t.pointer:t.json,er=t=>t.pointer.split("1")[0]??"",tr=({raw:t,messages:e,copied:r,onCopy:i,onRaw:n,onPublish:o,items:s,onItem:l,counts:c})=>{let g=(m,w)=>a`<button
    type="button"
    class="np-menu-item"
    role="menuitem"
    @click=${()=>i(m)}
  >
    ${w}${r?.target===m?a`<span class="copied np-hint">${r.ok?e.copied:e.copyFailed}</span>`:p}
  </button>`;return a`<div class="menu np-menu" part="menu" role="menu">
    ${t?a`${g("npub",e.copyNpub)} ${g("pointer",e.copyPointer(er(t)))}
            ${g("json",e.copyJson)}
            <button type="button" class="np-menu-item" role="menuitem" @click=${n}>
              ${e.rawData}
            </button>`:p}
    ${o?a`<button type="button" class="np-menu-item" role="menuitem" @click=${o}>
            ${e.publishForReal}
          </button>`:p}
    ${s.map(m=>a`<button type="button" class="np-menu-item" role="menuitem" @click=${()=>l(m)}>
        ${c[m.id]?`${m.label} (${c[m.id]})`:m.label}
      </button>`)}
  </div>`},rr=(t,e)=>{let r=[{label:e.author,value:t.npub,code:!0},{label:e.kind,value:String(t.kind)},...t.dTag===void 0?[]:[{label:e.dTag,value:t.dTag,code:!0}],{label:e.pointer,value:t.pointer,code:!0,copy:e.copyPointer(er(t))},t.relays.length>0?{label:e.relays,value:t.relays,code:!0}:{label:e.relays,value:e.noRelays}];return a`<np-event-data
    exportparts="button"
    .facts=${r}
    .tags=${t.tags}
    .json=${t.json}
    .signature=${t.sig}
    .messages=${e}
  ></np-event-data>`};var ir=P`
  :host {
    position: relative;
    display: inline-block;
    font-size: var(--np-text-sm);
  }
  .menu {
    position: absolute;
    right: 0;
    top: 100%;
    z-index: 10;
  }
  .item-dialog::part(dialog),
  .raw-dialog::part(dialog) {
    width: min(48rem, calc(100vw - 2 * var(--np-space-4)));
  }
`;var T=function(t,e,r,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,i);else for(var l=t.length-1;l>=0;l--)(s=t[l])&&(o=(n<3?s(o):n>3?s(e,r,o):s(e,r))||o);return n>3&&o&&Object.defineProperty(e,r,o),o},pi=(t,e)=>{if(!e)return{event:t};let{manifest:r,manifestRef:i}=e;return{noEdit:!1,component:"composer",initial:i?{"manifest-ref":i}:r?{manifest:JSON.stringify(r)}:{}}},di=(t,e)=>{let r=Object.entries(t.attributes??{}).map(([n,o])=>`${n}="${o}"`),i=y(t.tagName);return _`<${i}
    ${y(r.join(" "))}
    ${Wt(n=>{n&&Object.assign(n,e)})}
  ></${i}>`},E=class extends k{constructor(){super(...arguments),this.messages={},this.publishMessages={},this._open=!1,this._logged=!1,this._publishOpen=!1,this._counts={},this._onDryRunChange=()=>{let e=this.event?.id;this._logged=!!e&&fe().some(r=>r.event.id===e)},this._onDocumentClick=e=>{e.composedPath().includes(this)||(this._open=!1)}}static{this.styles=[...M,ir]}willUpdate(e){e.has("event")&&this._onDryRunChange()}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDocumentClick),window.addEventListener(ee,this._onDryRunChange)}disconnectedCallback(){document.removeEventListener("click",this._onDocumentClick),window.removeEventListener(ee,this._onDryRunChange),super.disconnectedCallback()}get _messages(){return{...Qt,...this.messages}}_raw(e){return At(e,this.relays)}async _copy(e){if(!this.event)return;let r=await navigator.clipboard?.writeText(Zt(this._raw(this.event),e)).then(()=>!0).catch(()=>!1);this._copied={target:e,ok:r??!1},setTimeout(()=>{this._copied?.target===e&&(this._copied=void 0)},1500)}_toggle(){if(this._open=!this._open,!!this._open)for(let{id:e,count:r}of Te())r?.().then(i=>{this._counts={...this._counts,[e]:i}},()=>{})}async _showItem(e){this._open=!1,await e.load?.(),this._item=e}_showRaw(){this._open=!1,this._dialog?.showModal()}render(){let{event:e,composer:r}=this;if(!e&&!r)return p;let i=this._messages,n=e&&this._raw(e);return a`
      <button
        type="button"
        class="np-icon-button"
        part="button"
        aria-label=${i.menu}
        title=${i.menu}
        aria-haspopup="menu"
        aria-expanded=${this._open?"true":"false"}
        @click=${()=>this._toggle()}
      >
        ⋯
      </button>
      ${this._open?tr({raw:n,messages:i,copied:this._copied,onCopy:o=>{this._copy(o)},onRaw:()=>this._showRaw(),items:Te().filter(o=>!jt(this,`no-${o.id}`)),onItem:o=>{this._showItem(o)},counts:this._counts,onPublish:this._logged?()=>{this._open=!1,this._publishOpen=!0,this._publishDialog?.showModal()}:void 0}):p}
      <np-dialog
        class="publish-dialog"
        exportparts="dialog, header, button"
        heading=${i.publishForReal}
        .messages=${{close:i.close}}
        @close=${()=>{this._publishOpen=!1}}
      >
        ${this._publishOpen&&e?a`<nostr-dry-run-publish
                event-id=${e.id}
                .messages=${this.publishMessages}
              ></nostr-dry-run-publish>`:p}
      </np-dialog>
      <np-dialog
        class="item-dialog"
        exportparts="dialog, header, button"
        heading=${this._item?.label??""}
        .open=${!!this._item}
        .messages=${{close:i.close}}
        @close=${()=>{this._item=void 0}}
        @outbox-edit=${()=>{this._item=void 0}}
      >
        ${this._item?di(this._item,pi(e,r)):p}
      </np-dialog>
      <np-dialog
        class="raw-dialog"
        exportparts="dialog, header, button"
        heading=${i.rawData}
        .messages=${{close:i.close}}
      >
        ${n?rr(n,i):p}
      </np-dialog>
    `}};T([d({attribute:!1})],E.prototype,"event",void 0);T([d({attribute:!1})],E.prototype,"composer",void 0);T([d({type:Array,attribute:!1})],E.prototype,"relays",void 0);T([d({type:Object,attribute:!1})],E.prototype,"messages",void 0);T([d({type:Object,attribute:!1})],E.prototype,"publishMessages",void 0);T([u()],E.prototype,"_open",void 0);T([u()],E.prototype,"_copied",void 0);T([u()],E.prototype,"_logged",void 0);T([u()],E.prototype,"_publishOpen",void 0);T([u()],E.prototype,"_item",void 0);T([u()],E.prototype,"_counts",void 0);T([ke("np-dialog.raw-dialog")],E.prototype,"_dialog",void 0);T([ke("np-dialog.publish-dialog")],E.prototype,"_publishDialog",void 0);E=T([x("nostr-post-menu")],E);var nr=(t,e={})=>typeof t.id=="string"&&typeof t.sig=="string"?a`<nostr-post-menu .event=${t} .messages=${e}></nostr-post-menu>`:p;var pe=t=>t.space??ie(t.replyToEventId)?.id??"";async function or(t,...e){let r=pe(t);if(r){let[o,,s,{sendAt:l}={}]=e;if(l!==void 0||Xe(o).length>0)throw new Error(X.notLaterInSpace);return{published:await it(nt(r),s)}}let i=W(),n=await Ot(i,...e);return n.queued&&(i.run(n.queued.id,Bt()),Vt()),n}var ci=t=>Nt(W(),t);async function sr(t){let e=await oe(t.pubkey,t.autoPublish??!1);if(!e)return;let{manifest:r,formData:i,dTag:n,draftId:o}=t;return ci({pubkey:e,manifest:r,formData:i,dTag:n,draftId:o})}var ui=t=>Lt(W(),t),mi=async(t,e)=>{let{missingFiles:r,...i}=await ui(e);Object.assign(t,{manifest:void 0,manifestRef:void 0,dTag:void 0},i)},ar=t=>t.hideMenu?p:a`<nostr-post-menu
        exportparts="button, menu, dialog, header"
        .composer=${t}
        @outbox-edit=${e=>{e.stopPropagation(),mi(t,e.detail)}}
      ></nostr-post-menu>`,lr=t=>W().remove(t),pr=(t,e)=>t.sendAt!==void 0?e.scheduled(new Date(t.sendAt*1e3)):e.queued;zt({sign:t=>It(t,{ensurePlugins:async e=>{await I(e)},messages:X})});var hi={sendingToRelays:"Sending to relays\u2026",relaysLeft:t=>`${t} ${t===1?"relay":"relays"} left`,sentToRelays:(t,e)=>`Sent to ${t} of ${e} relays`,relaysFailed:"No relay accepted it",dismiss:"Dismiss",cancel:"Cancel",region:"Background activity"},dr={};function Ro(t){dr=t}var Me=(t={})=>({...hi,...dr,...t});var cr=P`
  :host {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: 2147483000;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: min(22rem, calc(100vw - 2rem));
    pointer-events: none;
    font-family: inherit;
  }
  .item {
    pointer-events: auto;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.25rem 0.5rem;
    padding: 0.625rem 0.75rem;
    background: var(--np-color-surface-container-high);
    color: var(--np-color-on-surface);
    border: 1px solid var(--np-color-outline-variant);
    border-radius: var(--np-radius-sm);
    box-shadow: var(--np-elevation-2);
    font-size: var(--np-text-md);
  }
  .item.done {
    border-color: color-mix(in srgb, var(--np-color-success) 40%, transparent);
  }
  .item.failed {
    border-color: color-mix(in srgb, var(--np-color-error) 40%, transparent);
  }
  .label {
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .detail {
    grid-column: 1 / -1;
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
    overflow-wrap: anywhere;
  }
  .item.failed .detail {
    color: var(--np-color-error);
  }
  .bar {
    grid-column: 1 / -1;
    height: 4px;
    background: var(--np-color-secondary-container);
    border-radius: var(--np-radius-full);
    overflow: hidden;
  }
  .fill {
    height: 100%;
    background: var(--np-color-primary);
    transition: width 0.3s;
  }
  .bar.unknown .fill {
    width: 30%;
    animation: slide 1.2s ease-in-out infinite;
  }
  @keyframes slide {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(340%);
    }
  }
`;var Re=function(t,e,r,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,i);else for(var l=t.length-1;l>=0;l--)(s=t[l])&&(o=(n<3?s(o):n>3?s(e,r,o):s(e,r))||o);return n>3&&o&&Object.defineProperty(e,r,o),o},de=class extends k{constructor(){super(...arguments),this.messages={},this._activities=Pe()}static{this.styles=[...M,cr]}connectedCallback(){super.connectedCallback(),this._activities=Pe(),this._unsubscribe=ne(e=>{this._activities=e})}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe?.()}render(){let e=this._activities.filter(i=>!i.hidden);if(e.length===0)return p;let r=Me(this.messages);return a`
      <div role="status" aria-live="polite" aria-label=${r.region} style="display: contents">
        ${e.map(i=>gi(i,r))}
      </div>
    `}};Re([d({type:Object})],de.prototype,"messages",void 0);Re([u()],de.prototype,"_activities",void 0);de=Re([x("np-activity")],de);var fi=(t,e)=>{let r=t.state==="running"?t.cancel:void 0;if(t.state==="running"&&!r)return p;let i=r?e.cancel:e.dismiss;return a`<button
    type="button"
    class="dismiss np-icon-button"
    part="button"
    title=${i}
    aria-label=${i}
    @click=${()=>r?r():ft(t.id)}
  >×</button>`},gi=(t,e)=>a`
  <div class="item ${t.state}">
    <span class="label">${t.state==="done"?"\u2713 ":""}${t.label}</span>
    ${fi(t,e)}
    ${t.detail?a`<span class="detail">${t.detail}</span>`:p}
    ${t.state==="running"?a`<div class="bar ${t.progress===void 0?"unknown":""}">
            <div
              class="fill"
              style=${t.progress===void 0?"":`width: ${Math.round(t.progress*100)}%`}
            ></div>
          </div>`:p}
  </div>
`,V,vi=t=>{let{pending:e,sent:r,failed:i}=t.detail,n=Me();if(e>0){V??=gt(n.sendingToRelays,{warnOnLeave:!0}),V.update({detail:n.relaysLeft(e),progress:(r+i)/(r+i+e)});return}V&&(r===0?V.fail(n.relaysFailed):V.done(n.sentToRelays(r,r+i)),V=void 0)},bi=t=>{if(!t.some(r=>!r.hidden)||document.querySelector("np-activity"))return;let e=document.createElement("np-activity");document.querySelector(".dark")&&e.classList.add("dark"),document.body.append(e)},ur=t=>{t.preventDefault(),t.returnValue=""},mr=!1,yi=t=>{let e=t.some(r=>r.warnOnLeave&&r.state==="running");e!==mr&&(mr=e,e?window.addEventListener("beforeunload",ur):window.removeEventListener("beforeunload",ur))};typeof window<"u"&&typeof document<"u"&&(window.addEventListener(Ye,vi),ne(bi),ne(yi));var hr=(t,e,r)=>{let i=t.slice(Math.max(0,e-40-1),e),n=i.lastIndexOf(r);if(n<0)return;let o=i.slice(n+r.length),s=o.split(" ");if(/[^\S ]| {2}|^ /.test(o)||s.length>3||o.includes(r))return;let l=e-i.length+n,c=l>0?t[l-1]:"";if(!(c&&!/[\s([{]/.test(c)))return{start:l,end:e,query:o}},fr=(t,e,r)=>{let i=t.slice(e.end),n=i.startsWith(" ")?r:`${r} `;return{text:t.slice(0,e.start)+n+i,caret:e.start+n.length+(i.startsWith(" ")?1:0)}},_i=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),gr=(t,e)=>e.reduce((r,i)=>r.split(i.insert).join(i.shown),t),vr=(t,e)=>[...e].sort((r,i)=>i.shown.length-r.shown.length).reduce((r,i)=>r.replace(new RegExp(`${_i(i.shown)}(?![\\p{L}\\p{N}_])`,"gu"),i.insert),t),br=(t,e,r,i)=>r.some(o=>o.shown===t&&o.insert!==e)?`${t} (${i})`:t;var R=function(t,e,r,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,i);else for(var l=t.length-1;l>=0;l--)(s=t[l])&&(o=(n<3?s(o):n>3?s(e,r,o):s(e,r))||o);return n>3&&o&&Object.defineProperty(e,r,o),o},$i=300,wi=2,F=class extends k{constructor(){super(...arguments),this.value="",this.completers=[],this.messages={},this._items=[],this._active=0,this._query="",this._mentions=[],this._searches=0}createRenderRoot(){return this}get _m(){return{...le,...this.messages}}get _textarea(){return this.querySelector("textarea")}_close(){clearTimeout(this._timer),this._searches++,this._match=void 0,this._items=[],this._status=void 0}_caretMoved(){let e=this._textarea;if(!e)return;let r=e.selectionStart??0,i=e.value;this._at=this._mentions.find(n=>{for(let o=i.indexOf(n.shown);o>=0;o=i.indexOf(n.shown,o+1))if(r>o&&r<=o+n.shown.length)return!0;return!1})}_valueOf(e){return vr(e,this._mentions)}_onInput(e){let r=e.target;this.onInput?.(this._valueOf(r.value)),this._caretMoved();let i=r.selectionStart??r.value.length;for(let n of this.completers){let o=hr(r.value,i,n.trigger);if(!o||o.query.length<wi)continue;let s=r.value.slice(o.start);if(!this._mentions.some(l=>s.startsWith(l.shown))){this._match=o,this._query=o.query,this._status="searching",this._items=[],clearTimeout(this._timer),this._timer=setTimeout(()=>{this._search(n,o.query)},$i);return}}this._close()}async _search(e,r){let i=++this._searches,n=await e.search(r,e.field).catch(()=>[]);i===this._searches&&(this._items=n.slice(0,8),this._status=n.length?void 0:"none",this._active=0)}_pick(e){let r=this._textarea;if(!r||!this._match)return;let i=e.showAs?br(e.showAs,e.insert,this._mentions,`${e.insert.slice(6,16)}\u2026`):e.insert;e.showAs&&!this._mentions.some(s=>s.shown===i)&&(this._mentions=[...this._mentions,{shown:i,insert:e.insert}]);let{text:n,caret:o}=fr(r.value,this._match,i);this._close(),r.value=n,r.setSelectionRange(o,o),r.focus(),this.onInput?.(this._valueOf(n)),this._caretMoved()}_onKeydown(e){if(e.key==="Escape"&&this._status){e.preventDefault(),this._close();return}if(this._items.length===0)return;let r=this._items.length;if(e.key==="ArrowDown"||e.key==="ArrowUp")e.preventDefault(),this._active=(this._active+(e.key==="ArrowDown"?1:r-1))%r;else if(e.key==="Enter"||e.key==="Tab"){e.preventDefault();let i=this._items[this._active];i&&this._pick(i)}else e.key==="Escape"&&(e.preventDefault(),this._close())}render(){return a`
      <div class="completing">
        <textarea
          .value=${se(gr(this.value,this._mentions))}
          @input=${this._onInput}
          @keydown=${this._onKeydown}
          @keyup=${()=>this._caretMoved()}
          @click=${()=>this._caretMoved()}
          @blur=${()=>{this._close(),this._at=void 0}}
          @paste=${e=>this.onPaste?.(e)}
          @drop=${e=>this.onDrop?.(e)}
          @dragover=${e=>e.preventDefault()}
          aria-autocomplete="list"
          aria-expanded=${this._items.length>0?"true":"false"}
        ></textarea>
        ${this._items.length>0?a`<ul class="completions" role="listbox">
                ${this._items.map((e,r)=>a`<li
                    role="option"
                    class=${r===this._active?"active":""}
                    aria-selected=${r===this._active?"true":"false"}
                    @mousedown=${i=>{i.preventDefault(),this._pick(e)}}
                  >
                    ${e.image?a`<img src=${e.image} alt="" />`:a`<span class="no-image"></span>`}
                    <span class="label">${e.label}</span>
                    ${e.detail?a`<span class="detail">${e.detail}</span>`:p}
                  </li>`)}
              </ul>`:this._renderNote()}
      </div>
    `}_renderNote(){let e=this._m;if(this._status){let o=this._status==="searching"?e.completionSearching:e.completionNone(this._query);return a`<div class="completions note" role="status">${o}</div>`}let r=this._at;if(!r)return p;let i=r.insert.replace(/^nostr:/,""),n=i.length>16?`${i.slice(0,9)}\u2026${i.slice(-4)}`:i;return a`<div class="completions note mention-note" role="status">
      ${e.mentionOf(r.shown,n)}
    </div>`}};R([d({attribute:!1})],F.prototype,"value",void 0);R([d({attribute:!1})],F.prototype,"completers",void 0);R([d({attribute:!1})],F.prototype,"onInput",void 0);R([d({attribute:!1})],F.prototype,"onPaste",void 0);R([d({attribute:!1})],F.prototype,"onDrop",void 0);R([d({attribute:!1})],F.prototype,"messages",void 0);R([u()],F.prototype,"_items",void 0);R([u()],F.prototype,"_active",void 0);R([u()],F.prototype,"_status",void 0);R([u()],F.prototype,"_query",void 0);R([u()],F.prototype,"_at",void 0);F=R([x("np-completing-textarea")],F);function yr(t,e,r){let i=typeof e=="string"?e:"";if(He(t)){let n=`enum-options-${t.id}`;return a`
      <input
        type="search"
        list=${n}
        autocomplete="off"
        placeholder=${t.metadata?.placeholder??"Type to search..."}
        .value=${se(i?O(t,i):"")}
        @change=${o=>r(Ke(t,o.target.value))}
      />
      <datalist id=${n}>
        ${Ge(t).map(o=>a`<option value=${ye(o)} label=${C(o.group)}></option>`)}
      </datalist>
    `}return a`
    <select class="np-input" part="input" @change=${n=>r(n.target.value)}>
      <option value="">Select...</option>
      ${qe(t).map(({group:n,options:o})=>{let s=o.map(l=>a`<option value=${l.value} title=${C(l.description)} ?selected=${i===l.value}>${ye(l)}</option>`);return n?a`<optgroup label=${n}>${s}</optgroup>`:s})}
    </select>
  `}function _r(t){let e=t.metadata??{};return{min:typeof e.min=="number"?e.min:void 0,max:typeof e.max=="number"?e.max:void 0,step:typeof e.step=="number"&&e.step>0?e.step:void 0}}function xi(t,e){let r=t.trim();if(r.length===0)return;let i=Number.parseFloat(r);if(Number.isNaN(i))return;let{min:n,max:o,step:s}=_r(e),l=i;return typeof n=="number"&&(l=Math.max(n,l)),typeof o=="number"&&(l=Math.min(o,l)),typeof s=="number"&&typeof n=="number"&&(l=n+Math.round((l-n)/s)*s,l=Number(l.toFixed(10))),l}function $r(t){return t.uiPlugin==="hashtag"?"#":t.uiPlugin==="media"?"\u{1F5BC}\uFE0F":t.uiPlugin==="reference"?"\u{1F517}":"+"}function Si(t,e){if(t.uiPlugin){let r=$.get(t.uiPlugin);if(r?.viewTagName){let i=y(r.viewTagName);return _`<${i} .value=${e} .field=${t}></${i}>`}}return a`<span class="readonly-value">${String(e)}</span>`}function Ei(t,e,r){if(t.uiPlugin){let n=$.get(t.uiPlugin);if(n?.inputTagName){let o=y(n.inputTagName);return _`<${o}
        .value=${e}
        .field=${t}
        .manifest=${r.manifest}
        .activeKinds=${r.activeKinds}
        .error=${r.errors[t.id]}
        .pubkey=${r.pubkey}
        .uploadLater=${r.uploadLater??!1}
        @np-value-changed=${s=>r.onFieldChange(t.id,s.detail.value)}
      ></${o}>`}}let i=n=>{let o=n.target,s=o.value;t.type==="number"?s=xi(o.value,t):t.type==="boolean"&&(s=o.checked),r.onFieldChange(t.id,s)};switch(t.type){case"string":return t.uiPlugin==="textarea"||t.uiPlugin==="markdown"?Pi(t,e,r,i):a`<input type="text" @input=${i} .value=${String(e)} />`;case"number":{let n=_r(t),o=typeof n.min=="number"?String(n.min):void 0,s=typeof n.max=="number"?String(n.max):void 0,l=typeof n.step=="number"?String(n.step):void 0;return a`<input
        type="number"
        min=${C(o)}
        max=${C(s)}
        step=${C(l)}
        @input=${i}
        .value=${String(e)}
      />`}case"boolean":return a`<input type="checkbox" @change=${i} .checked=${!!e} />`;case"enum":return yr(t,e,n=>r.onFieldChange(t.id,n));default:return a`<input type="text" @input=${i} .value=${String(e)} />`}}function Pi(t,e,r,i){let n=Ti(t,r),o=ki(t,r);return o.length>0?a`<np-completing-textarea
        .value=${String(e)}
        .completers=${o}
        .onInput=${s=>r.onFieldChange(t.id,s)}
        .onPaste=${n.onPaste}
        .onDrop=${n.onDrop}
        .messages=${r.completionMessages??{}}
      ></np-completing-textarea>`:a`<textarea
      @input=${i}
      @paste=${s=>n.onPaste?.(s)}
      @drop=${s=>n.onDrop?.(s)}
      @dragover=${s=>s.preventDefault()}
      .value=${String(e)}
    ></textarea>`}function ki(t,e){return(e.attachedByTarget.get(t.id)??[]).flatMap(r=>{let i=$.get(r.uiPlugin)?.textareaCompletion;return i?[{...i,field:r}]:[]})}function Ti(t,e){let r=e.attachedByTarget.get(t.id)??[],i=[],n=[];for(let s of r){let l=$.get(s.uiPlugin);l?.handleTextareaPaste&&i.push({handler:l.handleTextareaPaste.bind(l),attachedField:s}),l?.handleTextareaDrop&&n.push({handler:l.handleTextareaDrop.bind(l),attachedField:s})}let o=s=>({formData:e.formData,getFormData:e.getFormData,onUpdateField:e.onFieldChange,attachedField:s});return!i.length&&!n.length?{}:{onPaste:i.length?s=>{for(let{handler:l,attachedField:c}of i)l(s,t,o(c))}:void 0,onDrop:n.length?s=>{for(let{handler:l,attachedField:c}of n)l(s,t,o(c))}:void 0}}function Fi(t,e){let r=e.attachedByTarget.get(t.id)??[],i=[];for(let n of r){let o=$.get(n.uiPlugin);if(!o?.getFieldActions)continue;let s=o.getFieldActions(n);for(let l of s){let c=()=>({field:n,targetField:t,formData:e.formData,getFormData:e.getFormData,onUpdateField:e.onFieldChange}),{onDropFiles:g}=l;i.push({id:l.id,icon:l.icon,label:l.label,setting:l.setting,runLabel:l.runLabel,dropLabel:l.dropLabel,dropFiles:g?m=>g(m,c()):void 0,run:()=>l.onClick(c())})}}return i}var wr=t=>($.get(t.uiPlugin)?.getFieldActions?.(t).length??0)>0,Di=t=>Array.isArray(t)?t.length>0:t!=null&&t!=="";function Mi(t,e){let r=Fi(t,e),n=(e.attachedByTarget.get(t.id)??[]).filter(o=>o.metadata?.expandable&&o.visibility?.edit!=="hidden"&&!wr(o));return!r.length&&!n.length?p:a`
    <div class="field-toolbar">
      ${r.map(({setting:o,...s})=>o?a`<np-field-action-panel .action=${{...s,setting:o}}></np-field-action-panel>`:a`
              <button
                type="button"
                class="field-action np-icon-button"
                part="button"
                title=${s.label}
                aria-label=${s.label}
                @click=${()=>s.run()}
              >${Ut(s.icon)}</button>
            `)}
      ${n.map(o=>{let s=e.expandedFields.has(o.id),l=D(o),c=$r(o);return a`
          <button
            type="button"
            class="field-action np-icon-button ${s?"np-selected":""}"
            part="button"
            aria-pressed=${s}
            title=${l}
            aria-label=${l}
            @click=${()=>e.onToggleExpanded(o.id)}
          >${c}</button>
        `})}
    </div>
  `}function Ri(t,e){let i=(e.attachedByTarget.get(t.id)??[]).filter(n=>n.visibility?.edit!=="hidden"&&(e.expandedFields.has(n.id)||wr(n)&&Di(e.formData[n.id])));return i.length?a`${i.map(n=>ce(n,!1,e))}`:p}function ce(t,e,r){let i=r.formData[t.id]??t.defaultValue??"",n=r.errors[t.id],o=t.required===!0,s=r.isReadonly(t),l=D(t),c=te(t),g=s?p:Mi(t,r);return a`
    <div
      class="field ${s?"field-readonly":""}"
      style="${e?"display: none;":""}"
    >
      <label class="np-label ${o?"np-required":""}" part="label">${l}</label>
      ${c?a`<div class="np-hint" part="hint">${c}</div>`:p}
      ${g}
      ${s?Si(t,i):Ei(t,i,r)}
      ${s?p:Ri(t,r)}
      ${n?a`<div class="np-field-error" part="error">${n}</div>`:p}
    </div>
  `}function xr(t,e){let r=e.expandedFields.has(t.id),i=D(t),n=$r(t);return a`
    <div class="expandable-field">
      <button
        type="button"
        class="np-chip ${r?"np-selected":""}"
        part="chip"
        aria-pressed=${r}
        @click=${()=>e.onToggleExpanded(t.id)}
      >
        <span class="expand-icon">${n}</span>
        <span>${i}</span>
        <span class="expand-chevron">${r?"\u25B2":"\u25BC"}</span>
      </button>
      ${r?ce(t,!1,e):p}
    </div>
  `}var Sr=(t,e,r,i)=>{let n=new Map;for(let l of t.fields){if(!l.attachTo)continue;let c=n.get(l.attachTo)??[];c.push(l),n.set(l.attachTo,c)}let o={...e,attachedByTarget:n},s=l=>e.activeKinds.length===0||[l.mapTo].flat().some(c=>e.activeKinds.includes(c.kind));return t.fields.map(l=>{if(!s(l)||l.attachTo&&l.visibility?.edit!=="hidden"||lt(l,r)&&!Ee(l,r,i))return"";let c=Ee(l,r,i)||l.visibility?.edit==="hidden";return!c&&l.metadata?.expandable?xr(l,o):ce(l,c,o)})};var Er=(t,e,r,i)=>{let n=ct({manifest:t,errors:e,excludeFields:r,prefill:i});return n.length===0?"":a`
    <div class="hidden-field-errors np-message np-error" part="error" role="alert" aria-live="polite">
      <div class="hidden-field-errors-title">Some hidden fields failed validation:</div>
      <ul>
        ${n.map(([o,s])=>a`<li><strong>${o}</strong>: ${s}</li>`)}
      </ul>
    </div>
  `};var Pr=(t,e,r,i)=>{if(r||t.length<=1)return"";let n=t.find(o=>o.id===e);return a`
    <div class="publish-format-panel np-field">
      <label class="np-label" for="publish-format-select">Publish as</label>
      <select
        id="publish-format-select"
        class="np-input"
        part="input"
        .value=${e}
        @change=${o=>i(o.target.value)}
      >
        ${t.map(o=>a`<option value=${o.id}>${o.label}</option>`)}
      </select>
      ${n?.description?a`<p class="np-hint">${n.description}</p>`:""}
    </div>
  `},kr=(t,e,r)=>{let i=t.publishFormats??[];if(e&&i.some(s=>s.id===e))return e;let n=Ie(t);if(r)return n?.id??"";let o=Z(t);return o.length===0?n?.id??"":n&&o.some(s=>s.id===n.id)?n.id:o[0]?.id??""};var Tr=(t,e)=>{let{name:r,description:i}=t??{};return!r&&!i&&e.hideMenu?"":a`
    <div class="composer-header" part="header">
      <div>
        ${r?a`<h2 class="np-title" part="title">${r}</h2>`:p}
        ${i?a`<p class="np-hint">${i}</p>`:p}
      </div>
      ${ar(e)}
    </div>
  `};var Fr=({target:t,readonly:e,onUpdate:r})=>a`
    <div class="reply-target-panel np-card">
      <div class="reply-target-title np-label">${e?"Reply Context":"Reply Context (editable)"}</div>
      <div class="reply-target-grid">
        <label class="reply-target-field">
          <span>Reply to event id</span>
          <input
            class="np-input"
            part="input"
            type="text"
            .value=${t.replyToEventId??""}
            ?readonly=${e}
            @input=${n=>r("replyToEventId",n.target.value)}
            placeholder="Parent event id"
          />
        </label>
        <label class="reply-target-field">
          <span>Reply to pubkey</span>
          <input
            class="np-input"
            part="input"
            type="text"
            .value=${t.replyToPubkey??""}
            ?readonly=${e}
            @input=${n=>r("replyToPubkey",n.target.value)}
            placeholder="Parent author pubkey"
          />
        </label>
        <label class="reply-target-field">
          <span>Root event id</span>
          <input
            class="np-input"
            part="input"
            type="text"
            .value=${t.rootEventId??""}
            ?readonly=${e}
            @input=${n=>r("rootEventId",n.target.value)}
            placeholder="Thread root event id"
          />
        </label>
        <label class="reply-target-field">
          <span>Root pubkey</span>
          <input
            class="np-input"
            part="input"
            type="text"
            .value=${t.rootPubkey??""}
            ?readonly=${e}
            @input=${n=>r("rootPubkey",n.target.value)}
            placeholder="Thread root pubkey"
          />
        </label>
      </div>
    </div>
  `;var Dr=P`
  /* <np-completing-textarea>: suggestions while typing, e.g. @mentions */
  .completing {
    position: relative;
  }

  .completions {
    position: absolute;
    z-index: 20;
    left: 0;
    right: 0;
    top: calc(100% + 0.25rem);
    margin: 0;
    padding: 0.25rem;
    list-style: none;
    background: var(--np-color-surface-container-lowest);
    border: 1px solid var(--np-color-outline-variant);
    border-radius: var(--np-radius-sm);
    box-shadow: 0 4px 16px color-mix(in srgb, var(--np-color-shadow) 12%, transparent);
  }

  .completions li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.375rem 0.5rem;
    border-radius: var(--np-radius-sm);
    cursor: pointer;
    color: var(--np-color-on-surface);
  }

  .completions li.active {
    background: var(--np-color-primary-container);
  }

  .completions img,
  .completions .no-image {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    object-fit: cover;
    background: var(--np-color-surface-container-highest);
    flex: none;
  }

  .completions .detail {
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
  }

  /* Long names and details on one line, cut with … */
  .completions .label,
  .completions .detail {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .completions .detail {
    flex: 1;
  }

  /* Searching, nothing found, or whom the mention at the caret names */
  .completions.note {
    padding: 0.375rem 0.75rem;
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
  }

  .completions.mention-note {
    right: auto;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .composer-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--np-space-2);
    margin-bottom: var(--np-space-4);
  }

  .composer-header > div {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-1);
  }

  .np-message {
    margin-top: var(--np-space-2);
  }

  .composer-actions {
    margin-top: var(--np-space-4);
  }

  .send-at {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin-top: 1rem;
    font-size: var(--np-text-md);
  }

  .reply-target-panel {
    margin-bottom: var(--np-space-4);
  }

  .reply-target-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
  }

  .reply-target-field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }

  .reply-target-field input[readonly] {
    background: var(--np-color-surface-container);
    color: var(--np-color-on-surface-variant);
  }

  @media (max-width: 640px) {
    .reply-target-grid {
      grid-template-columns: 1fr;
    }
  }

  .publish-format-panel {
    margin-bottom: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .hidden-field-errors {
    margin-bottom: var(--np-space-4);
  }

  .hidden-field-errors-title {
    font-weight: 600;
    margin-bottom: 0.4rem;
  }

  .hidden-field-errors ul {
    margin: 0;
    padding-left: 1rem;
  }

  .hidden-field-errors li {
    margin: 0.15rem 0;
  }

  .field-readonly {
    opacity: 0.75;
    pointer-events: none;
  }

  .readonly-value {
    font-size: var(--np-text-md);
    color: var(--np-color-on-surface-variant);
  }

  .expandable-field {
    margin-top: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .expand-chevron {
    font-size: var(--np-text-xs);
    opacity: 0.7;
  }

  .upload-status {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
    padding: 0.25rem 0;
    animation: pulse 1s infinite alternate;
  }

  @keyframes pulse {
    from { opacity: 1; }
    to { opacity: 0.5; }
  }

  /* Attached plugins' buttons under a text field, e.g. Add media */
  .field-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.375rem;
    margin-top: 0.375rem;
  }
`;var J={publishTo:"Publish to",everyone:"Everyone",private:t=>t?`Private: ${t}`:"Private",makePublic:"Make public",confirm:"Everyone will be able to read this, and it can't be taken back. Private posts it links to stay private.",cancel:"Cancel",publishing:"Publishing\u2026",madePublic:"Published for everyone."};var Ae=function(t,e,r,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,i);else for(var l=t.length-1;l>=0;l--)(s=t[l])&&(o=(n<3?s(o):n>3?s(e,r,o):s(e,r))||o);return n>3&&o&&Object.defineProperty(e,r,o),o},Q=class extends k{constructor(){super(...arguments),this.value="",this.messages={}}static{this.styles=[...M]}connectedCallback(){super.connectedCallback(),this._stop=rt(()=>this.requestUpdate())}disconnectedCallback(){this._stop?.(),super.disconnectedCallback()}_choose(e){this.value=e,this.dispatchEvent(new CustomEvent("destination-change",{detail:e}))}render(){let e={...J,...this.messages},r=tt().filter(i=>!i.readonly);return r.length===0?p:a`<label class="np-field" part="container">
      <span class="np-label" part="label">${e.publishTo}</span>
      <select
        class="np-input"
        part="input"
        @change=${i=>this._choose(i.target.value)}
      >
        <option value="" ?selected=${!this.value}>${e.everyone}</option>
        ${r.map(i=>a`<option value=${i.id} ?selected=${i.id===this.value}>${i.name}</option>`)}
      </select>
    </label>`}};Ae([d()],Q.prototype,"value",void 0);Ae([d({attribute:!1})],Q.prototype,"messages",void 0);Q=Ae([x("nostr-post-destination")],Q);var L=function(t,e,r,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,i);else for(var l=t.length-1;l>=0;l--)(s=t[l])&&(o=(n<3?s(o):n>3?s(e,r,o):s(e,r))||o);return n>3&&o&&Object.defineProperty(e,r,o),o},A=class extends k{constructor(){super(...arguments),this.messages={},this._open=!1,this._busy=!1,this._error="",this._done=!1}static{this.styles=[...M,P`
      :host {
        display: inline-flex;
        align-items: center;
        gap: var(--np-space-1);
      }
    `]}async _makePublic(e){this._busy=!0,this._error="";let r=await st(e,this.relays);if(this._busy=!1,!r.success){this._error=r.error.message;return}this._done=!0,this.dispatchEvent(new CustomEvent("made-public",{detail:r.data,bubbles:!0,composed:!0}))}_renderDialog(e,r){return a`<np-dialog
      exportparts="dialog, header"
      heading=${r.makePublic}
      open
      @close=${()=>this._open=!1}
    >
      <p class="np-message" role="status">${this._done?r.madePublic:r.confirm}</p>
      ${this._error?a`<p class="np-message np-error" part="error" role="alert">${this._error}</p>`:p}
      ${this._done?p:a`<div class="np-dialog-actions">
              <button class="np-button" part="button" @click=${()=>this._open=!1}>
                ${r.cancel}
              </button>
              <button
                class="np-button np-filled"
                part="button primary"
                ?disabled=${this._busy}
                @click=${()=>{this._makePublic(e)}}
              >
                ${this._busy?r.publishing:r.makePublic}
              </button>
            </div>`}
    </np-dialog>`}render(){let{event:e}=this;if(!e||!Qe(e))return p;let r={...J,...this.messages},i=je()===e.pubkey;return a`<span class="np-badge np-info" part="badge"
        >🔒 ${r.private(ie(e.id)?.name)}</span
      >
      ${i?a`<button
              type="button"
              class="np-button np-text"
              part="button"
              @click=${()=>{this._done=!1,this._open=!0}}
            >
              ${r.makePublic}
            </button>`:p}
      ${this._open?this._renderDialog(e,r):p}`}};L([d({attribute:!1})],A.prototype,"event",void 0);L([d({type:Array})],A.prototype,"relays",void 0);L([d({attribute:!1})],A.prototype,"messages",void 0);L([u()],A.prototype,"_open",void 0);L([u()],A.prototype,"_busy",void 0);L([u()],A.prototype,"_error",void 0);L([u()],A.prototype,"_done",void 0);A=L([x("nostr-post-private")],A);var Mr=(t,e,r)=>bt(t,e).map(({field:i,value:n,tagName:o})=>{let s=y(o);return _`<${s}
      .value=${n}
      .field=${i}
      @np-value-changed=${l=>r(i.id,l.detail.value)}
    ></${s}>`}),Rr=(t,e)=>({success:t.events.length?e.published(t.events.length):e.doneWithoutPost,error:t.afterPublishErrors.length?e.afterPublishFailed(t.afterPublishErrors.map(r=>r.message)):void 0}),Ai=t=>{let e=new Date(t*1e3);return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,16)},Ci=(t,e)=>a`<label class="send-at">
    ${e.sendAt}
    <input
      class="np-input"
      part="input"
      type="datetime-local"
      .value=${t.value===void 0?"":Ai(t.value)}
      @change=${r=>{let{value:i}=r.target;t.onChange(i?Math.floor(new Date(i).getTime()/1e3):void 0)}}
    />
    <span class="np-hint">${e.sendAtHint}</span>
  </label>`,Ar=t=>{let{messages:e,composer:r}=t,i=e.submit;return t.isSubmitting?i=e.submitting:t.isResolvingManifestRef&&(i=e.loadingManifest),a`
    ${r?.autoPublish?a`<nostr-post-destination
            exportparts="container, label, input"
            .value=${pe(r)}
            @destination-change=${n=>r.space=n.detail}
          ></nostr-post-destination>`:""}
    ${t.sendAt?Ci(t.sendAt,e):""}
    <div class="composer-actions np-toolbar" part="actions">
      <button
        type="submit"
        class="np-button np-filled"
        part="button primary"
        ?disabled=${t.isSubmitting||t.isResolvingManifestRef}
      >
        ${i}
      </button>
      ${t.onSaveDraft?a`<button
              type="button"
              class="np-button"
              part="button"
              ?disabled=${t.isSubmitting}
              @click=${t.onSaveDraft}
            >
              ${e.saveDraft}
            </button>`:""}
      ${t.isSubmitting&&t.step?a`<span class="np-hint">${t.step}</span>`:""}
    </div>
    ${t.invalidFields.length>0?a`<div class="np-message np-error" part="error" role="alert">
            ${e.invalidFields} ${t.invalidFields.join(", ")}
          </div>`:""}
    ${t.error?a`<div class="np-message np-error" part="error" role="alert">${t.error}</div>`:""}
  `};var f=function(t,e,r,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,i);else for(var l=t.length-1;l>=0;l--)(s=t[l])&&(o=(n<3?s(o):n>3?s(e,r,o):s(e,r))||o);return n>3&&o&&Object.defineProperty(e,r,o),o},h=class extends z{constructor(){super(...arguments),this.autoPublish=!1,this.showReplyTarget=!1,this.hideHeader=!1,this.hideMenu=!1,this.editableReplyTarget=!1,this.hidePublishFormatSelector=!1,this.drafts=ae().drafts??!1,this.schedule=ae().schedule??!1,this.uploadLater=ae().uploadLater??!1,this._formData={},this.errors={},this.isSubmitting=!1,this.successMessage="",this._signing=!1,this._onSigning=e=>{this._signing=e.detail.pending>0},this._expandedFields=new Set,this.isResolvingManifestRef=!1,this.selectedPublishFormatId="",this._formatPicked=!1}static{this.styles=[Y,Dr]}get formData(){return this._formData}restart(e=this.prefill){this._formData={},this.prefill={...e}}get _m(){return{...X,...this.messages}}get _manifest(){return this.manifest||K}updated(e){super.updated(e);let r=e.has("manifest");e.has("prefill")&&this.draftId&&(this._formData={}),(r||e.has("prefill"))&&(this.initDefaults({resetUnknownFields:r}),r&&this._resetForManifest(this._manifest),this.ensureManifestPlugins()),e.has("manifestRef")&&this._resolveManifestRef()}connectedCallback(){super.connectedCallback(),window.addEventListener(re,this._onSigning),this.ensureManifestPlugins()}disconnectedCallback(){window.removeEventListener(re,this._onSigning),super.disconnectedCallback()}_resetForManifest(e){let{defaultFormatId:r,hidePublishFormatSelector:i}=this;this.selectedPublishFormatId=kr(e,r,i),this._formatPicked=!1,this.errors={},this.successMessage="",this._expandedFields=new Set,this.dispatchFormChange()}async _resolveManifestRef(){if(this.manifest)return!0;if(!this.manifestRef)return!1;this.isResolvingManifestRef=!0;try{let e=await _e(this.manifestRef,this.relays);return e?(this.manifest=e.manifest,this.initDefaults({resetUnknownFields:!0}),this._resetForManifest(e.manifest),this.ensureManifestPlugins(),!0):!1}catch{return!1}finally{this.isResolvingManifestRef=!1}}async ensureManifestPlugins(){await I(this._manifest),this.requestUpdate()}initDefaults({resetUnknownFields:e=!1}={}){this._formData=dt({manifest:this._manifest,prefill:this.prefill,currentFormData:this._formData,resetUnknownFields:e})}dispatchFormChange(){this.dispatchEvent(new CustomEvent("nostr-post-form-change",{detail:{formData:this._formData},bubbles:!0,composed:!0}))}handleFieldChange(e,r){let{[e]:i,...n}=this._formData;if(this._formData=r===void 0?n:{...n,[e]:r},this.errors[e]){let{[e]:s,...l}=this.errors;this.errors=l}let o=this._formatPicked?void 0:St(this._manifest,this._formData);o&&(this.selectedPublishFormatId=o),this.dispatchFormChange()}showError(e){this._submitError=e,super.showError(e)}applyValidationError(e){e&&(e.type==="manifest"?this.showError(e.message):(this.errors=e.errors,this.updateComplete.then(()=>this.shadowRoot?.querySelector(".field-error")?.scrollIntoView({block:"center"}))))}async _submitContext(){if(!this.manifest&&this.manifestRef&&!await this._resolveManifestRef())throw new Error("Failed to resolve manifestRef. Unable to submit post.");let e=await oe(this.pubkey,this.autoPublish);if(!e)throw new Error(this._m.signInToPublish);return{manifest:this._manifest,pubkey:e}}async _busy(e,r){if(!this.isSubmitting){this.successMessage="",this._submitError=void 0,this.isSubmitting=!0,this._submitStep=e;try{await r()}catch(i){this.showError(i instanceof Error?i.message:this._m.unknownError)}finally{this.isSubmitting=!1,this._submitStep=void 0}}}handleSubmit(e){return e.preventDefault(),this._busy(this._m.stepSigner,async()=>{this.errors={};let{manifest:r,pubkey:i}=await this._submitContext();this._submitStep=void 0,await _t(this._m,l=>this._submitStep=l);let n=this._coordinate(r,this._formData,i);if("validationError"in n)return this.applyValidationError(n.validationError);if(Je(this._formData).length)return this.showError(this._m.filesElsewhere);let{bundle:o,addressableDTag:s}=n;this.autoPublish?await this._publishOrQueue(r,i):(this.dispatchCustomEvent("nostr-post-submit",{bundle:o,dTag:s,formData:{...this._formData},manifest:r}),this.successMessage=this._m.created),this._formData={},this.draftId&&lr(this.draftId),this.draftId=this._sendAt=void 0})}async _publishOrQueue(e,r){let{published:i,queued:n}=await or(this,this._formData,r,()=>this._publish(e,r),{sendAt:this._sendAt,signLater:{manifest:e,options:this._coordinateOptions,relays:this.relays}});n?this.dispatchCustomEvent("nostr-post-queued",n):this.dispatchCustomEvent("nostr-post-published",i.events);let o=Rr(i,this._m);this.successMessage=n?pr(n,this._m):o.success,o.error&&this.showError(o.error)}_saveDraft(){let e=this.manifest??this.manifestRef??K,{pubkey:r,autoPublish:i,dTag:n,draftId:o,_formData:s}=this;return this._busy(this._m.savingDraft,async()=>{let l=await sr({pubkey:r,autoPublish:i,manifest:e,formData:s,dTag:n,draftId:o});if(!l)return this.showError(this._m.signInToPublish);this.draftId=l.id,this.successMessage=this._m.draftSaved,this.dispatchCustomEvent("nostr-post-draft-saved",l)})}get _coordinateOptions(){let{selectedPublishFormatId:e,manifestRef:r,dTag:i,extraTags:n}=this;return{selectedFormatId:e,manifestRef:r,dTag:i,extraTags:n,...this._replyTarget}}_coordinate(e,r,i){return yt(e,r,{pubkey:i,...this._coordinateOptions})}_publish(e,r){return $t({manifest:e,formData:this._formData,pubkey:r,relays:this.relays,coordinate:i=>this._coordinate(e,i,r),messages:this._m,onStep:i=>{this._submitStep=i},isSigning:()=>this._signing})}get _replyTarget(){let{replyToEventId:e,replyToPubkey:r,rootEventId:i,rootPubkey:n,rootAddress:o}=this;return{replyToEventId:e,replyToPubkey:r,rootEventId:i,rootPubkey:n,rootAddress:o}}render(){let e=this._manifest,r=Z(e),i={formData:this._formData,errors:this.errors,expandedFields:this._expandedFields,manifest:e,activeKinds:Ue(e,{selectedFormatId:this.selectedPublishFormatId||void 0}),pubkey:this.pubkey,uploadLater:this.uploadLater,completionMessages:this._m,getFormData:()=>this._formData,isReadonly:o=>pt(o,this.readonlyFields),onFieldChange:(o,s)=>this.handleFieldChange(o,s),onToggleExpanded:o=>{let s=new Set(this._expandedFields);this._expandedFields.has(o)?s.delete(o):s.add(o),this._expandedFields=s}},n=this.showReplyTarget||this.editableReplyTarget;return a`
      <div class="composer np-card np-outlined" part="container">
        ${this.hideHeader?"":Tr(e.metadata,this)}
        ${this.successMessage?a`<div class="np-message np-success" role="status">${this.successMessage}</div>`:""}
        ${Er(e,this.errors,this.excludeFields,this.prefill)}
        <form novalidate @submit=${this.handleSubmit}>
          ${Pr(r,this.selectedPublishFormatId,this.hidePublishFormatSelector,o=>{this.selectedPublishFormatId=o,this._formatPicked=!0})}
          ${n?Fr({target:this._replyTarget,readonly:!this.editableReplyTarget,onUpdate:(o,s)=>this[o]=et(s)}):""}
          ${Sr(e,i,this.excludeFields,this.prefill)}
          ${this.autoPublish?Mr(e,this._formData,(o,s)=>this.handleFieldChange(o,s)):""}
          ${Ar({isSubmitting:this.isSubmitting,isResolvingManifestRef:this.isResolvingManifestRef,step:this._signing?this._m.stepSigning:this._submitStep,error:this._submitError,invalidFields:wt(e,this.errors),messages:this._m,onSaveDraft:this.drafts?()=>{this._saveDraft()}:void 0,composer:this,sendAt:this.schedule?{value:this._sendAt,onChange:o=>this._sendAt=o}:void 0})}
        </form>
      </div>
    `}};f([d({type:Object})],h.prototype,"manifest",void 0);f([d({attribute:!1})],h.prototype,"messages",void 0);f([d({type:String})],h.prototype,"pubkey",void 0);f([d({type:String,attribute:"manifest-ref"})],h.prototype,"manifestRef",void 0);f([d({type:String,attribute:"d-tag"})],h.prototype,"dTag",void 0);f([d({type:Boolean,attribute:"auto-publish"})],h.prototype,"autoPublish",void 0);f([d({type:Array})],h.prototype,"relays",void 0);f([d({type:Array,attribute:"exclude-fields"})],h.prototype,"excludeFields",void 0);f([d({type:Array,attribute:"readonly-fields"})],h.prototype,"readonlyFields",void 0);f([d({type:Object})],h.prototype,"prefill",void 0);f([d({type:String,attribute:"reply-to-event-id"})],h.prototype,"replyToEventId",void 0);f([d({type:String,attribute:"reply-to-pubkey"})],h.prototype,"replyToPubkey",void 0);f([d({type:String,attribute:"root-event-id"})],h.prototype,"rootEventId",void 0);f([d({type:String,attribute:"root-pubkey"})],h.prototype,"rootPubkey",void 0);f([d({type:String,attribute:"root-address"})],h.prototype,"rootAddress",void 0);f([d({type:Boolean,attribute:"show-reply-target"})],h.prototype,"showReplyTarget",void 0);f([d({type:Boolean,attribute:"hide-header"})],h.prototype,"hideHeader",void 0);f([d({type:Boolean,attribute:"hide-menu"})],h.prototype,"hideMenu",void 0);f([d({type:Boolean,attribute:"editable-reply-target"})],h.prototype,"editableReplyTarget",void 0);f([d({type:Boolean,attribute:"hide-publish-format-selector"})],h.prototype,"hidePublishFormatSelector",void 0);f([d({type:String,attribute:"default-format-id"})],h.prototype,"defaultFormatId",void 0);f([d({type:String,attribute:"extra-tags"})],h.prototype,"extraTags",void 0);f([d({type:Boolean})],h.prototype,"drafts",void 0);f([d({type:String,attribute:"draft-id"})],h.prototype,"draftId",void 0);f([d({type:Boolean})],h.prototype,"schedule",void 0);f([d({type:Boolean,attribute:"upload-later"})],h.prototype,"uploadLater",void 0);f([d()],h.prototype,"space",void 0);f([u()],h.prototype,"_sendAt",void 0);f([u()],h.prototype,"_formData",void 0);f([u()],h.prototype,"errors",void 0);f([u()],h.prototype,"isSubmitting",void 0);f([u()],h.prototype,"successMessage",void 0);f([u()],h.prototype,"_submitStep",void 0);f([u()],h.prototype,"_signing",void 0);f([u()],h.prototype,"_submitError",void 0);f([u()],h.prototype,"_expandedFields",void 0);f([u()],h.prototype,"isResolvingManifestRef",void 0);f([u()],h.prototype,"selectedPublishFormatId",void 0);h=f([x("nostr-post-composer")],h);var ue={edit:"Edit",close:"Close",save:"Publish the changes",saving:"Publishing...",suggestHint:"You didn't publish this, so your changes go out as a comment: applied where you're one of its editors, shown as a suggestion otherwise.",suggestSubmit:"Suggest the changes",suggestSubmitting:"Sending..."};function Cr(t,e,r,i,n=ue){return e?a`
    <button type="button" class="view-edit-button np-button np-small" part="button" @click=${()=>i(t)}>
      ${r?n.close:n.edit}
    </button>
  `:p}function Nr(t,e){if(!e.showInlineComposer)return p;let{effectiveManifest:r,editPubkey:i,onComposerClose:n,messages:o}=e;if(i===void 0)return p;let s=t.tags.find(m=>m[0]==="d")?.[1],l=r?Dt(t,r):void 0,c=r?.publishFormats?.find(m=>m.kinds.includes(t.kind));if(Ze(t.kind)&&i===t.pubkey)return a`
      <div class="view-inline-composer">
        <nostr-post-composer
          .manifest=${r}
          .dTag=${s}
          .space=${ot(t)}
          .prefill=${l}
          .defaultFormatId=${c?.id}
          .messages=${{submit:o.save,submitting:o.saving}}
          auto-publish
          @nostr-post-published=${()=>n()}
        ></nostr-post-composer>
      </div>
    `;let g=i===t.pubkey;return a`
    <div class="view-inline-composer">
      ${g?p:a`<p class="view-edit-hint np-hint">${o.suggestHint}</p>`}
      <nostr-post-composer
        .manifest=${r}
        .prefill=${l}
        .pubkey=${i||void 0}
        .defaultFormatId=${c?.id}
        .messages=${g?{submit:o.save,submitting:o.saving}:{submit:o.suggestSubmit,submitting:o.suggestSubmitting}}
        @nostr-post-submit=${m=>{Ni(m,t,l??{},e)}}
      ></nostr-post-composer>
    </div>
  `}async function Ni(t,e,r,i){let n=i.effectiveManifest;if(!n)return;let{bundle:o}=t.detail,s=o.metadata?.sourceForm??{},l=await Mt({event:e,manifest:n,values:s,original:r});l.success?i.onComposerClose():i.onError(l.error.message)}var ol=["activitypub","atproto","rss","web"],sl=(t,e="web")=>["proxy",t,e],Lr=t=>{let e=t.find(r=>r[0]==="proxy"&&r[1]);return e?.[1]?{id:e[1],protocol:e[2]??"web"}:void 0},me=t=>/^https?:\/\//i.test(t),Li=t=>{let e=/^at:\/\/([^/]+)\/app\.bsky\.feed\.post\/([^/?#]+)/.exec(t);return e?`https://bsky.app/profile/${e[1]}/post/${e[2]}`:void 0},Oi=t=>{let e=t.indexOf("#");if(e<0)return me(t)?t:void 0;let r=decodeURIComponent(t.slice(e+1));if(me(r))return r;let i=t.slice(0,e);return me(i)?i:void 0},Or=t=>t.protocol==="atproto"?Li(t.id):t.protocol==="rss"?Oi(t.id):me(t.id)?t.id:void 0,Ir=t=>/^[a-z][a-z0-9+.-]*:\/\/(?:[^/?#@]*@)?([^/?#:]+)/i.exec(t)?.[1]?.replace(/^www\./i,"")??t;var Ur={suggestions:t=>t===1?"1 suggested change":`${t} suggested changes`,showWith:"Show with this change",showWithout:"Show without it"},Ii=t=>t.content.split(`
`).flatMap(e=>{let r=Et(e);return r?[r]:[]}),jr=(t,{accepted:e,onToggle:r,messages:i})=>t.length===0?p:a`
    <details class="view-updates view-suggestions">
      <summary class="view-updates-summary">${i.suggestions(t.length)}</summary>
      <ul class="view-updates-list">
        ${t.map(n=>{let o=n.id,s=o!==void 0&&e.has(o);return a`<li>
            <span class="view-suggestion-author" title=${n.pubkey}
              >${B(n.pubkey)}</span
            >:
            ${Ii(n).map(l=>a`<span class="view-suggestion-line"><strong>${l.fieldId}</strong>: ${l.rawValue}</span>`)}
            ${o?a`<button
                    type="button"
                    class="view-suggestion-toggle np-chip"
                    part="chip"
                    aria-pressed=${s?"true":"false"}
                    @click=${()=>r(o)}
                  >
                    ${s?i.showWithout:i.showWith}
                  </button>`:p}
          </li>`})}
      </ul>
    </details>
  `;var Ui=/(https?:\/\/[^\s<>"']+)|(nostr:((?:npub|nprofile|note|nevent|naddr)1[023456789acdefghjklmnpqrstuvwxyz]+))|(?<![\w&/#])#([\w\u0080-￿][\w\u0080-￿-]*)/giu,ji=/[.,;:!?)\]}'"]+$/,Bi=/\.(png|jpe?g|gif|webp|svg|avif)(\?|#|$)/i,zi=/\.(mp4|webm|mov|m4v|mkv)(\?|#|$)/i,Vi=t=>{let e=new Map;for(let r of t){if(r[0]!=="imeta")continue;let i=r.slice(1),n=i.find(s=>s.startsWith("url "))?.slice(4),o=i.find(s=>s.startsWith("m "))?.slice(2)??"";n&&(o.startsWith("video/")?e.set(n,"video"):(o.startsWith("image/")||!o)&&e.set(n,"image"))}return e},Gi=(t,e)=>{let r=e.get(t);if(r)return r;let i=t.split("#")[0]??t;if(Bi.test(i))return"image";if(zi.test(i))return"video"},Br=(t,e)=>{if(!e)return;let r=t[t.length-1];r?.type==="text"?t[t.length-1]={type:"text",text:r.text+e}:t.push({type:"text",text:e})},Ce=(t,e=[])=>{let r=Vi(e),i=[],n=0;for(let o of t.matchAll(Ui)){let s=o.index??0,[l,c,g,m,w]=o;if(Br(i,t.slice(n,s)),n=s+l.length,c){let S=c.replace(ji,"");n=s+S.length,i.push({type:"url",url:S,media:Gi(S,r)})}else if(g&&m){let S=m.toLowerCase();i.push({type:"nostr",uri:g,id:S,...mt(S)})}else w&&i.push({type:"hashtag",tag:w})}return Br(i,t.slice(n)),i},zr=t=>[...new Set(t.flatMap(e=>e.type==="nostr"&&e.pubkey?[e.pubkey]:[]))],Vr=t=>[...new Set(t.flatMap(e=>e.type==="nostr"?e.relays??[]:[]))],Gr=(t,e)=>{let r=e.toLowerCase();return t.some(i=>i.type==="url"&&i.url===e||i.type==="hashtag"&&i.tag.toLowerCase()===r||i.type==="nostr"&&(i.id===r||i.pubkey===r))};var qi=t=>{let e=t.tags.find(r=>r[0]==="d")?.[1];return t.kind>=3e4&&t.kind<4e4&&e!==void 0?`${t.kind}:${t.pubkey}:${e}`:t.id};function qr(t,e){let r=qi(t);return!e||!r?p:Gt(e).map(i=>{let n=y(i.tagName);return _`<${n} class="view-action" .target=${r} .manifest=${e}></${n}>`})}var Ne="https://njump.me/",Hi=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),Ki=t=>t.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>").replace(/`([^`]+)`/g,'<code class="note-code">$1</code>').replace(/^### (.*?)$/gm,'<h4 class="note-heading">$1</h4>').replace(/^## (.*?)$/gm,'<h3 class="note-heading">$1</h3>').replace(/^# (.*?)$/gm,'<h2 class="note-heading">$1</h2>').replace(/\n/g,"<br>"),Wi=t=>t.replace(/^https?:\/\/(www\.)?/i,"").replace(/\/$/,""),Yi=t=>t.length>20?`${t.slice(0,12)}\u2026${t.slice(-6)}`:t,Xi=(t,e)=>{let r=t.pubkey?e?.get(t.pubkey):void 0,i=r?.display_name||r?.name;return i?`@${i}`:Yi(t.id)},Ji=async(t,e)=>{let r=t.target,i=r.dataset.original??r.getAttribute("src")??"";if(!e||!Be(i))return;r.dataset.original=i;let n=Number(r.dataset.tried??0),o=await Ve(e).catch(()=>[]),s=ze(i,o)[n];s&&(r.dataset.tried=String(n+1),r.src=s)},Qi=(t,e)=>{switch(t.type){case"text":return a`${Kt(Ki(Hi(t.text)))}`;case"url":return t.media==="image"?a`<a class="note-media" href=${t.url} target="_blank" rel="noopener noreferrer"
          ><img
            src=${t.url}
            alt=""
            loading="lazy"
            referrerpolicy="no-referrer"
            @error=${r=>{Ji(r,e.author)}}
        /></a>`:t.media==="video"?a`<video class="note-media" src=${t.url} controls preload="metadata"></video>`:Zi(t.url);case"hashtag":return a`<span class="note-hashtag">#${t.tag}</span>`;case"nostr":{let r=t.id.startsWith("naddr1")?ut(t.id):void 0,i=r?qt(Number(r.split(":")[0])):void 0;if(r&&i){let n=y(i.tagName);return _`<${n} class="note-embed" .address=${r}></${n}>`}return a`<a
        class="note-link"
        href=${`${e.nostrLinkBase??Ne}${t.id}`}
        target="_blank"
        rel="noopener noreferrer"
        title=${t.id}
        >${Xi(t,e.profiles)}</a
      >`}}},Zi=t=>{let e=Ht(t);if(e){let r=y(e.tagName);return _`<${r} class="note-embed" .url=${t}></${r}>`}return a`<a class="note-link" href=${t} target="_blank" rel="noopener noreferrer"
    >${Wi(t)}</a
  >`},Hr=(t,e={})=>a`<div class="note-text">${t.map(r=>Qi(r,e))}</div>`;var en=(t,e)=>{let r=e.split("."),i=t;for(let n of r){if(i==null||typeof i!="object")return;i=i[n]}return i},tn=(t,e)=>t.type==="enum"&&typeof e=="string"?O(t,e):String(e),rn=t=>t.uiPlugin==="markdown",Le=(t,e,r,i)=>{let n=a`<span class="linked-field-label" title=${C(te(t))}
    >${D(t)}:</span
  >`;if(!i?.viewTagName)return{card:!1,template:a`<div class="linked-field">${n} <span>${tn(t,e)}</span></div>`};let o=y(i.viewTagName),s=r.cards&&!rn(t),l=_`<${o}
    .value=${e}
    .field=${t}
    .author=${r.author}
    .address=${r.address}
    ?grid-items=${s}
  ></${o}>`;return s?{card:!0,template:l}:r.cards?{card:!1,template:a`<div class="linked-text">${l}</div>`}:{card:!1,template:a`<div class="linked-field">${n} ${l}</div>`}},nn=(t,e,r)=>{let i=t[1],n=e.uiPlugin?$.get(e.uiPlugin):void 0,o=i;return n?.deserializeValue?o=n.deserializeValue(i,e):e.type==="number"&&(o=Number(i)),Le(e,o,r,n)},on=t=>{let e=new Map;for(let r of t)for(let i of q(r)){if(i.target!=="tag"||!i.tagName)continue;let n=e.get(i.tagName)??[];n.push(r),e.set(i.tagName,n)}return e},sn=(t,e)=>{let r=new Map;for(let i of t){if(!i[1]||!e.has(i[0]))continue;let n=r.get(i[0])??[];n.push(i),r.set(i[0],n)}return r},an=(t,e,r,i)=>{let n=t?.resolveFromTags?.(i,e);if(n!==void 0)return n;if(e.uiPlugin==="geo"&&r.length>1)return r.map(o=>o[1]).reduce((o,s)=>o.length>=s.length?o:s);if(r.length>1||e.uiPlugin==="hashtag"||e.uiPlugin==="media")return r.map(o=>o[1])},ln=(t,e,r)=>{let i=on(e),n=sn(t,i),o=[];for(let[s,l]of n){let c=i.get(s)??[];for(let g of c){if(g.visibility?.view==="hidden")continue;let m=g.uiPlugin?$.get(g.uiPlugin):void 0,w=an(m,g,l,t);if(w!==void 0){o.push(Le(g,w,r,m));continue}o.push(nn(l[0],g,r))}}return o},pn=(t,e,r)=>{let i=[];for(let n of t){if(n.visibility?.view==="hidden")continue;let o=!Array.isArray(n.mapTo)&&n.mapTo.path?en(e,n.mapTo.path):e[n.id];if(o==null)continue;let s=n.uiPlugin?$.get(n.uiPlugin):void 0;i.push(Le(n,o,r,s))}return i},dn=t=>{if(t.kind<3e4||t.kind>=4e4||!t.pubkey)return;let e=t.tags.find(r=>r[0]==="d")?.[1]??"";return`${t.kind}:${t.pubkey}:${e}`},Kr=(t,e)=>{let r=[],i=H(e,t.kind,[t.kind]);if(i.length===0)return[];let n={author:t.pubkey||void 0,address:dn(t),cards:e.viewLayout==="cards"},o=i.filter(m=>m.mapTo.target==="content");if(o.length>0&&he(t.kind)&&t.content)try{let m=JSON.parse(t.content);r.push(...pn(o,m,n))}catch{}let l=i.filter(m=>m.mapTo.target==="tag"&&m.mapTo.tagName);l.length>0&&r.push(...ln(t.tags,l,n));let c=r.filter(m=>!m.card).map(m=>m.template),g=r.filter(m=>m.card).map(m=>m.template);return g.length>0?[...c,a`<div class="view-cards">${g}</div>`]:c},Wr=(t,e)=>{if(t.length===0||!e)return"";let r=[];for(let i of t)r.push(...Kr(i,e));return r.length===0?"":a` <div class="linked-data">${r}</div> `},Yr=(t,e)=>{if(!e)return"";let r=Kr(t,e);return r.length===0?"":a`${r}`},Xr=(t,e)=>!e||!he(t.kind)?!1:H(e,t.kind,[t.kind]).some(r=>r.mapTo.target==="content");var Oe={allData:t=>`All data (${t} tag${t===1?"":"s"})`,kind:"Kind",author:"Author",eventId:"Event ID",created:"Created",tags:"Tags",content:"Content",shownWithManifest:(t,e)=>`Shown with "${t}" by ${e}`};function Jr(t,e){return a`
    <details class="view-raw">
      <summary>${e.allData(t.tags.length)}</summary>
      <dl>
        <dt>${e.kind}</dt><dd>${t.kind}</dd>
        <dt>${e.author}</dt><dd><code>${t.pubkey}</code></dd>
        ${t.id?a`<dt>${e.eventId}</dt><dd><code>${t.id}</code></dd>`:""}
        <dt>${e.created}</dt><dd>${new Date(t.created_at*1e3).toLocaleString()}</dd>
      </dl>
      <h4>${e.tags}</h4>
      <div class="view-tags">
        ${t.tags.map(r=>a`<span class="tag np-chip" part="chip"><span class="tag-name">${r[0]}:</span> ${r.slice(1).join(", ")}</span>`)}
      </div>
      ${t.content?a`<h4>${e.content}</h4><pre>${t.content}</pre>`:""}
    </details>
  `}var Qr=(t,e)=>t?a`<div class="view-manifest-note">
        ${e.shownWithManifest(t.manifest.id,B(t.pubkey??""))}
      </div>`:p;var cn=t=>$.get(t.uiPlugin)?.viewTagName,un=(t,e)=>{let r=t.target;if(!r.open||r.querySelector("nostr-wiki-view"))return;let i=document.createElement("nostr-wiki-view");i.entityId=e,r.appendChild(i)},mn=(t,e)=>{let r=cn(t);if(r){let i=y(r);return[_`<div class="post-role">
        <div class="post-role-label">${D(t)}</div>
        <${i} .value=${e} .field=${t} .hideLabel=${!0}></${i}>
      </div>`]}return[e].flat().flatMap(i=>{if(i.dTag){let n=i.dTag;return[a`<details class="post-role" @toggle=${o=>un(o,n)}>
          <summary>${D(t)}: ${n}</summary>
        </details>`]}return i.displayName?[a`<div class="post-role">${D(t)}: ${i.displayName}</div>`]:[]})};function Zr(t,e){if(!e)return{text:t.content,rows:p,tags:t.tags,fields:[]};let{text:r,values:i,tags:n}=ht(t,e.fields),o=e.fields.flatMap(s=>s.id in i?mn(s,i[s.id]):[]);return{text:r,rows:o.length>0?a`${o}`:p,tags:n,fields:Object.keys(i)}}var ei={importedFrom:t=>`Imported from ${t}`},ti=(t,e)=>{let r=Lr(t);if(!r)return p;let i=Or(r),n=i?Ir(i):r.protocol;return a`<div class="view-source np-hint" part="source">
    ${i?a`<a href=${i} target="_blank" rel="noopener noreferrer">${e.importedFrom(n)}</a>`:e.importedFrom(n)}
  </div>`};var ri=P`

  /* Wraps on narrow screens: the event actions (RSVP, Add to calendar, …) go to the next row */
  .view-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--np-space-2) var(--np-space-3);
    margin-bottom: var(--np-space-2);
    font-size: var(--np-text-sm);
  }

  .view-action {
    max-width: 100%;
  }

  .view-avatar {
    width: 2em;
    height: 2em;
  }

  .view-author {
    font-weight: 600;
    color: var(--np-color-on-surface);
    max-width: 220px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .view-pubkey {
    font-family: var(--np-font-family-mono);
    color: var(--np-color-on-surface-variant);
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .view-timestamp {
    color: var(--np-color-on-surface-variant);
    margin-left: auto;
    white-space: nowrap;
  }

  .view-content {
    white-space: normal;
    word-break: break-word;
    line-height: 1.6;
    color: var(--np-color-on-surface);
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .view-content > * {
    margin: 0;
  }

  .view-content np-hashtag-view,
  .view-content np-media-view,
  .linked-field np-hashtag-view,
  .linked-field np-media-view {
    align-self: start;
  }

  .view-source {
    margin-top: var(--np-space-2);
    font-size: var(--np-text-sm);
  }
  .view-source a {
    color: inherit;
  }
  .view-manifest-note {
    margin-top: 0.5rem;
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }

  .note-link,
  .note-hashtag {
    color: var(--np-color-primary);
    text-decoration: none;
    word-break: break-all;
  }

  .note-link:hover {
    text-decoration: underline;
  }

  /* An event or a link shown by its view (a calendar event, a YouTube player) */
  .note-embed {
    display: block;
    margin: 0.5rem 0;
    white-space: normal;
  }

  .note-media {
    display: block;
    width: fit-content;
    max-width: 100%;
    margin: 0.5rem 0;
  }

  .note-media img,
  video.note-media {
    display: block;
    max-width: 100%;
    max-height: 28rem;
    border-radius: var(--np-radius-sm);
  }

  .note-code {
    background: var(--np-color-surface-container);
    padding: 2px 4px;
    border-radius: var(--np-radius-xs);
    font-family: var(--np-font-family-mono);
  }

  .note-heading {
    margin: 1rem 0 0.5rem 0;
    font-size: var(--np-text-xl);
  }

  .view-tags {
    margin-top: 0.5rem;
    padding-top: 0.5rem;
    border-top: 1px solid var(--np-color-outline-variant);
  }

  .tag {
    margin: var(--np-space-1) var(--np-space-1) var(--np-space-1) 0;
  }

  .tag-name {
    font-weight: 600;
    margin-right: 0.25rem;
  }

  .view-id {
    margin-top: 0.35rem;
    font-size: var(--np-text-xs);
    font-family: var(--np-font-family-mono);
    color: var(--np-color-on-surface-variant);
    word-break: break-all;
  }

  .linked-data {
    margin-top: 0.5rem;
    padding-top: 0.5rem;
    border-top: 1px solid var(--np-color-outline-variant);
  }

  .linked-data-label {
    font-size: var(--np-text-xs);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--np-color-on-surface-variant);
    margin-bottom: 0.5rem;
  }

  /* viewLayout: 'cards': plugin fields as one grid of cards; text fields above without labels */
  .view-cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
    gap: var(--np-space-4);
    align-items: start;
    margin: var(--np-space-3) 0;
  }

  .linked-text {
    margin-bottom: var(--np-space-3);
  }

  .linked-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.25rem;
    font-size: var(--np-text-md);
  }

  .linked-field-label[title] {
    cursor: help;
    text-decoration: underline dotted;
  }

  .linked-field-label {
    font-weight: 500;
    color: var(--np-color-on-surface-variant);
    min-width: 100px;
  }

  .view-edit-button {
    margin-top: var(--np-space-2);
  }

  .view-updates {
    margin-top: 0.5rem;
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }

  .view-updates-summary {
    cursor: pointer;
    user-select: none;
    color: var(--np-color-on-surface-variant);
  }

  .view-updates-list {
    margin: 0.25rem 0 0 1rem;
    padding: 0;
    list-style: disc;
  }

  .view-updates-list li {
    margin-bottom: 0.125rem;
  }

  .view-suggestion-author {
    font-family: var(--np-font-family-mono);
  }
  .view-suggestion-line {
    margin-right: 0.5rem;
  }
  .view-suggestion-toggle {
    margin-left: var(--np-space-1);
  }

  .view-inline-composer {
    margin-top: 1rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--np-color-outline-variant);
  }
  .view-edit-hint {
    margin: 0 0 0.5rem;
    font-size: var(--np-text-md);
    color: var(--np-color-on-surface-variant);
  }

  details.view-raw {
    margin-top: 0.75rem;
    font-size: var(--np-text-sm);
  }
  details.view-raw summary {
    cursor: pointer;
    color: var(--np-color-on-surface-variant);
    font-weight: 500;
  }
  details.view-raw dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.15rem 0.75rem;
    margin: 0.5rem 0;
    word-break: break-all;
  }
  details.view-raw dd { margin: 0; }
  details.view-raw h4 { margin: 0.6rem 0 0.25rem; font-size: var(--np-text-sm); }
  details.view-raw pre {
    margin: 0;
    padding: 0.5rem;
    max-height: 16rem;
    overflow: auto;
    white-space: pre-wrap;
    border-radius: var(--np-radius-sm);
    background: var(--np-color-surface-container-low);
  }

  /* A referenced entity in a role (e.g. "Tasted at"), its wiki page opens on demand */
  .post-role {
    margin-top: 0.5rem;
    font-size: var(--np-text-md);
  }
  .post-role-label {
    color: var(--np-color-on-surface-variant);
    margin-bottom: 0.25rem;
  }
  .post-role summary {
    cursor: pointer;
    color: var(--np-color-on-surface-variant);
  }

  /* Tag fields with a built-in input: a title tag as heading, others as label: value */
  .tag-title {
    font-size: var(--np-text-lg);
    font-weight: 600;
    margin: 0.25rem 0;
  }
  .tag-row {
    font-size: var(--np-text-md);
    margin: 0.25rem 0;
  }
  .tag-label {
    color: var(--np-color-on-surface-variant);
  }

`;var hn=t=>new Set(t.fields.filter(e=>q(e).some(r=>r.tagName==="proxy")).map(e=>e.id)),fn=(t,e)=>{let r=new Map;if(!t)return r;let i=hn(t);for(let n of H(t,e,[e]))if(!(Array.isArray(n.mapTo)||i.has(n.id))&&n.mapTo.target==="tag"&&n.mapTo.tagName){let o=r.get(n.mapTo.tagName)??[];o.push(n),r.set(n.mapTo.tagName,o)}return r},gn=(t,e,r)=>{let i=new Map;for(let[n,o]of t)!n||!o||!e.has(n)||Gr(r,o)||i.set(n,[...i.get(n)??[],o]);return i},vn=(t,e,r)=>t.deserializeValue?t.deserializeValue(r,e):e.type==="number"?Number(r):r,bn=(t,e,r,i)=>{let n=t.resolveFromTags?.(i,e);return n!==void 0?n:e.uiPlugin==="geo"?r.reduce((o,s)=>o.length>=s.length?o:s):r.length>1||e.uiPlugin==="hashtag"||e.uiPlugin==="media"?r:vn(t,e,r[0]??"")},yn=new Set(["text","textarea","number","select"]),_n=(t,e,r)=>{if(e==="title")return a`<div class="tag-title">${r.map(n=>O(t,n)).join(", ")}</div>`;let i=r.map((n,o)=>{let s=o>0?", ":"";return/^https?:\/\/\S+$/.test(n)?a`${s}<a href=${n} target="_blank" rel="noopener noreferrer">${n}</a>`:a`${s}${O(t,n)}`});return a`<div class="tag-row"><span class="tag-label">${D(t)}:</span> ${i}</div>`},$n=(t,e,r,i,n)=>{let o=$.get(t.uiPlugin);if(!o){let c=t.metadata?.multiple===!0?r:r.slice(0,1);return yn.has(t.uiPlugin)?_n(t,e,c):void 0}if(!o.viewTagName)return;let s=bn(o,t,r,i),l=y(o.viewTagName);return _`<${l} .value=${s} .field=${t} .author=${n}></${l}>`},wn=({kind:t,manifest:e,tags:r,tokens:i,excludeFields:n,author:o})=>{let s=fn(e,t),l=[],c=[];for(let[g,m]of gn(r,s,i))for(let w of s.get(g)??[]){if(w.visibility?.view==="hidden"||n?.includes(w.id))continue;let S=$n(w,g,m,r,o);S&&(g==="title"?c.push(S):l.push({fieldId:w.id,template:S}))}return{titles:c,entries:l}},xn=(t,e)=>t?.fields.find(r=>q(r).some(i=>i.kind===e&&i.target==="content")),Sn=(t,e,r)=>{let i=t?$.get(t.uiPlugin)?.viewTagName:void 0;if(t&&i&&e){let n=y(i);return _`<${n} .value=${e} .field=${t}></${n}>`}return r&&r!==p?a`${r}`:void 0},ii=({kind:t,manifest:e,tags:r,tokens:i,excludeFields:n,author:o,content:s,text:l})=>{let{titles:c,entries:g}=wn({kind:t,manifest:e,tags:r,tokens:i,excludeFields:n,author:o}),m=xn(e,t),w=Sn(m,l,s);w&&g.push({fieldId:m?.id??"",template:w});let S=e?We(e):[],j=G=>S.indexOf(G),oi=[...g].sort((G,si)=>j(G.fieldId)-j(si.fieldId));return[...c,...oi.map(G=>G.template)]};var ni=(t,e)=>{let r=Ft(t,e);return r.length===0?p:a`
    <details class="view-updates">
      <summary class="view-updates-summary">
        ${r.length} applied update${r.length>1?"s":""}
      </summary>
      <ul class="view-updates-list">
        ${r.map(i=>a`<li><strong>${i.fieldId}</strong>: ${i.rawValue}</li>`)}
      </ul>
    </details>
  `};var b=function(t,e,r,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,i);else for(var l=t.length-1;l>=0;l--)(s=t[l])&&(o=(n<3?s(o):n>3?s(e,r,o):s(e,r))||o);return n>3&&o&&Object.defineProperty(e,r,o),o},v=class extends z{static{this.styles=[Y,ri]}_toggleSuggestion(e){let r=new Set(this._accepted);r.delete(e)||r.add(e),this._accepted=r}constructor(){super(),this._showInlineComposer=!1,this._accepted=new Set,this.nostrLinkBase=Ne,this._mentionProfiles=new Map,this.showTags=!1,this.showKind=!1}get effectiveManifest(){return this.manifest??this._resolvedManifest??K}get allLinkedEvents(){return this.linkedEvents??this._fetchedLinkedEvents??[]}updated(e){super.updated(e),(e.has("event")||e.has("manifest"))&&this.event&&(this.manifest||this._tryFetchManifest(),this._ensureManifestPlugins(),this.linkedEvents||this._tryFetchLinkedEvents(),this._tryFetchAuthorProfile(),this._fetchMentionProfiles())}connectedCallback(){super.connectedCallback(),this._ensureManifestPlugins()}async _ensureManifestPlugins(){await I(this.effectiveManifest),this.requestUpdate()}async _tryFetchAuthorProfile(){if(!this.event?.pubkey)return;let e=this.event.pubkey;if(this._lastFetchedProfilePubkey===e)return;this._lastFetchedProfilePubkey=e;let r=await we(e);this.event?.pubkey===e&&(this._authorProfile=r)}async _fetchMentionProfiles(){let e=this.event,r=e?Ce(e.content):[],i=zr(r);if(i.length===0)return;let n=await xe(i,{hints:Vr(r)});this.event===e&&(this._mentionProfiles=n)}async _tryFetchManifest(){let e=this.event;if(!e)return;let r=e.id??JSON.stringify(e.tags);if(this._lastManifestLookup!==r){this._lastManifestLookup=r;try{let i=await $e(e);if(this.event!==e||!i)return;this._resolvedManifest=i.manifest,this._manifestSource=i.source==="other"?i:void 0}catch(i){console.warn("Failed to auto-fetch manifest from relay:",i)}}}async _tryFetchLinkedEvents(){let{event:e,effectiveManifest:r}=this,i=`${e?.id}:${r?.id}`;if(!e||!r||this._lastFetchedLinkedId===i)return;this._lastFetchedLinkedId=i;let n=await Rt(e,r);n.length>0&&this.event===e&&(this._fetchedLinkedEvents=n)}formatTimestamp(e){return new Date(e*1e3).toLocaleString()}authorDisplayName(e){return at(this._authorProfile,e)}handleEditRequest(e){let r=e.tags.find(n=>n[0]==="d")?.[1];if(!this.dispatchCustomEvent("nostr-post-edit-request",{event:e,dTag:r},{cancelable:!0}).defaultPrevented){let n=!this._showInlineComposer;this._showInlineComposer=n,n&&this._editPubkey===void 0&&Se().then(o=>{this._editPubkey=o},()=>{this._editPubkey=""})}}get editState(){return{showInlineComposer:this._showInlineComposer,editPubkey:this._editPubkey,effectiveManifest:this.effectiveManifest,onComposerClose:()=>{this._showInlineComposer=!1},onError:e=>this.showError(e),messages:{...ue,...this.messages}}}render(){if(!this.event)return a`<div class="error">
        No event provided. Please set the event property.
      </div>`;let e=kt(this.event,this.effectiveManifest,this.interactionEvents,this.trustedEditors,this._accepted),{kind:r,created_at:i,pubkey:n}=e,o=Zr(e,this.effectiveManifest),{text:s,rows:l,tags:c}=o,g=!!(this.showKind||this.showTags),m=Yr(e,this.effectiveManifest),w=Xr(e,this.effectiveManifest)&&!!m,S=Ce(s,c);return a`
      <div class="view np-card np-outlined" part="card">
        <div class="view-header" part="header">
          ${this.showKind?a`<span class="np-badge np-primary" part="badge">Kind ${r}</span>`:""}
          ${this._authorProfile?.picture?a`
                <img
                  class="view-avatar np-avatar"
                  part="avatar"
                  src=${this._authorProfile.picture}
                  alt="Author avatar"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                />
              `:""}
          <span class="view-author" title=${n}>${this.authorDisplayName(n)}</span>
          ${g?a`<span class="view-pubkey" title=${n}>${B(n)}</span>`:""}
          <span class="view-timestamp"
            >${this.formatTimestamp(i)}</span
          >
          <nostr-post-private .event=${e}></nostr-post-private>
          ${qr(e,this.effectiveManifest)}
          ${this.hideMenu?"":nr(e,this.menuMessages)}
        </div>

        <div class="view-content" part="content">
          ${w?m:ii({kind:r,manifest:this.effectiveManifest,tags:c,tokens:S,excludeFields:[...this.excludeFields??[],...o.fields],author:n,text:s,content:s?Hr(S,{nostrLinkBase:this.nostrLinkBase,profiles:this._mentionProfiles,author:n}):p})} ${l}
          ${ti(c,{...ei,...this.messages})}
        </div>
        ${this.manifest?p:Qr(this._manifestSource,{...Oe,...this.messages})}

        ${Wr(this.allLinkedEvents,this.effectiveManifest)}
        ${ni(this.interactionEvents,Pt(this.event,this.trustedEditors))}
        ${jr(Tt(this.event,this.interactionEvents,this.trustedEditors),{accepted:this._accepted,onToggle:j=>this._toggleSuggestion(j),messages:{...Ur,...this.messages}})}
        ${g?Jr(e,{...Oe,...this.messages}):""}
        ${Cr(e,this.editable,this._showInlineComposer,j=>this.handleEditRequest(j),{...ue,...this.messages})}
        ${Nr(e,this.editState)}
      </div>
    `}};b([d({type:Object})],v.prototype,"event",void 0);b([d({type:Object})],v.prototype,"manifest",void 0);b([d({type:Array})],v.prototype,"linkedEvents",void 0);b([d({type:Array,attribute:!1})],v.prototype,"interactionEvents",void 0);b([d({type:Boolean})],v.prototype,"editable",void 0);b([u()],v.prototype,"_showInlineComposer",void 0);b([u()],v.prototype,"_editPubkey",void 0);b([u()],v.prototype,"_accepted",void 0);b([d({type:Boolean,attribute:"show-tags"})],v.prototype,"showTags",void 0);b([d({type:Boolean,attribute:"show-kind"})],v.prototype,"showKind",void 0);b([d({attribute:!1})],v.prototype,"messages",void 0);b([d({attribute:"nostr-link-base"})],v.prototype,"nostrLinkBase",void 0);b([d({type:Array,attribute:!1})],v.prototype,"trustedEditors",void 0);b([d({type:Array,attribute:"exclude-fields"})],v.prototype,"excludeFields",void 0);b([d({type:Boolean,attribute:"hide-menu"})],v.prototype,"hideMenu",void 0);b([d({attribute:!1})],v.prototype,"menuMessages",void 0);b([u()],v.prototype,"_resolvedManifest",void 0);b([u()],v.prototype,"_fetchedLinkedEvents",void 0);b([u()],v.prototype,"_manifestSource",void 0);b([u()],v.prototype,"_authorProfile",void 0);b([u()],v.prototype,"_mentionProfiles",void 0);v=b([x("nostr-post-view")],v);export{Y as a,z as b,Mn as c,ae as d,Sr as e,X as f,I as g,Xt as h,N as i,Qt as j,E as k,nr as l,or as m,ci as n,ui as o,lr as p,Dr as q,hi as r,Ro as s,de as t,h as u,ue as v,ol as w,sl as x,Lr as y,Or as z,Ir as A,Ur as B,v as C};
//# sourceMappingURL=chunk-LNI6SP6M.js.map
