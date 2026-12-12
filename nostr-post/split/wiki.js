import{a as C,d as Ie}from"./chunks/chunk-WOQGUO3H.js";import{a as Pe}from"./chunks/chunk-G2WPX2CK.js";import{b as $e,c as M,d as h,e as W,f as Y,g as N,h as D,i as H,j as J,k as Q,l as X}from"./chunks/chunk-67YMHVWZ.js";import{a as ge,f as be,j as xe,k as we,m as Ee}from"./chunks/chunk-XT4OLXCR.js";import{f as ye,t as _e,u as ve,z as ke}from"./chunks/chunk-HHWBWFWU.js";import"./chunks/chunk-PBX4S4NF.js";import{a as Je,b as O}from"./chunks/chunk-T2SR3SHI.js";import{A as m,B as tt,C as it,D as nt,E as rt,G as st,H as at,I as ot,J as lt,a as he,b as d,c as B,d as He,e as Qe,f as Xe,k as Ze,o as S,p as et,q as ue,y,z as _}from"./chunks/chunk-BCL2OBS5.js";import"./chunks/chunk-ALMGA4Y7.js";import"./chunks/chunk-DLB7RWLG.js";import"./chunks/chunk-A6YRLVAU.js";import"./chunks/chunk-XRFB4MPQ.js";import"./chunks/chunk-IJRLKGQQ.js";import"./chunks/chunk-MSWOGABT.js";import"./chunks/chunk-CZVQ5RHV.js";import"./chunks/chunk-Z76QEYHF.js";import{a as Te}from"./chunks/chunk-2IMXTCOH.js";import{b as z,c as me}from"./chunks/chunk-SEJYDMPU.js";import"./chunks/chunk-TK4JHKX4.js";import"./chunks/chunk-VIQ7L2FZ.js";import"./chunks/chunk-MQAJVXYV.js";import"./chunks/chunk-ECYVHMWA.js";import"./chunks/chunk-7N5NXUB7.js";import"./chunks/chunk-DK523ZSQ.js";import"./chunks/chunk-D5ZH46QQ.js";import"./chunks/chunk-6FFPCOS2.js";import"./chunks/chunk-VRZDX2EP.js";import"./chunks/chunk-DV3T4XLY.js";import"./chunks/chunk-JE5SCA6J.js";import"./chunks/chunk-76U4BQK3.js";import"./chunks/chunk-AUTKU3DR.js";import{b as Ye}from"./chunks/chunk-VBII5VCR.js";import{a as ze,b as Be}from"./chunks/chunk-OJ232SAX.js";import{a as G}from"./chunks/chunk-P3T2ZQMY.js";import"./chunks/chunk-DETAKSF4.js";import"./chunks/chunk-TW2ZKLBI.js";import"./chunks/chunk-DU374IZA.js";import"./chunks/chunk-LFMJBBEF.js";import"./chunks/chunk-4LHBBRQZ.js";import"./chunks/chunk-UEFROF55.js";import"./chunks/chunk-IUAXS7KH.js";import"./chunks/chunk-MMFXEE5Z.js";import"./chunks/chunk-HNWBY2CC.js";import"./chunks/chunk-2QHUSHEF.js";import"./chunks/chunk-EK7NM6EV.js";import{L as $,N as I,a as E,b as l,f as c,h as T,i as p,j as g}from"./chunks/chunk-YBRLNX5A.js";import{A as w,sa as fe}from"./chunks/chunk-V7ZTH4LS.js";import"./chunks/chunk-KVMUXFPB.js";var Le;function Se(i){Le=i}var Z=(i,e)=>Le?.(i,e);var Me=i=>!!i.unlinked&&!i.displayName,K=i=>i.some(Me)&&i.some(e=>!e.unlinked&&!e.displayName),ct=(i,e)=>e.filter(t=>t.pubkey===i.resolvedPubkey&&t.tags.some(n=>n[0]==="d"&&n[1]===i.dTag)).sort((t,n)=>n.created_at-t.created_at)[0],U=(i,e)=>{let t=i.find(Me);if(!t)return i;let n=new Set(t.externalIds),s=!1,r=i.flatMap(o=>{if(o===t)return[];let a=o.unlinked?void 0:ct(o,e);if(!a)return[o];let k=M(a),R=k.externalIds.filter(b=>n.has(b));for(let b of R)n.delete(b);return s=!0,[{...o,displayName:o.displayName??k.displayName,externalIds:[...new Set([...o.externalIds,...R])]}]});return s?n.size?[...r,{...t,externalIds:[...n]}]:r:i};async function q(i,e=m){if(!K(i))return i;let t=[...new Set(i.filter(s=>!s.unlinked).map(s=>s.dTag))],n=await w([{kinds:[_],"#d":t}],e).catch(()=>[]);return U(i,n)}var ee=i=>{let e=h(i).filter(t=>!t.unlinked&&t.dTag);return e.filter((t,n)=>e.findIndex(s=>s.dTag===t.dTag)===n)};async function te(i,e){let t=ee(i).map(r=>r.dTag),n=[...new Set(h(i).filter(r=>r.unlinked).flatMap(r=>r.externalIds??[]))],s=[...t.length?[{kinds:[_],"#d":t}]:[],...n.length?[{kinds:[_],"#i":n}]:[]];return s.length?await w(s,e).catch(()=>[]):[]}var ie=i=>{let e=new Map;for(let t of[...i].sort((n,s)=>n.created_at-s.created_at)){let n=t.tags.find(r=>r[0]==="d")?.[1],s=t.tags.find(r=>r[0]==="title")?.[1];n&&s&&e.set(n,s)}return e};var Ae=i=>i.tags.find(e=>e[0]==="d")?.[1]??"",Ne=(i,e)=>e.filter(t=>t.tags.some(n=>n[0]==="i"&&i.includes(n[1]??""))).sort((t,n)=>n.created_at-t.created_at)[0],De=(i,e)=>({dTag:Ae(i),resolvedPubkey:i.pubkey,externalIds:e.externalIds,...e.displayName?{displayName:e.displayName}:{}}),pt=(i,e)=>i.flatMap(t=>{if(!t.unlinked)return[t];if(t.displayName){let r=Ne(t.externalIds,e);return[r?De(r,t):t]}let n=t.externalIds.map(r=>Ne([r],e)),s=t.externalIds.filter((r,o)=>!n[o]);return[...n.flatMap((r,o)=>r?[De(r,{...t,displayName:"",externalIds:[t.externalIds[o]??""]})]:[]),...s.length?[{...t,externalIds:s}]:[]]}),dt=i=>/^https?:\/\/\S+$/.test(i),ne=(i,e=[],t)=>{let n=t?e.filter(a=>N(Ae(a),t)):e,s=pt(U(h(i),e),n),r=s.filter(a=>a.unlinked),o=a=>(a.externalIds??[]).filter(dt);return{linked:ee(s),named:r.flatMap(a=>a.displayName?[{name:a.displayName,links:o(a)}]:[]),links:[...new Set(r.filter(a=>!a.displayName).flatMap(o))]}};var A={searchPlaceholder:"Search entities\u2026",searchLabel:"Search for an entity",searching:"Searching\u2026",noResults:i=>`No entities found for "${i}"`,alreadyExists:i=>`"${i}" already exists (above).`,create:i=>`+ Create "${i}"`,createAnother:i=>`+ Create another "${i}"`,distinctSlug:"with a distinct slug",createDialogTitle:i=>`Create ${i??"entity"}`,addWithPost:"Add: published with the post",versions:i=>`${i} version${i===1?"":"s"}`,preview:"Preview",previewLabel:i=>`Preview ${i}`,remove:"Remove",close:"Close",noPage:"no page yet",createPage:"Create page",createOnPublish:i=>`Also create the page of ${i}`,nameOnly:"Only a name, no links: tick it if you are sure who it is",foundBy:i=>i==="link"?"found by its links: check it":"found by its name: check it",itsThem:"It's them",notThem:"Not them",checkFound:i=>`Check that the page found for ${i} is theirs (\u{1F441} next to it)`},re={openPage:"Open page"};var P=function(i,e,t,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,n);else for(var a=i.length-1;a>=0;a--)(o=i[a])&&(r=(s<3?o(r):s>3?o(e,t,r):o(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},ft=i=>i.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,""),Fe=i=>i.map(e=>l`<a href=${e} target="_blank" rel="noopener noreferrer">${ft(e)}</a>`),v=class extends I{constructor(){super(...arguments),this.hideLabel=!1,this.messages={},this._pages=[]}static{this.styles=[...$,E`
    :host { display: block; margin: 0.5rem 0; font-size: var(--np-text-md); }
    .label { color: var(--np-color-on-surface-variant); margin-bottom: 0.25rem; }
    details, .named, .links { margin: 0.25rem 0; }
    summary { cursor: pointer; font-weight: 500; }
    .named { font-weight: 500; }
    .named a, .links a, .open { font-weight: 400; color: var(--np-color-primary); margin-left: 0.375rem; }

  `]}get _config(){return this.field?.metadata??{}}updated(e){if(!e.has("value"))return;let t=this.value;te(t,this._config.relays??m).then(n=>{this.value===t&&(this._pages=n)})}_open(e,t){let n=e.target;if(!n.open||n.querySelector("nostr-wiki-view"))return;let s=document.createElement("nostr-wiki-view");s.entityId=t.dTag,s.manifest=d(this._config.entityManifest),this._config.relays&&(s.relays=this._config.relays),n.appendChild(s)}_pageLink(e,t){let n=Z(e,t);if(!n)return c;let s={...re,...this.messages};return l`<a class="open" part="link" href=${n} @click=${r=>r.stopPropagation()}
      >${s.openPage}</a
    >`}render(){let e=d(this._config.entityManifest),t=e?y(e):void 0,{linked:n,named:s,links:r}=ne(this.value,this._pages,t);if(!n.length&&!s.length&&!r.length)return c;let o=ie(this._pages);return l`
      ${this.field&&!this.hideLabel?l`<div class="label">${fe(this.field)}</div>`:c}
      ${n.map(a=>l`
          <details @toggle=${k=>this._open(k,a)}>
            <summary>
              ${o.get(a.dTag)??a.displayName??a.dTag}
              ${this._pageLink(a,e)}
            </summary>
          </details>
        `)}
      ${s.map(a=>l`<div class="named">${a.name}${Fe(a.links)}</div>`)}
      ${r.length?l`<div class="links">${Fe(r)}</div>`:c}
    `}};P([p({attribute:!1})],v.prototype,"value",void 0);P([p({attribute:!1})],v.prototype,"field",void 0);P([p({type:Boolean,attribute:"hide-label"})],v.prototype,"hideLabel",void 0);P([p({type:Object,attribute:!1})],v.prototype,"messages",void 0);P([g()],v.prototype,"_pages",void 0);v=P([T("np-wiki-entity-view")],v);var L=i=>!!i.match,se=i=>{let{match:e,...t}=i;return t},ae=i=>i.match?.instead??i;var V=function(i,e,t,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,n);else for(var a=i.length-1;a>=0;a--)(o=i[a])&&(r=(s<3?o(r):s>3?o(e,t,r):o(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},F=class extends I{constructor(){super(...arguments),this.value=null,this.field=null}static{this.styles=[...$,E`
    :host { display: block; margin: 0.75rem 0; font-size: var(--np-text-md); }
    .pages {
      gap: 0;
    }
    label { display: flex; align-items: center; gap: 0.4rem; font-weight: 500; }
    .hint { margin: 0.15rem 0 0.5rem 1.4rem; color: var(--np-color-on-surface-variant); }
    .check { margin-bottom: 0.4rem; color: var(--np-color-warning); }

  `]}_toggle(e,t){let n=r=>r===e?{...r,createPage:t}:r,s=Array.isArray(this.value)?this.value.map(n):n(e);this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:s},bubbles:!0,composed:!0}))}render(){let e={...A,...this.messages},t=h(this.value),n=t.filter(r=>r.unlinked&&r.displayName),s=t.filter(L);return!n.length&&!s.length?c:l`<div class="pages np-card" part="card">
      ${s.map(r=>l`<div class="check">${e.checkFound(r.displayName??r.dTag)}</div>`)}
      ${n.map(r=>l`<label>
            <input
              type="checkbox"
              .checked=${C(r)}
              @change=${o=>this._toggle(r,o.target.checked)}
            />
            ${e.createOnPublish(r.displayName??"")}
          </label>
          ${r.externalIds.length?c:l`<div class="hint">${e.nameOnly}</div>`}`)}
    </div>`}};V([p({attribute:!1})],F.prototype,"value",void 0);V([p({attribute:!1})],F.prototype,"field",void 0);V([p({attribute:!1})],F.prototype,"messages",void 0);F=V([T("np-wiki-entity-publish")],F);var mt=["np-value-changed","nostr-wiki-field-change","nostr-wiki-submit","nostr-wiki-published","nostr-wiki-error","wiki-entity-create"],Re=new WeakSet,ht=i=>{if(!(!i||Re.has(i))){Re.add(i);for(let e of mt)i.addEventListener(e,t=>t.stopPropagation())}},Oe=({title:i,body:e,closeLabel:t,onClose:n})=>l`
  <np-dialog
    open
    backdrop-close
    exportparts="dialog, header, button"
    heading=${i}
    .messages=${{close:t}}
    @close=${n}
    ${Te(ht)}
  >
    ${e}
  </np-dialog>
`;var oe=(i,e,t)=>{let n=Y(i),s=n?e.formData[n]:void 0,r=e.event.tags.find(a=>a[0]==="title")?.[1],o=e.event.tags.filter(a=>a[0]==="i"&&a[1]).map(a=>a[1]);return{dTag:"",resolvedPubkey:"",externalIds:[...new Set([...o,...t?.externalIds??[]])],displayName:typeof s=="string"&&s.trim()||r||t?.displayName,unlinked:!0,prefill:{...e.formData},createPage:!0}},le=(i,e,t)=>t&&i.includes(t)?i.map(n=>n===t?e:n):[...i,e];var Ce=i=>!i.unlinked||!!i.displayName,We=(i,{messages:e,onRemove:t,onCreate:n,preview:s})=>l`
  <div
    class="selected ${i.unlinked?"unlinked":""} ${L(i)?"unconfirmed":""}"
  >
    <span class="selected-name">${i.displayName??i.dTag}</span>
    ${i.unlinked?l`<span class="selected-slug">${e.noPage}</span>
            <button type="button" class="chip-create np-button np-text np-small" part="button" @click=${n}>${e.createPage}</button>`:l`<span class="selected-slug"
              >${i.match?e.foundBy(i.match.by):i.dTag}</span
            >${s(i.dTag)}`}
    <button type="button" class="clear-btn np-icon-button" part="button" @click=${t} aria-label=${e.remove}>×</button>
  </div>
`,Ke=(i,{messages:e,onConfirm:t,onReject:n})=>i&&L(i)?l`<div class="match-actions np-toolbar" part="actions">
        <button type="button" class="match-confirm np-button np-filled np-small" part="button primary" @click=${t}>${e.itsThem}</button>
        <button type="button" class="match-reject np-button np-small" part="button" @click=${n}>${e.notThem}</button>
      </div>`:c;async function Ue(i){let{fetchFn:e,query:t,baseFilter:n,fallbackFilter:s,nip50Limit:r=30,fallbackLimit:o=20,relays:a,getId:k=x=>x.id}=i,R={...n,search:t,limit:r},b=[e(R,a).catch(()=>[])];if(s){let x={...n,...s,limit:o};b.push(e(x,a).catch(()=>[]))}let Ge=await Promise.all(b),ce=new Set,pe=[];for(let x of Ge.flat()){let de=k(x);ce.has(de)||(ce.add(de),pe.push(x))}return pe}async function j(i,e={}){let t=e.entityManifest?y(e.entityManifest):{prefix:"",suffix:""},s=(await Ue({fetchFn:w,query:i,baseFilter:{kinds:[_]},fallbackFilter:{"#d":[D(i,t)]},nip50Limit:30,fallbackLimit:20,relays:e.relays??m,getId:r=>r.id})).filter(r=>X(r.tags,i)&&N(r.tags.find(o=>o[0]==="d")?.[1]??"",t));return[...ue(s).values()].flatMap(r=>{let o=S(r);return o?[{event:o,versions:r.length}]:[]})}var qe=E`
  :host {
    display: block;
    font-family: inherit;
  }

  /* ── Selected chip ── */
  .selected {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.45rem 0.75rem;
    background: var(--np-color-secondary-container);
    border: 1px solid transparent;
    border-radius: var(--np-radius-sm);
    color: var(--np-color-on-secondary-container);
  }
  .selected-name {
    font-size: var(--np-text-md);
    font-weight: 500;
    flex: 1;
  }
  .selected-slug {
    font-size: var(--np-text-xs);
    opacity: 0.8;
    font-family: var(--np-font-family-mono);
  }
  .selected.unlinked {
    background: none;
    border-style: dashed;
  }
  .selected.unlinked .selected-slug { font-family: inherit; font-style: italic; }
  .selected.unconfirmed { border-style: dashed; border-color: var(--np-color-warning); }
  .selected.unconfirmed .selected-slug { font-family: inherit; color: var(--np-color-warning); }
  .match-actions { margin-top: var(--np-space-4); }

  /* ── Picker wrapper ── */
  .picker { position: relative; }

  /* ── Dropdown ── */
  .dropdown {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    z-index: 100;
    padding: 0;
    overflow: hidden;
  }

  .result-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.625rem 0.875rem;
    cursor: pointer;
    border-bottom: 1px solid var(--np-color-outline-variant);
    transition: background 0.1s;
    outline: none;
  }
  .result-item:last-of-type { border-bottom: none; }
  .result-item:hover,
  .result-item:focus {
    background: color-mix(in srgb, var(--np-color-primary) 8%, transparent);
  }
  .result-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }
  .result-line {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    min-width: 0;
  }
  .result-title {
    font-size: var(--np-text-md);
    font-weight: 500;
    color: var(--np-color-on-surface);
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .result-meta,
  .result-slug {
    flex-shrink: 0;
    font-size: var(--np-text-xs);
    color: var(--np-color-on-surface-variant);
  }
  .result-slug {
    font-family: var(--np-font-family-mono);
  }
  .result-snippet {
    min-width: 0;
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .status-row {
    padding: 0.625rem 0.875rem;
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }

  .create-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    padding: 0.625rem 0.875rem;
    background: none;
    border: none;
    border-top: 1px solid var(--np-color-outline-variant);
    cursor: pointer;
    font-size: var(--np-text-md);
    font-weight: 500;
    color: var(--np-color-primary);
    text-align: left;
    transition: background 0.1s;
  }
  .create-dtag {
    margin-left: auto;
    font-family: var(--np-font-family-mono);
    font-size: var(--np-text-sm);
    font-weight: 400;
    color: var(--np-color-on-surface-variant);
  }
  .create-btn:hover {
    background: color-mix(in srgb, var(--np-color-primary) 8%, transparent);
  }
`;var u=function(i,e,t,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,n);else for(var a=i.length-1;a>=0;a--)(o=i[a])&&(r=(s<3?o(r):s>3?o(e,t,r):o(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},f=class extends I{constructor(){super(...arguments),this._query="",this._results=[],this._searching=!1,this._searchId=0}static{this.styles=[...$,qe]}get _m(){return{...A,...this.messages}}get _config(){return this.field?.metadata??{}}get _picked(){return h(this.value)}_emit(e){this.value=e,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}get _minLen(){return this._config.minSearchLength??2}get _affixes(){let e=d(this._config.entityManifest);return e?y(e):{prefix:"",suffix:""}}get _relays(){return this._config.relays??m}_onInput(e){if(this._query=e.target.value,clearTimeout(this._debounceTimer),this._query.length<this._minLen){this._searchId++,this._searching=!1,this._results=[];return}this._searching=!0,this._debounceTimer=setTimeout(()=>{this._search()},300)}willUpdate(e){e.has("value")&&this._splitLinks()}async _splitLinks(){let e=this.value;if(!Array.isArray(e)||!K(e))return;let t=await q(e,this._relays);this.value===e&&t!==e&&this._emit(t)}updated(e){if(!e.has("field"))return;let t=this._config.entityManifest;t&&!d(t)&&B(t).then(n=>n&&this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._debounceTimer),this._searchId++}async _search(){let e=++this._searchId;this._searching=!0;try{let t=await j(this._query,{entityManifest:d(this._config.entityManifest),relays:this._relays});if(e!==this._searchId)return;this._results=t}catch{if(e!==this._searchId)return;this._results=[]}finally{e===this._searchId&&(this._searching=!1)}}_onSelect(e){let t=S([e]);if(!t)return;let n=this._creating?.replaces,s=M(t),r=n?{...s,externalIds:[...new Set([...s.externalIds,...n.externalIds])]}:s;if(this._results=[],this._query="",!this._config.multiple){this._emit(r);return}let o=this._picked.filter(a=>a!==n&&(a.unlinked||a.dTag!==r.dTag));this._emit([...o,r])}_remove(e){if(!this._config.multiple){this._emit(void 0);return}let t=this._picked.filter(n=>n!==e);this._emit(t.length>0?t:void 0)}_createFor(e){let t=d(this._config.entityManifest);t&&(this._creating={manifest:t,prefill:e.prefill??W(t,e.displayName??""),creatorTag:O(t)?.tagName,replaces:e})}_renderPicked(e){return We(e,{messages:this._m,onRemove:()=>this._remove(e),onCreate:()=>this._createFor(e),preview:t=>this._previewButton(t)})}_onCreateRequest(){if(!this.dispatchEvent(new CustomEvent("wiki-entity-create",{detail:{query:this._query,entityManifest:this._config.entityManifest},bubbles:!0,composed:!0,cancelable:!0})))return;let t=d(this._config.entityManifest);t&&(this._creating={manifest:t,prefill:W(t,this._query),creatorTag:O(t)?.tagName})}_createDTagHint(){let e=this._affixes;return!e.prefix&&!e.suffix?c:l`<span class="create-dtag">${D(this._query,e)}</span>`}_renderCreateOption(){let{dTag:e,exists:t}=H(this._query,this._results.map(s=>s.event.tags.find(r=>r[0]==="d")?.[1]??""),this._affixes),n=this._m;return l`
      ${this._results.length===0?l`<div class="status-row">${n.noResults(this._query)}</div>`:c}
      ${t?l`<div class="status-row">${n.alreadyExists(e)}</div>`:c}
      <button class="create-btn" type="button" @click=${this._onCreateRequest}>
        ${t?n.createAnother(this._query):n.create(this._query)}
        ${t?l`<span class="create-dtag">${n.distinctSlug}</span>`:this._createDTagHint()}
      </button>
    `}_onEntityCreated(e){let{dTag:t,pubkey:n,displayName:s}=e.detail,r=[["d",t],...s?[["title",s]]:[]];this._onSelect({kind:30818,pubkey:n,tags:r,content:"",created_at:0,id:"",sig:""}),this._creating=void 0}_onPageFilled(e){let t=this._creating;if(!t)return;let n=oe(t.manifest,e.detail,t.replaces);this._emit(this._config.multiple?le(this._picked,n,t.replaces):n),this._creating=void 0}_renderModal(e,t,n){return Oe({title:e,body:t,closeLabel:this._m.close,onClose:n})}_renderCreateDialog(){let e=this._creating;return e?this._renderModal(this._m.createDialogTitle(e.manifest.metadata?.name),e.creatorTag?me`<${z(e.creatorTag)}
            .manifest=${e.manifest}
            .query=${this._query}
            .relays=${this._relays}
            @wiki-entity-created=${t=>this._onEntityCreated(t)}
          ></${z(e.creatorTag)}>`:l`
        <nostr-wiki-composer
          .manifest=${e.manifest}
          .prefill=${e.prefill}
          .relays=${this._relays}
          .messages=${{publish:this._m.addWithPost}}
          @nostr-wiki-submit=${t=>this._onPageFilled(t)}
        ></nostr-wiki-composer>
      `,()=>{this._creating=void 0}):c}_renderPreview(){let e=this._previewDTag;if(!e)return c;let t=d(this._config.entityManifest),n=this._picked.find(s=>!s.unlinked&&s.dTag===e);return this._renderModal(e,l`
        <nostr-wiki-view
          .manifest=${t}
          .entityId=${e}
          .relays=${this._relays}
        ></nostr-wiki-view>
        ${Ke(n,{messages:this._m,onConfirm:()=>n&&this._settleMatch(n,se(n)),onReject:()=>n&&this._settleMatch(n,ae(n))})}
      `,()=>{this._previewDTag=void 0})}_settleMatch(e,t){this._previewDTag=void 0,this._emit(this._config.multiple?this._picked.map(n=>n===e?t:n):t)}_previewButton(e){let t=n=>{n.stopPropagation(),this._previewDTag=e};return l`
      <button
        type="button"
        class="preview-btn np-icon-button" part="button"
        title=${this._m.preview}
        aria-label=${this._m.previewLabel(e)}
        @click=${t}
        @keydown=${n=>n.stopPropagation()}
      >👁</button>
    `}_renderResult({event:e,versions:t}){let n=e.tags.find(a=>a[0]==="d")?.[1]??"",s=e.tags.find(a=>a[0]==="title")?.[1]??n,r=J(e.tags,e.content),o=()=>this._onSelect(e);return l`
      <div
        role="option"
        class="result-item"
        @click=${o}
        @keydown=${a=>{(a.key===" "||a.key==="Enter")&&(a.preventDefault(),o())}}
        tabindex="0"
      >
        <div class="result-main">
          <div class="result-line">
            <span class="result-title">${s}</span>
            <span class="result-meta">
              ${new Date(e.created_at*1e3).toLocaleDateString()} ·
              ${this._m.versions(t)}
            </span>
          </div>
          <div class="result-line">
            <span class="result-slug">${n}</span>
            ${r?l`<span class="result-snippet">${r}</span>`:c}
          </div>
        </div>
        ${this._previewButton(n)}
      </div>
    `}render(){let e=this._picked;if(e.length>0&&!this._config.multiple)return l`<div class="picked">${this._renderPicked(e[0])}</div>
        ${this._renderPreview()}`;let t=this._searching||this._results.length>0||this._query.length>=this._minLen&&!this._searching;return l`
      <div class="picker">
        ${e.filter(Ce).map(n=>this._renderPicked(n))}
        <input
          class="np-input" part="input"
          type="search"
          placeholder=${this._m.searchPlaceholder}
          .value=${this._query}
          @input=${this._onInput}
          aria-label=${this._m.searchLabel}
          autocomplete="off"
        />
        ${t?l`
              <div class="dropdown np-menu" part="menu" role="listbox">
                ${this._searching?l`<div class="status-row">${this._m.searching}</div>`:c}
                ${this._results.map(n=>this._renderResult(n))}
                ${!this._searching&&this._query.length>=this._minLen?this._renderCreateOption():c}
              </div>
            `:c}
        ${this._renderCreateDialog()}
        ${this._renderPreview()}
      </div>
    `}};u([p({attribute:!1})],f.prototype,"value",void 0);u([p({attribute:!1})],f.prototype,"field",void 0);u([p({attribute:!1})],f.prototype,"messages",void 0);u([g()],f.prototype,"_query",void 0);u([g()],f.prototype,"_results",void 0);u([g()],f.prototype,"_previewDTag",void 0);u([g()],f.prototype,"_searching",void 0);u([g()],f.prototype,"_creating",void 0);f=u([T("wiki-entity-picker")],f);var Ve={inputTagName:"wiki-entity-picker",viewTagName:"np-wiki-entity-view",publishSummaryTagName:"np-wiki-entity-publish"},je=G.get("wiki-entity-picker");je?Object.assign(je,Ve):G.register({...Q,...Ve});export{m as DEFAULT_WIKI_RELAYS,tt as STANDARD_WIKI_MANIFEST,_ as WIKI_KIND,st as buildWikiATag,lt as checkEntityDTag,et as collectEntityATags,ye as configureVenuePlugin,Ie as createEntityPage,C as createsPage,S as defaultResolver,O as entityCreatorFor,$e as entityJsonSchema,Xe as entityLinks,y as entityTypeAffixes,Be as eventActionsFor,Qe as externalIdLink,at as extractExternalIds,ot as fetchEntityVersions,_e as fetchOsmElement,ve as findVenueEntity,d as getEntityManifest,Ee as googlePlaceIdForVenue,we as lookUpShortLink,Ze as manifestLinks,it as manifestToWikiEvent,Ye as normalizeDTag,He as pageLinkValue,ge as parseGoogleMapsUrl,Je as registerEntityCreator,he as registerEntityManifest,ze as registerEventAction,Pe as resolveEntities,B as resolveEntityManifest,j as searchEntities,xe as searchGooglePlaces,be as searchNominatim,Se as setEntityPageHref,ke as syncVenueEntity,nt as unmappedTableRows,rt as wikiEventToManifestData,q as withPageLinks};
//# sourceMappingURL=wiki.js.map
