import{d as Ut,e as Be,f as Bt,g as zt,h as ot,i as B,j as q,k as $t,l as Je,m as K,n as Qe,o as G,p as Xe,q as xt,r as at,s as ni,t as oi,u as ai,w as ri,y as pi,z as fi}from"./chunk-LGXVB7FO.js";import{b as Me,c as Ue}from"./chunk-QTH4MPLA.js";import{b as ze,c as Ht,d as Wt,e as qt,f as wt,g as He,h as We,i as qe,j as Ke}from"./chunk-YCKDJRB4.js";import{b as ci}from"./chunk-K3FL5ZX2.js";import{a as Ne,c as li,d as di,e as hi,f as ui}from"./chunk-24S3KNDJ.js";import{a as Ve,b as Ye}from"./chunk-IEJ2UUB2.js";import{b as Te,c as De,d as Ae,e as Fe,f as Le,g as je,h as Ie,j as W,k as Re}from"./chunk-Z55WHPNZ.js";import{a as V,b as si,c as Et}from"./chunk-5SB2CJ3U.js";import{a as tt,b as Ct,c as St}from"./chunk-PSMCOWU3.js";import{a as $,b as Ze,c as Kt,d as kt,e as ti,f as ei,g as ii}from"./chunk-CW4CE3CE.js";import{c as Oe}from"./chunk-QP2N4DKY.js";import{a as P}from"./chunk-OZMAW6F5.js";import{a as Ge}from"./chunk-22OR2IUW.js";import{f as Ee,h as Pe}from"./chunk-O7F5WAIU.js";import{k as Ce}from"./chunk-LWT66XP4.js";import{e as bt,f as xe,p as ke}from"./chunk-CZVQ5RHV.js";import{a as Se}from"./chunk-LJX647Q5.js";import{b as Z,c as U,d as _e,e as ye,f as yt,g as nt}from"./chunk-TK4JHKX4.js";import{a as _t,b as Q,c as X}from"./chunk-VIQ7L2FZ.js";import{f as ue}from"./chunk-ECYVHMWA.js";import{h as fe}from"./chunk-DK523ZSQ.js";import{c as gt}from"./chunk-JE5SCA6J.js";import{d as $e}from"./chunk-OJ232SAX.js";import{a as vt}from"./chunk-P3T2ZQMY.js";import{b as Rt,d as Mt}from"./chunk-LFMJBBEF.js";import{a as we}from"./chunk-MMFXEE5Z.js";import{a as be}from"./chunk-HNWBY2CC.js";import{L as S,N,a as A,b as p,e as z,f as c,h as C,i as l,j as u,k as me,p as H,q as ge,r as ve,x as It}from"./chunk-YBRLNX5A.js";import{Da as mt,E as J,Ja as I,La as de,Oa as st,Qa as he}from"./chunk-V7ZTH4LS.js";var F=i=>new Promise((t,e)=>{i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}),ps=i=>{let t=indexedDB.open(i,1);return t.onupgradeneeded=()=>{let e=t.result;e.createObjectStore("conversations",{keyPath:"id"}),e.createObjectStore("messages",{keyPath:["conversation","id"]}).createIndex("conversation","conversation"),e.createObjectStore("known")},F(t)};function mi(i){let t,e=async(s,n)=>(t??=ps(`nostr-post-chat:${i}`),(await t).transaction(s,n).objectStore(s));return{conversations:async()=>await F((await e("conversations","readonly")).getAll()),putConversation:async s=>{await F((await e("conversations","readwrite")).put(s))},messages:async s=>{let n=await e("messages","readonly"),o=s===void 0?n.getAll():n.index("conversation").getAll(s);return await F(o)},putMessage:async s=>{await F((await e("messages","readwrite")).put(s))},removeMessage:async(s,n)=>{await F((await e("messages","readwrite")).delete([s,n]))},removeConversation:async s=>{await F((await e("conversations","readwrite")).delete(s));let n=IDBKeyRange.bound([s],[s,[]]);await F((await e("messages","readwrite")).delete(n))},isKnown:async s=>await F((await e("known","readonly")).getKey(s))!==void 0,markKnown:async s=>{await F((await e("known","readwrite")).put(1,s))},clear:async()=>{for(let s of["conversations","messages","known"])await F((await e(s,"readwrite")).clear())}}}var gi=()=>{let i=window.nostr?.nip44;if(!i)throw new Error("Your signer can't encrypt messages (NIP-44)");return i};var vi=()=>({getPublicKey:st,signEvent:async i=>await de({...i,pubkey:await st()},{exact:!0}),nip44:{encrypt:async(i,t)=>gi().encrypt(i,t),decrypt:async(i,t)=>gi().decrypt(i,t)}});var rt=i=>new Promise((t,e)=>{i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}),Gt="files",pt="nostr-post:chat-files",Pt=async i=>{let t=indexedDB.open("nostr-post-chat-files",1);return t.onupgradeneeded=()=>{t.result.createObjectStore(Gt,{keyPath:"id",autoIncrement:!0})},(await rt(t)).transaction(Gt,i).objectStore(Gt)},Vt=()=>!navigator.onLine||ke()&&be().wifi===!1,Yt=async i=>(await rt((await Pt("readonly")).getAll())).filter(e=>e.pubkey===i);async function Jt(i){for(let{id:t}of await Yt(i))t!==void 0&&await rt((await Pt("readwrite")).delete(t))}var _i=async(i,t)=>(await Yt(i.pubkey)).filter(e=>e.conversation===t).length;async function yi(i,t,e){let s={pubkey:i.pubkey,conversation:t,file:e};await rt((await Pt("readwrite")).add(s)),window.dispatchEvent(new Event(pt))}async function Qt(i,t=!1){let e=async()=>{for(let{id:s,conversation:n,file:o}of await Yt(i.pubkey)){if(!t&&Vt())return;!(await Ve(i,n,o)).success||s===void 0||(await rt((await Pt("readwrite")).delete(s)),window.dispatchEvent(new Event(pt)))}};navigator.locks?await navigator.locks.request(`nostr-post-chat-files:${i.pubkey}`,e):await e()}var cs=1440*60;async function ls(i){let t=Date.now()/1e3-cs;for(let{conversation:e}of await i.list()){let s=i.messages(e.id).filter(n=>n.state==="failed"&&n.pubkey===i.pubkey&&n.created_at>t).sort((n,o)=>n.created_at-o.created_at);for(let n of s)await i.retry(e.id,n)}}function bi(i){let t=()=>{Qt(i).catch(()=>{})},e=()=>{ls(i).then(t)};return window.addEventListener("online",e),t(),()=>window.removeEventListener("online",e)}var xi=new Map([["nip17",Be],["nip28",Bt],["nip29",zt]]),Y=new Map,Ot=new Map,wi,$i=!1;function ds(){$i||($i=!0,Rt({id:"chats",label:"Chats (messages)",usage:()=>Mt(["nostr-post-chat:"],["messages"])}),Rt({id:"chatFiles",label:"Files waiting to be sent",usage:()=>Mt(["nostr-post-chat-files"])}))}function ln(i,t){xi.set(i,t)}var hs=async()=>(await Promise.allSettled([...xi.values()].map(async t=>t()))).flatMap(t=>t.status==="fulfilled"?[t.value]:[]);async function dn(i){await(await Y.get(i)?.catch(()=>{}))?.forget(),await Zt(i),await Jt(i)}function us(i){let t=async()=>{let s=await Ke(i);return await Zt(i),s.success&&await Jt(i),s},e=Ot.get(i)??t().finally(()=>Ot.delete(i));return Ot.set(i,e),e}function fs(i,t){let e=Y.get(i);if(e)return e;ds();let s=Promise.resolve(Ot.get(i)).then(hs).then(async n=>{let o=()=>{},a=new Promise(d=>{o=d}),r=await Ut({signer:t,transports:n,store:mi(i),settings:we(),ready:a}),m=[bi(r)],_={...r,stop:()=>{for(let d of m.splice(0))d();r.stop()}};return m.push(ze(_,o)),_});return Y.set(i,s),s.catch(()=>Y.delete(i)),s}async function Zt(i){let t=Y.get(i);Y.delete(i),(await t?.catch(()=>{}))?.stop()}async function Nt(){let i=await st();if(!Y.has(i)){let e=J(s=>{s||(e(),qe(i)?us(i):Zt(i))})}let t=vi();return fs(i,{...t,getPublicKey:async()=>i,signEvent:async e=>{let s=await t.signEvent(e);if(s.pubkey!==i)throw new Error("Another account is signed in now");return s}})}var Xt=()=>Promise.reject(new Error("Sign in first"));function ki(){return wi??=Ut({signer:{getPublicKey:async()=>"0".repeat(64),signEvent:Xt,nip44:{encrypt:Xt,decrypt:Xt}},transports:[Bt(),zt()]}),wi}var te=i=>/^0+$/.test(i.pubkey);var ct=function(i,t,e,s){var n=arguments.length,o=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,s);else for(var r=i.length-1;r>=0;r--)(a=i[r])&&(o=(n<3?a(o):n>3?a(t,e,o):a(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},Ci=()=>globalThis.NostrBridge,L=class extends N{constructor(){super(...arguments),this._ready=!1,this._signedOut=!1,this._changed=()=>this.requestUpdate()}get _m(){return{...P,...this.messages}}connectedCallback(){super.connectedCallback(),this._unfollow=J(t=>{this._signedOut=!t,this._connect()}),this._connect()}disconnectedCallback(){super.disconnectedCallback(),this._unfollow?.(),this._stop?.(),this._chat=void 0}willUpdate(t){t.has("theme")&&this.classList.toggle("dark",this.theme==="dark"),t.has("chat")&&this.hasUpdated&&this._connect()}_guest(){}async _connect(){let t=()=>this._signedOut||Ci()?.getAuthState().loggedIn===!1,s=await(this.chat||t()||!he()?void 0:Nt())?.catch(()=>{}),o=this.chat??(t()?void 0:s)??await this._guest()?.catch(()=>{});this._ready=!0,!(!this.isConnected||o===this._chat)&&(this._stop?.(),this._chat=o,this._stop=o?.subscribe(this._changed),this._started())}_started(){}_signIn(){let t=this._m;return this._ready?p`<div class="np-empty">
      <p>${t.signInHint}</p>
      <button
        type="button"
        class="np-button np-filled"
        part="button primary"
        @click=${()=>{this._signedOut=!1,fe("chat")||Ci()?.login(),this._connect()}}
      >
        ${t.signIn}
      </button>
    </div>`:p`<div class="np-loading">${t.loading}</div>`}};ct([l({attribute:!1})],L.prototype,"chat",void 0);ct([l({attribute:!1})],L.prototype,"messages",void 0);ct([l({reflect:!0})],L.prototype,"theme",void 0);ct([u()],L.prototype,"_chat",void 0);ct([u()],L.prototype,"_ready",void 0);var Tt=i=>typeof i=="string"?i:i.join(","),Si=i=>{let{members:t,relays:e,plugins:s,viewPlugins:n,...o}=i;return{...o,...t?{members:Tt(t)}:{},...e?{relays:Tt(e)}:{},...s?{plugins:Tt(s)}:{},...n?{viewPlugins:Tt(n)}:{}}};var Ei=(i,t)=>p`<np-dialog open heading=${i.label} @close=${t}>${i.view}</np-dialog>`,Pi=(i,t)=>p`<np-dialog open heading=${i.addPerson} @close=${t.close}>
  <form
    class="choice"
    @submit=${e=>{e.preventDefault(),t.add(String(new FormData(e.target).get("people")??""))}}
  >
    <label class="np-field">
      <span class="np-label">${i.people}</span>
      <input class="np-input" name="people" required />
      <span class="np-hint">${i.peopleHint}</span>
    </label>
    <button type="submit" class="np-button np-filled">${i.add}</button>
  </form>
</np-dialog>`,Oi=(i,t)=>p`<div
  class="notice np-message np-success"
>
  <p>${i.upgradeText}</p>
  <button type="button" class="np-button np-tonal np-small" part="button" @click=${t}>
    ${i.upgrade}
  </button>
</div>`;var Ni=({transports:i},t,e)=>t==="high"&&Ne("basic",e)?i.filter(s=>s.level==="basic").map(s=>s.id):[],ms=({transport:i,target:t,relays:e},s,n)=>s==="public"?{transport:i,target:t,...e?.length?{relays:e.join(",")}:{}}:{members:gt(n)??n},Ti="np-chat-history",gs=[Ti,"np-chat-search","np-chat-media","np-chat-disappearing","np-chat-posts"],Di=(i,t,{id:e,transport:s},n)=>[...t.transports.find(o=>o.id===s)?.capabilities.disappearing?[{id:"disappearing",label:n.disappearing,tagName:"np-chat-disappearing",load:()=>import("./disappearingElement-SXXKZOEK.js")}]:[],{id:"search",label:n.searchChat,tagName:"np-chat-search",load:()=>import("./searchElement-OO2YHAAB.js")},{id:"media",label:n.allMedia,tagName:"np-chat-media",load:()=>import("./mediaElement-2OLRRKBM.js")},...He()&&t.transports.find(o=>o.id===s)?.readOnce?[{id:"posts",label:n.posts,tagName:"np-chat-posts",load:()=>import("./postsElement-CHVJ2UDL.js")}]:[],...We(t.pubkey)?.shared(e)?[{id:"history",label:n.history,tagName:Ti,load:()=>import("./historyElement-ZQCGBN2M.js")}]:[],...$e().filter(o=>!ve(i,`no-${o.id}`))];async function Ai(i,t,e,s){await i.load?.();let n=document.createElement(i.tagName);for(let[r,h]of Object.entries(i.attributes??{}))n.setAttribute(r,h);if(gs.includes(i.tagName))return Object.assign(n,{chat:t,conversation:e.id,messages:s});let o=t.transports.find(r=>r.id===e.transport)?.level??"public",a=ms(e,o,t.pubkey);return Object.assign(n,{component:"chat",initial:a})}var vs=(i,t)=>{let{_editing:e,_replyTo:s}=i;if(e)return Fe(e.message,t);let n=(t.match(/n(?:pub|profile)1[02-9ac-hj-np-z]+/g)??[]).flatMap(o=>G(o)??[]);return Te(t,{...s?{replyTo:s.message}:{},mentions:n})};async function Fi(i,t,e=[]){let s=t?vs(i,t):void 0;if(i._cancel(),i._setDraft(""),e.length===0){s&&await i._send(s);return}let n=i._open?.id,o=await i._writer();if(!(!o||!n)){if(Vt()){for(let a of e)await yi(o,n,a);s&&await i._send(s);return}i._uploading=!0,i._report(await Ye(o,n,e,s)),i._uploading=!1}}async function Li(i,t){return i?typeof i!="string"?i:i.trim().startsWith("{")?Qe(i)??B(t):(await mt(i).catch(()=>{}))?.manifest??B(t):B(t)}var ji=A`
  :host {
    display: flex;
    flex-direction: column;
    min-height: 20rem;
    height: 100%;
    background: var(--np-color-surface);
    color: var(--np-color-on-surface);
    overflow: hidden;
    container-type: inline-size;
  }
  .header {
    display: flex;
    align-items: center;
    gap: var(--np-space-3);
    padding: var(--np-space-2) var(--np-space-3);
    border-bottom: 1px solid var(--np-color-outline-variant);
  }
  .names {
    flex: 1;
    min-width: 0;
  }
  .name {
    overflow: hidden;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .about {
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-xs);
  }
  .header > .np-badge {
    flex-shrink: 0;
  }
  /* Narrow (phones): the badge is its lock, the name gets the room; its text stays for readers */
  @container (max-width: 30rem) {
    .header .level-text:not(:only-child) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
  /* The newest message stays in view: the box scrolls from its end */
  .scroll {
    display: flex;
    flex: 1;
    flex-direction: column-reverse;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .messages {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-1);
    padding: var(--np-space-3);
  }
  .day {
    align-self: center;
    margin: var(--np-space-3) 0 var(--np-space-1);
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-xs);
  }
  .row {
    display: flex;
    align-items: flex-end;
    gap: var(--np-space-1);
    max-width: min(85%, 40rem);
  }
  .row.own {
    flex-direction: row-reverse;
    align-self: flex-end;
  }
  .row.found .bubble {
    outline: 3px solid var(--np-color-primary);
    outline-offset: 2px;
  }
  .row.first {
    margin-top: var(--np-space-2);
  }
  .row .np-avatar {
    width: 2em;
    height: 2em;
    font-size: var(--np-text-sm);
  }
  .indent {
    flex: none;
    width: 2em;
    font-size: var(--np-text-sm);
  }
  .bubble {
    min-width: 0;
    padding: var(--np-space-2) var(--np-space-3);
    border-radius: var(--np-radius-lg);
    background: var(--np-color-surface-container-high);
    overflow-wrap: anywhere;
  }
  .own .bubble {
    background: var(--np-color-primary);
    color: var(--np-color-on-primary);
  }
  .own .bubble a {
    color: inherit;
  }
  /* Plugins' and apps' views bring their own colours, made for the page's surface */
  .own np-chat-lazy {
    display: block;
    padding: var(--np-space-2);
    border-radius: var(--np-radius-md);
    background: var(--np-color-surface);
    color: var(--np-color-on-surface);
  }
  .bubble :is(p, ul, ol, pre, blockquote) {
    margin: 0 0 var(--np-space-1);
  }
  .bubble pre {
    overflow-x: auto;
  }
  .author {
    color: var(--np-color-primary);
    font-size: var(--np-text-sm);
    font-weight: 600;
  }
  .quote {
    display: block;
    width: 100%;
    padding-block: 0;
    padding-inline-end: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
    margin-bottom: var(--np-space-1);
    padding-inline-start: var(--np-space-2);
    border-inline-start: 3px solid currentColor;
    font-size: var(--np-text-sm);
    opacity: 0.8;
  }
  .meta {
    display: flex;
    justify-content: flex-end;
    gap: var(--np-space-1);
    font-size: var(--np-text-xs);
    opacity: 0.75;
  }
  .gone {
    font-style: italic;
    opacity: 0.75;
  }
  .reactions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-1);
    margin: var(--np-space-1) 0;
  }
  .own .reactions {
    justify-content: flex-end;
  }
  .reactions img {
    height: 1.2em;
  }
  .quick {
    display: flex;
    padding: 0 var(--np-space-2);
  }
  .column {
    min-width: 0;
  }
  .row np-menu-button {
    opacity: 0.6;
  }
  .row np-menu-button:is(:hover, :focus-within) {
    opacity: 1;
  }
  .notice {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--np-space-2);
    margin: var(--np-space-2) var(--np-space-3);
  }
  .notice p {
    flex: 1 1 14rem;
    margin: 0;
  }
  .choice {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-3);
    max-width: 30rem;
    margin: auto;
    padding: var(--np-space-4);
  }
  .choice p {
    margin: 0;
  }
`,Ii=A`
  :host {
    display: block;
    padding: var(--np-space-2) var(--np-space-3);
    /* Room for a button floating over the page's corner, e.g. the sign-in widget's */
    padding-inline-end: calc(var(--np-space-3) + var(--np-chat-end-space, 0px));
    border-top: 1px solid var(--np-color-outline-variant);
  }
  /* ＋, the box and Send: one height on the box's first line; as the box grows they stay at its
     bottom */
  .line {
    display: flex;
    align-items: flex-end;
    gap: var(--np-space-2);
  }
  .line > np-menu-button::part(button),
  .line > np-field-action-panel::part(button),
  .line > .files,
  .line > .send {
    width: 2.75em;
    height: 2.75em;
  }
  .line > .text {
    flex: 1;
    min-width: 0;
  }
  .staged {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-2);
    padding-bottom: var(--np-space-2);
  }
  .staged-file {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: var(--np-space-1);
    padding: var(--np-space-1);
    border: 1px solid var(--np-color-outline-variant);
    border-radius: var(--np-radius-sm);
  }
  .staged-file img {
    width: 4em;
    height: 4em;
    object-fit: cover;
    border-radius: var(--np-radius-xs);
  }
  .staged-file .name {
    max-width: 12em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--np-text-sm);
  }
  .text {
    flex: 1;
    min-width: 0;
  }
  textarea {
    min-height: 2.75em;
    max-height: 10em;
    field-sizing: content;
    resize: none;
  }
  .format {
    display: flex;
    align-items: center;
    gap: var(--np-space-1);
    padding-bottom: var(--np-space-2);
  }
  .format np-markdown-toolbar {
    flex: 1;
    min-width: 0;
  }
  .context {
    display: flex;
    align-items: center;
    gap: var(--np-space-2);
    padding-bottom: var(--np-space-2);
    font-size: var(--np-text-sm);
  }
  .context span {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .security {
    padding-top: var(--np-space-1);
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-xs);
  }
  .matches {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-1);
    padding-bottom: var(--np-space-2);
  }
  input[type='file'] {
    display: none;
  }
`,Ri=A`
  :host {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--np-color-surface);
    color: var(--np-color-on-surface);
    overflow: hidden;
  }
  .top {
    display: flex;
    align-items: center;
    gap: var(--np-space-2);
    padding: var(--np-space-2) var(--np-space-3);
  }
  .top h2 {
    flex: 1;
    margin: 0;
    font-size: var(--np-text-xl);
  }
  .search {
    padding: 0 var(--np-space-3) var(--np-space-2);
  }
  .device {
    margin: 0 var(--np-space-3) var(--np-space-2);
  }
  .device p {
    margin: 0;
  }
  .device code {
    display: block;
    margin: var(--np-space-2) 0;
    font-size: var(--np-text-lg);
  }
  .rows {
    flex: 1;
    overflow-y: auto;
  }
  .rows .np-list-item + .np-list-item {
    border-top: 0;
  }
  .text {
    flex: 1;
    min-width: 0;
  }
  .text > div {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .last {
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
  }
  .side {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: var(--np-space-1);
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-xs);
  }
  .unread .name,
  .unread .last {
    font-weight: 600;
  }
  .form {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-3);
  }
  .picked {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-1);
  }
  .person {
    gap: var(--np-space-1);
    max-width: 100%;
  }
  .person > span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .person .np-avatar,
  .person button {
    flex: none;
  }
  .person .np-avatar {
    width: 1.5em;
    height: 1.5em;
  }
`,Mi=A`
  :host {
    display: block;
    height: 100%;
    min-height: 24rem;
    container-type: inline-size;
    overflow: hidden;
  }
  .panel {
    display: grid;
    grid-template-columns: minmax(16rem, 22rem) 1fr;
    height: 100%;
  }
  .panel > nostr-chat-list {
    border-inline-end: 1px solid var(--np-color-outline-variant);
  }
  .panel > * {
    min-width: 0;
    min-height: 0;
  }
  .stacked {
    grid-template-columns: 1fr;
  }
  .stacked > nostr-chat-list {
    border: 0;
  }
  .stacked.open > nostr-chat-list,
  .stacked:not(.open) > :not(nostr-chat-list) {
    display: none;
  }
  /* Going back only means something where one is shown at a time */
  .back {
    display: none;
  }
  .stacked .back {
    display: inline-grid;
  }
  @container (max-width: 44rem) {
    .auto .back {
      display: inline-grid;
    }
    .auto {
      grid-template-columns: 1fr;
    }
    .auto > nostr-chat-list {
      border: 0;
    }
    .auto.open > nostr-chat-list,
    .auto:not(.open) > :not(nostr-chat-list) {
      display: none;
    }
  }
`;var Ui=(i,t,e)=>p`<div class="format">
    <np-markdown-toolbar
      .messages=${{toolbar:i.formatting,formats:i.formats}}
      @markdown-format=${s=>t(s.detail)}
    ></np-markdown-toolbar>
    <button
      type="button"
      class="np-icon-button close"
      part="button"
      title=${i.hideFormatting}
      aria-label=${i.hideFormatting}
      @click=${e}
    >
      ${H("close")}
    </button>
  </div>`;var ie=(i,t)=>t.metadata?.label??i.messages.plugins[t.uiPlugin]??t.id,_s={media:"image",geo:"location",date:"date",stars:"star",venue:"place",reference:"link",hashtag:"tag",payment:"payment"},ee=(i,t,e)=>p`<button type="button" class="np-menu-item" role="menuitem" @click=${t}>
    ${e?H(e):c}${i}
  </button>`;function se(i){let t=q(i.form).files;if(!t||!i._mediaReady)return;let e=ie(i,t),[s]=at("media",e,t).fields,[n]=s&&vt.get("media")?.getFieldActions?.(s)||[];if(!n)return;let o=t.metadata;return{media:n,label:e,run:()=>ys(i,o?.accept)}}function Bi(i){let{messages:t,form:e}=i,{attach:s}=q(e),n=$t(e),o=i.filesButton?void 0:se(i);if(!n&&s.length===0&&!o)return c;let a=()=>{o?.media.setting?i._filesOpen=!0:o?.run()};return p`<np-menu-button label=${t.attach}>
    <span slot="icon">${H("add")}</span>
    ${o?ee(o.label,a,"image"):c}
    ${n?ee(i._formatting?t.hideFormatting:t.formatting,()=>{i._formatting=!i._formatting,i._box?.focus()},"format"):c}
    ${s.map(r=>ee(ie(i,r),()=>{i._openField(r)},_s[r.uiPlugin]))}
  </np-menu-button>`}function zi(i){let{_field:t,messages:e}=i;if(!t)return c;let s=ie(i,t),n=a=>{i._value=a.detail.value.value},o=a=>{let r=a.detail?.label;r&&!i._about&&(i._about=r)};return p`<np-dialog
    open
    heading=${s}
    @close=${()=>{i._field=void 0}}
  >
    <nostr-post-fields
      .manifest=${at(t.uiPlugin,s,t)}
      @change=${n}
      @np-value-changed=${o}
    ></nostr-post-fields>
    <label class="np-field">
      <span class="np-label">${e.fieldAbout}</span>
      <input
        class="np-input"
        part="input"
        .value=${nt(i._about)}
        @input=${a=>{i._about=a.target.value}}
      />
    </label>
    <div class="np-dialog-actions">
      <button
        type="button"
        class="np-button np-filled"
        ?disabled=${i._value===void 0||i._value===""}
        @click=${()=>i._sendField(t,s)}
      >
        ${e.send}
      </button>
    </div>
  </np-dialog>`}function ys(i,t){let e=document.createElement("input");e.type="file",e.multiple=!0,t?.length&&(e.accept=t.join(",")),e.onchange=()=>{i._keep([...e.files??[]])},e.click()}function Hi(i){let t=i.filesButton?se(i):void 0;if(!t)return c;let{media:e,label:s,run:n}=t;if(!e.setting)return p`<button
      type="button"
      class="files np-icon-button"
      part="button"
      title=${s}
      aria-label=${s}
      @click=${n}
    >
      ${ge(e.icon)}
    </button>`;let o={icon:e.icon,label:s,runLabel:e.runLabel,setting:e.setting,run:n,dropLabel:e.dropLabel,dropFiles:a=>i._keep(a)};return p`<np-field-action-panel .action=${o}></np-field-action-panel>`}function Wi(i){let t=i._filesOpen?se(i):void 0,e=t?.media.setting;if(!t||!e)return c;let s=()=>{i._filesOpen=!1};return p`<np-dialog open heading=${t.label} @close=${s}>
    <np-drop-zone
      pick="none"
      label=${t.media.runLabel??t.label}
      hint=${t.media.dropLabel??""}
      @choose=${()=>{s(),t.run()}}
      @files=${n=>{s(),i._keep(n.detail)}}
    ></np-drop-zone>
    <np-choice-list
      label=${e.label}
      hint=${e.hint??""}
      value=${e.value}
      .options=${e.options}
      @change=${n=>e.onChange(n.detail)}
    ></np-choice-list>
  </np-dialog>`}function qi(i){if(i._staged.length===0)return c;let t=i.messages;return p`<div class="staged">
    ${i._staged.map(e=>{let s=bt(e),n=s?.name??"",o=s?.type.startsWith("image/")?p`<img src=${e} alt=${n} />`:p`<span class="name">${n}</span>`;return p`<span class="staged-file" part="chip">
        ${o}
        <button
          type="button"
          class="np-icon-button np-small"
          part="button"
          title=${t.removeFile(n)}
          aria-label=${t.removeFile(n)}
          @click=${()=>i._stage(i._staged.filter(a=>a!==e))}
        >
          ✕
        </button>
      </span>`})}
  </div>`}async function Dt(i){let{ensurePluginsForManifest:t}=await import("./dist-GAWQHFYR.js");await t(at(i,i))}async function Ki(i){await Dt(i.plugin);let t=vt.get(i.plugin);if(!t?.viewTagName)return t?.renderView?.(i.value,i.field);let e=document.createElement(t.viewTagName);return Object.assign(e,{value:i.value,field:i.field})}async function Gi(i,{data:t,manifest:e}){if(!e||typeof t!="object"||t===null)return;await import("./dist-GAWQHFYR.js");let s=(await mt(e))?.manifest;if(!s)return;let n=ue(s,t);if(!n.success)return;let{id:o,pubkey:a,created_at:r}=i,[h,...m]=n.data.events.map(d=>({...d,id:o,pubkey:a,created_at:r}));if(!h)return;let _=document.createElement("nostr-post-view");return Object.assign(_,{event:h,linkedEvents:m,manifest:s,hideMenu:!0})}var w=function(i,t,e,s){var n=arguments.length,o=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,s);else for(var r=i.length-1;r>=0;r--)(a=i[r])&&(o=(n<3?a(o):n>3?a(t,e,o):a(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},bs=i=>/(?:^|\s)@([^\s@]*)$/.exec(i)?.[1],ws=()=>matchMedia("(hover: hover)").matches,Vi=(i="")=>i.match(/nostr:\S+/g)??[],b=class extends N{constructor(){super(...arguments),this.text="",this.context="",this.people=[],this.form=B(ot),this.mentions=!0,this.security="",this.securityHint="",this.uploading=!1,this.filesButton=!1,this.messages=P,this._about="",this._formatting=!1,this._filesOpen=!1,this._names=t=>{let e=G(t);return e?`@${$(e)}`:void 0},this._mediaReady=!1,this._fileError="",this._staged=[]}static{this.styles=[...S,Ii]}updated(t){if(t.has("form")&&q(this.form).files&&!this._mediaReady&&Dt("media").then(()=>{this._mediaReady=!0}),t.has("context")&&this.context&&this._box?.focus(),t.has("text")){let e=new Set(Vi(t.get("text")));Vi(this.text).some(s=>!e.has(s))&&this._loadNames(this.text)}}_fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e}))}_setText(t){this.text=t,this._fire("chat-text",t)}_stage(t){for(let e of this._staged)t.includes(e)||xe(e);this._staged=t}_send(){let t=this.text.trim(),e=this._staged.flatMap(s=>bt(s)??[]);!t&&e.length===0||(this._fire("chat-send",{text:t,files:e}),this._stage([]),this._fileError="")}_onKey(t){t.key!=="Enter"||t.shiftKey||t.isComposing||!ws()||(t.preventDefault(),this._send())}async _keep(t){let e=q(this.form).files;if(!e||t.length===0)return;let s=e.metadata,{urls:n,tooLarge:o}=await Ge(t,s,this._staged.length);this._stage([...this._staged,...n]),this._fileError=o.length>0?this.messages.tooLarge(o):""}_onPaste(t){let e=[...t.clipboardData?.files??[]];!q(this.form).files||e.length===0||(t.preventDefault(),this._keep(e))}async _openField(t){await Dt(t.uiPlugin),this._value=void 0,this._about="",this._field=t}_sendField(t,e){let s=oi(t.uiPlugin,this._value,this._about.trim()||e);this._field=void 0,this._fire("chat-send",{draft:s})}async _loadNames(t){let e=[...t.matchAll(/nostr:((?:npub1|nprofile1)[a-z0-9]+)/g)].flatMap(n=>G(n[1]??"")??[]);if(e.length===0||(await I(e)).size===0)return;let s=this._names;this._names=n=>s(n)}_mention(t,e){let s=this.text.slice(0,this.text.length-e.length-1);this._setText(`${s}nostr:${gt(t)??t} `),this._box?.focus()}_matches(){let t=this.mentions?bs(this.text):void 0;if(t===void 0)return c;let e=this.people.filter(s=>$(s).toLowerCase().includes(t.toLowerCase())).slice(0,6);return e.length===0?c:p`<div class="matches">
          ${e.map(s=>p`<button
                type="button"
                class="np-chip"
                part="chip"
                @click=${()=>this._mention(s,t)}
              >
                @${$(s)}
              </button>`)}
        </div>`}_textBox(){let t=this.messages,e=o=>this._setText(o.target.value),s=o=>this._onKey(o),n=o=>this._onPaste(o);return $t(this.form)?p`<np-markdown-wysiwyg
          class="text"
          exportparts="input"
          .placeholder=${t.placeholder}
          .value=${nt(this.text)}
          .names=${this._names}
          @input=${e}
          @keydown=${s}
          @paste=${n}
        ></np-markdown-wysiwyg>`:p`<textarea
          class="text np-input"
          part="input"
          rows="1"
          aria-label=${t.placeholder}
          placeholder=${t.placeholder}
          .value=${nt(this.text)}
          .names=${this._names}
          @input=${e}
          @keydown=${s}
          @paste=${n}
        ></textarea>`}render(){let t=this.messages;return p`${this.context?p`<div class="context">
            <span>${this.context}</span>
            <button
              type="button"
              class="np-button np-text np-small"
              part="button"
              @click=${()=>this._fire("chat-cancel")}
            >
              ${t.cancel}
            </button>
          </div>`:c}
      ${this._matches()}
      ${this._formatting?Ui(t,e=>this._box?.format(e),()=>{this._formatting=!1}):c}
      ${qi(this)}
      <div class="line">
        ${Bi(this)} ${Hi(this)}
        ${this._textBox()}
        <button
          type="button"
          class="send np-icon-button np-filled"
          part="button primary"
          aria-label=${t.send}
          title=${t.send}
          ?disabled=${!this.text.trim()&&this._staged.length===0}
          @click=${()=>this._send()}
        >
          ${H("send")}
        </button>
      </div>
      <div class="security" part="hint" title=${this.securityHint}>
        ${this._fileError||(this.uploading?t.uploading:this.security)}
      </div>
      ${zi(this)} ${Wi(this)}`}};w([l()],b.prototype,"text",void 0);w([l()],b.prototype,"context",void 0);w([l({attribute:!1})],b.prototype,"people",void 0);w([l({attribute:!1})],b.prototype,"form",void 0);w([l({type:Boolean})],b.prototype,"mentions",void 0);w([l()],b.prototype,"security",void 0);w([l({attribute:"security-hint"})],b.prototype,"securityHint",void 0);w([l({type:Boolean})],b.prototype,"uploading",void 0);w([l({type:Boolean,attribute:"files-button"})],b.prototype,"filesButton",void 0);w([l({attribute:!1})],b.prototype,"messages",void 0);w([u()],b.prototype,"_field",void 0);w([u()],b.prototype,"_value",void 0);w([u()],b.prototype,"_about",void 0);w([u()],b.prototype,"_formatting",void 0);w([u()],b.prototype,"_filesOpen",void 0);w([u()],b.prototype,"_names",void 0);w([u()],b.prototype,"_mediaReady",void 0);w([u()],b.prototype,"_fileError",void 0);w([u()],b.prototype,"_staged",void 0);w([me(".text")],b.prototype,"_box",void 0);b=w([C("np-chat-input")],b);var Yi=(i,t,e)=>{let s=new Map;for(let n=t;n<=e;n++)s.set(i[n],n);return s},lt=Q(class extends X{constructor(i){if(super(i),i.type!==_t.CHILD)throw Error("repeat() can only be used in text expressions")}dt(i,t,e){let s;e===void 0?e=t:t!==void 0&&(s=t);let n=[],o=[],a=0;for(let r of i)n[a]=s?s(r,a):a,o[a]=e(r,a),a++;return{values:o,keys:n}}render(i,t,e){return this.dt(i,t,e).values}update(i,[t,e,s]){let n=ye(i),{values:o,keys:a}=this.dt(t,e,s);if(!Array.isArray(n))return this.ut=a,o;let r=this.ut??=[],h=[],m,_,d=0,v=n.length-1,y=0,x=o.length-1;for(;d<=v&&y<=x;)if(n[d]===null)d++;else if(n[v]===null)v--;else if(r[d]===a[y])h[y]=U(n[d],o[y]),d++,y++;else if(r[v]===a[x])h[x]=U(n[v],o[x]),v--,x--;else if(r[d]===a[x])h[x]=U(n[d],o[x]),Z(i,h[x+1],n[d]),d++,x--;else if(r[v]===a[y])h[y]=U(n[v],o[y]),Z(i,n[d],n[v]),v--,y++;else if(m===void 0&&(m=Yi(a,y,x),_=Yi(r,d,v)),m.has(r[d]))if(m.has(r[v])){let D=_.get(a[y]),jt=D!==void 0?n[D]:null;if(jt===null){let le=Z(i,n[d]);U(le,o[y]),h[y]=le}else h[y]=U(jt,o[y]),Z(i,n[d],jt),n[D]=null;y++}else yt(n[v]),v--;else yt(n[d]),d++;for(;y<=x;){let D=Z(i,h[x+1]);U(D,o[y]),h[y++]=D}for(;d<=v;){let D=n[d++];D!==null&&yt(D)}return this.ut=a,_e(i,h),z}});var Ji=Q(class extends X{constructor(i){if(super(i),i.type!==_t.ATTRIBUTE||i.name!=="class"||i.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(i){return" "+Object.keys(i).filter(t=>i[t]).join(" ")+" "}update(i,[t]){if(this.st===void 0){this.st=new Set,i.strings!==void 0&&(this.nt=new Set(i.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(let s in t)t[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(t)}let e=i.element.classList;for(let s of this.st)s in t||(e.remove(s),this.st.delete(s));for(let s in t){let n=!!t[s];n===this.st.has(s)||this.nt?.has(s)||(n?(e.add(s),this.st.add(s)):(e.remove(s),this.st.delete(s)))}return z}});var $s={},Qi=Q(class extends X{constructor(){super(...arguments),this.ot=$s}render(i,t){return t()}update(i,[t,e]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((s,n)=>s===this.ot[n]))return z}else if(this.ot===t)return z;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,e)}});var R=function(i,t,e,s){var n=arguments.length,o=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,s);else for(var r=i.length-1;r>=0;r--)(a=i[r])&&(o=(n<3?a(o):n>3?a(t,e,o):a(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},j=class extends N{constructor(){super(...arguments),this.text="",this.heading="",this.what="",this.auto=!1,this.messages=P,this._asked=!1}static{this.styles=[...S]}updated(){this.auto&&!this._asked&&this._load()}async _load(){this._asked=!0,this._view=await this.load?.().catch(()=>{})}render(){return this._view?p`${this.heading?p`<div class="np-label">${this.heading}</div>`:c}
        ${this._view}`:this._asked?p`<div>${this.text}</div>`:p`<div>${this.text}</div>
      <button
        type="button"
        class="np-button np-tonal np-small"
        part="button"
        title=${this.messages.loadHint}
        @click=${()=>{this._load()}}
      >
        ${this.messages.load(this.what)}
      </button>`}};R([l({attribute:!1})],j.prototype,"load",void 0);R([l()],j.prototype,"text",void 0);R([l()],j.prototype,"heading",void 0);R([l()],j.prototype,"what",void 0);R([l({type:Boolean})],j.prototype,"auto",void 0);R([l({attribute:!1})],j.prototype,"messages",void 0);R([u()],j.prototype,"_view",void 0);R([u()],j.prototype,"_asked",void 0);j=R([C("np-chat-lazy")],j);var xs=/(?:nostr:|@)*(n(?:pub|profile)1[02-9ac-hj-np-z]+)/g,ks=i=>i.replace(/[\\`*_{}[\]()#+\-.!|<>~]/g,"\\$&"),Xi=(i,t)=>i.replace(xs,(e,s)=>{let n=G(s);return n?t($(n)):e}),Cs=i=>(i.match(/https:\/\/[^\s<>)"]+/g)??[]).find(t=>Ee(t,Pe()).format==="embed"),Ss=(i,t)=>{let e=t.level==="public",s=K(t.plugins,"markdown")?Se(Ce(Xi(i,o=>`**@${ks(o)}**`),{images:e})):Xi(i,o=>`@${o}`),n=K(t.plugins,"links")?Cs(i):void 0;return p`<div class="content" part="content">${s}</div>
    ${n?p`<np-embed .url=${n} .showUrl=${!1} ?autoplay-load=${e}></np-embed>`:c}`},ne=(i,t)=>{let e=W(i.message)?.resharedFrom;return e?p`<div class="meta">${t.sharedAgain($(e.pubkey))}</div>`:c},Es=({message:i},{plugins:t,messages:e})=>{let s=ai(i);if(s)return K(t,s.plugin)?{load:()=>Ki(s),what:e.plugins[s.plugin]??s.plugin,heading:s.label,auto:ni(s.plugin)}:void 0;let n=W(i);return n?.manifest?{load:()=>Gi(i,n),what:e.details,heading:"",auto:!1}:void 0},Zi=(i,t)=>{let{chat:e,conversation:s,level:n,messages:o}=t,{message:a,text:r}=i;if(i.deleted)return p`<div class="gone">${o.deleted}</div>`;let h=n==="public",m=a.pubkey===e.pubkey,_=pi(a);if(_){let x=Qi([a.id],()=>_({message:a,data:W(a)?.data,conversation:s,level:n,pubkey:e.pubkey,reply:D=>e.send(s.id,D)}));return p`${x}${ne(i,o)}`}let d=Es(i,t);if(d)return p`<np-chat-lazy
        .load=${d.load}
        .text=${r}
        .what=${d.what}
        .heading=${d.heading}
        .messages=${o}
        ?auto=${h||m||d.auto}
      ></np-chat-lazy
      >${ne(i,o)}`;let v=K(t.plugins,"media")?e.attachments(a):[],y=v.some(x=>x.url===r)?"":r;return p`${v.map(x=>p`<np-chat-file
        .chat=${e}
        .message=${a}
        .attachment=${x}
        .messages=${o}
        ?auto=${m||h||t.trusted}
      ></np-chat-file>`)}${y?Ss(y,t):c}${ne(i,o)}`};var ts=(i,{chat:t,conversation:e,level:s,messages:n,on:o})=>{let{message:a}=i,r=async(h,m,_)=>{await _();let d=document.createElement(m);o.show(h,Object.assign(d,{chat:t,conversation:e,level:s,entry:i,messages:n}))};return[{label:n.forward,run:()=>{r(n.forward,"np-chat-forward",()=>import("./forwardElement-KS62KDZC.js"))}},...t.attachments(a).length>0?[{label:n.save,run:()=>{ci(t,a).then(o.report)}}]:[],{label:n.info,run:()=>{r(n.info,"np-chat-info",()=>import("./infoElement-DPKZ6GMB.js"))}}]};var Ps=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"],M=(i,t,e=!1)=>p`<button
    type="button"
    class="np-menu-item ${e?"np-danger":""}"
    role="menuitem"
    @click=${t}
  >
    ${i}
  </button>`,Os=(i,t)=>{let{messages:e,on:s,chat:n,canWrite:o,level:a}=t,{message:r,text:h}=i,m=r.pubkey===n.pubkey,_=!W(r)&&n.attachments(r).length===0;return p`<np-menu-button label=${e.messageMenu}>
    ${o?p`<div class="quick">
              ${Ps.map(d=>p`<button
                    type="button"
                    class="np-icon-button"
                    aria-label=${e.react(d)}
                    @click=${()=>s.react(r,d)}
                  >
                    ${d}
                  </button>`)}
            </div>
            ${M(e.reply,()=>s.reply(i))}`:c}
    ${h?M(e.copy,()=>{navigator.clipboard.writeText(h)}):c}
    ${ts(i,t).map(({label:d,run:v})=>M(d,v))}
    ${o&&W(r)?M(e.shareAgain,()=>s.shareAgain(r)):c}
    ${ri(r,a).map(d=>M(d.label,()=>s.act(d,r)))}
    ${o&&m&&_&&a!=="public"?M(e.edit,()=>s.edit(i)):c}
    ${o&&!m&&t.conversation.transport==="nip28"?[M(e.hide,()=>s.send(je(r))),M(e.hidePerson($(r.pubkey)),()=>s.send(Ie(r.pubkey)))]:c}
    ${o&&m?M(e.delete,()=>s.remove(r),!0):c}
  </np-menu-button>`},Ns=(i,t)=>{let e=t.entries.get(De(i)??"");return e?p`<button type="button" class="quote" @click=${()=>t.on.jump(e.message.id)}>
        ${$(e.message.pubkey)}: ${e.deleted?t.messages.deleted:e.text.slice(0,120)}
      </button>`:c},Ts=(i,{conversation:t,messages:e})=>{let s=Oe(i,t);return s?p`<span title=${e.disappearsAt(new Date(s*1e3).toLocaleString())}>⏱</span>`:c},Ds=({message:i,edited:t},e)=>{let{messages:s,on:n,chat:o}=e;return p`
  <div class="meta">
    ${t?p`<span>${s.edited}</span>`:c} ${Ts(i,e)}
    <time datetime=${new Date(i.created_at*1e3).toISOString()}
      >${Ct(i.created_at)}</time
    >
    ${i.pubkey!==o.pubkey?c:i.state==="failed"?p`<button
              type="button"
              class="np-button np-danger np-small"
              @click=${()=>n.retry(i)}
            >
              ${s.notSent} · ${s.retry}
            </button>`:i.state==="sending"?p`<span title=${s.sending} aria-label=${s.sending}>◌</span>`:p`<span title=${s.sent} aria-label=${s.sent}>✓</span>`}
  </div>
`},As=({message:i,reactions:t},e)=>t.length===0?c:p`<div class="reactions">
        ${t.map(({emoji:s,image:n,pubkeys:o})=>p`<button
              type="button"
              class="np-chip"
              part="chip"
              title=${o.map($).join(", ")}
              aria-pressed=${o.includes(e.chat.pubkey)}
              ?disabled=${!e.canWrite||o.includes(e.chat.pubkey)}
              @click=${()=>e.on.react(i,s,n)}
            >
              ${n&&e.level==="public"?p`<img src=${n} alt=${s} referrerpolicy="no-referrer" />`:s}
              ${o.length>1?o.length:c}
            </button>`)}
      </div>`,es=(i,t,e)=>{let{message:s}=i,n=s.pubkey===e.chat.pubkey,o=e.conversation.members.length!==2,a=$(s.pubkey);return p`<div class=${Ji({row:!0,own:n,first:t})} data-id=${s.id}>
    ${n||!o?c:t?tt(a,kt(s.pubkey)):p`<span class="indent"></span>`}
    <div class="column">
      <div class="bubble" part="card">
        ${t&&!n&&o?p`<div class="author">${a}</div>`:c}
        ${Ns(s,e)} ${Zi(i,e)} ${Ds(i,e)}
      </div>
      ${As(i,e)}
    </div>
    ${i.deleted?c:Os(i,e)}
  </div>`};var Fs=300,Ls=(i,t)=>{let[e,s]=[i[t-1]?.message,i[t]?.message];return e?.pubkey!==s?.pubkey||(s?.created_at??0)-(e?.created_at??0)>Fs},is=i=>{let t=i.messages,e=Ue([...i.entries.values()]);if(e.length===0){let{chat:s,conversation:n}=i,o=s.transports.find(a=>a.id===n.transport)?.readOnce;return p`<div class="np-empty">
      <p>${t.noMessages}</p>
      ${o?p`<p class="np-hint">${t.olderElsewhere}</p>`:""}
    </div>`}return p`<div class="messages" role="log">
    ${lt(e,({day:s})=>s,({entries:s})=>p`<div class="day">
          ${St(s[0]?.message.created_at??0,t)}
        </div>
        ${lt(s,n=>n.message.id,(n,o)=>es(n,Ls(s,o),i))}`)}
  </div>`},oe=(i,t)=>{let e=i.shadowRoot?.querySelector(`[data-id="${CSS.escape(t)}"]`);e?.scrollIntoView({block:"center"}),e?.classList.add("found"),setTimeout(()=>e?.classList.remove("found"),2e3)};var dt=function(i,t,e,s){var n=arguments.length,o=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,s);else for(var r=i.length-1;r>=0;r--)(a=i[r])&&(o=(n<3?a(o):n>3?a(t,e,o):a(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},et=class extends N{constructor(){super(...arguments),this.conversation="",this.messages=P,this._count=0,this._load=async()=>{let{chat:t,conversation:e}=this;this._count=t?await _i(t,e).catch(()=>0):0}}static{this.styles=[...S,A`
      :host {
        padding: 0 var(--np-space-3);
        color: var(--np-color-on-surface-variant);
        font-size: var(--np-text-sm);
      }
    `]}connectedCallback(){super.connectedCallback(),window.addEventListener(pt,this._load)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(pt,this._load)}updated(t){(t.has("chat")||t.has("conversation"))&&this._load()}render(){let{chat:t,messages:e}=this;return t&&this._count>0?p`<span>${e.waiting(this._count)}</span>
          <button
            type="button"
            class="np-button np-text np-small"
            part="button"
            @click=${()=>{Qt(t,!0)}}
          >
            ${e.sendNow}
          </button>`:c}};dt([l({attribute:!1})],et.prototype,"chat",void 0);dt([l()],et.prototype,"conversation",void 0);dt([l({attribute:!1})],et.prototype,"messages",void 0);dt([u()],et.prototype,"_count",void 0);et=dt([C("np-chat-waiting")],et);var g=function(i,t,e,s){var n=arguments.length,o=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,s);else for(var r=i.length-1;r>=0;r--)(a=i[r])&&(o=(n<3?a(o):n>3?a(t,e,o):a(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},At=i=>(i??"").split(/[\s,]+/).filter(Boolean),f=class extends L{constructor(){super(...arguments),this.transport="auto",this.mode="read-write",this.minSecurity="public",this.allowDowngrade=!0,this.filesButton=!1,this.heading="",this._opened={type:"none"},this._opening=!1,this._settings={},this._form=B(ot),this._text="",this._uploading=!1,this._notice="",this._inviting=!1,this._asked="",this._changed=({conversation:t,message:e})=>{if(t&&this._opened.type==="error"&&t===this.conversation){this._asked="",this._openAsked();return}t&&t!==this._open?.id||(e&&(I([e.pubkey]).then(()=>this.requestUpdate()),this._read()),this.requestUpdate())}}static{this.styles=[...S,ji]}get _open(){let t=this._opened;return t.type==="open"?this._chat?.conversation(t.conversation.id):void 0}get _transport(){return this._chat?.transports.find(t=>t.id===this._open?.transport)}get _viewPlugins(){return Je(this._form,this.viewPlugins?At(this.viewPlugins):void 0)}willUpdate(t){if(t.has("config")&&this.config&&Object.assign(this,Si(this.config)),t.has("input")||t.has("plugins")){let e=this.plugins===void 0?ot:At(this.plugins);Li(this.input,e).then(s=>{this._form=s})}super.willUpdate(t)}updated(){this._openAsked()}disconnectedCallback(){super.disconnectedCallback(),this._unwatch?.(),this._asked=""}_guest(){return ki()}_started(){this._asked="",this._opened={type:"none"}}async _openAsked(){let{_chat:t,conversation:e,transport:s,target:n,members:o,relays:a}=this,{minSecurity:r,allowDowngrade:h}=this,m=JSON.stringify([e,s,n,o,a,r,h]);if(!t||m===this._asked)return;this._asked=m,this._opening=!0;let _=await xt(t,{transport:s,...e||n?{target:e??n}:{},members:At(o),relays:At(a),minSecurity:r,allowDowngrade:h});this._asked===m&&(this._opening=!1,await this._show(_))}async _show(t){let e=this._chat;if(this._unwatch?.(),this._unwatch=void 0,this._upgrade=void 0,this._replyTo=void 0,this._editing=void 0,this._notice="",this._opened=t,!e||t.type!=="open")return;let{id:s,members:n}=t.conversation;if(this._unwatch=e.watch(s),this._settings=await e.settings(s),this._text=this._settings.draft??"",I([...n]).then(()=>this.requestUpdate()),this.dispatchEvent(new CustomEvent("chat-open",{detail:t.conversation})),this._read(),this._transport?.level!=="basic"||this._settings.acceptedDowngrade)return;let a=n.filter(h=>h!==e.pubkey),r=await e.choose(a);r.type==="use"&&r.level==="high"&&this._open?.id===s&&(this._upgrade=r.transport)}async _read(){let{_chat:t,_open:e}=this;t&&e&&document.visibilityState==="visible"&&await t.markRead(e.id)}_report(t){t.success||(this._notice=this._m.failed(t.error.message))}async _writer(){let t=this._chat;if(!t||!te(t))return t;let e=await Nt().catch(()=>{});if(!e){this._notice=this._m.signInHint;return}let s=this._open;return s&&await e.open(s.transport,s.target,s.relays),this._connect(),e}async _send(t){let e=this._open?.id,s=await this._writer();!s||!e||(this._notice="",this._report(await s.send(e,t)))}_setDraft(t){this._text=t;let{_chat:e,_open:s}=this;e&&s&&!this._editing&&e.configure(s.id,{draft:t})}_cancel(){this._editing&&(this._text=""),this._editing=void 0,this._replyTo=void 0}async _switchTo(t,e,s=!1){let n=this._chat;if(!n)return;let o=e.filter(r=>r!==n.pubkey),a=await n.create(t,{members:o});this._report(a),a.success&&(s&&await n.configure(a.data.id,{acceptedDowngrade:!0}),await this._show({type:"open",conversation:a.data}))}_switchDown(t){confirm(`${this._m.continueWith(V(t,this._m))}? ${this._m.lessWarning}`)&&this._switchTo(t,this._open?.members??[],!0)}async _configure(t){let{_chat:e,_open:s}=this;!e||!s||(await e.configure(s.id,t),this._settings=await e.settings(s.id))}async _leave(){let{_chat:t,_open:e}=this;if(!t||!e||!confirm(this._m.leaveConfirm))return;let s=await t.leave(e.id);this._report(s),s.success&&(this._opened={type:"none"},this.dispatchEvent(new CustomEvent("chat-left",{detail:e})))}async _invite(t){let{_chat:e,_open:s}=this,n=Xe(t);if(!(!e||!s)){this._inviting=!1,n||(this._notice=this._m.notPeople);for(let o of n??[])this._report(await e.invite(s.id,o))}}_act(t,e){let{_chat:s,_open:n,_transport:o}=this;if(!s||!n||!o)return;let a=t.run({message:e,conversation:n,level:o.level,pubkey:s.pubkey,reply:r=>s.send(n.id,r)});a instanceof HTMLElement&&this._showPanel(t.label,a)}_showPanel(t,e){let s=()=>{this._panel?.view===e&&(this._panel=void 0)};e.addEventListener("close",s,{once:!0}),e.addEventListener("chat-jump",n=>{s(),this.updateComplete.then(()=>oe(this,n.detail))}),this._panel={label:t,view:e}}async _showItem(t,e,s){this._showPanel(t.label,await Ai(t,e,s,this._m))}_rowContext(t,e,s){let n=Me(t.messages(e.id),t.pubkey);return{chat:t,conversation:e,level:s,plugins:this._viewPlugins,messages:this._m,trusted:n.some(o=>o.message.pubkey===t.pubkey),canWrite:this.mode!=="read",entries:new Map(n.map(o=>[o.message.id,o])),on:{react:(o,a,r)=>{this._send(Ae(o,a,r))},reply:o=>{this._editing=void 0,this._replyTo=o},edit:o=>{this._replyTo=void 0,this._editing=o,this._text=o.text},send:o=>{this._send(o)},remove:o=>{this._send(Le(o))},shareAgain:o=>{let a=Re(o);a&&this._send(a)},retry:o=>{t.retry(e.id,o).then(a=>this._report(a))},act:(o,a)=>this._act(o,a),show:(o,a)=>this._showPanel(o,a),report:o=>this._report(o),jump:o=>oe(this,o)}}}_input(t,e){let s=this._m,{_replyTo:n,_editing:o}=this,a=o?s.editing:n?`${s.replyingTo($(n.message.pubkey))}: ${n.text}`:"",r=t.members.length>0?t.members:[...new Set(this._chat?.messages(t.id).map(h=>h.pubkey))];return p`<np-chat-waiting
        .chat=${this._chat}
        .conversation=${t.id}
        .messages=${s}
      ></np-chat-waiting>
      <np-chat-input
      exportparts="input, button, primary, hint"
      .text=${this._text}
      .context=${a}
      .people=${r.filter(h=>h!==this._chat?.pubkey)}
      .form=${this._form}
      .mentions=${K(this._viewPlugins,"profile")}
      .security=${`${V(t.transport,s)} \xB7 ${s.levels[e]}`}
      .securityHint=${s.levelHints[e]}
      ?uploading=${this._uploading}
      ?files-button=${this.filesButton}
      .messages=${s}
      @chat-text=${h=>this._setDraft(h.detail)}
      @chat-send=${({detail:h})=>h.draft?void this._send(h.draft):void Fi(this,h.text??"",h.files)}
      @chat-cancel=${()=>this._cancel()}
    ></np-chat-input>`}_dialogs(){return this._panel?Ei(this._panel,()=>{this._panel=void 0}):this._inviting?Pi(this._m,{add:t=>{this._invite(t)},close:()=>{this._inviting=!1}}):c}_without(){let t=this._m,e=this._opened;return e.type==="choose"?Et(e,t,{invite:()=>{navigator.clipboard.writeText(t.inviteText),this._notice=t.invited},use:n=>{this._switchTo(n,e.members)}}):this._opening?p`<div class="np-loading">${t.loading}</div>`:this._chat&&te(this._chat)&&(this.members||e.type==="error")?this._signIn():p`<div class="np-empty">
      ${e.type==="error"?t.failed(e.error.message):t.nothingOpen}
    </div>`}render(){let{_chat:t,_open:e,_transport:s,_m:n}=this;if(!t)return this._signIn();let o=this._notice?p`<div class="notice np-message" role="status">${this._notice}</div>`:c;if(!e||!s)return p`<slot name="back"></slot>${this._without()}${o}`;let{level:a}=s;return p`${si({conversation:e,level:a,settings:this._settings,pubkey:t.pubkey,heading:this.heading,messages:n,canInvite:s.capabilities.invite,lower:this.allowDowngrade?Ni(t,a,this.minSecurity):[],items:Di(this,t,e,n),on:{configure:r=>{this._configure(r)},invite:()=>{this._inviting=!0},switchTo:r=>this._switchDown(r),show:r=>{this._showItem(r,t,e)},leave:()=>{this._leave()}}})}
      ${this._upgrade?Oi(n,()=>{this._switchTo(this._upgrade??"",e.members)}):c}
      <div class="scroll">
        ${this.mode==="write"?c:is(this._rowContext(t,e,a))}
      </div>
      ${o}${this.mode==="read"?c:this._input(e,a)}
      ${this._dialogs()}`}};g([l()],f.prototype,"conversation",void 0);g([l()],f.prototype,"transport",void 0);g([l()],f.prototype,"target",void 0);g([l()],f.prototype,"members",void 0);g([l()],f.prototype,"relays",void 0);g([l()],f.prototype,"plugins",void 0);g([l()],f.prototype,"input",void 0);g([l({attribute:"view-plugins"})],f.prototype,"viewPlugins",void 0);g([l()],f.prototype,"mode",void 0);g([l({attribute:"min-security"})],f.prototype,"minSecurity",void 0);g([l({attribute:"allow-downgrade",converter:i=>i!=="false"})],f.prototype,"allowDowngrade",void 0);g([l({type:Boolean,attribute:"files-button"})],f.prototype,"filesButton",void 0);g([l()],f.prototype,"heading",void 0);g([l({type:Object})],f.prototype,"config",void 0);g([u()],f.prototype,"_opened",void 0);g([u()],f.prototype,"_opening",void 0);g([u()],f.prototype,"_settings",void 0);g([u()],f.prototype,"_form",void 0);g([u()],f.prototype,"_text",void 0);g([u()],f.prototype,"_replyTo",void 0);g([u()],f.prototype,"_editing",void 0);g([u()],f.prototype,"_uploading",void 0);g([u()],f.prototype,"_notice",void 0);g([u()],f.prototype,"_upgrade",void 0);g([u()],f.prototype,"_inviting",void 0);g([u()],f.prototype,"_panel",void 0);f=g([C("nostr-chat")],f);var ht=(i,t,e="np-text")=>p`<button type="button" class="np-button ${e} np-small" part="button" @click=${t}>
    ${i}
  </button>`,ae=(i,t,e)=>p`<div class="device np-message np-info" role="status">
    <p>${i}</p>
    ${t?p`<code>${t}</code>`:c}
    <div class="np-toolbar">${e}</div>
  </div>`,ss=({state:i,devices:t,messages:e,error:s,run:n})=>p`${i.requests.map(({code:o})=>ae(e.deviceAsks,o,p`${ht(e.deviceAdd,()=>n(()=>t.answer(o,!0)),"np-filled")}
      ${ht(e.deviceRefuse,()=>n(()=>t.answer(o,!1)))}`))}
  ${i.code?ae(e.deviceCompare,i.code,ht(e.cancel,()=>{t.dismiss()})):i.isNew?ae(e.deviceNew,"",p`${ht(e.deviceAsk,()=>n(t.ask),"np-tonal")}
            ${ht(e.notNow,()=>{t.dismiss()})}`):c}
  ${s?p`<div class="np-message np-error" role="alert">${s}</div>`:c}`;var re=i=>t=>{t.preventDefault();let e=new FormData(t.target);i(s=>String(e.get(s)??"").trim())},Ft=(i,t,e="",s=!1)=>p`<label class="np-field">
    <span class="np-label">${t}</span>
    <input class="np-input" part="input" name=${i} ?required=${s} />
    ${e?p`<span class="np-hint">${e}</span>`:c}
  </label>`,pe=i=>p`<button type="submit" class="np-button np-filled" part="button primary">${i}</button>`,js=({pubkey:i,profile:t},e,s)=>i===e?s.noteToSelf:t?.display_name?.trim()||t?.name?.trim()||$(i),Is=({messages:i,picked:t,known:e,self:s,on:n})=>p`<div class="np-field">
    <span class="np-label">${i.people}</span>
    ${t.length>0?p`<div class="picked">
          ${t.map(o=>{let a=js(o,s,i),r=o.profile?.picture?.startsWith("https://")?o.profile.picture:kt(o.pubkey);return p`<span class="np-chip person">
              ${tt(a,r)} <span>${a}</span>
              <button
                type="button"
                class="np-icon-button"
                part="button"
                aria-label=${i.removePerson(a)}
                @click=${()=>n.unpick(o.pubkey)}
              >×</button>
            </span>`})}
        </div>`:c}
    <np-people-search
      .known=${e}
      selfLabel=${i.noteToSelf}
      knownLabel=${i.inYourChats}
      .exclude=${t.map(o=>o.pubkey)}
      self=${s}
      placeholder=${i.peopleHint}
      exportparts="input, menu"
      @np-person-pick=${o=>n.pick(o.detail)}
    ></np-people-search>
  </div>`,Rs=i=>{let{messages:t,create:e,transports:s,defaultTransport:n,on:o}=i;return p`<form class="form" @submit=${re(a=>o.start(a("title")))}>
    ${Is(i)}
    ${e.includes("group")?Ft("title",t.groupTitle):c}
    <label class="np-field">
      <span class="np-label">${t.defaultTransport}</span>
      <select
        class="np-input"
        part="input"
        @change=${a=>o.prefer(a.target.value)}
      >
        <option value="auto" ?selected=${n==="auto"}>${t.automatic}</option>
        ${s.filter(a=>a.level!=="public").map(a=>p`<option value=${a.id} ?selected=${n===a.id}>
                ${V(a.id,t)}
              </option>`)}
      </select>
    </label>
    ${pe(t.create)}
  </form>`},Ms=({messages:i,on:t})=>p`<form class="form" @submit=${re(e=>t.open(e("target")))}>
      ${Ft("target",i.openChannel,i.channelHint,!0)} ${pe(i.openChannel)}
    </form>
    <hr class="np-divider" />
    <form class="form" @submit=${re(e=>t.channel(e("title"),e("about")))}>
      ${Ft("title",i.newChannel,"",!0)} ${Ft("about",i.about)} ${pe(i.newChannel)}
    </form>`,ns=i=>{let{messages:t,create:e,error:s,hidden:n,on:o}=i,a=e.includes("dm")||e.includes("group");return p`<np-dialog .open=${!n} heading=${t.newChat} @close=${o.close}>
    ${s?p`<div class="np-message np-error" role="alert">${s}</div>`:c}
    ${a?Rs(i):c}
    ${a&&e.includes("channel")?p`<hr class="np-divider" />`:c}
    ${e.includes("channel")?Ms(i):c}
  </np-dialog>`};var ce=0,os=()=>ce>0&&"Notification"in globalThis&&Notification.permission==="default",as=async()=>"Notification"in globalThis&&await Notification.requestPermission()==="granted",Us=()=>"Notification"in globalThis&&Notification.permission==="granted";function $r(i,t={}){let e=({pubkey:a,message:r})=>i.length>1?`${$(r.pubkey)} \u2192 ${$(a)}`:$(r.pubkey),s=async a=>{if(!Us())return;let{pubkey:r,conversation:h,message:m}=a,_=(t.title??e)(a),d={body:(t.text??(()=>Ze(m.content).slice(0,200)))(a),tag:`${r}:${h.id}`,data:{pubkey:r,conversation:h.id},...t.icon?{icon:t.icon}:{}};try{let v=new Notification(_,d);v.onclick=()=>{window.focus(),t.onClick?.(a),v.close()}}catch{await(await navigator.serviceWorker?.getRegistration())?.showNotification(_,d)}};ce++;let n=fi(i,a=>{s(a)},a=>document.visibilityState==="visible"&&(t.isShown?.(a)??!0)),o=!1;return()=>{o||(o=!0,ce--,n())}}var ut=function(i,t,e,s){var n=arguments.length,o=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,s);else for(var r=i.length-1;r>=0;r--)(a=i[r])&&(o=(n<3?a(o):n>3?a(t,e,o):a(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},Bs=10080*60*1e3,rs=i=>`nostr-post-chat:offer-later:${i}`,zs=i=>{try{return Date.now()-Number(localStorage.getItem(rs(i))??0)<Bs}catch{return!1}},Hs=i=>{try{localStorage.setItem(rs(i),String(Date.now()))}catch{}},it=class extends N{constructor(){super(...arguments),this.pubkey="",this.hasChats=!1,this.messages=P,this._hidden=new Set}static{this.styles=[...S,A`
      .notice {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--np-space-2);
        margin: var(--np-space-2) var(--np-space-3);
      }
      span {
        flex: 1;
        min-width: 10rem;
      }
    `]}connectedCallback(){super.connectedCallback(),this._stop=wt(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._stop?.()}get _offer(){if(!this.hasChats)return;let t=e=>!this._hidden.has(e)&&!zs(e);if(t("notify")&&os())return"notify";if(t("sync")&&qt(this.pubkey))return"sync"}_hide(t){this._hidden=new Set([...this._hidden,t])}async _turnOn(t){if(this._hide(t),t==="notify"){await as();return}qt(this.pubkey)?.turnOn?.(),this.dispatchEvent(new CustomEvent("chat-sync-show",{bubbles:!0,composed:!0}))}render(){let t=this.messages,e=this._offer;return e?p`<div class="notice np-message np-info" role="status">
      <span>${e==="notify"?t.notifyOffer:t.syncOffer}</span>
      <button
        type="button"
        class="np-button np-tonal np-small"
        part="button"
        @click=${()=>{this._turnOn(e)}}
      >
        ${t.offerTurnOn}
      </button>
      <button
        type="button"
        class="np-button np-text np-small"
        part="button"
        @click=${()=>{Hs(e),this._hide(e)}}
      >
        ${t.offerLater}
      </button>
    </div>`:c}};ut([l()],it.prototype,"pubkey",void 0);ut([l({type:Boolean,attribute:!1})],it.prototype,"hasChats",void 0);ut([l({attribute:!1})],it.prototype,"messages",void 0);ut([u()],it.prototype,"_hidden",void 0);it=ut([C("np-chat-offers")],it);var Lt=function(i,t,e,s){var n=arguments.length,o=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,s);else for(var r=i.length-1;r>=0;r--)(a=i[r])&&(o=(n<3?a(o):n>3?a(t,e,o):a(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},Ws=new Set(["recoveryPhrase","setupStrong"]),ft=class extends N{constructor(){super(...arguments),this.pubkey="",this.messages=P,this._open=!1}static{this.styles=[...S,A`
      .notice {
        display: flex;
        align-items: center;
        gap: var(--np-space-2);
        margin: var(--np-space-2) var(--np-space-3);
      }
      span {
        flex: 1;
      }
      nostr-post-sync {
        display: block;
        margin: var(--np-space-2) var(--np-space-3);
      }
    `]}connectedCallback(){super.connectedCallback(),this._stop=wt(()=>{let t=Ht(this.pubkey)?.state().state;(!t||t==="ready"||t==="off")&&(this._open=!1),this.requestUpdate()})}disconnectedCallback(){super.disconnectedCallback(),this._stop?.()}async show(){let t=Wt(this.pubkey),{state:e,action:s}=t?.state()??{};e==="needsUserAction"&&!Ws.has(s??"")&&t?.unlock?.(),await import("./sync-VOQ5QLAN.js"),this._open=!0}render(){let t=this.messages,e=this._open?Ht(this.pubkey):Wt(this.pubkey);return e?this._open?p`<nostr-post-sync .sync=${e}></nostr-post-sync>`:p`<div class="notice np-message np-info" role="status">
      <span>${t.syncWaits}</span>
      <button
        type="button"
        class="np-button np-tonal np-small"
        part="button"
        @click=${()=>{this.show()}}
      >
        ${t.syncOpen}
      </button>
    </div>`:c}};Lt([l()],ft.prototype,"pubkey",void 0);Lt([l({attribute:!1})],ft.prototype,"messages",void 0);Lt([u()],ft.prototype,"_open",void 0);ft=Lt([C("np-chat-sync")],ft);var T=function(i,t,e,s){var n=arguments.length,o=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,s);else for(var r=i.length-1;r>=0;r--)(a=i[r])&&(o=(n<3?a(o):n>3?a(t,e,o):a(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},qs=(i,t)=>p`<span
  class="np-badge np-primary"
  part="badge"
  aria-label=${i?t.unread(i):t.markedUnread}
  >${i||"\u2022"}</span
>`,E=class extends L{constructor(){super(...arguments),this.filter="",this.create="dm,group",this._list=[],this._query="",this._new=!1,this._picked=[],this._error="",this._starting=!1,this._default="auto",this._deviceError="",this._title="",this._named=new Set,this._changed=()=>{this._load()}}static{this.styles=[...S,Ri]}_started(){this._list=[],this._load()}async _load(){let t=this._chat,e=await t?.list()??[];if(t!==this._chat)return;this._list=e,this._default=await t?.defaultTransport()??"auto",this._devices=await t?.devices?.state();let s=e.flatMap(n=>n.conversation.members.slice(0,8));(await I(s)).size>0&&this.requestUpdate()}_select(t){this._close(),this._chat?.markRead(t.id),this.dispatchEvent(new CustomEvent("chat-select",{detail:t,bubbles:!0,composed:!0}))}_closed(){this._starting||this._close()}async _startWith(t){this._starting||(this._error="",this._starting=!0,await t().catch(e=>{this._error=this._m.failed(e instanceof Error?e.message:String(e))}),this._starting=!1)}async _device(t){this._deviceError="";let e=await t().catch(s=>({success:!1,error:s instanceof Error?s:new Error(String(s))}));e.success||(this._deviceError=this._m.failed(e.error.message))}_close(){this._new=!1,this._picked=[],this._choice=void 0,this._error=""}_take(t){t.success?this._select(t.data):this._error=this._m.failed(t.error.message)}async _start(t){let e=this._chat,s=this._picked.map(o=>o.pubkey);if(!e)return;if(s.length===0){this._error=this._m.noPeople;return}this._title=t;let n=await xt(e,{members:s,transport:this._default,...t?{title:t}:{}});n.type==="open"?this._select(n.conversation):n.type==="error"?this._error=this._m.failed(n.error.message):n.type==="choose"&&(await I(s),this._choice=n,this._new=!1)}async _use(t,e){let s=this._chat,n=this._title;if(!s)return;let o=await s.create(t,{members:e,...n?{title:n}:{}});this._take(o)}_lastLine({last:t,lastText:e,settings:s}){if(s.draft)return`\u270E ${Kt(s.draft)}`;let o=t&&!e&&(this._chat?.attachments(t).length??0)>0?this._m.file:Kt(e);return t?.pubkey===this._chat?.pubkey&&o?`${this._m.you}: ${o}`:o}_row(t){let{conversation:e,last:s,unread:n,settings:o,level:a}=t,r=this._m,h=this._chat?.pubkey??"",m=ti(e,h,r.you),_=e.id===this.selected,d=n>0||!!o.unread,v=s?new Date(s.created_at*1e3).toDateString()===new Date().toDateString()?Ct(s.created_at):St(s.created_at,r):"";return p`<button
      type="button"
      class="np-list-item ${_?"np-active":""} ${d?"unread":""}"
      part="card"
      aria-current=${_?"true":"false"}
      @click=${()=>this._select(e)}
    >
      ${tt(m,ei(e,h))}
      <div class="text">
        <div class="name">${m}</div>
        <div class="last">
          ${this._lastLine(t)}
        </div>
      </div>
      <div class="side">
        ${this._named.has(e.id)?p`<span>${r.transports[e.transport]??e.transport}</span>`:c}
        <span title=${`${V(e.transport,r)} \xB7 ${r.levels[a]}`}
          >${o.pinned?"\u{1F4CC} ":""}${o.muted?"\u{1F515} ":""}${v}</span
        >
        ${d?qs(n,r):c}
      </div>
    </button>`}_dialogs(){let{_chat:t,_m:e,_choice:s}=this;return s?p`<np-dialog .open=${!this._starting} heading=${e.newChat} @close=${()=>this._closed()}>
        ${this._error?p`<div class="np-message np-error" role="alert">${this._error}</div>`:c}
        ${Et(s,e,{invite:()=>{navigator.clipboard.writeText(e.inviteText)},use:n=>{this._startWith(()=>this._use(n,s.members))}})}
      </np-dialog>`:!this._new||!t?c:ns({messages:e,create:this.create.split(","),transports:t.transports,defaultTransport:this._default,error:this._error,picked:this._picked,known:ii(this._list.map(n=>n.conversation),t.pubkey),self:t.pubkey,hidden:this._starting,on:{start:n=>{this._startWith(()=>this._start(n))},pick:n=>{this._picked=[...this._picked,n],this._error="",n.profile||I([n.pubkey]).then(()=>this.requestUpdate())},unpick:n=>{this._picked=this._picked.filter(o=>o.pubkey!==n)},channel:(n,o)=>{this._startWith(async()=>this._take(await t.create("nip28",{title:n,about:o})))},open:n=>{this._startWith(async()=>this._take(await t.open(n.includes("'")?"nip29":"nip28",n)))},prefer:n=>{this._default=n,t.setDefaultTransport(n)},close:()=>this._closed()}})}render(){let{_chat:t,_m:e}=this;if(!t)return this._signIn();let s=typeof this.filter=="string"?li(this.filter):this.filter,n=this._list.filter(a=>di(a,s)).filter(a=>hi(a,this._query,t.pubkey));this._named=ui(n);let o=t.locked();return p`<div class="top" part="header">
        <slot name="start"></slot>
        <h2>${e.chats}</h2>
        ${this.create==="none"?c:p`<button
                type="button"
                class="np-button np-tonal"
                part="button"
                @click=${()=>{this._new=!0,this._picked=[]}}
              >
                ${e.newChat}
              </button>`}
        <slot name="end"></slot>
      </div>
      <div class="search">
        <input
          class="np-input"
          part="input"
          type="search"
          aria-label=${e.search}
          placeholder=${e.search}
          .value=${this._query}
          @input=${a=>{this._query=a.target.value}}
        />
      </div>
      ${o>0?p`<div class="top np-message np-info">
              <span class="text">${e.locked(o)}</span>
              <button
                type="button"
                class="np-button np-tonal np-small"
                part="button"
                @click=${()=>{t.unlock()}}
              >
                ${e.unlock}
              </button>
            </div>`:c}
      <np-chat-sync .pubkey=${t.pubkey} .messages=${e}></np-chat-sync>
      <np-chat-offers
        @chat-sync-show=${()=>{this.renderRoot.querySelector("np-chat-sync")?.show()}}
        .pubkey=${t.pubkey}
        .hasChats=${this._list.length>0}
        .messages=${e}
      ></np-chat-offers>
      ${this._starting?p`<div class="np-message np-info" role="status">${e.starting}</div>`:c}
      ${t.devices&&this._devices?ss({state:this._devices,devices:t.devices,messages:e,error:this._deviceError,run:a=>{this._device(a)}}):c}
      <div class="rows" part="content">
        ${lt(n,a=>a.conversation.id,a=>this._row(a))}
        ${n.length===0?p`<div class="np-empty">
                ${e.noChats}${this.create==="none"?c:p`<br />${e.noChatsHint}`}
              </div>`:c}
      </div>
      ${this._dialogs()}`}};T([l()],E.prototype,"selected",void 0);T([l()],E.prototype,"filter",void 0);T([l()],E.prototype,"create",void 0);T([u()],E.prototype,"_list",void 0);T([u()],E.prototype,"_query",void 0);T([u()],E.prototype,"_new",void 0);T([u()],E.prototype,"_picked",void 0);T([u()],E.prototype,"_error",void 0);T([u()],E.prototype,"_starting",void 0);T([u()],E.prototype,"_default",void 0);T([u()],E.prototype,"_choice",void 0);T([u()],E.prototype,"_devices",void 0);T([u()],E.prototype,"_deviceError",void 0);E=T([C("nostr-chat-list")],E);var O=function(i,t,e,s){var n=arguments.length,o=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,s);else for(var r=i.length-1;r>=0;r--)(a=i[r])&&(o=(n<3?a(o):n>3?a(t,e,o):a(t,e))||o);return n>3&&o&&Object.defineProperty(t,e,o),o},k=class extends N{constructor(){super(...arguments),this.layout="auto",this.filter="",this.create="dm,group",this.mode="read-write",this.minSecurity="public",this.allowDowngrade=!0,this.filesButton=!1}static{this.styles=[...S,Mi]}connectedCallback(){super.connectedCallback(),this._unfollow=J(t=>{!t&&!this.chat&&(this.conversation=void 0)})}disconnectedCallback(){super.disconnectedCallback(),this._unfollow?.()}willUpdate(t){t.has("theme")&&this.classList.toggle("dark",this.theme==="dark"),t.has("chat")&&t.get("chat")!==void 0&&(this.conversation=void 0)}_open(t){this.conversation=t}render(){let t={...P,...this.messages},{conversation:e}=this;return p`<div class="panel ${this.layout} ${e?"open":""}" part="container">
      <nostr-chat-list
        exportparts=${It}
        .chat=${this.chat}
        .messages=${this.messages}
        .selected=${e}
        .filter=${this.filter}
        .create=${this.create}
        @chat-select=${s=>this._open(s.detail.id)}
      >
        <slot name="start" slot="start"></slot>
        <slot name="end" slot="end"></slot>
      </nostr-chat-list>
      <nostr-chat
        exportparts=${It}
        .chat=${this.chat}
        .messages=${this.messages}
        .conversation=${e}
        .plugins=${this.plugins}
        .input=${this.input}
        .viewPlugins=${this.viewPlugins}
        .mode=${this.mode}
        .minSecurity=${this.minSecurity}
        .allowDowngrade=${this.allowDowngrade}
        ?files-button=${this.filesButton}
        @chat-open=${s=>this._open(s.detail.id)}
        @chat-left=${()=>this._open(void 0)}
      >
        <button
          slot="back"
          type="button"
          class="np-icon-button back"
          part="button"
          aria-label=${t.back}
          title=${t.back}
          @click=${()=>this._open(void 0)}
        >
          ←
        </button>
      </nostr-chat>
    </div>`}};O([l({attribute:!1})],k.prototype,"chat",void 0);O([l({attribute:!1})],k.prototype,"messages",void 0);O([l({reflect:!0})],k.prototype,"conversation",void 0);O([l()],k.prototype,"layout",void 0);O([l()],k.prototype,"filter",void 0);O([l()],k.prototype,"create",void 0);O([l()],k.prototype,"plugins",void 0);O([l()],k.prototype,"input",void 0);O([l({attribute:"view-plugins"})],k.prototype,"viewPlugins",void 0);O([l()],k.prototype,"mode",void 0);O([l({attribute:"min-security"})],k.prototype,"minSecurity",void 0);O([l({attribute:"allow-downgrade",converter:i=>i!=="false"})],k.prototype,"allowDowngrade",void 0);O([l({type:Boolean,attribute:"files-button"})],k.prototype,"filesButton",void 0);O([l({reflect:!0})],k.prototype,"theme",void 0);k=O([C("nostr-chat-panel")],k);export{vi as a,ln as b,dn as c,us as d,fs as e,Zt as f,Nt as g,f as h,as as i,Us as j,$r as k,E as l,k as m};
/*! Bundled license information:

lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/guard.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=chunk-TVLFOJYV.js.map
