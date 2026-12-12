(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as C,b as y,c as _}from"./chunk-DC2IP3V2.js";import{$ as Ht,A as Tt,B as Dt,C as Mt,E as oe,F as Rt,G as Ct,H as Nt,I as Lt,J as It,R as Ot,T as Ut,U as jt,V as Bt,W as Gt,X as zt,_ as Vt,a as W,aa as qt,b as xt,ba as Kt,ca as Wt,da as Yt,ea as Xt,fa as Qt,j as St,k as B,l as Et,x as Pt,y as Fe,z as kt}from"./chunk-BFKZ7TKW.js";import{d as Ft}from"./chunk-PX6XSOV5.js";import{a as ei,g as ae}from"./chunk-UFSYTJUK.js";import{c as At}from"./chunk-6MK4HZBB.js";import{b as _t,d as Ae,f as $t,h as wt}from"./chunk-UGYCQWNO.js";import{a as ti}from"./chunk-KI3FDJC5.js";import{a as Jt,b as Me,c as Zt}from"./chunk-DXRK5S27.js";import{a as ze,j as it,k as K,l as rt}from"./chunk-C7CLT3FV.js";import{a as mt,b as ht,c as Te,d as ne}from"./chunk-T2NDYMVM.js";import{b as P,c as a,g as p,j as bt,k as yt,m as F,n as k,o as x,p as d,q as u,r as De}from"./chunk-AS4TUA32.js";import{j as at,k as lt,l as se,m as pt,n as dt,o as ct,q as ut}from"./chunk-WUJQ3G2Y.js";import{d as ft,e as gt}from"./chunk-5TDOFC73.js";import{f as st,i as nt}from"./chunk-SJXM6AWM.js";import{E as ot}from"./chunk-GKO6YHAL.js";import{$ as Xe,Ba as tt,D as qe,G as Ke,R as be,S as ye,T as _e,V as $e,W as We,Z as I,_ as Ye,a as ee,aa as Qe,ba as H,ca as we,d as ve,ea as te,fa as Je,ga as Ze,ha as q,ka as A,la as ie,ma as et,pa as xe,qa as Se,r as Ve,ta as Ee,ua as Pe,va as re,y as He,ya as ke}from"./chunk-ZHUS66SM.js";import{a as $,b as vt}from"./chunk-PIYJS5AJ.js";var gr=P`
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
`,Y=[...F,gr];var G=class extends k{dispatchCustomEvent(e,i,r={}){let s=new CustomEvent(e,{detail:i,bubbles:!0,composed:!0,...r});return this.dispatchEvent(s),s}showError(e){this.dispatchCustomEvent("nostr-post-error",{message:e})}};var Re={};function Gs(t){Re={...Re,...t}}var le=()=>Re;var pe={completionSearching:"Searching\u2026",completionNone:t=>`Nothing found for \u201C${t}\u201D`,mentionOf:(t,e)=>`${t} is mentioned (${e})`};var X={...Lt,...pe,submit:"Create Post",submitting:"Creating...",loadingManifest:"Loading Manifest...",published:t=>`Published to ${t} event(s)!`,created:"Post created successfully!",doneWithoutPost:"Done!",sendAt:"Publish at",sendAtHint:"Empty: now. Signed now, sent at that time while the app is open, else when it opens",scheduled:t=>`Saved to the outbox: published at ${t.toLocaleString()}`,saveDraft:"Save draft",draftSaved:"Draft saved in the outbox",queued:"Saved to the outbox: the photos upload on wifi or when you choose, then the post is published",afterPublishFailed:t=>`Published, but: ${t.join("; ")}`,stepSigning:"Waiting for your signer to approve\u2026",stepSigner:"Asking your signer who you are\u2026",savingDraft:"Saving the draft\u2026",signInToPublish:"Sign in to publish: posts are signed with your Nostr key.",invalidFields:"Please fix these fields:",unknownError:"Unknown error occurred",notLaterInSpace:"Posts in a private space are published now, with their files uploaded first.",filesElsewhere:"Photos of this draft are on another device: publish it there, or remove those photos to publish it here."};var ii={identifier:()=>import("./web-LV3OJ74E.js"),stars:()=>import("./web-V3ORBILQ.js"),geo:()=>import("./web-U3HBLQOF.js"),date:()=>import("./web-EEICUMTB.js"),profile:()=>import("./web-67SBLKAQ.js"),venue:()=>import("./web-4WUJ3O4O.js"),media:()=>import("./web-G7X3RK3H.js"),reference:()=>import("./web-Y3QAZWRX.js"),markdown:()=>import("./web-WSMNDI5I.js"),hashtag:()=>import("./web-OEEJTYIC.js"),list:()=>import("./web-TE5OXGSX.js"),qr:()=>import("./web-QQPQI67H.js"),links:()=>import("./web-M6TAXFID.js"),payment:()=>import("./web-DTHDPFNJ.js")},Ce=new Map,vr=async t=>{let e=$.get(t);if(e&&(e.inputTagName||!ii[t]))return;let i=Ce.get(t);if(i){await i;return}let r=ii[t];if(!r||typeof window>"u")return;let s=r().finally(()=>{Ce.delete(t)});Ce.set(t,s),await s},O=async t=>{if(!t||typeof window>"u")return;let e=Array.from(new Set(t.fields.map(i=>i.uiPlugin).filter(Boolean)));await Promise.all(e.map(i=>vr(i)))};vt(O);var ri={heading:t=>t===1?"Publish 1 event":`Publish ${t} events`,explanation:"This post was published in test mode: it is signed and only logged. These events go to the relays they were meant for, with the pages it created or linked.",kinds:{0:"profile",1:"note",20:"photo",21:"video",22:"short video",1111:"comment",30023:"article",30078:"app data",30818:"wiki page",31922:"event",31923:"event",31925:"RSVP"},kind:t=>`kind ${t}`,thisPost:"this post",newer:"relays already have a newer version: not sent",checking:"Checking the relays\u2026",publish:t=>t===1?"Publish 1 event":`Publish ${t} events`,publishing:"Publishing\u2026",published:"published",failed:t=>`not published: ${t}`,notLogged:"This post is not in the test-mode log.",close:"Close"};var si=P`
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
`;var U=function(t,e,i,r){var s=arguments.length,n=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,i):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,i,r);else for(var l=t.length-1;l>=0;l--)(o=t[l])&&(n=(s<3?o(n):s>3?o(e,i,n):o(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n},N=class extends k{constructor(){super(...arguments),this.eventId="",this.messages={},this._bundle=[],this._publishing=!1}static{this.styles=[...F,si]}get _m(){return{...ri,...this.messages}}willUpdate(e){if(!e.has("eventId"))return;let i=be(this.eventId);this._bundle=i,this._results=void 0,this._newer=void 0,ye(i).then(r=>{this._bundle===i&&(this._newer=r)})}get _toSend(){return this._bundle.filter(e=>!this._newer?.has(e.event.id))}async _publish(){this._publishing=!0;let e=await _e(this._toSend);this._publishing=!1,this._results=e,this.dispatchEvent(new CustomEvent("dry-run-published",{detail:e,bubbles:!0,composed:!0}))}_status(e){let i=this._m;if(this._newer?.has(e))return a`<span class="note">· ${i.newer}</span>`;let r=this._results?.find(s=>s.id===e);return r?r.ok?a`<span class="ok">· ${i.published}</span>`:a`<span class="error">· ${i.failed(r.error??"")}</span>`:p}render(){let e=this._m;if(this._bundle.length===0&&!this._results)return a`<p>${e.notLogged}</p>`;let i=this._toSend.length;return a`
      <h3>${e.heading(i)}</h3>
      <p>${e.explanation}</p>
      <ul>
        ${this._bundle.map(({event:r},s)=>a`<li>
            <span class="kind">${e.kinds[r.kind]??e.kind(r.kind)}:</span>
            ${Kt(r)||r.id.slice(0,8)}
            ${s===0?a`<span class="note">(${e.thisPost})</span>`:p}
            ${this._status(r.id)}
          </li>`)}
      </ul>
      ${this._results?p:a`<button
              type="button"
              class="np-button np-filled"
              part="button primary"
              ?disabled=${this._publishing||!this._newer||i===0}
              @click=${()=>{this._publish()}}
            >
              ${this._publishing?e.publishing:this._newer?e.publish(i):e.checking}
            </button>`}
    `}};U([d({attribute:"event-id"})],N.prototype,"eventId",void 0);U([d({type:Object,attribute:!1})],N.prototype,"messages",void 0);U([u()],N.prototype,"_bundle",void 0);U([u()],N.prototype,"_newer",void 0);U([u()],N.prototype,"_publishing",void 0);U([u()],N.prototype,"_results",void 0);N=U([x("nostr-dry-run-publish")],N);var ni={menu:"More",copyNpub:"Copy author's npub",copyPointer:t=>`Copy ${t}`,copyJson:"Copy event JSON",rawData:"Raw data",publishForReal:"Publish for real\u2026",copied:"Copied",copyFailed:"Couldn't copy",close:"Close",author:"Author",kind:"Kind",dTag:"d tag",pointer:"Link",relays:"Found on",noRelays:"Not fetched from a relay in this session",tags:"Tags",json:"JSON",signature:"Signature"};var Q=(t,e)=>{let i=t._$AN;if(i===void 0)return!1;for(let r of i)r._$AO?.(e,!1),Q(r,e);return!0},de=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while(i?.size===0)},oi=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),_r(e)}};function br(t){this._$AN!==void 0?(de(this),this._$AM=t,oi(this)):this._$AM=t}function yr(t,e=!1,i=0){let r=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(e)if(Array.isArray(r))for(let n=i;n<r.length;n++)Q(r[n],!1),de(r[n]);else r!=null&&(Q(r,!1),de(r));else Q(this,t)}var _r=t=>{t.type==Jt.CHILD&&(t._$AP??=yr,t._$AQ??=br)},ce=class extends Zt{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,i,r){super._$AT(e,i,r),oi(this),this.isConnected=e._$AU}_$AO(e,i=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),i&&(Q(this,e),de(this))}setValue(e){if(ei(this._$Ct))this._$Ct._$AI(e,this);else{let i=[...this._$Ct._$AH];i[this._$Ci]=e,this._$Ct._$AI(i,this,0)}}disconnected(){}reconnected(){}};var Ne=new WeakMap,ai=Me(class extends ce{render(t){return p}update(t,[e]){let i=e!==this.G;return i&&this.G!==void 0&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),p}rt(t){if(this.isConnected||(t=void 0),typeof this.G=="function"){let e=this.ht??globalThis,i=Ne.get(e);i===void 0&&(i=new WeakMap,Ne.set(e,i)),i.get(this.G)!==void 0&&this.G.call(this.ht,void 0),i.set(this.G,t),t!==void 0&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return typeof this.G=="function"?Ne.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var li=(t,e)=>e==="npub"?t.npub:e==="pointer"?t.pointer:t.json,pi=t=>t.pointer.split("1")[0]??"",di=({raw:t,messages:e,copied:i,onCopy:r,onRaw:s,onPublish:n,items:o,onItem:l,counts:c})=>{let g=(m,w)=>a`<button
    type="button"
    class="np-menu-item"
    role="menuitem"
    @click=${()=>r(m)}
  >
    ${w}${i?.target===m?a`<span class="copied np-hint">${i.ok?e.copied:e.copyFailed}</span>`:p}
  </button>`;return a`<div class="menu np-menu" part="menu" role="menu">
    ${t?a`${g("npub",e.copyNpub)} ${g("pointer",e.copyPointer(pi(t)))}
            ${g("json",e.copyJson)}
            <button type="button" class="np-menu-item" role="menuitem" @click=${s}>
              ${e.rawData}
            </button>`:p}
    ${n?a`<button type="button" class="np-menu-item" role="menuitem" @click=${n}>
            ${e.publishForReal}
          </button>`:p}
    ${o.map(m=>a`<button type="button" class="np-menu-item" role="menuitem" @click=${()=>l(m)}>
        ${c[m.id]?`${m.label} (${c[m.id]})`:m.label}
      </button>`)}
  </div>`},ci=(t,e)=>{let i=[{label:e.author,value:t.npub,code:!0},{label:e.kind,value:String(t.kind)},...t.dTag===void 0?[]:[{label:e.dTag,value:t.dTag,code:!0}],{label:e.pointer,value:t.pointer,code:!0,copy:e.copyPointer(pi(t))},t.relays.length>0?{label:e.relays,value:t.relays,code:!0}:{label:e.relays,value:e.noRelays}];return a`<np-event-data
    exportparts="button"
    .facts=${i}
    .tags=${t.tags}
    .json=${t.json}
    .signature=${t.sig}
    .messages=${e}
  ></np-event-data>`};var ui=P`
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
`;var T=function(t,e,i,r){var s=arguments.length,n=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,i):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,i,r);else for(var l=t.length-1;l>=0;l--)(o=t[l])&&(n=(s<3?o(n):s>3?o(e,i,n):o(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n},$r=(t,e)=>{if(!e)return{event:t};let{manifest:i,manifestRef:r}=e;return{noEdit:!1,component:"composer",initial:r?{"manifest-ref":r}:i?{manifest:JSON.stringify(i)}:{}}},wr=(t,e)=>{let i=Object.entries(t.attributes??{}).map(([s,n])=>`${s}="${n}"`),r=y(t.tagName);return _`<${r}
    ${y(i.join(" "))}
    ${ai(s=>{s&&Object.assign(s,e)})}
  ></${r}>`},E=class extends k{constructor(){super(...arguments),this.messages={},this.publishMessages={},this._open=!1,this._logged=!1,this._publishOpen=!1,this._counts={},this._onDryRunChange=()=>{let e=this.event?.id;this._logged=!!e&&ve().some(i=>i.event.id===e)},this._onDocumentClick=e=>{e.composedPath().includes(this)||(this._open=!1)}}static{this.styles=[...F,ui]}willUpdate(e){e.has("event")&&this._onDryRunChange()}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDocumentClick),window.addEventListener(ee,this._onDryRunChange)}disconnectedCallback(){document.removeEventListener("click",this._onDocumentClick),window.removeEventListener(ee,this._onDryRunChange),super.disconnectedCallback()}get _messages(){return{...ni,...this.messages}}_raw(e){return qt(e,this.relays)}async _copy(e){if(!this.event)return;let i=await navigator.clipboard?.writeText(li(this._raw(this.event),e)).then(()=>!0).catch(()=>!1);this._copied={target:e,ok:i??!1},setTimeout(()=>{this._copied?.target===e&&(this._copied=void 0)},1500)}_toggle(){if(this._open=!this._open,!!this._open)for(let{id:e,count:i}of Ae())i?.().then(r=>{this._counts={...this._counts,[e]:r}},()=>{})}async _showItem(e){this._open=!1,await e.load?.(),this._item=e}_showRaw(){this._open=!1,this._dialog?.showModal()}render(){let{event:e,composer:i}=this;if(!e&&!i)return p;let r=this._messages,s=e&&this._raw(e);return a`
      <button
        type="button"
        class="np-icon-button"
        part="button"
        aria-label=${r.menu}
        title=${r.menu}
        aria-haspopup="menu"
        aria-expanded=${this._open?"true":"false"}
        @click=${()=>this._toggle()}
      >
        ⋯
      </button>
      ${this._open?di({raw:s,messages:r,copied:this._copied,onCopy:n=>{this._copy(n)},onRaw:()=>this._showRaw(),items:Ae().filter(n=>!yt(this,`no-${n.id}`)),onItem:n=>{this._showItem(n)},counts:this._counts,onPublish:this._logged?()=>{this._open=!1,this._publishOpen=!0,this._publishDialog?.showModal()}:void 0}):p}
      <np-dialog
        class="publish-dialog"
        exportparts="dialog, header, button"
        heading=${r.publishForReal}
        .messages=${{close:r.close}}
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
        .messages=${{close:r.close}}
        @close=${()=>{this._item=void 0}}
        @outbox-edit=${()=>{this._item=void 0}}
      >
        ${this._item?wr(this._item,$r(e,i)):p}
      </np-dialog>
      <np-dialog
        class="raw-dialog"
        exportparts="dialog, header, button"
        heading=${r.rawData}
        .messages=${{close:r.close}}
      >
        ${s?ci(s,r):p}
      </np-dialog>
    `}};T([d({attribute:!1})],E.prototype,"event",void 0);T([d({attribute:!1})],E.prototype,"composer",void 0);T([d({type:Array,attribute:!1})],E.prototype,"relays",void 0);T([d({type:Object,attribute:!1})],E.prototype,"messages",void 0);T([d({type:Object,attribute:!1})],E.prototype,"publishMessages",void 0);T([u()],E.prototype,"_open",void 0);T([u()],E.prototype,"_copied",void 0);T([u()],E.prototype,"_logged",void 0);T([u()],E.prototype,"_publishOpen",void 0);T([u()],E.prototype,"_item",void 0);T([u()],E.prototype,"_counts",void 0);T([De("np-dialog.raw-dialog")],E.prototype,"_dialog",void 0);T([De("np-dialog.publish-dialog")],E.prototype,"_publishDialog",void 0);E=T([x("nostr-post-menu")],E);var mi=(t,e={})=>typeof t.id=="string"&&typeof t.sig=="string"?a`<nostr-post-menu .event=${t} .messages=${e}></nostr-post-menu>`:p;var ue=t=>t.space??se(t.replyToEventId)?.id??"";async function hi(t,...e){let i=ue(t);if(i){let[n,,o,{sendAt:l}={}]=e;if(l!==void 0||st(n).length>0)throw new Error(X.notLaterInSpace);return{published:await pt(dt(i),o)}}let r=K(),s=await Xt(r,...e);return s.queued&&(r.run(s.queued.id,ze()),rt()),s}var xr=t=>Wt(K(),t);async function fi(t){let e=await oe(t.pubkey,t.autoPublish??!1);if(!e)return;let{manifest:i,formData:r,dTag:s,draftId:n}=t;return xr({pubkey:e,manifest:i,formData:r,dTag:s,draftId:n})}var Sr=t=>Yt(K(),t),Er=async(t,e)=>{let{missingFiles:i,...r}=await Sr(e);Object.assign(t,{manifest:void 0,manifestRef:void 0,dTag:void 0},r)},gi=t=>t.hideMenu?p:a`<nostr-post-menu
        exportparts="button, menu, dialog, header"
        .composer=${t}
        @outbox-edit=${e=>{e.stopPropagation(),Er(t,e.detail)}}
      ></nostr-post-menu>`,vi=t=>K().remove(t),bi=(t,e)=>t.sendAt!==void 0?e.scheduled(new Date(t.sendAt*1e3)):e.queued;it({sign:t=>Qt(t,{ensurePlugins:async e=>{await O(e)},messages:X})});var Pr={sendingToRelays:"Sending to relays\u2026",relaysLeft:t=>`${t} ${t===1?"relay":"relays"} left`,sentToRelays:(t,e)=>`Sent to ${t} of ${e} relays`,relaysFailed:"No relay accepted it",dismiss:"Dismiss",cancel:"Cancel",region:"Background activity"},yi={};function eo(t){yi=t}var Le=(t={})=>({...Pr,...yi,...t});var _i=P`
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
`;var Ie=function(t,e,i,r){var s=arguments.length,n=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,i):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,i,r);else for(var l=t.length-1;l>=0;l--)(o=t[l])&&(n=(s<3?o(n):s>3?o(e,i,n):o(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n},me=class extends k{constructor(){super(...arguments),this.messages={},this._activities=Te()}static{this.styles=[...F,_i]}connectedCallback(){super.connectedCallback(),this._activities=Te(),this._unsubscribe=ne(e=>{this._activities=e})}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe?.()}render(){let e=this._activities.filter(r=>!r.hidden);if(e.length===0)return p;let i=Le(this.messages);return a`
      <div role="status" aria-live="polite" aria-label=${i.region} style="display: contents">
        ${e.map(r=>Tr(r,i))}
      </div>
    `}};Ie([d({type:Object})],me.prototype,"messages",void 0);Ie([u()],me.prototype,"_activities",void 0);me=Ie([x("np-activity")],me);var kr=(t,e)=>{let i=t.state==="running"?t.cancel:void 0;if(t.state==="running"&&!i)return p;let r=i?e.cancel:e.dismiss;return a`<button
    type="button"
    class="dismiss np-icon-button"
    part="button"
    title=${r}
    aria-label=${r}
    @click=${()=>i?i():mt(t.id)}
  >×</button>`},Tr=(t,e)=>a`
  <div class="item ${t.state}">
    <span class="label">${t.state==="done"?"\u2713 ":""}${t.label}</span>
    ${kr(t,e)}
    ${t.detail?a`<span class="detail">${t.detail}</span>`:p}
    ${t.state==="running"?a`<div class="bar ${t.progress===void 0?"unknown":""}">
            <div
              class="fill"
              style=${t.progress===void 0?"":`width: ${Math.round(t.progress*100)}%`}
            ></div>
          </div>`:p}
  </div>
`,z,Dr=t=>{let{pending:e,sent:i,failed:r}=t.detail,s=Le();if(e>0){z??=ht(s.sendingToRelays,{warnOnLeave:!0}),z.update({detail:s.relaysLeft(e),progress:(i+r)/(i+r+e)});return}z&&(i===0?z.fail(s.relaysFailed):z.done(s.sentToRelays(i,i+r)),z=void 0)},Ar=t=>{if(!t.some(i=>!i.hidden)||document.querySelector("np-activity"))return;let e=document.createElement("np-activity");document.querySelector(".dark")&&e.classList.add("dark"),document.body.append(e)},$i=t=>{t.preventDefault(),t.returnValue=""},wi=!1,Fr=t=>{let e=t.some(i=>i.warnOnLeave&&i.state==="running");e!==wi&&(wi=e,e?window.addEventListener("beforeunload",$i):window.removeEventListener("beforeunload",$i))};typeof window<"u"&&typeof document<"u"&&(window.addEventListener(tt,Dr),ne(Ar),ne(Fr));var xi=(t,e,i)=>{let r=t.slice(Math.max(0,e-40-1),e),s=r.lastIndexOf(i);if(s<0)return;let n=r.slice(s+i.length),o=n.split(" ");if(/[^\S ]| {2}|^ /.test(n)||o.length>3||n.includes(i))return;let l=e-r.length+s,c=l>0?t[l-1]:"";if(!(c&&!/[\s([{]/.test(c)))return{start:l,end:e,query:n}},Si=(t,e,i)=>{let r=t.slice(e.end),s=r.startsWith(" ")?i:`${i} `;return{text:t.slice(0,e.start)+s+r,caret:e.start+s.length+(r.startsWith(" ")?1:0)}},Mr=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Ei=(t,e)=>e.reduce((i,r)=>i.split(r.insert).join(r.shown),t),Pi=(t,e)=>[...e].sort((i,r)=>r.shown.length-i.shown.length).reduce((i,r)=>i.replace(new RegExp(`${Mr(r.shown)}(?![\\p{L}\\p{N}_])`,"gu"),r.insert),t),ki=(t,e,i,r)=>i.some(n=>n.shown===t&&n.insert!==e)?`${t} (${r})`:t;var M=function(t,e,i,r){var s=arguments.length,n=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,i):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,i,r);else for(var l=t.length-1;l>=0;l--)(o=t[l])&&(n=(s<3?o(n):s>3?o(e,i,n):o(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n},Rr=300,Cr=2,D=class extends k{constructor(){super(...arguments),this.value="",this.completers=[],this.messages={},this._items=[],this._active=0,this._query="",this._mentions=[],this._searches=0}createRenderRoot(){return this}get _m(){return{...pe,...this.messages}}get _textarea(){return this.querySelector("textarea")}_close(){clearTimeout(this._timer),this._searches++,this._match=void 0,this._items=[],this._status=void 0}_caretMoved(){let e=this._textarea;if(!e)return;let i=e.selectionStart??0,r=e.value;this._at=this._mentions.find(s=>{for(let n=r.indexOf(s.shown);n>=0;n=r.indexOf(s.shown,n+1))if(i>n&&i<=n+s.shown.length)return!0;return!1})}_valueOf(e){return Pi(e,this._mentions)}_onInput(e){let i=e.target;this.onInput?.(this._valueOf(i.value)),this._caretMoved();let r=i.selectionStart??i.value.length;for(let s of this.completers){let n=xi(i.value,r,s.trigger);if(!n||n.query.length<Cr)continue;let o=i.value.slice(n.start);if(!this._mentions.some(l=>o.startsWith(l.shown))){this._match=n,this._query=n.query,this._status="searching",this._items=[],clearTimeout(this._timer),this._timer=setTimeout(()=>{this._search(s,n.query)},Rr);return}}this._close()}async _search(e,i){let r=++this._searches,s=await e.search(i,e.field).catch(()=>[]);r===this._searches&&(this._items=s.slice(0,8),this._status=s.length?void 0:"none",this._active=0)}_pick(e){let i=this._textarea;if(!i||!this._match)return;let r=e.showAs?ki(e.showAs,e.insert,this._mentions,`${e.insert.slice(6,16)}\u2026`):e.insert;e.showAs&&!this._mentions.some(o=>o.shown===r)&&(this._mentions=[...this._mentions,{shown:r,insert:e.insert}]);let{text:s,caret:n}=Si(i.value,this._match,r);this._close(),i.value=s,i.setSelectionRange(n,n),i.focus(),this.onInput?.(this._valueOf(s)),this._caretMoved()}_onKeydown(e){if(e.key==="Escape"&&this._status){e.preventDefault(),this._close();return}if(this._items.length===0)return;let i=this._items.length;if(e.key==="ArrowDown"||e.key==="ArrowUp")e.preventDefault(),this._active=(this._active+(e.key==="ArrowDown"?1:i-1))%i;else if(e.key==="Enter"||e.key==="Tab"){e.preventDefault();let r=this._items[this._active];r&&this._pick(r)}else e.key==="Escape"&&(e.preventDefault(),this._close())}render(){return a`
      <div class="completing">
        <textarea
          .value=${ae(Ei(this.value,this._mentions))}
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
                ${this._items.map((e,i)=>a`<li
                    role="option"
                    class=${i===this._active?"active":""}
                    aria-selected=${i===this._active?"true":"false"}
                    @mousedown=${r=>{r.preventDefault(),this._pick(e)}}
                  >
                    ${e.image?a`<img src=${e.image} alt="" />`:a`<span class="no-image"></span>`}
                    <span class="label">${e.label}</span>
                    ${e.detail?a`<span class="detail">${e.detail}</span>`:p}
                  </li>`)}
              </ul>`:this._renderNote()}
      </div>
    `}_renderNote(){let e=this._m;if(this._status){let n=this._status==="searching"?e.completionSearching:e.completionNone(this._query);return a`<div class="completions note" role="status">${n}</div>`}let i=this._at;if(!i)return p;let r=i.insert.replace(/^nostr:/,""),s=r.length>16?`${r.slice(0,9)}\u2026${r.slice(-4)}`:r;return a`<div class="completions note mention-note" role="status">
      ${e.mentionOf(i.shown,s)}
    </div>`}};M([d({attribute:!1})],D.prototype,"value",void 0);M([d({attribute:!1})],D.prototype,"completers",void 0);M([d({attribute:!1})],D.prototype,"onInput",void 0);M([d({attribute:!1})],D.prototype,"onPaste",void 0);M([d({attribute:!1})],D.prototype,"onDrop",void 0);M([d({attribute:!1})],D.prototype,"messages",void 0);M([u()],D.prototype,"_items",void 0);M([u()],D.prototype,"_active",void 0);M([u()],D.prototype,"_status",void 0);M([u()],D.prototype,"_query",void 0);M([u()],D.prototype,"_at",void 0);D=M([x("np-completing-textarea")],D);function Ti(t,e,i){let r=typeof e=="string"?e:"";if(Xe(t)){let s=`enum-options-${t.id}`;return a`
      <input
        type="search"
        list=${s}
        autocomplete="off"
        placeholder=${t.metadata?.placeholder??"Type to search..."}
        .value=${ae(r?I(t,r):"")}
        @change=${n=>i(Qe(t,n.target.value))}
      />
      <datalist id=${s}>
        ${We(t).map(n=>a`<option value=${$e(n)} label=${C(n.group)}></option>`)}
      </datalist>
    `}return a`
    <select class="np-input" part="input" @change=${s=>i(s.target.value)}>
      <option value="">Select...</option>
      ${Ye(t).map(({group:s,options:n})=>{let o=n.map(l=>a`<option value=${l.value} title=${C(l.description)} ?selected=${r===l.value}>${$e(l)}</option>`);return s?a`<optgroup label=${s}>${o}</optgroup>`:o})}
    </select>
  `}function Di(t){let e=t.metadata??{};return{min:typeof e.min=="number"?e.min:void 0,max:typeof e.max=="number"?e.max:void 0,step:typeof e.step=="number"&&e.step>0?e.step:void 0}}function Nr(t,e){let i=t.trim();if(i.length===0)return;let r=Number.parseFloat(i);if(Number.isNaN(r))return;let{min:s,max:n,step:o}=Di(e),l=r;return typeof s=="number"&&(l=Math.max(s,l)),typeof n=="number"&&(l=Math.min(n,l)),typeof o=="number"&&typeof s=="number"&&(l=s+Math.round((l-s)/o)*o,l=Number(l.toFixed(10))),l}function Ai(t){return t.uiPlugin==="hashtag"?"#":t.uiPlugin==="media"?"\u{1F5BC}\uFE0F":t.uiPlugin==="reference"?"\u{1F517}":"+"}function Lr(t,e){if(t.uiPlugin){let i=$.get(t.uiPlugin);if(i?.viewTagName){let r=y(i.viewTagName);return _`<${r} .value=${e} .field=${t}></${r}>`}}return a`<span class="readonly-value">${String(e)}</span>`}function Ir(t,e,i){if(t.uiPlugin){let s=$.get(t.uiPlugin);if(s?.inputTagName){let n=y(s.inputTagName);return _`<${n}
        .value=${e}
        .field=${t}
        .manifest=${i.manifest}
        .activeKinds=${i.activeKinds}
        .error=${i.errors[t.id]}
        .pubkey=${i.pubkey}
        .uploadLater=${i.uploadLater??!1}
        @np-value-changed=${o=>i.onFieldChange(t.id,o.detail.value)}
      ></${n}>`}}let r=s=>{let n=s.target,o=n.value;t.type==="number"?o=Nr(n.value,t):t.type==="boolean"&&(o=n.checked),i.onFieldChange(t.id,o)};switch(t.type){case"string":return t.uiPlugin==="textarea"||t.uiPlugin==="markdown"?Or(t,e,i,r):a`<input type="text" @input=${r} .value=${String(e)} />`;case"number":{let s=Di(t),n=typeof s.min=="number"?String(s.min):void 0,o=typeof s.max=="number"?String(s.max):void 0,l=typeof s.step=="number"?String(s.step):void 0;return a`<input
        type="number"
        min=${C(n)}
        max=${C(o)}
        step=${C(l)}
        @input=${r}
        .value=${String(e)}
      />`}case"boolean":return a`<input type="checkbox" @change=${r} .checked=${!!e} />`;case"enum":return Ti(t,e,s=>i.onFieldChange(t.id,s));default:return a`<input type="text" @input=${r} .value=${String(e)} />`}}function Or(t,e,i,r){let s=jr(t,i),n=Ur(t,i);return n.length>0?a`<np-completing-textarea
        .value=${String(e)}
        .completers=${n}
        .onInput=${o=>i.onFieldChange(t.id,o)}
        .onPaste=${s.onPaste}
        .onDrop=${s.onDrop}
        .messages=${i.completionMessages??{}}
      ></np-completing-textarea>`:a`<textarea
      @input=${r}
      @paste=${o=>s.onPaste?.(o)}
      @drop=${o=>s.onDrop?.(o)}
      @dragover=${o=>o.preventDefault()}
      .value=${String(e)}
    ></textarea>`}function Ur(t,e){return(e.attachedByTarget.get(t.id)??[]).flatMap(i=>{let r=$.get(i.uiPlugin)?.textareaCompletion;return r?[{...r,field:i}]:[]})}function jr(t,e){let i=e.attachedByTarget.get(t.id)??[],r=[],s=[];for(let o of i){let l=$.get(o.uiPlugin);l?.handleTextareaPaste&&r.push({handler:l.handleTextareaPaste.bind(l),attachedField:o}),l?.handleTextareaDrop&&s.push({handler:l.handleTextareaDrop.bind(l),attachedField:o})}let n=o=>({formData:e.formData,getFormData:e.getFormData,onUpdateField:e.onFieldChange,attachedField:o});return!r.length&&!s.length?{}:{onPaste:r.length?o=>{for(let{handler:l,attachedField:c}of r)l(o,t,n(c))}:void 0,onDrop:s.length?o=>{for(let{handler:l,attachedField:c}of s)l(o,t,n(c))}:void 0}}function Br(t,e){let i=e.attachedByTarget.get(t.id)??[],r=[];for(let s of i){let n=$.get(s.uiPlugin);if(!n?.getFieldActions)continue;let o=n.getFieldActions(s);for(let l of o){let c=()=>({field:s,targetField:t,formData:e.formData,getFormData:e.getFormData,onUpdateField:e.onFieldChange}),{onDropFiles:g}=l;r.push({id:l.id,icon:l.icon,label:l.label,setting:l.setting,runLabel:l.runLabel,dropLabel:l.dropLabel,dropFiles:g?m=>g(m,c()):void 0,run:()=>l.onClick(c())})}}return r}var Fi=t=>($.get(t.uiPlugin)?.getFieldActions?.(t).length??0)>0,Gr=t=>Array.isArray(t)?t.length>0:t!=null&&t!=="";function zr(t,e){let i=Br(t,e),s=(e.attachedByTarget.get(t.id)??[]).filter(n=>n.metadata?.expandable&&n.visibility?.edit!=="hidden"&&!Fi(n));return!i.length&&!s.length?p:a`
    <div class="field-toolbar">
      ${i.map(({setting:n,...o})=>n?a`<np-field-action-panel .action=${{...o,setting:n}}></np-field-action-panel>`:a`
              <button
                type="button"
                class="field-action np-icon-button"
                part="button"
                title=${o.label}
                aria-label=${o.label}
                @click=${()=>o.run()}
              >${bt(o.icon)}</button>
            `)}
      ${s.map(n=>{let o=e.expandedFields.has(n.id),l=A(n),c=Ai(n);return a`
          <button
            type="button"
            class="field-action np-icon-button ${o?"np-selected":""}"
            part="button"
            aria-pressed=${o}
            title=${l}
            aria-label=${l}
            @click=${()=>e.onToggleExpanded(n.id)}
          >${c}</button>
        `})}
    </div>
  `}function Vr(t,e){let r=(e.attachedByTarget.get(t.id)??[]).filter(s=>s.visibility?.edit!=="hidden"&&(e.expandedFields.has(s.id)||Fi(s)&&Gr(e.formData[s.id])));return r.length?a`${r.map(s=>he(s,!1,e))}`:p}function he(t,e,i){let r=i.formData[t.id]??t.defaultValue??"",s=i.errors[t.id],n=t.required===!0,o=i.isReadonly(t),l=A(t),c=ie(t),g=o?p:zr(t,i);return a`
    <div
      class="field ${o?"field-readonly":""}"
      style="${e?"display: none;":""}"
    >
      <label class="np-label ${n?"np-required":""}" part="label">${l}</label>
      ${c?a`<div class="np-hint" part="hint">${c}</div>`:p}
      ${g}
      ${o?Lr(t,r):Ir(t,r,i)}
      ${o?p:Vr(t,i)}
      ${s?a`<div class="np-field-error" part="error">${s}</div>`:p}
    </div>
  `}function Mi(t,e){let i=e.expandedFields.has(t.id),r=A(t),s=Ai(t);return a`
    <div class="expandable-field">
      <button
        type="button"
        class="np-chip ${i?"np-selected":""}"
        part="chip"
        aria-pressed=${i}
        @click=${()=>e.onToggleExpanded(t.id)}
      >
        <span class="expand-icon">${s}</span>
        <span>${r}</span>
        <span class="expand-chevron">${i?"\u25B2":"\u25BC"}</span>
      </button>
      ${i?he(t,!1,e):p}
    </div>
  `}var Ri=(t,e,i,r)=>{let s=new Map;for(let l of t.fields){if(!l.attachTo)continue;let c=s.get(l.attachTo)??[];c.push(l),s.set(l.attachTo,c)}let n={...e,attachedByTarget:s},o=l=>e.activeKinds.length===0||[l.mapTo].flat().some(c=>e.activeKinds.includes(c.kind));return t.fields.map(l=>{if(!o(l)||l.attachTo&&l.visibility?.edit!=="hidden"||Pt(l,i)&&!Fe(l,i,r))return"";let c=Fe(l,i,r)||l.visibility?.edit==="hidden";return!c&&l.metadata?.expandable?Mi(l,n):he(l,c,n)})};var Ci=(t,e,i,r)=>{let s=Dt({manifest:t,errors:e,excludeFields:i,prefill:r});return s.length===0?"":a`
    <div class="hidden-field-errors np-message np-error" part="error" role="alert" aria-live="polite">
      <div class="hidden-field-errors-title">Some hidden fields failed validation:</div>
      <ul>
        ${s.map(([n,o])=>a`<li><strong>${n}</strong>: ${o}</li>`)}
      </ul>
    </div>
  `};var Ni=(t,e,i,r)=>{if(i||t.length<=1)return"";let s=t.find(n=>n.id===e);return a`
    <div class="publish-format-panel np-field">
      <label class="np-label" for="publish-format-select">Publish as</label>
      <select
        id="publish-format-select"
        class="np-input"
        part="input"
        .value=${e}
        @change=${n=>r(n.target.value)}
      >
        ${t.map(n=>a`<option value=${n.id}>${n.label}</option>`)}
      </select>
      ${s?.description?a`<p class="np-hint">${s.description}</p>`:""}
    </div>
  `},Li=(t,e,i)=>{let r=t.publishFormats??[];if(e&&r.some(o=>o.id===e))return e;let s=Je(t);if(i)return s?.id??"";let n=te(t);return n.length===0?s?.id??"":s&&n.some(o=>o.id===s.id)?s.id:n[0]?.id??""};var Ii=(t,e)=>{let{name:i,description:r}=t??{};return!i&&!r&&e.hideMenu?"":a`
    <div class="composer-header" part="header">
      <div>
        ${i?a`<h2 class="np-title" part="title">${i}</h2>`:p}
        ${r?a`<p class="np-hint">${r}</p>`:p}
      </div>
      ${gi(e)}
    </div>
  `};var Oi=({target:t,readonly:e,onUpdate:i})=>a`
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
            @input=${s=>i("replyToEventId",s.target.value)}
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
            @input=${s=>i("replyToPubkey",s.target.value)}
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
            @input=${s=>i("rootEventId",s.target.value)}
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
            @input=${s=>i("rootPubkey",s.target.value)}
            placeholder="Thread root pubkey"
          />
        </label>
      </div>
    </div>
  `;var Ui=P`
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
`;var J={publishTo:"Publish to",everyone:"Everyone",private:t=>t?`Private: ${t}`:"Private",makePublic:"Make public",confirm:"Everyone will be able to read this, and it can't be taken back. Private posts it links to stay private.",cancel:"Cancel",publishing:"Publishing\u2026",madePublic:"Published for everyone."};var Oe=function(t,e,i,r){var s=arguments.length,n=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,i):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,i,r);else for(var l=t.length-1;l>=0;l--)(o=t[l])&&(n=(s<3?o(n):s>3?o(e,i,n):o(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n},Z=class extends k{constructor(){super(...arguments),this.value="",this.messages={}}static{this.styles=[...F]}connectedCallback(){super.connectedCallback(),this._stop=lt(()=>this.requestUpdate())}disconnectedCallback(){this._stop?.(),super.disconnectedCallback()}_choose(e){this.value=e,this.dispatchEvent(new CustomEvent("destination-change",{detail:e}))}render(){let e={...J,...this.messages},i=at().filter(r=>!r.readonly);return i.length===0?p:a`<label class="np-field" part="container">
      <span class="np-label" part="label">${e.publishTo}</span>
      <select
        class="np-input"
        part="input"
        @change=${r=>this._choose(r.target.value)}
      >
        <option value="" ?selected=${!this.value}>${e.everyone}</option>
        ${i.map(r=>a`<option value=${r.id} ?selected=${r.id===this.value}>${r.name}</option>`)}
      </select>
    </label>`}};Oe([d()],Z.prototype,"value",void 0);Oe([d({attribute:!1})],Z.prototype,"messages",void 0);Z=Oe([x("nostr-post-destination")],Z);var L=function(t,e,i,r){var s=arguments.length,n=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,i):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,i,r);else for(var l=t.length-1;l>=0;l--)(o=t[l])&&(n=(s<3?o(n):s>3?o(e,i,n):o(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n},R=class extends k{constructor(){super(...arguments),this.messages={},this._open=!1,this._busy=!1,this._error="",this._done=!1}static{this.styles=[...F,P`
      :host {
        display: inline-flex;
        align-items: center;
        gap: var(--np-space-1);
      }
    `]}async _makePublic(e){this._busy=!0,this._error="";let i=await ut(e,this.relays);if(this._busy=!1,!i.success){this._error=i.error.message;return}this._done=!0,this.dispatchEvent(new CustomEvent("made-public",{detail:i.data,bubbles:!0,composed:!0}))}_renderDialog(e,i){return a`<np-dialog
      exportparts="dialog, header"
      heading=${i.makePublic}
      open
      @close=${()=>this._open=!1}
    >
      <p class="np-message" role="status">${this._done?i.madePublic:i.confirm}</p>
      ${this._error?a`<p class="np-message np-error" part="error" role="alert">${this._error}</p>`:p}
      ${this._done?p:a`<div class="np-dialog-actions">
              <button class="np-button" part="button" @click=${()=>this._open=!1}>
                ${i.cancel}
              </button>
              <button
                class="np-button np-filled"
                part="button primary"
                ?disabled=${this._busy}
                @click=${()=>{this._makePublic(e)}}
              >
                ${this._busy?i.publishing:i.makePublic}
              </button>
            </div>`}
    </np-dialog>`}render(){let{event:e}=this;if(!e||!ot(e))return p;let i={...J,...this.messages},r=Ve()===e.pubkey;return a`<span class="np-badge np-info" part="badge"
        >🔒 ${i.private(se(e.id)?.name)}</span
      >
      ${r?a`<button
              type="button"
              class="np-button np-text"
              part="button"
              @click=${()=>{this._done=!1,this._open=!0}}
            >
              ${i.makePublic}
            </button>`:p}
      ${this._open?this._renderDialog(e,i):p}`}};L([d({attribute:!1})],R.prototype,"event",void 0);L([d({type:Array})],R.prototype,"relays",void 0);L([d({attribute:!1})],R.prototype,"messages",void 0);L([u()],R.prototype,"_open",void 0);L([u()],R.prototype,"_busy",void 0);L([u()],R.prototype,"_error",void 0);L([u()],R.prototype,"_done",void 0);R=L([x("nostr-post-private")],R);var ji=(t,e,i)=>Ft(t,e).map(({field:r,value:s,tagName:n})=>{let o=y(n);return _`<${o}
      .value=${s}
      .field=${r}
      @np-value-changed=${l=>i(r.id,l.detail.value)}
    ></${o}>`}),Bi=(t,e)=>({success:t.events.length?e.published(t.events.length):e.doneWithoutPost,error:t.afterPublishErrors.length?e.afterPublishFailed(t.afterPublishErrors.map(i=>i.message)):void 0}),Hr=t=>{let e=new Date(t*1e3);return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,16)},qr=(t,e)=>a`<label class="send-at">
    ${e.sendAt}
    <input
      class="np-input"
      part="input"
      type="datetime-local"
      .value=${t.value===void 0?"":Hr(t.value)}
      @change=${i=>{let{value:r}=i.target;t.onChange(r?Math.floor(new Date(r).getTime()/1e3):void 0)}}
    />
    <span class="np-hint">${e.sendAtHint}</span>
  </label>`,Gi=t=>{let{messages:e,composer:i}=t,r=e.submit;return t.isSubmitting?r=e.submitting:t.isResolvingManifestRef&&(r=e.loadingManifest),a`
    ${i?.autoPublish?a`<nostr-post-destination
            exportparts="container, label, input"
            .value=${ue(i)}
            @destination-change=${s=>i.space=s.detail}
          ></nostr-post-destination>`:""}
    ${t.sendAt?qr(t.sendAt,e):""}
    <div class="composer-actions np-toolbar" part="actions">
      <button
        type="submit"
        class="np-button np-filled"
        part="button primary"
        ?disabled=${t.isSubmitting||t.isResolvingManifestRef}
      >
        ${r}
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
  `};var f=function(t,e,i,r){var s=arguments.length,n=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,i):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,i,r);else for(var l=t.length-1;l>=0;l--)(o=t[l])&&(n=(s<3?o(n):s>3?o(e,i,n):o(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n},h=class extends G{constructor(){super(...arguments),this.autoPublish=!1,this.showReplyTarget=!1,this.hideHeader=!1,this.hideMenu=!1,this.editableReplyTarget=!1,this.hidePublishFormatSelector=!1,this.drafts=le().drafts??!1,this.schedule=le().schedule??!1,this.uploadLater=le().uploadLater??!1,this._formData={},this.errors={},this.isSubmitting=!1,this.successMessage="",this._signing=!1,this._onSigning=e=>{this._signing=e.detail.pending>0},this._expandedFields=new Set,this.isResolvingManifestRef=!1,this.selectedPublishFormatId="",this._formatPicked=!1}static{this.styles=[Y,Ui]}get formData(){return this._formData}restart(e=this.prefill){this._formData={},this.prefill={...e}}get _m(){return{...X,...this.messages}}get _manifest(){return this.manifest||W}updated(e){super.updated(e);let i=e.has("manifest");e.has("prefill")&&this.draftId&&(this._formData={}),(i||e.has("prefill"))&&(this.initDefaults({resetUnknownFields:i}),i&&this._resetForManifest(this._manifest),this.ensureManifestPlugins()),e.has("manifestRef")&&this._resolveManifestRef()}connectedCallback(){super.connectedCallback(),window.addEventListener(re,this._onSigning),this.ensureManifestPlugins()}disconnectedCallback(){window.removeEventListener(re,this._onSigning),super.disconnectedCallback()}_resetForManifest(e){let{defaultFormatId:i,hidePublishFormatSelector:r}=this;this.selectedPublishFormatId=Li(e,i,r),this._formatPicked=!1,this.errors={},this.successMessage="",this._expandedFields=new Set,this.dispatchFormChange()}async _resolveManifestRef(){if(this.manifest)return!0;if(!this.manifestRef)return!1;this.isResolvingManifestRef=!0;try{let e=await xe(this.manifestRef,this.relays);return e?(this.manifest=e.manifest,this.initDefaults({resetUnknownFields:!0}),this._resetForManifest(e.manifest),this.ensureManifestPlugins(),!0):!1}catch{return!1}finally{this.isResolvingManifestRef=!1}}async ensureManifestPlugins(){await O(this._manifest),this.requestUpdate()}initDefaults({resetUnknownFields:e=!1}={}){this._formData=Tt({manifest:this._manifest,prefill:this.prefill,currentFormData:this._formData,resetUnknownFields:e})}dispatchFormChange(){this.dispatchEvent(new CustomEvent("nostr-post-form-change",{detail:{formData:this._formData},bubbles:!0,composed:!0}))}handleFieldChange(e,i){let{[e]:r,...s}=this._formData;if(this._formData=i===void 0?s:{...s,[e]:i},this.errors[e]){let{[e]:o,...l}=this.errors;this.errors=l}let n=this._formatPicked?void 0:It(this._manifest,this._formData);n&&(this.selectedPublishFormatId=n),this.dispatchFormChange()}showError(e){this._submitError=e,super.showError(e)}applyValidationError(e){e&&(e.type==="manifest"?this.showError(e.message):(this.errors=e.errors,this.updateComplete.then(()=>this.shadowRoot?.querySelector(".field-error")?.scrollIntoView({block:"center"}))))}async _submitContext(){if(!this.manifest&&this.manifestRef&&!await this._resolveManifestRef())throw new Error("Failed to resolve manifestRef. Unable to submit post.");let e=await oe(this.pubkey,this.autoPublish);if(!e)throw new Error(this._m.signInToPublish);return{manifest:this._manifest,pubkey:e}}async _busy(e,i){if(!this.isSubmitting){this.successMessage="",this._submitError=void 0,this.isSubmitting=!0,this._submitStep=e;try{await i()}catch(r){this.showError(r instanceof Error?r.message:this._m.unknownError)}finally{this.isSubmitting=!1,this._submitStep=void 0}}}handleSubmit(e){return e.preventDefault(),this._busy(this._m.stepSigner,async()=>{this.errors={};let{manifest:i,pubkey:r}=await this._submitContext();this._submitStep=void 0,await Rt(this._m,l=>this._submitStep=l);let s=this._coordinate(i,this._formData,r);if("validationError"in s)return this.applyValidationError(s.validationError);if(nt(this._formData).length)return this.showError(this._m.filesElsewhere);let{bundle:n,addressableDTag:o}=s;this.autoPublish?await this._publishOrQueue(i,r):(this.dispatchCustomEvent("nostr-post-submit",{bundle:n,dTag:o,formData:{...this._formData},manifest:i}),this.successMessage=this._m.created),this._formData={},this.draftId&&vi(this.draftId),this.draftId=this._sendAt=void 0})}async _publishOrQueue(e,i){let{published:r,queued:s}=await hi(this,this._formData,i,()=>this._publish(e,i),{sendAt:this._sendAt,signLater:{manifest:e,options:this._coordinateOptions,relays:this.relays}});s?this.dispatchCustomEvent("nostr-post-queued",s):this.dispatchCustomEvent("nostr-post-published",r.events);let n=Bi(r,this._m);this.successMessage=s?bi(s,this._m):n.success,n.error&&this.showError(n.error)}_saveDraft(){let e=this.manifest??this.manifestRef??W,{pubkey:i,autoPublish:r,dTag:s,draftId:n,_formData:o}=this;return this._busy(this._m.savingDraft,async()=>{let l=await fi({pubkey:i,autoPublish:r,manifest:e,formData:o,dTag:s,draftId:n});if(!l)return this.showError(this._m.signInToPublish);this.draftId=l.id,this.successMessage=this._m.draftSaved,this.dispatchCustomEvent("nostr-post-draft-saved",l)})}get _coordinateOptions(){let{selectedPublishFormatId:e,manifestRef:i,dTag:r,extraTags:s}=this;return{selectedFormatId:e,manifestRef:i,dTag:r,extraTags:s,...this._replyTarget}}_coordinate(e,i,r){return Mt(e,i,{pubkey:r,...this._coordinateOptions})}_publish(e,i){return Ct({manifest:e,formData:this._formData,pubkey:i,relays:this.relays,coordinate:r=>this._coordinate(e,r,i),messages:this._m,onStep:r=>{this._submitStep=r},isSigning:()=>this._signing})}get _replyTarget(){let{replyToEventId:e,replyToPubkey:i,rootEventId:r,rootPubkey:s,rootAddress:n}=this;return{replyToEventId:e,replyToPubkey:i,rootEventId:r,rootPubkey:s,rootAddress:n}}render(){let e=this._manifest,i=te(e),r={formData:this._formData,errors:this.errors,expandedFields:this._expandedFields,manifest:e,activeKinds:Ze(e,{selectedFormatId:this.selectedPublishFormatId||void 0}),pubkey:this.pubkey,uploadLater:this.uploadLater,completionMessages:this._m,getFormData:()=>this._formData,isReadonly:n=>kt(n,this.readonlyFields),onFieldChange:(n,o)=>this.handleFieldChange(n,o),onToggleExpanded:n=>{let o=new Set(this._expandedFields);this._expandedFields.has(n)?o.delete(n):o.add(n),this._expandedFields=o}},s=this.showReplyTarget||this.editableReplyTarget;return a`
      <div class="composer np-card np-outlined" part="container">
        ${this.hideHeader?"":Ii(e.metadata,this)}
        ${this.successMessage?a`<div class="np-message np-success" role="status">${this.successMessage}</div>`:""}
        ${Ci(e,this.errors,this.excludeFields,this.prefill)}
        <form novalidate @submit=${this.handleSubmit}>
          ${Ni(i,this.selectedPublishFormatId,this.hidePublishFormatSelector,n=>{this.selectedPublishFormatId=n,this._formatPicked=!0})}
          ${s?Oi({target:this._replyTarget,readonly:!this.editableReplyTarget,onUpdate:(n,o)=>this[n]=St(o)}):""}
          ${Ri(e,r,this.excludeFields,this.prefill)}
          ${this.autoPublish?ji(e,this._formData,(n,o)=>this.handleFieldChange(n,o)):""}
          ${Gi({isSubmitting:this.isSubmitting,isResolvingManifestRef:this.isResolvingManifestRef,step:this._signing?this._m.stepSigning:this._submitStep,error:this._submitError,invalidFields:Nt(e,this.errors),messages:this._m,onSaveDraft:this.drafts?()=>{this._saveDraft()}:void 0,composer:this,sendAt:this.schedule?{value:this._sendAt,onChange:n=>this._sendAt=n}:void 0})}
        </form>
      </div>
    `}};f([d({type:Object})],h.prototype,"manifest",void 0);f([d({attribute:!1})],h.prototype,"messages",void 0);f([d({type:String})],h.prototype,"pubkey",void 0);f([d({type:String,attribute:"manifest-ref"})],h.prototype,"manifestRef",void 0);f([d({type:String,attribute:"d-tag"})],h.prototype,"dTag",void 0);f([d({type:Boolean,attribute:"auto-publish"})],h.prototype,"autoPublish",void 0);f([d({type:Array})],h.prototype,"relays",void 0);f([d({type:Array,attribute:"exclude-fields"})],h.prototype,"excludeFields",void 0);f([d({type:Array,attribute:"readonly-fields"})],h.prototype,"readonlyFields",void 0);f([d({type:Object})],h.prototype,"prefill",void 0);f([d({type:String,attribute:"reply-to-event-id"})],h.prototype,"replyToEventId",void 0);f([d({type:String,attribute:"reply-to-pubkey"})],h.prototype,"replyToPubkey",void 0);f([d({type:String,attribute:"root-event-id"})],h.prototype,"rootEventId",void 0);f([d({type:String,attribute:"root-pubkey"})],h.prototype,"rootPubkey",void 0);f([d({type:String,attribute:"root-address"})],h.prototype,"rootAddress",void 0);f([d({type:Boolean,attribute:"show-reply-target"})],h.prototype,"showReplyTarget",void 0);f([d({type:Boolean,attribute:"hide-header"})],h.prototype,"hideHeader",void 0);f([d({type:Boolean,attribute:"hide-menu"})],h.prototype,"hideMenu",void 0);f([d({type:Boolean,attribute:"editable-reply-target"})],h.prototype,"editableReplyTarget",void 0);f([d({type:Boolean,attribute:"hide-publish-format-selector"})],h.prototype,"hidePublishFormatSelector",void 0);f([d({type:String,attribute:"default-format-id"})],h.prototype,"defaultFormatId",void 0);f([d({type:String,attribute:"extra-tags"})],h.prototype,"extraTags",void 0);f([d({type:Boolean})],h.prototype,"drafts",void 0);f([d({type:String,attribute:"draft-id"})],h.prototype,"draftId",void 0);f([d({type:Boolean})],h.prototype,"schedule",void 0);f([d({type:Boolean,attribute:"upload-later"})],h.prototype,"uploadLater",void 0);f([d()],h.prototype,"space",void 0);f([u()],h.prototype,"_sendAt",void 0);f([u()],h.prototype,"_formData",void 0);f([u()],h.prototype,"errors",void 0);f([u()],h.prototype,"isSubmitting",void 0);f([u()],h.prototype,"successMessage",void 0);f([u()],h.prototype,"_submitStep",void 0);f([u()],h.prototype,"_signing",void 0);f([u()],h.prototype,"_submitError",void 0);f([u()],h.prototype,"_expandedFields",void 0);f([u()],h.prototype,"isResolvingManifestRef",void 0);f([u()],h.prototype,"selectedPublishFormatId",void 0);h=f([x("nostr-post-composer")],h);var fe={edit:"Edit",close:"Close",save:"Publish the changes",saving:"Publishing...",suggestHint:"You didn't publish this, so your changes go out as a comment: applied where you're one of its editors, shown as a suggestion otherwise.",suggestSubmit:"Suggest the changes",suggestSubmitting:"Sending..."};function zi(t,e,i,r,s=fe){return e?a`
    <button type="button" class="view-edit-button np-button np-small" part="button" @click=${()=>r(t)}>
      ${i?s.close:s.edit}
    </button>
  `:p}function Vi(t,e){if(!e.showInlineComposer)return p;let{effectiveManifest:i,editPubkey:r,onComposerClose:s,messages:n}=e;if(r===void 0)return p;let o=t.tags.find(m=>m[0]==="d")?.[1],l=i?zt(t,i):void 0,c=i?.publishFormats?.find(m=>m.kinds.includes(t.kind));if(xt(t.kind)&&r===t.pubkey)return a`
      <div class="view-inline-composer">
        <nostr-post-composer
          .manifest=${i}
          .dTag=${o}
          .space=${ct(t)}
          .prefill=${l}
          .defaultFormatId=${c?.id}
          .messages=${{submit:n.save,submitting:n.saving}}
          auto-publish
          @nostr-post-published=${()=>s()}
        ></nostr-post-composer>
      </div>
    `;let g=r===t.pubkey;return a`
    <div class="view-inline-composer">
      ${g?p:a`<p class="view-edit-hint np-hint">${n.suggestHint}</p>`}
      <nostr-post-composer
        .manifest=${i}
        .prefill=${l}
        .pubkey=${r||void 0}
        .defaultFormatId=${c?.id}
        .messages=${g?{submit:n.save,submitting:n.saving}:{submit:n.suggestSubmit,submitting:n.suggestSubmitting}}
        @nostr-post-submit=${m=>{Kr(m,t,l??{},e)}}
      ></nostr-post-composer>
    </div>
  `}async function Kr(t,e,i,r){let s=r.effectiveManifest;if(!s)return;let{bundle:n}=t.detail,o=n.metadata?.sourceForm??{},l=await Vt({event:e,manifest:s,values:o,original:i});l.success?r.onComposerClose():r.onError(l.error.message)}var Hi={suggestions:t=>t===1?"1 suggested change":`${t} suggested changes`,showWith:"Show with this change",showWithout:"Show without it"},Wr=t=>t.content.split(`
`).flatMap(e=>{let i=Ot(e);return i?[i]:[]}),qi=(t,{accepted:e,onToggle:i,messages:r})=>t.length===0?p:a`
    <details class="view-updates view-suggestions">
      <summary class="view-updates-summary">${r.suggestions(t.length)}</summary>
      <ul class="view-updates-list">
        ${t.map(s=>{let n=s.id,o=n!==void 0&&e.has(n);return a`<li>
            <span class="view-suggestion-author" title=${s.pubkey}
              >${B(s.pubkey)}</span
            >:
            ${Wr(s).map(l=>a`<span class="view-suggestion-line"><strong>${l.fieldId}</strong>: ${l.rawValue}</span>`)}
            ${n?a`<button
                    type="button"
                    class="view-suggestion-toggle np-chip"
                    part="chip"
                    aria-pressed=${o?"true":"false"}
                    @click=${()=>i(n)}
                  >
                    ${o?r.showWithout:r.showWith}
                  </button>`:p}
          </li>`})}
      </ul>
    </details>
  `;var Yr=/(https?:\/\/[^\s<>"']+)|(nostr:((?:npub|nprofile|note|nevent|naddr)1[023456789acdefghjklmnpqrstuvwxyz]+))|(?<![\w&/#])#([\w\u0080-￿][\w\u0080-￿-]*)/giu,Xr=/[.,;:!?)\]}'"]+$/,Qr=/\.(png|jpe?g|gif|webp|svg|avif)(\?|#|$)/i,Jr=/\.(mp4|webm|mov|m4v|mkv)(\?|#|$)/i,Zr=t=>{let e=new Map;for(let i of t){if(i[0]!=="imeta")continue;let r=i.slice(1),s=r.find(o=>o.startsWith("url "))?.slice(4),n=r.find(o=>o.startsWith("m "))?.slice(2)??"";s&&(n.startsWith("video/")?e.set(s,"video"):(n.startsWith("image/")||!n)&&e.set(s,"image"))}return e},es=(t,e)=>{let i=e.get(t);if(i)return i;let r=t.split("#")[0]??t;if(Qr.test(r))return"image";if(Jr.test(r))return"video"},Ki=(t,e)=>{if(!e)return;let i=t[t.length-1];i?.type==="text"?t[t.length-1]={type:"text",text:i.text+e}:t.push({type:"text",text:e})},Ue=(t,e=[])=>{let i=Zr(e),r=[],s=0;for(let n of t.matchAll(Yr)){let o=n.index??0,[l,c,g,m,w]=n;if(Ki(r,t.slice(s,o)),s=o+l.length,c){let S=c.replace(Xr,"");s=o+S.length,r.push({type:"url",url:S,media:es(S,i)})}else if(g&&m){let S=m.toLowerCase();r.push({type:"nostr",uri:g,id:S,...gt(S)})}else w&&r.push({type:"hashtag",tag:w})}return Ki(r,t.slice(s)),r},Wi=t=>[...new Set(t.flatMap(e=>e.type==="nostr"&&e.pubkey?[e.pubkey]:[]))],Yi=t=>[...new Set(t.flatMap(e=>e.type==="nostr"?e.relays??[]:[]))],Xi=(t,e)=>{let i=e.toLowerCase();return t.some(r=>r.type==="url"&&r.url===e||r.type==="hashtag"&&r.tag.toLowerCase()===i||r.type==="nostr"&&(r.id===i||r.pubkey===i))};var ts=t=>{let e=t.tags.find(i=>i[0]==="d")?.[1];return t.kind>=3e4&&t.kind<4e4&&e!==void 0?`${t.kind}:${t.pubkey}:${e}`:t.id};function Qi(t,e){let i=ts(t);return!e||!i?p:_t(e).map(r=>{let s=y(r.tagName);return _`<${s} class="view-action" .target=${i} .manifest=${e}></${s}>`})}var je="https://njump.me/",is=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),rs=t=>t.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>").replace(/`([^`]+)`/g,'<code class="note-code">$1</code>').replace(/^### (.*?)$/gm,'<h4 class="note-heading">$1</h4>').replace(/^## (.*?)$/gm,'<h3 class="note-heading">$1</h3>').replace(/^# (.*?)$/gm,'<h2 class="note-heading">$1</h2>').replace(/\n/g,"<br>"),ss=t=>t.replace(/^https?:\/\/(www\.)?/i,"").replace(/\/$/,""),ns=t=>t.length>20?`${t.slice(0,12)}\u2026${t.slice(-6)}`:t,os=(t,e)=>{let i=t.pubkey?e?.get(t.pubkey):void 0,r=i?.display_name||i?.name;return r?`@${r}`:ns(t.id)},as=async(t,e)=>{let i=t.target,r=i.dataset.original??i.getAttribute("src")??"";if(!e||!He(r))return;i.dataset.original=r;let s=Number(i.dataset.tried??0),n=await Ke(e).catch(()=>[]),o=qe(r,n)[s];o&&(i.dataset.tried=String(s+1),i.src=o)},ls=(t,e)=>{switch(t.type){case"text":return a`${ti(rs(is(t.text)))}`;case"url":return t.media==="image"?a`<a class="note-media" href=${t.url} target="_blank" rel="noopener noreferrer"
          ><img
            src=${t.url}
            alt=""
            loading="lazy"
            referrerpolicy="no-referrer"
            @error=${i=>{as(i,e.author)}}
        /></a>`:t.media==="video"?a`<video class="note-media" src=${t.url} controls preload="metadata"></video>`:ps(t.url);case"hashtag":return a`<span class="note-hashtag">#${t.tag}</span>`;case"nostr":{let i=t.id.startsWith("naddr1")?ft(t.id):void 0,r=i?$t(Number(i.split(":")[0])):void 0;if(i&&r){let s=y(r.tagName);return _`<${s} class="note-embed" .address=${i}></${s}>`}return a`<a
        class="note-link"
        href=${`${e.nostrLinkBase??je}${t.id}`}
        target="_blank"
        rel="noopener noreferrer"
        title=${t.id}
        >${os(t,e.profiles)}</a
      >`}}},ps=t=>{let e=wt(t);if(e){let i=y(e.tagName);return _`<${i} class="note-embed" .url=${t}></${i}>`}return a`<a class="note-link" href=${t} target="_blank" rel="noopener noreferrer"
    >${ss(t)}</a
  >`},Ji=(t,e={})=>a`<div class="note-text">${t.map(i=>ls(i,e))}</div>`;var ds=(t,e)=>{let i=e.split("."),r=t;for(let s of i){if(r==null||typeof r!="object")return;r=r[s]}return r},cs=(t,e)=>t.type==="enum"&&typeof e=="string"?I(t,e):String(e),us=t=>t.uiPlugin==="markdown",Be=(t,e,i,r)=>{let s=a`<span class="linked-field-label" title=${C(ie(t))}
    >${A(t)}:</span
  >`;if(!r?.viewTagName)return{card:!1,template:a`<div class="linked-field">${s} <span>${cs(t,e)}</span></div>`};let n=y(r.viewTagName),o=i.cards&&!us(t),l=_`<${n}
    .value=${e}
    .field=${t}
    .author=${i.author}
    .address=${i.address}
    ?grid-items=${o}
  ></${n}>`;return o?{card:!0,template:l}:i.cards?{card:!1,template:a`<div class="linked-text">${l}</div>`}:{card:!1,template:a`<div class="linked-field">${s} ${l}</div>`}},ms=(t,e,i)=>{let r=t[1],s=e.uiPlugin?$.get(e.uiPlugin):void 0,n=r;return s?.deserializeValue?n=s.deserializeValue(r,e):e.type==="number"&&(n=Number(r)),Be(e,n,i,s)},hs=t=>{let e=new Map;for(let i of t)for(let r of H(i)){if(r.target!=="tag"||!r.tagName)continue;let s=e.get(r.tagName)??[];s.push(i),e.set(r.tagName,s)}return e},fs=(t,e)=>{let i=new Map;for(let r of t){if(!r[1]||!e.has(r[0]))continue;let s=i.get(r[0])??[];s.push(r),i.set(r[0],s)}return i},gs=(t,e,i,r)=>{let s=t?.resolveFromTags?.(r,e);if(s!==void 0)return s;if(e.uiPlugin==="geo"&&i.length>1)return i.map(n=>n[1]).reduce((n,o)=>n.length>=o.length?n:o);if(i.length>1||e.uiPlugin==="hashtag"||e.uiPlugin==="media")return i.map(n=>n[1])},vs=(t,e,i)=>{let r=hs(e),s=fs(t,r),n=[];for(let[o,l]of s){let c=r.get(o)??[];for(let g of c){if(g.visibility?.view==="hidden")continue;let m=g.uiPlugin?$.get(g.uiPlugin):void 0,w=gs(m,g,l,t);if(w!==void 0){n.push(Be(g,w,i,m));continue}n.push(ms(l[0],g,i))}}return n},bs=(t,e,i)=>{let r=[];for(let s of t){if(s.visibility?.view==="hidden")continue;let n=!Array.isArray(s.mapTo)&&s.mapTo.path?ds(e,s.mapTo.path):e[s.id];if(n==null)continue;let o=s.uiPlugin?$.get(s.uiPlugin):void 0;r.push(Be(s,n,i,o))}return r},ys=t=>{if(t.kind<3e4||t.kind>=4e4||!t.pubkey)return;let e=t.tags.find(i=>i[0]==="d")?.[1]??"";return`${t.kind}:${t.pubkey}:${e}`},Zi=(t,e)=>{let i=[],r=q(e,t.kind,[t.kind]);if(r.length===0)return[];let s={author:t.pubkey||void 0,address:ys(t),cards:e.viewLayout==="cards"},n=r.filter(m=>m.mapTo.target==="content");if(n.length>0&&we(t.kind)&&t.content)try{let m=JSON.parse(t.content);i.push(...bs(n,m,s))}catch{}let l=r.filter(m=>m.mapTo.target==="tag"&&m.mapTo.tagName);l.length>0&&i.push(...vs(t.tags,l,s));let c=i.filter(m=>!m.card).map(m=>m.template),g=i.filter(m=>m.card).map(m=>m.template);return g.length>0?[...c,a`<div class="view-cards">${g}</div>`]:c},er=(t,e)=>{if(t.length===0||!e)return"";let i=[];for(let r of t)i.push(...Zi(r,e));return i.length===0?"":a` <div class="linked-data">${i}</div> `},tr=(t,e)=>{if(!e)return"";let i=Zi(t,e);return i.length===0?"":a`${i}`},ir=(t,e)=>!e||!we(t.kind)?!1:q(e,t.kind,[t.kind]).some(i=>i.mapTo.target==="content");var Ge={allData:t=>`All data (${t} tag${t===1?"":"s"})`,kind:"Kind",author:"Author",eventId:"Event ID",created:"Created",tags:"Tags",content:"Content",shownWithManifest:(t,e)=>`Shown with "${t}" by ${e}`};function rr(t,e){return a`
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
        ${t.tags.map(i=>a`<span class="tag np-chip" part="chip"><span class="tag-name">${i[0]}:</span> ${i.slice(1).join(", ")}</span>`)}
      </div>
      ${t.content?a`<h4>${e.content}</h4><pre>${t.content}</pre>`:""}
    </details>
  `}var sr=(t,e)=>t?a`<div class="view-manifest-note">
        ${e.shownWithManifest(t.manifest.id,B(t.pubkey??""))}
      </div>`:p;var _s=t=>$.get(t.uiPlugin)?.viewTagName,$s=(t,e)=>{let i=t.target;if(!i.open||i.querySelector("nostr-wiki-view"))return;let r=document.createElement("nostr-wiki-view");r.entityId=e,i.appendChild(r)},ws=(t,e)=>{let i=_s(t);if(i){let r=y(i);return[_`<div class="post-role">
        <div class="post-role-label">${A(t)}</div>
        <${r} .value=${e} .field=${t} .hideLabel=${!0}></${r}>
      </div>`]}return[e].flat().flatMap(r=>{if(r.dTag){let s=r.dTag;return[a`<details class="post-role" @toggle=${n=>$s(n,s)}>
          <summary>${A(t)}: ${s}</summary>
        </details>`]}return r.displayName?[a`<div class="post-role">${A(t)}: ${r.displayName}</div>`]:[]})};function nr(t,e){if(!e)return{text:t.content,rows:p,tags:t.tags,fields:[]};let{text:i,values:r,tags:s}=At(t,e.fields),n=e.fields.flatMap(o=>o.id in r?ws(o,r[o.id]):[]);return{text:i,rows:n.length>0?a`${n}`:p,tags:s,fields:Object.keys(r)}}var or=t=>{let e=t.find(i=>i[0]==="proxy"&&i[1]);return e?.[1]?{id:e[1],protocol:e[2]??"web"}:void 0},ge=t=>/^https?:\/\//i.test(t),xs=t=>{let e=/^at:\/\/([^/]+)\/app\.bsky\.feed\.post\/([^/?#]+)/.exec(t);return e?`https://bsky.app/profile/${e[1]}/post/${e[2]}`:void 0},Ss=t=>{let e=t.indexOf("#");if(e<0)return ge(t)?t:void 0;let i=decodeURIComponent(t.slice(e+1));if(ge(i))return i;let r=t.slice(0,e);return ge(r)?r:void 0},ar=t=>t.protocol==="atproto"?xs(t.id):t.protocol==="rss"?Ss(t.id):ge(t.id)?t.id:void 0,lr=t=>/^[a-z][a-z0-9+.-]*:\/\/(?:[^/?#@]*@)?([^/?#:]+)/i.exec(t)?.[1]?.replace(/^www\./i,"")??t;var pr={importedFrom:t=>`Imported from ${t}`},dr=(t,e)=>{let i=or(t);if(!i)return p;let r=ar(i),s=r?lr(r):i.protocol;return a`<div class="view-source np-hint" part="source">
    ${r?a`<a href=${r} target="_blank" rel="noopener noreferrer">${e.importedFrom(s)}</a>`:e.importedFrom(s)}
  </div>`};var cr=P`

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

`;var Es=t=>new Set(t.fields.filter(e=>H(e).some(i=>i.tagName==="proxy")).map(e=>e.id)),Ps=(t,e)=>{let i=new Map;if(!t)return i;let r=Es(t);for(let s of q(t,e,[e]))if(!(Array.isArray(s.mapTo)||r.has(s.id))&&s.mapTo.target==="tag"&&s.mapTo.tagName){let n=i.get(s.mapTo.tagName)??[];n.push(s),i.set(s.mapTo.tagName,n)}return i},ks=(t,e,i)=>{let r=new Map;for(let[s,n]of t)!s||!n||!e.has(s)||Xi(i,n)||r.set(s,[...r.get(s)??[],n]);return r},Ts=(t,e,i)=>t.deserializeValue?t.deserializeValue(i,e):e.type==="number"?Number(i):i,Ds=(t,e,i,r)=>{let s=t.resolveFromTags?.(r,e);return s!==void 0?s:e.uiPlugin==="geo"?i.reduce((n,o)=>n.length>=o.length?n:o):i.length>1||e.uiPlugin==="hashtag"||e.uiPlugin==="media"?i:Ts(t,e,i[0]??"")},As=new Set(["text","textarea","number","select"]),Fs=(t,e,i)=>{if(e==="title")return a`<div class="tag-title">${i.map(s=>I(t,s)).join(", ")}</div>`;let r=i.map((s,n)=>{let o=n>0?", ":"";return/^https?:\/\/\S+$/.test(s)?a`${o}<a href=${s} target="_blank" rel="noopener noreferrer">${s}</a>`:a`${o}${I(t,s)}`});return a`<div class="tag-row"><span class="tag-label">${A(t)}:</span> ${r}</div>`},Ms=(t,e,i,r,s)=>{let n=$.get(t.uiPlugin);if(!n){let c=t.metadata?.multiple===!0?i:i.slice(0,1);return As.has(t.uiPlugin)?Fs(t,e,c):void 0}if(!n.viewTagName)return;let o=Ds(n,t,i,r),l=y(n.viewTagName);return _`<${l} .value=${o} .field=${t} .author=${s}></${l}>`},Rs=({kind:t,manifest:e,tags:i,tokens:r,excludeFields:s,author:n})=>{let o=Ps(e,t),l=[],c=[];for(let[g,m]of ks(i,o,r))for(let w of o.get(g)??[]){if(w.visibility?.view==="hidden"||s?.includes(w.id))continue;let S=Ms(w,g,m,i,n);S&&(g==="title"?c.push(S):l.push({fieldId:w.id,template:S}))}return{titles:c,entries:l}},Cs=(t,e)=>t?.fields.find(i=>H(i).some(r=>r.kind===e&&r.target==="content")),Ns=(t,e,i)=>{let r=t?$.get(t.uiPlugin)?.viewTagName:void 0;if(t&&r&&e){let s=y(r);return _`<${s} .value=${e} .field=${t}></${s}>`}return i&&i!==p?a`${i}`:void 0},ur=({kind:t,manifest:e,tags:i,tokens:r,excludeFields:s,author:n,content:o,text:l})=>{let{titles:c,entries:g}=Rs({kind:t,manifest:e,tags:i,tokens:r,excludeFields:s,author:n}),m=Cs(e,t),w=Ns(m,l,o);w&&g.push({fieldId:m?.id??"",template:w});let S=e?et(e):[],j=V=>S.indexOf(V),hr=[...g].sort((V,fr)=>j(V.fieldId)-j(fr.fieldId));return[...c,...hr.map(V=>V.template)]};var mr=(t,e)=>{let i=Gt(t,e);return i.length===0?p:a`
    <details class="view-updates">
      <summary class="view-updates-summary">
        ${i.length} applied update${i.length>1?"s":""}
      </summary>
      <ul class="view-updates-list">
        ${i.map(r=>a`<li><strong>${r.fieldId}</strong>: ${r.rawValue}</li>`)}
      </ul>
    </details>
  `};var b=function(t,e,i,r){var s=arguments.length,n=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,i):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,i,r);else for(var l=t.length-1;l>=0;l--)(o=t[l])&&(n=(s<3?o(n):s>3?o(e,i,n):o(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n},v=class extends G{static{this.styles=[Y,cr]}_toggleSuggestion(e){let i=new Set(this._accepted);i.delete(e)||i.add(e),this._accepted=i}constructor(){super(),this._showInlineComposer=!1,this._accepted=new Set,this.nostrLinkBase=je,this._mentionProfiles=new Map,this.showTags=!1,this.showKind=!1}get effectiveManifest(){return this.manifest??this._resolvedManifest??W}get allLinkedEvents(){return this.linkedEvents??this._fetchedLinkedEvents??[]}updated(e){super.updated(e),(e.has("event")||e.has("manifest"))&&this.event&&(this.manifest||this._tryFetchManifest(),this._ensureManifestPlugins(),this.linkedEvents||this._tryFetchLinkedEvents(),this._tryFetchAuthorProfile(),this._fetchMentionProfiles())}connectedCallback(){super.connectedCallback(),this._ensureManifestPlugins()}async _ensureManifestPlugins(){await O(this.effectiveManifest),this.requestUpdate()}async _tryFetchAuthorProfile(){if(!this.event?.pubkey)return;let e=this.event.pubkey;if(this._lastFetchedProfilePubkey===e)return;this._lastFetchedProfilePubkey=e;let i=await Ee(e);this.event?.pubkey===e&&(this._authorProfile=i)}async _fetchMentionProfiles(){let e=this.event,i=e?Ue(e.content):[],r=Wi(i);if(r.length===0)return;let s=await Pe(r,{hints:Yi(i)});this.event===e&&(this._mentionProfiles=s)}async _tryFetchManifest(){let e=this.event;if(!e)return;let i=e.id??JSON.stringify(e.tags);if(this._lastManifestLookup!==i){this._lastManifestLookup=i;try{let r=await Se(e);if(this.event!==e||!r)return;this._resolvedManifest=r.manifest,this._manifestSource=r.source==="other"?r:void 0}catch(r){console.warn("Failed to auto-fetch manifest from relay:",r)}}}async _tryFetchLinkedEvents(){let{event:e,effectiveManifest:i}=this,r=`${e?.id}:${i?.id}`;if(!e||!i||this._lastFetchedLinkedId===r)return;this._lastFetchedLinkedId=r;let s=await Ht(e,i);s.length>0&&this.event===e&&(this._fetchedLinkedEvents=s)}formatTimestamp(e){return new Date(e*1e3).toLocaleString()}authorDisplayName(e){return Et(this._authorProfile,e)}handleEditRequest(e){let i=e.tags.find(s=>s[0]==="d")?.[1];if(!this.dispatchCustomEvent("nostr-post-edit-request",{event:e,dTag:i},{cancelable:!0}).defaultPrevented){let s=!this._showInlineComposer;this._showInlineComposer=s,s&&this._editPubkey===void 0&&ke().then(n=>{this._editPubkey=n},()=>{this._editPubkey=""})}}get editState(){return{showInlineComposer:this._showInlineComposer,editPubkey:this._editPubkey,effectiveManifest:this.effectiveManifest,onComposerClose:()=>{this._showInlineComposer=!1},onError:e=>this.showError(e),messages:{...fe,...this.messages}}}render(){if(!this.event)return a`<div class="error">
        No event provided. Please set the event property.
      </div>`;let e=jt(this.event,this.effectiveManifest,this.interactionEvents,this.trustedEditors,this._accepted),{kind:i,created_at:r,pubkey:s}=e,n=nr(e,this.effectiveManifest),{text:o,rows:l,tags:c}=n,g=!!(this.showKind||this.showTags),m=tr(e,this.effectiveManifest),w=ir(e,this.effectiveManifest)&&!!m,S=Ue(o,c);return a`
      <div class="view np-card np-outlined" part="card">
        <div class="view-header" part="header">
          ${this.showKind?a`<span class="np-badge np-primary" part="badge">Kind ${i}</span>`:""}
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
          <span class="view-author" title=${s}>${this.authorDisplayName(s)}</span>
          ${g?a`<span class="view-pubkey" title=${s}>${B(s)}</span>`:""}
          <span class="view-timestamp"
            >${this.formatTimestamp(r)}</span
          >
          <nostr-post-private .event=${e}></nostr-post-private>
          ${Qi(e,this.effectiveManifest)}
          ${this.hideMenu?"":mi(e,this.menuMessages)}
        </div>

        <div class="view-content" part="content">
          ${w?m:ur({kind:i,manifest:this.effectiveManifest,tags:c,tokens:S,excludeFields:[...this.excludeFields??[],...n.fields],author:s,text:o,content:o?Ji(S,{nostrLinkBase:this.nostrLinkBase,profiles:this._mentionProfiles,author:s}):p})} ${l}
          ${dr(c,{...pr,...this.messages})}
        </div>
        ${this.manifest?p:sr(this._manifestSource,{...Ge,...this.messages})}

        ${er(this.allLinkedEvents,this.effectiveManifest)}
        ${mr(this.interactionEvents,Ut(this.event,this.trustedEditors))}
        ${qi(Bt(this.event,this.interactionEvents,this.trustedEditors),{accepted:this._accepted,onToggle:j=>this._toggleSuggestion(j),messages:{...Hi,...this.messages}})}
        ${g?rr(e,{...Ge,...this.messages}):""}
        ${zi(e,this.editable,this._showInlineComposer,j=>this.handleEditRequest(j),{...fe,...this.messages})}
        ${Vi(e,this.editState)}
      </div>
    `}};b([d({type:Object})],v.prototype,"event",void 0);b([d({type:Object})],v.prototype,"manifest",void 0);b([d({type:Array})],v.prototype,"linkedEvents",void 0);b([d({type:Array,attribute:!1})],v.prototype,"interactionEvents",void 0);b([d({type:Boolean})],v.prototype,"editable",void 0);b([u()],v.prototype,"_showInlineComposer",void 0);b([u()],v.prototype,"_editPubkey",void 0);b([u()],v.prototype,"_accepted",void 0);b([d({type:Boolean,attribute:"show-tags"})],v.prototype,"showTags",void 0);b([d({type:Boolean,attribute:"show-kind"})],v.prototype,"showKind",void 0);b([d({attribute:!1})],v.prototype,"messages",void 0);b([d({attribute:"nostr-link-base"})],v.prototype,"nostrLinkBase",void 0);b([d({type:Array,attribute:!1})],v.prototype,"trustedEditors",void 0);b([d({type:Array,attribute:"exclude-fields"})],v.prototype,"excludeFields",void 0);b([d({type:Boolean,attribute:"hide-menu"})],v.prototype,"hideMenu",void 0);b([d({attribute:!1})],v.prototype,"menuMessages",void 0);b([u()],v.prototype,"_resolvedManifest",void 0);b([u()],v.prototype,"_fetchedLinkedEvents",void 0);b([u()],v.prototype,"_manifestSource",void 0);b([u()],v.prototype,"_authorProfile",void 0);b([u()],v.prototype,"_mentionProfiles",void 0);v=b([x("nostr-post-view")],v);export{Y as a,G as b,Gs as c,le as d,Ri as e,X as f,O as g,ri as h,N as i,ni as j,E as k,mi as l,hi as m,xr as n,Sr as o,vi as p,Ui as q,Pr as r,eo as s,me as t,h as u,fe as v,Hi as w,v as x};
/*! Bundled license information:

lit-html/async-directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/ref.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=chunk-IXTMRGH5.js.map
