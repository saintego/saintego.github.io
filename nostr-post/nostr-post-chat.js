(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{b as xt}from"./chat-chunks/chunk-OZZRNVRF.js";import{a as Z,b as gs,c as Ge}from"./chat-chunks/chunk-WRW54D3G.js";import{a as Pt,b as Ot}from"./chat-chunks/chunk-B7YZYAZF.js";import"./chat-chunks/chunk-DZ2OJTKE.js";import"./chat-chunks/chunk-ICYA3CSD.js";import{a as Wn,b as Kn,c as yt,d as vt,e as bt,f as Ue,g as zn,h as wt,i as Me,j as Gn}from"./chat-chunks/chunk-BCKXJMGY.js";import"./chat-chunks/chunk-AUWJYELO.js";import"./chat-chunks/chunk-XNATTPV7.js";import"./chat-chunks/chunk-VVXCRJIO.js";import"./chat-chunks/chunk-R5BGWEVQ.js";import"./chat-chunks/chunk-ISLIUOYP.js";import{b as ae,c as K,d as bs,e as ws,f as Ve,g as Ee}from"./chat-chunks/chunk-UFSYTJUK.js";import{d as vs}from"./chat-chunks/chunk-6MK4HZBB.js";import{a as yn}from"./chat-chunks/chunk-6MB4YYUX.js";import"./chat-chunks/chunk-HX42NYLF.js";import{d as ys}from"./chat-chunks/chunk-UGYCQWNO.js";import"./chat-chunks/chunk-4S3YZIOE.js";import{a as _s}from"./chat-chunks/chunk-KI3FDJC5.js";import{a as Je,b as oe,c as re}from"./chat-chunks/chunk-DXRK5S27.js";import"./chat-chunks/chunk-3ITR3TWF.js";import"./chat-chunks/chunk-XSSHXRK4.js";import{a as hn,b as un,g as ge,i as ye,m as vn,n as dt}from"./chat-chunks/chunk-C7CLT3FV.js";import{a as ie,b as Ke,c as ze}from"./chat-chunks/chunk-UE63PUEL.js";import"./chat-chunks/chunk-OAG3L3UA.js";import{a as Xn,b as _t,c as $t}from"./chat-chunks/chunk-V3E6Q6WS.js";import"./chat-chunks/chunk-277L2BOK.js";import{e as je,f as Jn,q as Qn}from"./chat-chunks/chunk-FGJBIK3J.js";import{g as Vn}from"./chat-chunks/chunk-T2NDYMVM.js";import"./chat-chunks/chunk-SLAA3OMC.js";import{a as P}from"./chat-chunks/chunk-4VHSBECI.js";import"./chat-chunks/chunk-D3WNQLMN.js";import{a as Ii,b as L,c,f as Q,g as p,i as Y,j as us,k as fs,l as Tt,m as E,n as T,o as S,p as d,q as m,r as ms}from"./chat-chunks/chunk-AS4TUA32.js";import{A as ke,e as He,f as qn,g as mt,h as gt,i as kt,j as Ai,k as St,l as $e,m as W,n as J,o as qe,p as ss,q as V,r as is,s as xe,t as os,u as rs,v as as,w as Li,x as hs,y as X,z as Ct}from"./chat-chunks/chunk-6WMG26CA.js";import{a as Nn,c as cs,d as ls,e as ps,f as ds}from"./chat-chunks/chunk-VAJLBSTI.js";import{a as Ni}from"./chat-chunks/chunk-QMPP3PJJ.js";import{b as An,j as Ri}from"./chat-chunks/chunk-GMNBLYZ6.js";import"./chat-chunks/chunk-EZWMLDZ5.js";import"./chat-chunks/chunk-WUJQ3G2Y.js";import{e as Pn,j as ht,k as On,l as Rn,m as ut}from"./chat-chunks/chunk-H6IM7W6A.js";import{c as Tn}from"./chat-chunks/chunk-CJN5ZZLF.js";import{a as x,b as Zn,c as Et,d as _e,e as es,f as ts,g as ns}from"./chat-chunks/chunk-YKWON64D.js";import{c as Be}from"./chat-chunks/chunk-5TDOFC73.js";import{k as Yn}from"./chat-chunks/chunk-HH2S3UYE.js";import"./chat-chunks/chunk-U62336CV.js";import"./chat-chunks/chunk-I5QENR7G.js";import{a as Sn,c as Cn}from"./chat-chunks/chunk-SJXM6AWM.js";import{d as gn,u as bn,x as wn,y as _n,z as $n}from"./chat-chunks/chunk-GKO6YHAL.js";import{b as jn,c as Bn}from"./chat-chunks/chunk-4N2U576B.js";import{b as ft,c as Ln,d as In,e as Fn,f as Dn,g as Hn,h as Un,i as Oi,j as q,k as Mn}from"./chat-chunks/chunk-2GQXHVVD.js";import{Aa as mn,pa as De,r as Fe,s as B,ua as D,v as Ci,w as Ti,wa as fn,x as Pi,ya as ve}from"./chat-chunks/chunk-ZHUS66SM.js";import{a as We}from"./chat-chunks/chunk-PIYJS5AJ.js";import"./chat-chunks/chunk-YU6FPAGW.js";import{e as be,f as G,g as we,h as xn,i as ne,j as kn,k as En,l as se}from"./chat-chunks/chunk-D4SA55RI.js";import"./chat-chunks/chunk-AWPY6VAO.js";var At="#chat=",Rt=()=>location.hash.startsWith(At)&&decodeURIComponent(location.hash.slice(At.length))||void 0;function $s(t){let e=Rt();e&&(t.conversation=e);let n=()=>{let i=Rt();i!==t.conversation&&(t.conversation=i)},s=new MutationObserver(()=>{let i=t.getAttribute("conversation")??void 0;if(i===Rt())return;let o=`${location.pathname}${location.search}${i?At+encodeURIComponent(i):""}`;history.pushState(null,"",o)});return s.observe(t,{attributes:!0,attributeFilter:["conversation"]}),addEventListener("popstate",n),()=>{s.disconnect(),removeEventListener("popstate",n)}}var I=t=>new Promise((e,n)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error)}),Fi=t=>{let e=indexedDB.open(t,1);return e.onupgradeneeded=()=>{let n=e.result;n.createObjectStore("conversations",{keyPath:"id"}),n.createObjectStore("messages",{keyPath:["conversation","id"]}).createIndex("conversation","conversation"),n.createObjectStore("known")},I(e)};function Nt(t){let e,n=async(s,i)=>(e??=Fi(`nostr-post-chat:${t}`),(await e).transaction(s,i).objectStore(s));return{conversations:async()=>await I((await n("conversations","readonly")).getAll()),putConversation:async s=>{await I((await n("conversations","readwrite")).put(s))},messages:async s=>{let i=await n("messages","readonly"),o=s===void 0?i.getAll():i.index("conversation").getAll(s);return await I(o)},putMessage:async s=>{await I((await n("messages","readwrite")).put(s))},removeMessage:async(s,i)=>{await I((await n("messages","readwrite")).delete([s,i]))},removeConversation:async s=>{await I((await n("conversations","readwrite")).delete(s));let i=IDBKeyRange.bound([s],[s,[]]);await I((await n("messages","readwrite")).delete(i))},isKnown:async s=>await I((await n("known","readonly")).getKey(s))!==void 0,markKnown:async s=>{await I((await n("known","readwrite")).put(1,s))},clear:async()=>{for(let s of["conversations","messages","known"])await I((await n(s,"readwrite")).clear())}}}var xs=()=>{let t=window.nostr?.nip44;if(!t)throw new Error("Your signer can't encrypt messages (NIP-44)");return t};var Xe=()=>({getPublicKey:ve,signEvent:async t=>await fn({...t,pubkey:await ve()},{exact:!0}),nip44:{encrypt:async(t,e)=>xs().encrypt(t,e),decrypt:async(t,e)=>xs().decrypt(t,e)}});var Se=t=>new Promise((e,n)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error)}),Lt="files",Ce="nostr-post:chat-files",Qe=async t=>{let e=indexedDB.open("nostr-post-chat-files",1);return e.onupgradeneeded=()=>{e.result.createObjectStore(Lt,{keyPath:"id",autoIncrement:!0})},(await Se(e)).transaction(Lt,t).objectStore(Lt)},It=()=>!navigator.onLine||Qn()&&hn().wifi===!1,Ft=async t=>(await Se((await Qe("readonly")).getAll())).filter(n=>n.pubkey===t);async function Dt(t){for(let{id:e}of await Ft(t))e!==void 0&&await Se((await Qe("readwrite")).delete(e))}var Ht=async(t,e)=>(await Ft(t.pubkey)).filter(n=>n.conversation===e).length;async function Ut(t,e,n){let s={pubkey:t.pubkey,conversation:e,file:n};await Se((await Qe("readwrite")).add(s)),window.dispatchEvent(new Event(Ce))}async function Ye(t,e=!1){let n=async()=>{for(let{id:s,conversation:i,file:o}of await Ft(t.pubkey)){if(!e&&It())return;!(await _t(t,i,o)).success||s===void 0||(await Se((await Qe("readwrite")).delete(s)),window.dispatchEvent(new Event(Ce)))}};navigator.locks?await navigator.locks.request(`nostr-post-chat-files:${t.pubkey}`,n):await n()}var Di=1440*60;async function Hi(t){let e=Date.now()/1e3-Di;for(let{conversation:n}of await t.list()){let s=t.messages(n.id).filter(i=>i.state==="failed"&&i.pubkey===t.pubkey&&i.created_at>e).sort((i,o)=>i.created_at-o.created_at);for(let i of s)await t.retry(n.id,i)}}function ks(t){let e=()=>{Ye(t).catch(()=>{})},n=()=>{Hi(t).then(e)};return window.addEventListener("online",n),e(),()=>window.removeEventListener("online",n)}var Cs=new Map([["nip17",qn],["nip28",mt],["nip29",gt]]),ee=new Map,Ze=new Map,Es,Ss=!1;function Ui(){Ss||(Ss=!0,ge({id:"chats",label:"Chats (messages)",usage:()=>ye(["nostr-post-chat:"],["messages"])}),ge({id:"chatFiles",label:"Files waiting to be sent",usage:()=>ye(["nostr-post-chat-files"])}))}function et(t,e){Cs.set(t,e)}var Mi=async()=>(await Promise.allSettled([...Cs.values()].map(async e=>e()))).flatMap(e=>e.status==="fulfilled"?[e.value]:[]);async function Ts(t){await(await ee.get(t)?.catch(()=>{}))?.forget(),await Te(t),await Dt(t)}function jt(t){let e=async()=>{let s=await Gn(t);return await Te(t),s.success&&await Dt(t),s},n=Ze.get(t)??e().finally(()=>Ze.delete(t));return Ze.set(t,n),n}function Bt(t,e){let n=ee.get(t);if(n)return n;Ui();let s=Promise.resolve(Ze.get(t)).then(Mi).then(async i=>{let o=()=>{},r=new Promise(f=>{o=f}),a=await He({signer:e,transports:i,store:Nt(t),settings:yn(),ready:r}),h=[ks(a)],v={...a,stop:()=>{for(let f of h.splice(0))f();a.stop()}};return h.push(Kn(v,o)),v});return ee.set(t,s),s.catch(()=>ee.delete(t)),s}async function Te(t){let e=ee.get(t);ee.delete(t),(await e?.catch(()=>{}))?.stop()}async function ce(){let t=await ve();if(!ee.has(t)){let n=B(s=>{s||(n(),Me(t)?jt(t):Te(t))})}let e=Xe();return Bt(t,{...e,getPublicKey:async()=>t,signEvent:async n=>{let s=await e.signEvent(n);if(s.pubkey!==t)throw new Error("Another account is signed in now");return s}})}var Mt=()=>Promise.reject(new Error("Sign in first"));function qt(){return Es??=He({signer:{getPublicKey:async()=>"0".repeat(64),signEvent:Mt,nip44:{encrypt:Mt,decrypt:Mt}},transports:[mt(),gt()]}),Es}var tt=t=>/^0+$/.test(t.pubkey);var Wt=0,Ps=()=>Wt>0&&"Notification"in globalThis&&Notification.permission==="default",nt=async()=>"Notification"in globalThis&&await Notification.requestPermission()==="granted",Kt=()=>"Notification"in globalThis&&Notification.permission==="granted";function Os(t,e={}){let n=({pubkey:r,message:a})=>t.length>1?`${x(a.pubkey)} \u2192 ${x(r)}`:x(a.pubkey),s=async r=>{if(!Kt())return;let{pubkey:a,conversation:l,message:h}=r,v=(e.title??n)(r),f={body:(e.text??(()=>Zn(h.content).slice(0,200)))(r),tag:`${a}:${l.id}`,data:{pubkey:a,conversation:l.id},...e.icon?{icon:e.icon}:{}};try{let g=new Notification(v,f);g.onclick=()=>{window.focus(),e.onClick?.(r),g.close()}}catch{await(await navigator.serviceWorker?.getRegistration())?.showNotification(v,f)}};Wt++;let i=kt(t,r=>{s(r)},r=>document.visibilityState==="visible"&&(e.isShown?.(r)??!0)),o=!1;return()=>{o||(o=!0,Wt--,i())}}ge({id:"marmot",label:"Marmot groups and keys",usage:()=>ye(["nostr-post-marmot:"])});et("marmot",async()=>{let[{marmotTransport:t},{indexedDbMarmotStorage:e,oneTab:n}]=await Promise.all([import("./chat-chunks/transport-WWHJFGRR.js"),import("./chat-chunks/browser-HE5DLKNM.js")]);return t({storage:e,exclusive:n})});var Pe=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},Rs=()=>globalThis.NostrBridge,F=class extends T{constructor(){super(...arguments),this._ready=!1,this._signedOut=!1,this._changed=()=>this.requestUpdate()}get _m(){return{...P,...this.messages}}connectedCallback(){super.connectedCallback(),this._unfollow=B(e=>{this._signedOut=!e,this._connect()}),this._connect()}disconnectedCallback(){super.disconnectedCallback(),this._unfollow?.(),this._stop?.(),this._chat=void 0}willUpdate(e){e.has("theme")&&this.classList.toggle("dark",this.theme==="dark"),e.has("chat")&&this.hasUpdated&&this._connect()}_guest(){}async _connect(){let e=()=>this._signedOut||Rs()?.getAuthState().loggedIn===!1,s=await(this.chat||e()||!mn()?void 0:ce())?.catch(()=>{}),o=this.chat??(e()?void 0:s)??await this._guest()?.catch(()=>{});this._ready=!0,!(!this.isConnected||o===this._chat)&&(this._stop?.(),this._chat=o,this._stop=o?.subscribe(this._changed),this._started())}_started(){}_signIn(){let e=this._m;return this._ready?c`<div class="np-empty">
      <p>${e.signInHint}</p>
      <button
        type="button"
        class="np-button np-filled"
        part="button primary"
        @click=${()=>{this._signedOut=!1,Vn("chat")||Rs()?.login(),this._connect()}}
      >
        ${e.signIn}
      </button>
    </div>`:c`<div class="np-loading">${e.loading}</div>`}};Pe([d({attribute:!1})],F.prototype,"chat",void 0);Pe([d({attribute:!1})],F.prototype,"messages",void 0);Pe([d({reflect:!0})],F.prototype,"theme",void 0);Pe([m()],F.prototype,"_chat",void 0);Pe([m()],F.prototype,"_ready",void 0);var st=t=>typeof t=="string"?t:t.join(","),As=t=>{let{members:e,relays:n,plugins:s,viewPlugins:i,...o}=t;return{...o,...e?{members:st(e)}:{},...n?{relays:st(n)}:{},...s?{plugins:st(s)}:{},...i?{viewPlugins:st(i)}:{}}};var Ns=(t,e)=>c`<np-dialog open heading=${t.label} @close=${e}>${t.view}</np-dialog>`,Ls=(t,e)=>c`<np-dialog open heading=${t.addPerson} @close=${e.close}>
  <form
    class="choice"
    @submit=${n=>{n.preventDefault(),e.add(String(new FormData(n.target).get("people")??""))}}
  >
    <label class="np-field">
      <span class="np-label">${t.people}</span>
      <input class="np-input" name="people" required />
      <span class="np-hint">${t.peopleHint}</span>
    </label>
    <button type="submit" class="np-button np-filled">${t.add}</button>
  </form>
</np-dialog>`,Is=(t,e)=>c`<div
  class="notice np-message np-success"
>
  <p>${t.upgradeText}</p>
  <button type="button" class="np-button np-tonal np-small" part="button" @click=${e}>
    ${t.upgrade}
  </button>
</div>`;var Fs=({transports:t},e,n)=>e==="high"&&Nn("basic",n)?t.filter(s=>s.level==="basic").map(s=>s.id):[],ji=({transport:t,target:e,relays:n},s,i)=>s==="public"?{transport:t,target:e,...n?.length?{relays:n.join(",")}:{}}:{members:Be(i)??i},Ds="np-chat-history",Bi=[Ds,"np-chat-search","np-chat-media","np-chat-disappearing","np-chat-posts"],Hs=(t,e,{id:n,transport:s},i)=>[...e.transports.find(o=>o.id===s)?.capabilities.disappearing?[{id:"disappearing",label:i.disappearing,tagName:"np-chat-disappearing",load:()=>import("./chat-chunks/disappearingElement-CQKGRHMR.js")}]:[],{id:"search",label:i.searchChat,tagName:"np-chat-search",load:()=>import("./chat-chunks/searchElement-IKHPWCZL.js")},{id:"media",label:i.allMedia,tagName:"np-chat-media",load:()=>import("./chat-chunks/mediaElement-QOXCW4UA.js")},...zn()&&e.transports.find(o=>o.id===s)?.readOnce?[{id:"posts",label:i.posts,tagName:"np-chat-posts",load:()=>import("./chat-chunks/postsElement-QYB2VH7T.js")}]:[],...wt(e.pubkey)?.shared(n)?[{id:"history",label:i.history,tagName:Ds,load:()=>import("./chat-chunks/historyElement-I6DD43V4.js")}]:[],...ys().filter(o=>!fs(t,`no-${o.id}`))];async function Us(t,e,n,s){await t.load?.();let i=document.createElement(t.tagName);for(let[a,l]of Object.entries(t.attributes??{}))i.setAttribute(a,l);if(Bi.includes(t.tagName))return Object.assign(i,{chat:e,conversation:n.id,messages:s});let o=e.transports.find(a=>a.id===n.transport)?.level??"public",r=ji(n,o,e.pubkey);return Object.assign(i,{component:"chat",initial:r})}var qi=(t,e)=>{let{_editing:n,_replyTo:s}=t;if(n)return Fn(n.message,e);let i=(e.match(/n(?:pub|profile)1[02-9ac-hj-np-z]+/g)??[]).flatMap(o=>X(o)??[]);return ft(e,{...s?{replyTo:s.message}:{},mentions:i})};async function Ms(t,e,n=[]){let s=e?qi(t,e):void 0;if(t._cancel(),t._setDraft(""),n.length===0){s&&await t._send(s);return}let i=t._open?.id,o=await t._writer();if(!(!o||!i)){if(It()){for(let r of n)await Ut(o,i,r);s&&await t._send(s);return}t._uploading=!0,t._report(await $t(o,i,n,s)),t._uploading=!1}}async function js(t,e){return t?typeof t!="string"?t:t.trim().startsWith("{")?is(t)??W(e):(await De(t).catch(()=>{}))?.manifest??W(e):W(e)}var Bs=L`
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
`,qs=L`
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
`,Ws=L`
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
`,Ks=L`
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
`;var zs=(t,e,n)=>c`<div class="format">
    <np-markdown-toolbar
      .messages=${{toolbar:t.formatting,formats:t.formats}}
      @markdown-format=${s=>e(s.detail)}
    ></np-markdown-toolbar>
    <button
      type="button"
      class="np-icon-button close"
      part="button"
      title=${t.hideFormatting}
      aria-label=${t.hideFormatting}
      @click=${n}
    >
      ${Y("close")}
    </button>
  </div>`;var Gt=(t,e)=>e.metadata?.label??t.messages.plugins[e.uiPlugin]??e.id,Wi={media:"image",geo:"location",date:"date",stars:"star",venue:"place",reference:"link",hashtag:"tag",payment:"payment"},zt=(t,e,n)=>c`<button type="button" class="np-menu-item" role="menuitem" @click=${e}>
    ${n?Y(n):p}${t}
  </button>`;function Jt(t){let e=J(t.form).files;if(!e||!t._mediaReady)return;let n=Gt(t,e),[s]=xe("media",n,e).fields,[i]=s&&We.get("media")?.getFieldActions?.(s)||[];if(!i)return;let o=e.metadata;return{media:i,label:n,run:()=>Ki(t,o?.accept)}}function Gs(t){let{messages:e,form:n}=t,{attach:s}=J(n),i=qe(n),o=t.filesButton?void 0:Jt(t);if(!i&&s.length===0&&!o)return p;let r=()=>{o?.media.setting?t._filesOpen=!0:o?.run()};return c`<np-menu-button label=${e.attach}>
    <span slot="icon">${Y("add")}</span>
    ${o?zt(o.label,r,"image"):p}
    ${i?zt(t._formatting?e.hideFormatting:e.formatting,()=>{t._formatting=!t._formatting,t._box?.focus()},"format"):p}
    ${s.map(a=>zt(Gt(t,a),()=>{t._openField(a)},Wi[a.uiPlugin]))}
  </np-menu-button>`}function Js(t){let{_field:e,messages:n}=t;if(!e)return p;let s=Gt(t,e),i=r=>{t._value=r.detail.value.value},o=r=>{let a=r.detail?.label;a&&!t._about&&(t._about=a)};return c`<np-dialog
    open
    heading=${s}
    @close=${()=>{t._field=void 0}}
  >
    <nostr-post-fields
      .manifest=${xe(e.uiPlugin,s,e)}
      @change=${i}
      @np-value-changed=${o}
    ></nostr-post-fields>
    <label class="np-field">
      <span class="np-label">${n.fieldAbout}</span>
      <input
        class="np-input"
        part="input"
        .value=${Ee(t._about)}
        @input=${r=>{t._about=r.target.value}}
      />
    </label>
    <div class="np-dialog-actions">
      <button
        type="button"
        class="np-button np-filled"
        ?disabled=${t._value===void 0||t._value===""}
        @click=${()=>t._sendField(e,s)}
      >
        ${n.send}
      </button>
    </div>
  </np-dialog>`}function Ki(t,e){let n=document.createElement("input");n.type="file",n.multiple=!0,e?.length&&(n.accept=e.join(",")),n.onchange=()=>{t._keep([...n.files??[]])},n.click()}function Vs(t){let e=t.filesButton?Jt(t):void 0;if(!e)return p;let{media:n,label:s,run:i}=e;if(!n.setting)return c`<button
      type="button"
      class="files np-icon-button"
      part="button"
      title=${s}
      aria-label=${s}
      @click=${i}
    >
      ${us(n.icon)}
    </button>`;let o={icon:n.icon,label:s,runLabel:n.runLabel,setting:n.setting,run:i,dropLabel:n.dropLabel,dropFiles:r=>t._keep(r)};return c`<np-field-action-panel .action=${o}></np-field-action-panel>`}function Xs(t){let e=t._filesOpen?Jt(t):void 0,n=e?.media.setting;if(!e||!n)return p;let s=()=>{t._filesOpen=!1};return c`<np-dialog open heading=${e.label} @close=${s}>
    <np-drop-zone
      pick="none"
      label=${e.media.runLabel??e.label}
      hint=${e.media.dropLabel??""}
      @choose=${()=>{s(),e.run()}}
      @files=${i=>{s(),t._keep(i.detail)}}
    ></np-drop-zone>
    <np-choice-list
      label=${n.label}
      hint=${n.hint??""}
      value=${n.value}
      .options=${n.options}
      @change=${i=>n.onChange(i.detail)}
    ></np-choice-list>
  </np-dialog>`}function Qs(t){if(t._staged.length===0)return p;let e=t.messages;return c`<div class="staged">
    ${t._staged.map(n=>{let s=je(n),i=s?.name??"",o=s?.type.startsWith("image/")?c`<img src=${n} alt=${i} />`:c`<span class="name">${i}</span>`;return c`<span class="staged-file" part="chip">
        ${o}
        <button
          type="button"
          class="np-icon-button np-small"
          part="button"
          title=${e.removeFile(i)}
          aria-label=${e.removeFile(i)}
          @click=${()=>t._stage(t._staged.filter(r=>r!==n))}
        >
          ✕
        </button>
      </span>`})}
  </div>`}async function it(t){let{ensurePluginsForManifest:e}=await import("./chat-chunks/dist-42U4DNUM.js");await e(xe(t,t))}async function Ys(t){await it(t.plugin);let e=We.get(t.plugin);if(!e?.viewTagName)return e?.renderView?.(t.value,t.field);let n=document.createElement(e.viewTagName);return Object.assign(n,{value:t.value,field:t.field})}async function Zs(t,{data:e,manifest:n}){if(!n||typeof e!="object"||e===null)return;await import("./chat-chunks/dist-42U4DNUM.js");let s=(await De(n))?.manifest;if(!s)return;let i=vs(s,e);if(!i.success)return;let{id:o,pubkey:r,created_at:a}=t,[l,...h]=i.data.events.map(f=>({...f,id:o,pubkey:r,created_at:a}));if(!l)return;let v=document.createElement("nostr-post-view");return Object.assign(v,{event:l,linkedEvents:h,manifest:s,hideMenu:!0})}var k=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},zi=t=>/(?:^|\s)@([^\s@]*)$/.exec(t)?.[1],Gi=()=>matchMedia("(hover: hover)").matches,ei=(t="")=>t.match(/nostr:\S+/g)??[],$=class extends T{constructor(){super(...arguments),this.text="",this.context="",this.people=[],this.form=W($e),this.mentions=!0,this.security="",this.securityHint="",this.uploading=!1,this.filesButton=!1,this.messages=P,this._about="",this._formatting=!1,this._filesOpen=!1,this._names=e=>{let n=X(e);return n?`@${x(n)}`:void 0},this._mediaReady=!1,this._fileError="",this._staged=[]}static{this.styles=[...E,qs]}updated(e){if(e.has("form")&&J(this.form).files&&!this._mediaReady&&it("media").then(()=>{this._mediaReady=!0}),e.has("context")&&this.context&&this._box?.focus(),e.has("text")){let n=new Set(ei(e.get("text")));ei(this.text).some(s=>!n.has(s))&&this._loadNames(this.text)}}_fire(e,n){this.dispatchEvent(new CustomEvent(e,{detail:n}))}_setText(e){this.text=e,this._fire("chat-text",e)}_stage(e){for(let n of this._staged)e.includes(n)||Jn(n);this._staged=e}_send(){let e=this.text.trim(),n=this._staged.flatMap(s=>je(s)??[]);!e&&n.length===0||(this._fire("chat-send",{text:e,files:n}),this._stage([]),this._fileError="")}_onKey(e){e.key!=="Enter"||e.shiftKey||e.isComposing||!Gi()||(e.preventDefault(),this._send())}async _keep(e){let n=J(this.form).files;if(!n||e.length===0)return;let s=n.metadata,{urls:i,tooLarge:o}=await Xn(e,s,this._staged.length);this._stage([...this._staged,...i]),this._fileError=o.length>0?this.messages.tooLarge(o):""}_onPaste(e){let n=[...e.clipboardData?.files??[]];!J(this.form).files||n.length===0||(e.preventDefault(),this._keep(n))}async _openField(e){await it(e.uiPlugin),this._value=void 0,this._about="",this._field=e}_sendField(e,n){let s=rs(e.uiPlugin,this._value,this._about.trim()||n);this._field=void 0,this._fire("chat-send",{draft:s})}async _loadNames(e){let n=[...e.matchAll(/nostr:((?:npub1|nprofile1)[a-z0-9]+)/g)].flatMap(i=>X(i[1]??"")??[]);if(n.length===0||(await D(n)).size===0)return;let s=this._names;this._names=i=>s(i)}_mention(e,n){let s=this.text.slice(0,this.text.length-n.length-1);this._setText(`${s}nostr:${Be(e)??e} `),this._box?.focus()}_matches(){let e=this.mentions?zi(this.text):void 0;if(e===void 0)return p;let n=this.people.filter(s=>x(s).toLowerCase().includes(e.toLowerCase())).slice(0,6);return n.length===0?p:c`<div class="matches">
          ${n.map(s=>c`<button
                type="button"
                class="np-chip"
                part="chip"
                @click=${()=>this._mention(s,e)}
              >
                @${x(s)}
              </button>`)}
        </div>`}_textBox(){let e=this.messages,n=o=>this._setText(o.target.value),s=o=>this._onKey(o),i=o=>this._onPaste(o);return qe(this.form)?c`<np-markdown-wysiwyg
          class="text"
          exportparts="input"
          .placeholder=${e.placeholder}
          .value=${Ee(this.text)}
          .names=${this._names}
          @input=${n}
          @keydown=${s}
          @paste=${i}
        ></np-markdown-wysiwyg>`:c`<textarea
          class="text np-input"
          part="input"
          rows="1"
          aria-label=${e.placeholder}
          placeholder=${e.placeholder}
          .value=${Ee(this.text)}
          .names=${this._names}
          @input=${n}
          @keydown=${s}
          @paste=${i}
        ></textarea>`}render(){let e=this.messages;return c`${this.context?c`<div class="context">
            <span>${this.context}</span>
            <button
              type="button"
              class="np-button np-text np-small"
              part="button"
              @click=${()=>this._fire("chat-cancel")}
            >
              ${e.cancel}
            </button>
          </div>`:p}
      ${this._matches()}
      ${this._formatting?zs(e,n=>this._box?.format(n),()=>{this._formatting=!1}):p}
      ${Qs(this)}
      <div class="line">
        ${Gs(this)} ${Vs(this)}
        ${this._textBox()}
        <button
          type="button"
          class="send np-icon-button np-filled"
          part="button primary"
          aria-label=${e.send}
          title=${e.send}
          ?disabled=${!this.text.trim()&&this._staged.length===0}
          @click=${()=>this._send()}
        >
          ${Y("send")}
        </button>
      </div>
      <div class="security" part="hint" title=${this.securityHint}>
        ${this._fileError||(this.uploading?e.uploading:this.security)}
      </div>
      ${Js(this)} ${Xs(this)}`}};k([d()],$.prototype,"text",void 0);k([d()],$.prototype,"context",void 0);k([d({attribute:!1})],$.prototype,"people",void 0);k([d({attribute:!1})],$.prototype,"form",void 0);k([d({type:Boolean})],$.prototype,"mentions",void 0);k([d()],$.prototype,"security",void 0);k([d({attribute:"security-hint"})],$.prototype,"securityHint",void 0);k([d({type:Boolean})],$.prototype,"uploading",void 0);k([d({type:Boolean,attribute:"files-button"})],$.prototype,"filesButton",void 0);k([d({attribute:!1})],$.prototype,"messages",void 0);k([m()],$.prototype,"_field",void 0);k([m()],$.prototype,"_value",void 0);k([m()],$.prototype,"_about",void 0);k([m()],$.prototype,"_formatting",void 0);k([m()],$.prototype,"_filesOpen",void 0);k([m()],$.prototype,"_names",void 0);k([m()],$.prototype,"_mediaReady",void 0);k([m()],$.prototype,"_fileError",void 0);k([m()],$.prototype,"_staged",void 0);k([ms(".text")],$.prototype,"_box",void 0);$=k([S("np-chat-input")],$);var ti=(t,e,n)=>{let s=new Map;for(let i=e;i<=n;i++)s.set(t[i],i);return s},Oe=oe(class extends re{constructor(t){if(super(t),t.type!==Je.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,n){let s;n===void 0?n=e:e!==void 0&&(s=e);let i=[],o=[],r=0;for(let a of t)i[r]=s?s(a,r):r,o[r]=n(a,r),r++;return{values:o,keys:i}}render(t,e,n){return this.dt(t,e,n).values}update(t,[e,n,s]){let i=ws(t),{values:o,keys:r}=this.dt(e,n,s);if(!Array.isArray(i))return this.ut=r,o;let a=this.ut??=[],l=[],h,v,f=0,g=i.length-1,u=0,y=o.length-1;for(;f<=g&&u<=y;)if(i[f]===null)f++;else if(i[g]===null)g--;else if(a[f]===r[u])l[u]=K(i[f],o[u]),f++,u++;else if(a[g]===r[y])l[y]=K(i[g],o[y]),g--,y--;else if(a[f]===r[y])l[y]=K(i[f],o[y]),ae(t,l[y+1],i[f]),f++,y--;else if(a[g]===r[u])l[u]=K(i[g],o[u]),ae(t,i[f],i[g]),g--,u++;else if(h===void 0&&(h=ti(r,u,y),v=ti(a,f,g)),h.has(a[f]))if(h.has(a[g])){let b=v.get(r[u]),R=b!==void 0?i[b]:null;if(R===null){let z=ae(t,i[f]);K(z,o[u]),l[u]=z}else l[u]=K(R,o[u]),ae(t,i[f],R),i[b]=null;u++}else Ve(i[g]),g--;else Ve(i[f]),f++;for(;u<=y;){let b=ae(t,l[y+1]);K(b,o[u]),l[u++]=b}for(;f<=g;){let b=i[f++];b!==null&&Ve(b)}return this.ut=r,bs(t,l),Q}});var ni=oe(class extends re{constructor(t){if(super(t),t.type!==Je.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(let s in e)e[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(e)}let n=t.element.classList;for(let s of this.st)s in e||(n.remove(s),this.st.delete(s));for(let s in e){let i=!!e[s];i===this.st.has(s)||this.nt?.has(s)||(i?(n.add(s),this.st.add(s)):(n.remove(s),this.st.delete(s)))}return Q}});var Zi={},si=oe(class extends re{constructor(){super(...arguments),this.ot=Zi}render(t,e){return e()}update(t,[e,n]){if(Array.isArray(e)){if(Array.isArray(this.ot)&&this.ot.length===e.length&&e.every((s,i)=>s===this.ot[i]))return Q}else if(this.ot===e)return Q;return this.ot=Array.isArray(e)?Array.from(e):e,this.render(e,n)}});var U=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},H=class extends T{constructor(){super(...arguments),this.text="",this.heading="",this.what="",this.auto=!1,this.messages=P,this._asked=!1}static{this.styles=[...E]}updated(){this.auto&&!this._asked&&this._load()}async _load(){this._asked=!0,this._view=await this.load?.().catch(()=>{})}render(){return this._view?c`${this.heading?c`<div class="np-label">${this.heading}</div>`:p}
        ${this._view}`:this._asked?c`<div>${this.text}</div>`:c`<div>${this.text}</div>
      <button
        type="button"
        class="np-button np-tonal np-small"
        part="button"
        title=${this.messages.loadHint}
        @click=${()=>{this._load()}}
      >
        ${this.messages.load(this.what)}
      </button>`}};U([d({attribute:!1})],H.prototype,"load",void 0);U([d()],H.prototype,"text",void 0);U([d()],H.prototype,"heading",void 0);U([d()],H.prototype,"what",void 0);U([d({type:Boolean})],H.prototype,"auto",void 0);U([d({attribute:!1})],H.prototype,"messages",void 0);U([m()],H.prototype,"_view",void 0);U([m()],H.prototype,"_asked",void 0);H=U([S("np-chat-lazy")],H);var eo=/(?:nostr:|@)*(n(?:pub|profile)1[02-9ac-hj-np-z]+)/g,to=t=>t.replace(/[\\`*_{}[\]()#+\-.!|<>~]/g,"\\$&"),ii=(t,e)=>t.replace(eo,(n,s)=>{let i=X(s);return i?e(x(i)):n}),no=t=>(t.match(/https:\/\/[^\s<>)"]+/g)??[]).find(e=>Pt(e,Ot()).format==="embed"),so=(t,e)=>{let n=e.level==="public",s=V(e.plugins,"markdown")?_s(Yn(ii(t,o=>`**@${to(o)}**`),{images:n})):ii(t,o=>`@${o}`),i=V(e.plugins,"links")?no(t):void 0;return c`<div class="content" part="content">${s}</div>
    ${i?c`<np-embed .url=${i} .showUrl=${!1} ?autoplay-load=${n}></np-embed>`:p}`},Vt=(t,e)=>{let n=q(t.message)?.resharedFrom;return n?c`<div class="meta">${e.sharedAgain(x(n.pubkey))}</div>`:p},io=({message:t},{plugins:e,messages:n})=>{let s=as(t);if(s)return V(e,s.plugin)?{load:()=>Ys(s),what:n.plugins[s.plugin]??s.plugin,heading:s.label,auto:os(s.plugin)}:void 0;let i=q(t);return i?.manifest?{load:()=>Zs(t,i),what:n.details,heading:"",auto:!1}:void 0},oi=(t,e)=>{let{chat:n,conversation:s,level:i,messages:o}=e,{message:r,text:a}=t;if(t.deleted)return c`<div class="gone">${o.deleted}</div>`;let l=i==="public",h=r.pubkey===n.pubkey,v=hs(r);if(v){let y=si([r.id],()=>v({message:r,data:q(r)?.data,conversation:s,level:i,pubkey:n.pubkey,reply:b=>n.send(s.id,b)}));return c`${y}${Vt(t,o)}`}let f=io(t,e);if(f)return c`<np-chat-lazy
        .load=${f.load}
        .text=${a}
        .what=${f.what}
        .heading=${f.heading}
        .messages=${o}
        ?auto=${l||h||f.auto}
      ></np-chat-lazy
      >${Vt(t,o)}`;let g=V(e.plugins,"media")?n.attachments(r):[],u=g.some(y=>y.url===a)?"":a;return c`${g.map(y=>c`<np-chat-file
        .chat=${n}
        .message=${r}
        .attachment=${y}
        .messages=${o}
        ?auto=${h||l||e.trusted}
      ></np-chat-file>`)}${u?so(u,e):p}${Vt(t,o)}`};var ri=(t,{chat:e,conversation:n,level:s,messages:i,on:o})=>{let{message:r}=t,a=async(l,h,v)=>{await v();let f=document.createElement(h);o.show(l,Object.assign(f,{chat:e,conversation:n,level:s,entry:t,messages:i}))};return[{label:i.forward,run:()=>{a(i.forward,"np-chat-forward",()=>import("./chat-chunks/forwardElement-XOIRMMWB.js"))}},...e.attachments(r).length>0?[{label:i.save,run:()=>{xt(e,r).then(o.report)}}]:[],{label:i.info,run:()=>{a(i.info,"np-chat-info",()=>import("./chat-chunks/infoElement-VSRNCFOB.js"))}}]};var oo=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"],M=(t,e,n=!1)=>c`<button
    type="button"
    class="np-menu-item ${n?"np-danger":""}"
    role="menuitem"
    @click=${e}
  >
    ${t}
  </button>`,ro=(t,e)=>{let{messages:n,on:s,chat:i,canWrite:o,level:r}=e,{message:a,text:l}=t,h=a.pubkey===i.pubkey,v=!q(a)&&i.attachments(a).length===0;return c`<np-menu-button label=${n.messageMenu}>
    ${o?c`<div class="quick">
              ${oo.map(f=>c`<button
                    type="button"
                    class="np-icon-button"
                    aria-label=${n.react(f)}
                    @click=${()=>s.react(a,f)}
                  >
                    ${f}
                  </button>`)}
            </div>
            ${M(n.reply,()=>s.reply(t))}`:p}
    ${l?M(n.copy,()=>{navigator.clipboard.writeText(l)}):p}
    ${ri(t,e).map(({label:f,run:g})=>M(f,g))}
    ${o&&q(a)?M(n.shareAgain,()=>s.shareAgain(a)):p}
    ${St(a,r).map(f=>M(f.label,()=>s.act(f,a)))}
    ${o&&h&&v&&r!=="public"?M(n.edit,()=>s.edit(t)):p}
    ${o&&!h&&e.conversation.transport==="nip28"?[M(n.hide,()=>s.send(Hn(a))),M(n.hidePerson(x(a.pubkey)),()=>s.send(Un(a.pubkey)))]:p}
    ${o&&h?M(n.delete,()=>s.remove(a),!0):p}
  </np-menu-button>`},ao=(t,e)=>{let n=e.entries.get(Ln(t)??"");return n?c`<button type="button" class="quote" @click=${()=>e.on.jump(n.message.id)}>
        ${x(n.message.pubkey)}: ${n.deleted?e.messages.deleted:n.text.slice(0,120)}
      </button>`:p},co=(t,{conversation:e,messages:n})=>{let s=Tn(t,e);return s?c`<span title=${n.disappearsAt(new Date(s*1e3).toLocaleString())}>⏱</span>`:p},lo=({message:t,edited:e},n)=>{let{messages:s,on:i,chat:o}=n;return c`
  <div class="meta">
    ${e?c`<span>${s.edited}</span>`:p} ${co(t,n)}
    <time datetime=${new Date(t.created_at*1e3).toISOString()}
      >${Ke(t.created_at)}</time
    >
    ${t.pubkey!==o.pubkey?p:t.state==="failed"?c`<button
              type="button"
              class="np-button np-danger np-small"
              @click=${()=>i.retry(t)}
            >
              ${s.notSent} · ${s.retry}
            </button>`:t.state==="sending"?c`<span title=${s.sending} aria-label=${s.sending}>◌</span>`:c`<span title=${s.sent} aria-label=${s.sent}>✓</span>`}
  </div>
`},po=({message:t,reactions:e},n)=>e.length===0?p:c`<div class="reactions">
        ${e.map(({emoji:s,image:i,pubkeys:o})=>c`<button
              type="button"
              class="np-chip"
              part="chip"
              title=${o.map(x).join(", ")}
              aria-pressed=${o.includes(n.chat.pubkey)}
              ?disabled=${!n.canWrite||o.includes(n.chat.pubkey)}
              @click=${()=>n.on.react(t,s,i)}
            >
              ${i&&n.level==="public"?c`<img src=${i} alt=${s} referrerpolicy="no-referrer" />`:s}
              ${o.length>1?o.length:p}
            </button>`)}
      </div>`,ai=(t,e,n)=>{let{message:s}=t,i=s.pubkey===n.chat.pubkey,o=n.conversation.members.length!==2,r=x(s.pubkey);return c`<div class=${ni({row:!0,own:i,first:e})} data-id=${s.id}>
    ${i||!o?p:e?ie(r,_e(s.pubkey)):c`<span class="indent"></span>`}
    <div class="column">
      <div class="bubble" part="card">
        ${e&&!i&&o?c`<div class="author">${r}</div>`:p}
        ${ao(s,n)} ${oi(t,n)} ${lo(t,n)}
      </div>
      ${po(t,n)}
    </div>
    ${t.deleted?p:ro(t,n)}
  </div>`};var ho=300,uo=(t,e)=>{let[n,s]=[t[e-1]?.message,t[e]?.message];return n?.pubkey!==s?.pubkey||(s?.created_at??0)-(n?.created_at??0)>ho},ci=t=>{let e=t.messages,n=Bn([...t.entries.values()]);if(n.length===0){let{chat:s,conversation:i}=t,o=s.transports.find(r=>r.id===i.transport)?.readOnce;return c`<div class="np-empty">
      <p>${e.noMessages}</p>
      ${o?c`<p class="np-hint">${e.olderElsewhere}</p>`:""}
    </div>`}return c`<div class="messages" role="log">
    ${Oe(n,({day:s})=>s,({entries:s})=>c`<div class="day">
          ${ze(s[0]?.message.created_at??0,e)}
        </div>
        ${Oe(s,i=>i.message.id,(i,o)=>ai(i,uo(s,o),t))}`)}
  </div>`},Xt=(t,e)=>{let n=t.shadowRoot?.querySelector(`[data-id="${CSS.escape(e)}"]`);n?.scrollIntoView({block:"center"}),n?.classList.add("found"),setTimeout(()=>n?.classList.remove("found"),2e3)};var Re=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},le=class extends T{constructor(){super(...arguments),this.conversation="",this.messages=P,this._count=0,this._load=async()=>{let{chat:e,conversation:n}=this;this._count=e?await Ht(e,n).catch(()=>0):0}}static{this.styles=[...E,L`
      :host {
        padding: 0 var(--np-space-3);
        color: var(--np-color-on-surface-variant);
        font-size: var(--np-text-sm);
      }
    `]}connectedCallback(){super.connectedCallback(),window.addEventListener(Ce,this._load)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(Ce,this._load)}updated(e){(e.has("chat")||e.has("conversation"))&&this._load()}render(){let{chat:e,messages:n}=this;return e&&this._count>0?c`<span>${n.waiting(this._count)}</span>
          <button
            type="button"
            class="np-button np-text np-small"
            part="button"
            @click=${()=>{Ye(e,!0)}}
          >
            ${n.sendNow}
          </button>`:p}};Re([d({attribute:!1})],le.prototype,"chat",void 0);Re([d()],le.prototype,"conversation",void 0);Re([d({attribute:!1})],le.prototype,"messages",void 0);Re([m()],le.prototype,"_count",void 0);le=Re([S("np-chat-waiting")],le);var _=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},ot=t=>(t??"").split(/[\s,]+/).filter(Boolean),w=class extends F{constructor(){super(...arguments),this.transport="auto",this.mode="read-write",this.minSecurity="public",this.allowDowngrade=!0,this.filesButton=!1,this.heading="",this._opened={type:"none"},this._opening=!1,this._settings={},this._form=W($e),this._text="",this._uploading=!1,this._notice="",this._inviting=!1,this._asked="",this._changed=({conversation:e,message:n})=>{if(e&&this._opened.type==="error"&&e===this.conversation){this._asked="",this._openAsked();return}e&&e!==this._open?.id||(n&&(D([n.pubkey]).then(()=>this.requestUpdate()),this._read()),this.requestUpdate())}}static{this.styles=[...E,Bs]}get _open(){let e=this._opened;return e.type==="open"?this._chat?.conversation(e.conversation.id):void 0}get _transport(){return this._chat?.transports.find(e=>e.id===this._open?.transport)}get _viewPlugins(){return ss(this._form,this.viewPlugins?ot(this.viewPlugins):void 0)}willUpdate(e){if(e.has("config")&&this.config&&Object.assign(this,As(this.config)),e.has("input")||e.has("plugins")){let n=this.plugins===void 0?$e:ot(this.plugins);js(this.input,n).then(s=>{this._form=s})}super.willUpdate(e)}updated(){this._openAsked()}disconnectedCallback(){super.disconnectedCallback(),this._unwatch?.(),this._asked=""}_guest(){return qt()}_started(){this._asked="",this._opened={type:"none"}}async _openAsked(){let{_chat:e,conversation:n,transport:s,target:i,members:o,relays:r}=this,{minSecurity:a,allowDowngrade:l}=this,h=JSON.stringify([n,s,i,o,r,a,l]);if(!e||h===this._asked)return;this._asked=h,this._opening=!0;let v=await ke(e,{transport:s,...n||i?{target:n??i}:{},members:ot(o),relays:ot(r),minSecurity:a,allowDowngrade:l});this._asked===h&&(this._opening=!1,await this._show(v))}async _show(e){let n=this._chat;if(this._unwatch?.(),this._unwatch=void 0,this._upgrade=void 0,this._replyTo=void 0,this._editing=void 0,this._notice="",this._opened=e,!n||e.type!=="open")return;let{id:s,members:i}=e.conversation;if(this._unwatch=n.watch(s),this._settings=await n.settings(s),this._text=this._settings.draft??"",D([...i]).then(()=>this.requestUpdate()),this.dispatchEvent(new CustomEvent("chat-open",{detail:e.conversation})),this._read(),this._transport?.level!=="basic"||this._settings.acceptedDowngrade)return;let r=i.filter(l=>l!==n.pubkey),a=await n.choose(r);a.type==="use"&&a.level==="high"&&this._open?.id===s&&(this._upgrade=a.transport)}async _read(){let{_chat:e,_open:n}=this;e&&n&&document.visibilityState==="visible"&&await e.markRead(n.id)}_report(e){e.success||(this._notice=this._m.failed(e.error.message))}async _writer(){let e=this._chat;if(!e||!tt(e))return e;let n=await ce().catch(()=>{});if(!n){this._notice=this._m.signInHint;return}let s=this._open;return s&&await n.open(s.transport,s.target,s.relays),this._connect(),n}async _send(e){let n=this._open?.id,s=await this._writer();!s||!n||(this._notice="",this._report(await s.send(n,e)))}_setDraft(e){this._text=e;let{_chat:n,_open:s}=this;n&&s&&!this._editing&&n.configure(s.id,{draft:e})}_cancel(){this._editing&&(this._text=""),this._editing=void 0,this._replyTo=void 0}async _switchTo(e,n,s=!1){let i=this._chat;if(!i)return;let o=n.filter(a=>a!==i.pubkey),r=await i.create(e,{members:o});this._report(r),r.success&&(s&&await i.configure(r.data.id,{acceptedDowngrade:!0}),await this._show({type:"open",conversation:r.data}))}_switchDown(e){confirm(`${this._m.continueWith(Z(e,this._m))}? ${this._m.lessWarning}`)&&this._switchTo(e,this._open?.members??[],!0)}async _configure(e){let{_chat:n,_open:s}=this;!n||!s||(await n.configure(s.id,e),this._settings=await n.settings(s.id))}async _leave(){let{_chat:e,_open:n}=this;if(!e||!n||!confirm(this._m.leaveConfirm))return;let s=await e.leave(n.id);this._report(s),s.success&&(this._opened={type:"none"},this.dispatchEvent(new CustomEvent("chat-left",{detail:n})))}async _invite(e){let{_chat:n,_open:s}=this,i=Ct(e);if(!(!n||!s)){this._inviting=!1,i||(this._notice=this._m.notPeople);for(let o of i??[])this._report(await n.invite(s.id,o))}}_act(e,n){let{_chat:s,_open:i,_transport:o}=this;if(!s||!i||!o)return;let r=e.run({message:n,conversation:i,level:o.level,pubkey:s.pubkey,reply:a=>s.send(i.id,a)});r instanceof HTMLElement&&this._showPanel(e.label,r)}_showPanel(e,n){let s=()=>{this._panel?.view===n&&(this._panel=void 0)};n.addEventListener("close",s,{once:!0}),n.addEventListener("chat-jump",i=>{s(),this.updateComplete.then(()=>Xt(this,i.detail))}),this._panel={label:e,view:n}}async _showItem(e,n,s){this._showPanel(e.label,await Us(e,n,s,this._m))}_rowContext(e,n,s){let i=jn(e.messages(n.id),e.pubkey);return{chat:e,conversation:n,level:s,plugins:this._viewPlugins,messages:this._m,trusted:i.some(o=>o.message.pubkey===e.pubkey),canWrite:this.mode!=="read",entries:new Map(i.map(o=>[o.message.id,o])),on:{react:(o,r,a)=>{this._send(In(o,r,a))},reply:o=>{this._editing=void 0,this._replyTo=o},edit:o=>{this._replyTo=void 0,this._editing=o,this._text=o.text},send:o=>{this._send(o)},remove:o=>{this._send(Dn(o))},shareAgain:o=>{let r=Mn(o);r&&this._send(r)},retry:o=>{e.retry(n.id,o).then(r=>this._report(r))},act:(o,r)=>this._act(o,r),show:(o,r)=>this._showPanel(o,r),report:o=>this._report(o),jump:o=>Xt(this,o)}}}_input(e,n){let s=this._m,{_replyTo:i,_editing:o}=this,r=o?s.editing:i?`${s.replyingTo(x(i.message.pubkey))}: ${i.text}`:"",a=e.members.length>0?e.members:[...new Set(this._chat?.messages(e.id).map(l=>l.pubkey))];return c`<np-chat-waiting
        .chat=${this._chat}
        .conversation=${e.id}
        .messages=${s}
      ></np-chat-waiting>
      <np-chat-input
      exportparts="input, button, primary, hint"
      .text=${this._text}
      .context=${r}
      .people=${a.filter(l=>l!==this._chat?.pubkey)}
      .form=${this._form}
      .mentions=${V(this._viewPlugins,"profile")}
      .security=${`${Z(e.transport,s)} \xB7 ${s.levels[n]}`}
      .securityHint=${s.levelHints[n]}
      ?uploading=${this._uploading}
      ?files-button=${this.filesButton}
      .messages=${s}
      @chat-text=${l=>this._setDraft(l.detail)}
      @chat-send=${({detail:l})=>l.draft?void this._send(l.draft):void Ms(this,l.text??"",l.files)}
      @chat-cancel=${()=>this._cancel()}
    ></np-chat-input>`}_dialogs(){return this._panel?Ns(this._panel,()=>{this._panel=void 0}):this._inviting?Ls(this._m,{add:e=>{this._invite(e)},close:()=>{this._inviting=!1}}):p}_without(){let e=this._m,n=this._opened;return n.type==="choose"?Ge(n,e,{invite:()=>{navigator.clipboard.writeText(e.inviteText),this._notice=e.invited},use:i=>{this._switchTo(i,n.members)}}):this._opening?c`<div class="np-loading">${e.loading}</div>`:this._chat&&tt(this._chat)&&(this.members||n.type==="error")?this._signIn():c`<div class="np-empty">
      ${n.type==="error"?e.failed(n.error.message):e.nothingOpen}
    </div>`}render(){let{_chat:e,_open:n,_transport:s,_m:i}=this;if(!e)return this._signIn();let o=this._notice?c`<div class="notice np-message" role="status">${this._notice}</div>`:p;if(!n||!s)return c`<slot name="back"></slot>${this._without()}${o}`;let{level:r}=s;return c`${gs({conversation:n,level:r,settings:this._settings,pubkey:e.pubkey,heading:this.heading,messages:i,canInvite:s.capabilities.invite,lower:this.allowDowngrade?Fs(e,r,this.minSecurity):[],items:Hs(this,e,n,i),on:{configure:a=>{this._configure(a)},invite:()=>{this._inviting=!0},switchTo:a=>this._switchDown(a),show:a=>{this._showItem(a,e,n)},leave:()=>{this._leave()}}})}
      ${this._upgrade?Is(i,()=>{this._switchTo(this._upgrade??"",n.members)}):p}
      <div class="scroll">
        ${this.mode==="write"?p:ci(this._rowContext(e,n,r))}
      </div>
      ${o}${this.mode==="read"?p:this._input(n,r)}
      ${this._dialogs()}`}};_([d()],w.prototype,"conversation",void 0);_([d()],w.prototype,"transport",void 0);_([d()],w.prototype,"target",void 0);_([d()],w.prototype,"members",void 0);_([d()],w.prototype,"relays",void 0);_([d()],w.prototype,"plugins",void 0);_([d()],w.prototype,"input",void 0);_([d({attribute:"view-plugins"})],w.prototype,"viewPlugins",void 0);_([d()],w.prototype,"mode",void 0);_([d({attribute:"min-security"})],w.prototype,"minSecurity",void 0);_([d({attribute:"allow-downgrade",converter:t=>t!=="false"})],w.prototype,"allowDowngrade",void 0);_([d({type:Boolean,attribute:"files-button"})],w.prototype,"filesButton",void 0);_([d()],w.prototype,"heading",void 0);_([d({type:Object})],w.prototype,"config",void 0);_([m()],w.prototype,"_opened",void 0);_([m()],w.prototype,"_opening",void 0);_([m()],w.prototype,"_settings",void 0);_([m()],w.prototype,"_form",void 0);_([m()],w.prototype,"_text",void 0);_([m()],w.prototype,"_replyTo",void 0);_([m()],w.prototype,"_editing",void 0);_([m()],w.prototype,"_uploading",void 0);_([m()],w.prototype,"_notice",void 0);_([m()],w.prototype,"_upgrade",void 0);_([m()],w.prototype,"_inviting",void 0);_([m()],w.prototype,"_panel",void 0);w=_([S("nostr-chat")],w);var Ae=(t,e,n="np-text")=>c`<button type="button" class="np-button ${n} np-small" part="button" @click=${e}>
    ${t}
  </button>`,Qt=(t,e,n)=>c`<div class="device np-message np-info" role="status">
    <p>${t}</p>
    ${e?c`<code>${e}</code>`:p}
    <div class="np-toolbar">${n}</div>
  </div>`,li=({state:t,devices:e,messages:n,error:s,run:i})=>c`${t.requests.map(({code:o})=>Qt(n.deviceAsks,o,c`${Ae(n.deviceAdd,()=>i(()=>e.answer(o,!0)),"np-filled")}
      ${Ae(n.deviceRefuse,()=>i(()=>e.answer(o,!1)))}`))}
  ${t.code?Qt(n.deviceCompare,t.code,Ae(n.cancel,()=>{e.dismiss()})):t.isNew?Qt(n.deviceNew,"",c`${Ae(n.deviceAsk,()=>i(e.ask),"np-tonal")}
            ${Ae(n.notNow,()=>{e.dismiss()})}`):p}
  ${s?c`<div class="np-message np-error" role="alert">${s}</div>`:p}`;var Yt=t=>e=>{e.preventDefault();let n=new FormData(e.target);t(s=>String(n.get(s)??"").trim())},rt=(t,e,n="",s=!1)=>c`<label class="np-field">
    <span class="np-label">${e}</span>
    <input class="np-input" part="input" name=${t} ?required=${s} />
    ${n?c`<span class="np-hint">${n}</span>`:p}
  </label>`,Zt=t=>c`<button type="submit" class="np-button np-filled" part="button primary">${t}</button>`,fo=({pubkey:t,profile:e},n,s)=>t===n?s.noteToSelf:e?.display_name?.trim()||e?.name?.trim()||x(t),mo=({messages:t,picked:e,known:n,self:s,on:i})=>c`<div class="np-field">
    <span class="np-label">${t.people}</span>
    ${e.length>0?c`<div class="picked">
          ${e.map(o=>{let r=fo(o,s,t),a=o.profile?.picture?.startsWith("https://")?o.profile.picture:_e(o.pubkey);return c`<span class="np-chip person">
              ${ie(r,a)} <span>${r}</span>
              <button
                type="button"
                class="np-icon-button"
                part="button"
                aria-label=${t.removePerson(r)}
                @click=${()=>i.unpick(o.pubkey)}
              >×</button>
            </span>`})}
        </div>`:p}
    <np-people-search
      .known=${n}
      selfLabel=${t.noteToSelf}
      knownLabel=${t.inYourChats}
      .exclude=${e.map(o=>o.pubkey)}
      self=${s}
      placeholder=${t.peopleHint}
      exportparts="input, menu"
      @np-person-pick=${o=>i.pick(o.detail)}
    ></np-people-search>
  </div>`,go=t=>{let{messages:e,create:n,transports:s,defaultTransport:i,on:o}=t;return c`<form class="form" @submit=${Yt(r=>o.start(r("title")))}>
    ${mo(t)}
    ${n.includes("group")?rt("title",e.groupTitle):p}
    <label class="np-field">
      <span class="np-label">${e.defaultTransport}</span>
      <select
        class="np-input"
        part="input"
        @change=${r=>o.prefer(r.target.value)}
      >
        <option value="auto" ?selected=${i==="auto"}>${e.automatic}</option>
        ${s.filter(r=>r.level!=="public").map(r=>c`<option value=${r.id} ?selected=${i===r.id}>
                ${Z(r.id,e)}
              </option>`)}
      </select>
    </label>
    ${Zt(e.create)}
  </form>`},yo=({messages:t,on:e})=>c`<form class="form" @submit=${Yt(n=>e.open(n("target")))}>
      ${rt("target",t.openChannel,t.channelHint,!0)} ${Zt(t.openChannel)}
    </form>
    <hr class="np-divider" />
    <form class="form" @submit=${Yt(n=>e.channel(n("title"),n("about")))}>
      ${rt("title",t.newChannel,"",!0)} ${rt("about",t.about)} ${Zt(t.newChannel)}
    </form>`,pi=t=>{let{messages:e,create:n,error:s,hidden:i,on:o}=t,r=n.includes("dm")||n.includes("group");return c`<np-dialog .open=${!i} heading=${e.newChat} @close=${o.close}>
    ${s?c`<div class="np-message np-error" role="alert">${s}</div>`:p}
    ${r?go(t):p}
    ${r&&n.includes("channel")?c`<hr class="np-divider" />`:p}
    ${n.includes("channel")?yo(t):p}
  </np-dialog>`};var Ne=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},vo=10080*60*1e3,di=t=>`nostr-post-chat:offer-later:${t}`,bo=t=>{try{return Date.now()-Number(localStorage.getItem(di(t))??0)<vo}catch{return!1}},wo=t=>{try{localStorage.setItem(di(t),String(Date.now()))}catch{}},pe=class extends T{constructor(){super(...arguments),this.pubkey="",this.hasChats=!1,this.messages=P,this._hidden=new Set}static{this.styles=[...E,L`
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
    `]}connectedCallback(){super.connectedCallback(),this._stop=Ue(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._stop?.()}get _offer(){if(!this.hasChats)return;let e=n=>!this._hidden.has(n)&&!bo(n);if(e("notify")&&Ps())return"notify";if(e("sync")&&bt(this.pubkey))return"sync"}_hide(e){this._hidden=new Set([...this._hidden,e])}async _turnOn(e){if(this._hide(e),e==="notify"){await nt();return}bt(this.pubkey)?.turnOn?.(),this.dispatchEvent(new CustomEvent("chat-sync-show",{bubbles:!0,composed:!0}))}render(){let e=this.messages,n=this._offer;return n?c`<div class="notice np-message np-info" role="status">
      <span>${n==="notify"?e.notifyOffer:e.syncOffer}</span>
      <button
        type="button"
        class="np-button np-tonal np-small"
        part="button"
        @click=${()=>{this._turnOn(n)}}
      >
        ${e.offerTurnOn}
      </button>
      <button
        type="button"
        class="np-button np-text np-small"
        part="button"
        @click=${()=>{wo(n),this._hide(n)}}
      >
        ${e.offerLater}
      </button>
    </div>`:p}};Ne([d()],pe.prototype,"pubkey",void 0);Ne([d({type:Boolean,attribute:!1})],pe.prototype,"hasChats",void 0);Ne([d({attribute:!1})],pe.prototype,"messages",void 0);Ne([m()],pe.prototype,"_hidden",void 0);pe=Ne([S("np-chat-offers")],pe);var at=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},_o=new Set(["recoveryPhrase","setupStrong"]),Le=class extends T{constructor(){super(...arguments),this.pubkey="",this.messages=P,this._open=!1}static{this.styles=[...E,L`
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
    `]}connectedCallback(){super.connectedCallback(),this._stop=Ue(()=>{let e=yt(this.pubkey)?.state().state;(!e||e==="ready"||e==="off")&&(this._open=!1),this.requestUpdate()})}disconnectedCallback(){super.disconnectedCallback(),this._stop?.()}async show(){let e=vt(this.pubkey),{state:n,action:s}=e?.state()??{};n==="needsUserAction"&&!_o.has(s??"")&&e?.unlock?.(),await import("./chat-chunks/sync-H5F3JFAG.js"),this._open=!0}render(){let e=this.messages,n=this._open?yt(this.pubkey):vt(this.pubkey);return n?this._open?c`<nostr-post-sync .sync=${n}></nostr-post-sync>`:c`<div class="notice np-message np-info" role="status">
      <span>${e.syncWaits}</span>
      <button
        type="button"
        class="np-button np-tonal np-small"
        part="button"
        @click=${()=>{this.show()}}
      >
        ${e.syncOpen}
      </button>
    </div>`:p}};at([d()],Le.prototype,"pubkey",void 0);at([d({attribute:!1})],Le.prototype,"messages",void 0);at([m()],Le.prototype,"_open",void 0);Le=at([S("np-chat-sync")],Le);var N=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},$o=(t,e)=>c`<span
  class="np-badge np-primary"
  part="badge"
  aria-label=${t?e.unread(t):e.markedUnread}
  >${t||"\u2022"}</span
>`,O=class extends F{constructor(){super(...arguments),this.filter="",this.create="dm,group",this._list=[],this._query="",this._new=!1,this._picked=[],this._error="",this._starting=!1,this._default="auto",this._deviceError="",this._title="",this._named=new Set,this._changed=()=>{this._load()}}static{this.styles=[...E,Ws]}_started(){this._list=[],this._load()}async _load(){let e=this._chat,n=await e?.list()??[];if(e!==this._chat)return;this._list=n,this._default=await e?.defaultTransport()??"auto",this._devices=await e?.devices?.state();let s=n.flatMap(i=>i.conversation.members.slice(0,8));(await D(s)).size>0&&this.requestUpdate()}_select(e){this._close(),this._chat?.markRead(e.id),this.dispatchEvent(new CustomEvent("chat-select",{detail:e,bubbles:!0,composed:!0}))}_closed(){this._starting||this._close()}async _startWith(e){this._starting||(this._error="",this._starting=!0,await e().catch(n=>{this._error=this._m.failed(n instanceof Error?n.message:String(n))}),this._starting=!1)}async _device(e){this._deviceError="";let n=await e().catch(s=>({success:!1,error:s instanceof Error?s:new Error(String(s))}));n.success||(this._deviceError=this._m.failed(n.error.message))}_close(){this._new=!1,this._picked=[],this._choice=void 0,this._error=""}_take(e){e.success?this._select(e.data):this._error=this._m.failed(e.error.message)}async _start(e){let n=this._chat,s=this._picked.map(o=>o.pubkey);if(!n)return;if(s.length===0){this._error=this._m.noPeople;return}this._title=e;let i=await ke(n,{members:s,transport:this._default,...e?{title:e}:{}});i.type==="open"?this._select(i.conversation):i.type==="error"?this._error=this._m.failed(i.error.message):i.type==="choose"&&(await D(s),this._choice=i,this._new=!1)}async _use(e,n){let s=this._chat,i=this._title;if(!s)return;let o=await s.create(e,{members:n,...i?{title:i}:{}});this._take(o)}_lastLine({last:e,lastText:n,settings:s}){if(s.draft)return`\u270E ${Et(s.draft)}`;let o=e&&!n&&(this._chat?.attachments(e).length??0)>0?this._m.file:Et(n);return e?.pubkey===this._chat?.pubkey&&o?`${this._m.you}: ${o}`:o}_row(e){let{conversation:n,last:s,unread:i,settings:o,level:r}=e,a=this._m,l=this._chat?.pubkey??"",h=es(n,l,a.you),v=n.id===this.selected,f=i>0||!!o.unread,g=s?new Date(s.created_at*1e3).toDateString()===new Date().toDateString()?Ke(s.created_at):ze(s.created_at,a):"";return c`<button
      type="button"
      class="np-list-item ${v?"np-active":""} ${f?"unread":""}"
      part="card"
      aria-current=${v?"true":"false"}
      @click=${()=>this._select(n)}
    >
      ${ie(h,ts(n,l))}
      <div class="text">
        <div class="name">${h}</div>
        <div class="last">
          ${this._lastLine(e)}
        </div>
      </div>
      <div class="side">
        ${this._named.has(n.id)?c`<span>${a.transports[n.transport]??n.transport}</span>`:p}
        <span title=${`${Z(n.transport,a)} \xB7 ${a.levels[r]}`}
          >${o.pinned?"\u{1F4CC} ":""}${o.muted?"\u{1F515} ":""}${g}</span
        >
        ${f?$o(i,a):p}
      </div>
    </button>`}_dialogs(){let{_chat:e,_m:n,_choice:s}=this;return s?c`<np-dialog .open=${!this._starting} heading=${n.newChat} @close=${()=>this._closed()}>
        ${this._error?c`<div class="np-message np-error" role="alert">${this._error}</div>`:p}
        ${Ge(s,n,{invite:()=>{navigator.clipboard.writeText(n.inviteText)},use:i=>{this._startWith(()=>this._use(i,s.members))}})}
      </np-dialog>`:!this._new||!e?p:pi({messages:n,create:this.create.split(","),transports:e.transports,defaultTransport:this._default,error:this._error,picked:this._picked,known:ns(this._list.map(i=>i.conversation),e.pubkey),self:e.pubkey,hidden:this._starting,on:{start:i=>{this._startWith(()=>this._start(i))},pick:i=>{this._picked=[...this._picked,i],this._error="",i.profile||D([i.pubkey]).then(()=>this.requestUpdate())},unpick:i=>{this._picked=this._picked.filter(o=>o.pubkey!==i)},channel:(i,o)=>{this._startWith(async()=>this._take(await e.create("nip28",{title:i,about:o})))},open:i=>{this._startWith(async()=>this._take(await e.open(i.includes("'")?"nip29":"nip28",i)))},prefer:i=>{this._default=i,e.setDefaultTransport(i)},close:()=>this._closed()}})}render(){let{_chat:e,_m:n}=this;if(!e)return this._signIn();let s=typeof this.filter=="string"?cs(this.filter):this.filter,i=this._list.filter(r=>ls(r,s)).filter(r=>ps(r,this._query,e.pubkey));this._named=ds(i);let o=e.locked();return c`<div class="top" part="header">
        <slot name="start"></slot>
        <h2>${n.chats}</h2>
        ${this.create==="none"?p:c`<button
                type="button"
                class="np-button np-tonal"
                part="button"
                @click=${()=>{this._new=!0,this._picked=[]}}
              >
                ${n.newChat}
              </button>`}
        <slot name="end"></slot>
      </div>
      <div class="search">
        <input
          class="np-input"
          part="input"
          type="search"
          aria-label=${n.search}
          placeholder=${n.search}
          .value=${this._query}
          @input=${r=>{this._query=r.target.value}}
        />
      </div>
      ${o>0?c`<div class="top np-message np-info">
              <span class="text">${n.locked(o)}</span>
              <button
                type="button"
                class="np-button np-tonal np-small"
                part="button"
                @click=${()=>{e.unlock()}}
              >
                ${n.unlock}
              </button>
            </div>`:p}
      <np-chat-sync .pubkey=${e.pubkey} .messages=${n}></np-chat-sync>
      <np-chat-offers
        @chat-sync-show=${()=>{this.renderRoot.querySelector("np-chat-sync")?.show()}}
        .pubkey=${e.pubkey}
        .hasChats=${this._list.length>0}
        .messages=${n}
      ></np-chat-offers>
      ${this._starting?c`<div class="np-message np-info" role="status">${n.starting}</div>`:p}
      ${e.devices&&this._devices?li({state:this._devices,devices:e.devices,messages:n,error:this._deviceError,run:r=>{this._device(r)}}):p}
      <div class="rows" part="content">
        ${Oe(i,r=>r.conversation.id,r=>this._row(r))}
        ${i.length===0?c`<div class="np-empty">
                ${n.noChats}${this.create==="none"?p:c`<br />${n.noChatsHint}`}
              </div>`:p}
      </div>
      ${this._dialogs()}`}};N([d()],O.prototype,"selected",void 0);N([d()],O.prototype,"filter",void 0);N([d()],O.prototype,"create",void 0);N([m()],O.prototype,"_list",void 0);N([m()],O.prototype,"_query",void 0);N([m()],O.prototype,"_new",void 0);N([m()],O.prototype,"_picked",void 0);N([m()],O.prototype,"_error",void 0);N([m()],O.prototype,"_starting",void 0);N([m()],O.prototype,"_default",void 0);N([m()],O.prototype,"_choice",void 0);N([m()],O.prototype,"_devices",void 0);N([m()],O.prototype,"_deviceError",void 0);O=N([S("nostr-chat-list")],O);var A=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},C=class extends T{constructor(){super(...arguments),this.layout="auto",this.filter="",this.create="dm,group",this.mode="read-write",this.minSecurity="public",this.allowDowngrade=!0,this.filesButton=!1}static{this.styles=[...E,Ks]}connectedCallback(){super.connectedCallback(),this._unfollow=B(e=>{!e&&!this.chat&&(this.conversation=void 0)})}disconnectedCallback(){super.disconnectedCallback(),this._unfollow?.()}willUpdate(e){e.has("theme")&&this.classList.toggle("dark",this.theme==="dark"),e.has("chat")&&e.get("chat")!==void 0&&(this.conversation=void 0)}_open(e){this.conversation=e}render(){let e={...P,...this.messages},{conversation:n}=this;return c`<div class="panel ${this.layout} ${n?"open":""}" part="container">
      <nostr-chat-list
        exportparts=${Tt}
        .chat=${this.chat}
        .messages=${this.messages}
        .selected=${n}
        .filter=${this.filter}
        .create=${this.create}
        @chat-select=${s=>this._open(s.detail.id)}
      >
        <slot name="start" slot="start"></slot>
        <slot name="end" slot="end"></slot>
      </nostr-chat-list>
      <nostr-chat
        exportparts=${Tt}
        .chat=${this.chat}
        .messages=${this.messages}
        .conversation=${n}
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
          aria-label=${e.back}
          title=${e.back}
          @click=${()=>this._open(void 0)}
        >
          ←
        </button>
      </nostr-chat>
    </div>`}};A([d({attribute:!1})],C.prototype,"chat",void 0);A([d({attribute:!1})],C.prototype,"messages",void 0);A([d({reflect:!0})],C.prototype,"conversation",void 0);A([d()],C.prototype,"layout",void 0);A([d()],C.prototype,"filter",void 0);A([d()],C.prototype,"create",void 0);A([d()],C.prototype,"plugins",void 0);A([d()],C.prototype,"input",void 0);A([d({attribute:"view-plugins"})],C.prototype,"viewPlugins",void 0);A([d()],C.prototype,"mode",void 0);A([d({attribute:"min-security"})],C.prototype,"minSecurity",void 0);A([d({attribute:"allow-downgrade",converter:t=>t!=="false"})],C.prototype,"allowDowngrade",void 0);A([d({type:Boolean,attribute:"files-button"})],C.prototype,"filesButton",void 0);A([d({reflect:!0})],C.prototype,"theme",void 0);C=A([S("nostr-chat-panel")],C);var en={accounts:"Accounts",active:"Active",add:"Add account",remove:t=>`Remove ${t}`,unread:t=>`${t} unread`};var de=function(t,e,n,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(i<3?r(o):i>3?r(e,n,o):r(e,n))||o);return i>3&&o&&Object.defineProperty(e,n,o),o},te=class extends T{constructor(){super(...arguments),this.accounts=[],this.active="",this.noEdit=!1,this._open=!1}static{this.styles=[...E,L`
      :host {
        display: inline-block;
      }
      .open {
        position: relative;
        padding: 0;
        border: 0;
        border-radius: var(--np-radius-full);
        background: none;
        font: inherit;
        cursor: pointer;
      }
      .open:focus-visible {
        outline: none;
        box-shadow: var(--np-focus-ring);
      }
      .open .np-badge {
        position: absolute;
        inset-block-start: -0.3em;
        inset-inline-end: -0.3em;
      }
      .row {
        display: flex;
        align-items: center;
      }
      .text {
        flex: 1;
        min-width: 0;
      }
    `]}_fire(e,n){e!=="account-remove"&&(this._open=!1),this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}_avatar({name:e,picture:n}){return n?c`<img class="np-avatar" part="avatar" src=${n} alt="" referrerpolicy="no-referrer" />`:c`<span class="np-avatar" part="avatar" aria-hidden="true"
          >${[...e][0]?.toUpperCase()??""}</span
        >`}_badge(e,n){return e?c`<span class="np-badge np-primary" part="badge" aria-label=${n.unread(e)}
          >${e}</span
        >`:p}_row(e,n){let s=e.id===this.active;return c`<div class="row">
      <button
        type="button"
        class="np-list-item ${s?"np-active":""}"
        part="card"
        aria-current=${s?"true":"false"}
        @click=${()=>this._fire("account-select",e.id)}
      >
        ${this._avatar(e)}
        <span class="text"
          >${e.name}${e.detail?c`<br /><small>${e.detail}</small>`:p}</span
        >
        ${s?c`<span class="np-badge" part="badge">${n.active}</span>`:this._badge(e.unread,n)}
      </button>
      ${this.noEdit?p:c`<button
              type="button"
              class="np-icon-button"
              part="button"
              aria-label=${n.remove(e.name)}
              title=${n.remove(e.name)}
              @click=${()=>this._fire("account-remove",e.id)}
            >
              ✕
            </button>`}
    </div>`}render(){let e={...en,...this.messages},n=this.accounts.find(o=>o.id===this.active),i=this.accounts.filter(o=>o!==n).reduce((o,r)=>o+(r.unread??0),0);return c`<button
        type="button"
        class="open"
        part="button"
        aria-label=${n?`${e.accounts}: ${n.name}`:e.accounts}
        aria-haspopup="dialog"
        @click=${()=>{this._open=!0}}
      >
        ${this._avatar(n??{id:"",name:"?"})} ${this._badge(i,e)}
      </button>
      <np-dialog
        heading=${e.accounts}
        backdrop-close
        .open=${this._open}
        exportparts="dialog, header"
        @close=${()=>{this._open=!1}}
      >
        ${this.accounts.map(o=>this._row(o,e))}
        ${this.noEdit?p:c`<div class="np-dialog-actions">
                <button
                  type="button"
                  class="np-button np-tonal"
                  part="button"
                  @click=${()=>this._fire("account-add")}
                >
                  ${e.add}
                </button>
              </div>`}
      </np-dialog>`}};de([d({attribute:!1})],te.prototype,"accounts",void 0);de([d()],te.prototype,"active",void 0);de([d({type:Boolean,attribute:"no-edit"})],te.prototype,"noEdit",void 0);de([d({attribute:!1})],te.prototype,"messages",void 0);de([m()],te.prototype,"_open",void 0);te=de([S("np-account-switcher")],te);var Ie="events",he=t=>new Promise((e,n)=>{t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error)}),hi=t=>new Promise((e,n)=>{t.oncomplete=()=>e(),t.onerror=()=>n(t.error),t.onabort=()=>n(t.error)}),xo=t=>{let e=indexedDB.open(t,2);return e.onupgradeneeded=()=>{e.result.objectStoreNames.contains(Ie)&&e.result.deleteObjectStore(Ie);let n=e.result.createObjectStore(Ie,{keyPath:"key"});n.createIndex("id","event.id"),n.createIndex("pubkey","event.pubkey"),n.createIndex("kind","event.kind"),n.createIndex("lru",["category","usedAt"])},he(e)},ko=t=>new Promise((e,n)=>{let s=_n(),i=t.openCursor();i.onerror=()=>n(i.error),i.onsuccess=()=>{let o=i.result;if(!o)return e(s);s=$n(s,o.value),o.continue()}}),tn=async(t,e,n)=>(await Promise.all(n.map(s=>he(t.index(e).getAll(s))))).flat();function nn(t="nostr-post-cache"){let e,n=async s=>(e??=xo(t),(await e).transaction(Ie,s).objectStore(Ie));return{candidates:async s=>{let i=await n("readonly");return s.ids?.length?tn(i,"id",s.ids):s.authors?.length?tn(i,"pubkey",s.authors):s.kinds?.length?tn(i,"kind",s.kinds):await he(i.getAll())},get:async s=>await he((await n("readonly")).get(s)),put:async s=>{await he((await n("readwrite")).put(s))},remove:async s=>{if(s.length===0)return;let i=await n("readwrite");for(let o of s)i.delete(o);await hi(i.transaction)},usage:async()=>ko(await n("readonly")),leastRecentlyUsed:async s=>{let i=IDBKeyRange.bound([s,-1/0],[s,1/0]),o=await n("readonly");return await he(o.index("lru").getAll(i))},touch:async(s,i)=>{if(s.length===0)return;let o=await n("readwrite");for(let r of s){let a=o.get(r);a.onsuccess=()=>{let l=a.result;l&&l.usedAt<i&&o.put({...l,usedAt:i})}}await hi(o.transaction)}}}var ui=t=>`${t}:budget`;function fi(t="nostr-post-cache"){try{let e=localStorage.getItem(ui(t));return e?JSON.parse(e):void 0}catch{return}}var Eo=(t,e)=>{try{localStorage.setItem(ui(t),JSON.stringify(e))}catch{}},So=(t,e,n)=>`${t}:coverage:${e}:${n?[...n].sort((s,i)=>s-i).join(","):"all"}`,Co=t=>{try{let e=localStorage.getItem(t);return e?JSON.parse(e):void 0}catch{return}},To=(t,e)=>{try{e?localStorage.setItem(t,JSON.stringify(e)):localStorage.removeItem(t)}catch{}},Po=async()=>{try{return(await navigator.storage?.estimate?.())?.quota}catch{return}},Oo=(t="wifi")=>t==="always"||(t==="wifi"?un():t());function mi(t={}){let e=t.name??"nostr-post-cache",n=()=>typeof t.plan=="function"?t.plan():t.plan??{},s=Sn(nn(e),{plan:()=>({...n(),pubkey:Fe()})}),i=gn(s),o=t.budget===!1?void 0:t.budget??fi(e),r=async()=>t.budget===!1?void 0:o??bn(await Po()),a=async()=>{let g=await r();return g?wn(s,g):{count:0,bytes:0}};a().catch(()=>{});let l=async(g={})=>{let u=Fe();if(!u)return 0;let y=t.precache||{},b=g.kinds??y.kinds??n().kinds,R=So(e,u,b),z=await Cn(s,u,{...y,...g,kinds:b,coverage:Co(R)});return To(R,z.coverage),await a(),z.loaded},h=g=>{!g||!t.precache||!Oo(t.precache.when)||l().catch(()=>{})};h(Fe());let v=B(h),f={store:s,budget:r,setBudget:async g=>(o=g,Eo(e,g),a()),precache:l,forgetCoverage:()=>{try{for(let g of Object.keys(localStorage))g.startsWith(`${e}:coverage:`)&&localStorage.removeItem(g)}catch{}},stop:()=>{i(),v(),vn().cache===f&&dt({cache:void 0})}};return dt({cache:f}),f}var Ro=new TextDecoder("utf-8"),cn=new TextEncoder;function fe(t){try{t.indexOf("://")===-1&&(t="wss://"+t);let e=new URL(t);return e.protocol==="http:"?e.protocol="ws:":e.protocol==="https:"&&(e.protocol="wss:"),e.pathname=e.pathname.replace(/\/+/g,"/"),e.pathname.endsWith("/")&&(e.pathname=e.pathname.slice(0,-1)),(e.port==="80"&&e.protocol==="ws:"||e.port==="443"&&e.protocol==="wss:")&&(e.port=""),e.searchParams.sort(),e.hash="",e.toString()}catch{throw new Error(`Invalid URL: ${t}`)}}function Ao(t){if(t.length!==64)return!1;for(let e=0;e<64;e++){let n=t.charCodeAt(e);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}var ue=Symbol("verified"),No=t=>t instanceof Object;function Lo(t){if(!No(t)||typeof t.kind!="number"||typeof t.content!="string"||typeof t.created_at!="number"||typeof t.pubkey!="string"||!Ao(t.pubkey)||!Array.isArray(t.tags))return!1;for(let e=0;e<t.tags.length;e++){let n=t.tags[e];if(!Array.isArray(n))return!1;for(let s=0;s<n.length;s++)if(typeof n[s]!="string")return!1}return!0}var Io=class{generateSecretKey(){return se.utils.randomSecretKey()}getPublicKey(t){return be(se.getPublicKey(t))}finalizeEvent(t,e){let n=t;return n.pubkey=be(se.getPublicKey(e)),n.id=sn(n),n.sig=be(se.sign(G(sn(n)),e)),n[ue]=!0,n}verifyEvent(t){if(typeof t[ue]=="boolean")return t[ue];try{let e=sn(t);if(e!==t.id)return t[ue]=!1,!1;let n=se.verify(G(t.sig),G(e),G(t.pubkey));return t[ue]=n,n}catch{return t[ue]=!1,!1}}};function Fo(t){if(!Lo(t))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,t.pubkey,t.created_at,t.kind,t.tags,t.content])}function sn(t){let e=ne(cn.encode(Fo(t)));return be(e)}var lt=new Io,uh=lt.generateSecretKey,gi=lt.getPublicKey,Do=lt.finalizeEvent,vi=lt.verifyEvent,ln=1,pn=4294967295,dn=65536;function on(t,e){let n=En.getSharedSecret(t,G("02"+e)).subarray(1,33);return On(ne,n,cn.encode("nip44-v2"))}function bi(t,e){let n=Rn(ne,t,e,76);return{chacha_key:n.subarray(0,32),chacha_nonce:n.subarray(32,44),hmac_key:n.subarray(44,76)}}function wi(t){if(!Number.isSafeInteger(t)||t<1)throw new Error("expected positive integer");if(t<=32)return 32;let e=2**(Math.floor(Math.log2(t-1))+1),n=e<=256?32:e/8;return n*(Math.floor((t-1)/n)+1)}function Ho(t){if(!Number.isSafeInteger(t)||t<ln||t>65535)throw new Error("invalid plaintext size: must be between 1 and 65535 bytes");let e=new Uint8Array(2);return new DataView(e.buffer).setUint16(0,t,!1),e}function Uo(t){if(!Number.isSafeInteger(t)||t<dn||t>pn)throw new Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");let e=new Uint8Array(4);return new DataView(e.buffer).setUint32(0,t,!1),e}function Mo(t){let e=cn.encode(t),n=e.length;if(n<ln||n>pn)throw new Error("invalid plaintext size: must be between 1 and 4294967295 bytes");let s=n>=dn?we(new Uint8Array([0,0]),Uo(n)):Ho(n),i=new Uint8Array(wi(n)-n);return we(s,e,i)}function jo(t){let e=new DataView(t.buffer,t.byteOffset,t.byteLength),n=e.getUint16(0),s,i;if(n===0){if(s=e.getUint32(2),s<dn)throw new Error("invalid padding");i=6}else s=n,i=2;let o=t.subarray(i,i+s);if(s<ln||s>pn||o.length!==s||t.length!==i+wi(s))throw new Error("invalid padding");return Ro.decode(o)}function _i(t,e,n){if(n.length!==32)throw new Error("AAD associated data must be 32 bytes");let s=we(n,e);return kn(ne,t,s)}function Bo(t){if(typeof t!="string")throw new Error("payload must be a valid string");let e=t.length;if(e<132)throw new Error("invalid payload length: "+e);if(t[0]==="#")throw new Error("unknown encryption version");let n;try{n=ut.decode(t)}catch(o){throw new Error("invalid base64: "+o.message)}let s=n.length;if(s<99)throw new Error("invalid data length: "+s);let i=n[0];if(i!==2)throw new Error("unknown encryption version "+i);return{nonce:n.subarray(1,33),ciphertext:n.subarray(33,-32),mac:n.subarray(-32)}}function qo(t,e,n=xn(32)){let{chacha_key:s,chacha_nonce:i,hmac_key:o}=bi(e,n),r=Mo(t),a=ht(s,i,r),l=_i(o,a,n);return ut.encode(we(new Uint8Array([2]),n,a,l))}function yi(t,e){let{nonce:n,ciphertext:s,mac:i}=Bo(t),{chacha_key:o,chacha_nonce:r,hmac_key:a}=bi(e,n),l=_i(a,s,n);if(!Pn(l,i))throw new Error("invalid MAC");let h=ht(o,r,s);return jo(h)}var Wo=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/,Ko;try{Ko=fetch}catch{}var zo=22242,rn=24133;function Go(t,e){if(t.ids&&t.ids.indexOf(e.id)===-1||t.kinds&&t.kinds.indexOf(e.kind)===-1||t.authors&&t.authors.indexOf(e.pubkey)===-1)return!1;for(let n in t)if(n[0]==="#"){let s=n.slice(1),i=t[`#${s}`];if(i&&!e.tags.find(([o,r])=>o===n.slice(1)&&i.indexOf(r)!==-1))return!1}return!(t.since&&e.created_at<t.since||t.until&&e.created_at>t.until)}function Jo(t,e){for(let n=0;n<t.length;n++)if(Go(t[n],e))return!0;return!1}function Vo(t,e){let n=e.length+3,s=t.indexOf(`"${e}":`)+n,i=t.slice(s).indexOf('"')+s+1;return t.slice(i,i+64)}function Xo(t){let e=t.slice(0,22).indexOf('"EVENT"');if(e===-1)return null;let n=t.slice(e+7+1).indexOf('"');if(n===-1)return null;let s=e+7+1+n,i=t.slice(s+1,80).indexOf('"');if(i===-1)return null;let o=s+1+i;return t.slice(s+1,o)}function Qo(t,e){return{kind:zo,created_at:Math.floor(Date.now()/1e3),tags:[["relay",t],["challenge",e]],content:""}}var an=class extends Error{constructor(t,e){super(`Tried to send message '${t} on a closed connection to ${e}.`),this.name="SendingOnClosedConnection"}},$i=class{url;_connected=!1;onclose=null;onnotice=t=>console.debug(`NOTICE from ${this.url}: ${t}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(t,e){this.url=fe(t),this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation||WebSocket,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout)}static async connect(t,e){let n=new $i(t,e);return await n.connect(e),n}closeAllSubscriptions(t){for(let[e,n]of this.openSubs)n.close(t);this.openSubs.clear();for(let[e,n]of this.openEventPublishes)n.reject(new Error(t));this.openEventPublishes.clear();for(let[e,n]of this.openCountRequests)n.reject(new Error(t));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&(clearTimeout(this.idleTimeoutHandle),this.idleTimeoutHandle=void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let t=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},t)}handleHardClose(t){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(t))}async connect(t){let e;return this.connectionPromise?this.connectionPromise:(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,this.connectionPromise=new Promise((n,s)=>{t?.timeout&&(e=setTimeout(()=>{s("connection timed out"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection timed out")},t.timeout)),t?.abort&&(t.abort.onabort=s);try{this.ws=new this._WebSocket(this.url)}catch(i){clearTimeout(e),s(i);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),clearTimeout(e),this._connected=!0;let i=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let o of this.openSubs.values()){o.eosed=!1;let r=i?o.lastEmitted:void 0,a;if(r!==void 0){a=o.filters.map(h=>h.since),o.filters=o.filters.map(h=>({...h}));let l=Math.min(Math.floor(Date.now()/1e3),r);for(let h of o.filters)h.since=l}if(o.fire(),a)for(let l=0;l<o.filters.length;l++){let h=a[l];h===void 0?delete o.filters[l].since:o.filters[l].since=h}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(e),s("connection failed"),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose("relay connection failed")},this.ws.onclose=i=>{clearTimeout(e),s(i.message||"websocket closed"),this.handleHardClose("relay connection closed")},this.ws.onmessage=this._onmessage.bind(this)}),this.connectionPromise)}waitForPingPong(){return new Promise(t=>{this.ws.once("pong",()=>t(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((t,e)=>{if(!this.connectionPromise)return e(new Error(`no connection to ${this.url}, can't ping`));try{let n=this.subscribe([{ids:["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],limit:1}],{label:"<forced-ping>",oneose:()=>{t(!0),n.close()},onclose(){t(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(n){e(n)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(t){if(!this.connectionPromise)throw new an(t,this.url);this.connectionPromise.then(()=>{this.ws?.send(t)})}async auth(t){let e=this.challenge;if(!e)throw new Error("can't perform auth, no challenge was received");if(this.authPromise)return this.authPromise;let n=new Promise(async(s,i)=>{try{let o=await t(Qo(this.url,e)),r=setTimeout(()=>{let a=this.openEventPublishes.get(o.id);a&&(a.reject(new Error("auth timed out")),this.openEventPublishes.delete(o.id))},this.publishTimeout);this.openEventPublishes.set(o.id,{resolve:s,reject:i,timeout:r});try{await this.send('["AUTH",'+JSON.stringify(o)+"]")}catch(a){throw clearTimeout(r),this.openEventPublishes.delete(o.id),a}}catch(o){i(o)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(t){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let e=new Promise((n,s)=>{let i=setTimeout(()=>{let o=this.openEventPublishes.get(t.id);o&&(o.reject(new Error("publish timed out")),this.openEventPublishes.delete(t.id))},this.publishTimeout);this.openEventPublishes.set(t.id,{resolve:n,reject:s,timeout:i})});try{await this.send('["EVENT",'+JSON.stringify(t)+"]")}catch(n){let s=this.openEventPublishes.get(t.id);s&&(s.reject(n),this.openEventPublishes.delete(t.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),e}async count(t,e){return(await this.countWithHLL(t,e)).count}async countWithHLL(t,e){this.serial++;let n=e?.id||"count:"+this.serial,s=new Promise((i,o)=>{this.openCountRequests.set(n,{resolve:i,reject:o})});try{await this.send('["COUNT","'+n+'",'+JSON.stringify(t).substring(1))}catch(i){let o=this.openCountRequests.get(n);o&&(o.reject(i),this.openCountRequests.delete(n))}return s}subscribe(t,e){e.label!=="<forced-ping>"&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(t,e);return n.fire(),e.abort&&(e.abort.onabort=()=>n.close(String(e.abort.reason||"<aborted>"))),n}prepareSubscription(t,e){this.serial++;let n=e.id||(e.label?e.label+":":"sub:")+this.serial,s=new Yo(this,n,t,e);return this.openSubs.set(n,s),s}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&(clearTimeout(this.reconnectTimeoutHandle),this.reconnectTimeoutHandle=void 0),this.pingIntervalHandle&&(clearInterval(this.pingIntervalHandle),this.pingIntervalHandle=void 0),this.closeAllSubscriptions("relay connection closed by us"),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(t){let e=t.data;if(!e)return;let n=Xo(e);if(n){let s=this.openSubs.get(n);if(!s)return;let i=Vo(e,"id"),o=s.alreadyHaveEvent?.(i);if(s.receivedEvent?.(this,i),o)return}try{let s=JSON.parse(e);switch(s[0]){case"EVENT":{let i=this.openSubs.get(s[1]),o=s[2];Jo(i.filters,o)&&this.verifyEvent(o,this.url)?((!i.lastEmitted||i.lastEmitted<o.created_at)&&(i.lastEmitted=o.created_at),i.onevent(o)):i.oninvalidevent?.(o);return}case"COUNT":{let i=s[1],o=s[2],r=this.openCountRequests.get(i);r&&(r.resolve(o),this.openCountRequests.delete(i));return}case"EOSE":{let i=this.openSubs.get(s[1]);if(!i)return;i.receivedEose();return}case"OK":{let i=s[1],o=s[2],r=s[3],a=this.openEventPublishes.get(i);a&&(clearTimeout(a.timeout),o?a.resolve(r):a.reject(new Error(r)),this.openEventPublishes.delete(i));return}case"CLOSED":{let i=s[1],o=this.openSubs.get(i);if(!o){let r=this.openCountRequests.get(i);r&&(r.reject(new Error(s[2])),this.openCountRequests.delete(i));return}o.closed=!0,o.close(s[2]);return}case"NOTICE":{this.onnotice(s[1]);return}case"AUTH":{this.challenge=s[1],this.onauth&&this.auth(this.onauth).catch(i=>{i instanceof an||console.warn("automatic auth failed:",i)});return}default:{this.openSubs.get(s[1])?.oncustom?.(s);return}}}catch(s){try{let[i,o,r]=JSON.parse(e);console.warn(`[nostr] relay ${this.url} error processing message:`,s,r)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,s)}return}}},Yo=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(t,e,n,s){if(n.length===0)throw new Error("subscription can't be created with zero filters");this.relay=t,this.filters=n,this.id=e,this.alreadyHaveEvent=s.alreadyHaveEvent,this.receivedEvent=s.receivedEvent,this.eoseTimeout=s.eoseTimeout||t.baseEoseTimeout,this.oneose=s.oneose,this.onclose=s.onclose,this.oninvalidevent=s.oninvalidevent,this.onevent=s.onevent||(i=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,i)})}fire(){this.relay.send('["REQ","'+this.id+'",'+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close("relay connection closed")}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(t="closed by caller"){!this.closed&&this.relay.connected&&(this.relay.send('["CLOSE",'+JSON.stringify(this.id)+"]").catch(e=>{e instanceof an||console.warn("sending CLOSE failed:",e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith("<forced-ping>")||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(t)}},j=256,Zo=j*2,$h=new TextEncoder;function er(t,e){switch(e){case"reactions":return{"#e":[t],kinds:[7]};case"reposts":return{"#e":[t],kinds:[6]};case"quotes":return{"#q":[t],kinds:[1,1111]};case"replies":return{"#e":[t],kinds:[1]};case"comments":return{"#E":[t],kinds:[1111]};case"followers":return{"#p":[t],kinds:[3]}}}function tr(){return new Uint8Array(j)}function nr(t){if(t.length!==Zo||!/^[0-9a-f]+$/.test(t))return;let e=new Uint8Array(j);for(let n=0;n<j;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function sr(t){if(t.length!==j)throw new Error(`invalid number of registers ${t.length}`);let e="";for(let n=0;n<j;n++)e+=t[n].toString(16).padStart(2,"0");return e}function ir(t,e){if(t.length===0&&(t=tr()),t.length!==j)throw new Error(`invalid number of registers ${t.length}`);if(e.length!==j)throw new Error(`invalid number of registers ${e.length}`);for(let n=0;n<j;n++)e[n]>t[n]&&(t[n]=e[n]);return t}var or=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(t){this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout),this.automaticallyAuth=t.automaticallyAuth,this.onRelayConnectionFailure=t.onRelayConnectionFailure,this.onRelayConnectionSuccess=t.onRelayConnectionSuccess,this.allowConnectingToRelay=t.allowConnectingToRelay,this.maxWaitForConnection=t.maxWaitForConnection||3e3}async ensureRelay(t,e){t=fe(t);let n=this.relays.get(t);if(n||(n=new $i(t,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(t)},this.relays.set(t,n)),this.automaticallyAuth){let s=this.automaticallyAuth(t);s&&(n.onauth=s)}try{await n.connect({timeout:e?.connectionTimeout,abort:e?.abort})}catch(s){throw this.relays.delete(t),s}return n}close(t){t.map(fe).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(t,e,n){let s=[],i=[];for(let o=0;o<t.length;o++){let r=fe(t[o]);s.find(a=>a.url===r)||i.indexOf(r)===-1&&(i.push(r),s.push({url:r,filter:e}))}return this.subscribeMap(s,n)}subscribeMany(t,e,n){return this.subscribe(t,e,n)}subscribeMap(t,e){let n=new Map;for(let u of t){let{url:y,filter:b}=u;n.has(y)||n.set(y,[]),n.get(y).push(b)}let s=Array.from(n.entries()).map(([u,y])=>({url:u,filters:y}));this.trackRelays&&(e.receivedEvent=(u,y)=>{let b=this.seenOn.get(y);b||(b=new Set,this.seenOn.set(y,b)),b.add(u)});let i=new Set,o=[],r=[],a=u=>{r[u]||(r[u]=!0,r.filter(y=>y).length===s.length&&(e.oneose?.(),a=()=>{}))},l=[],h=(u,y,b)=>{l[u]||(a(u),l[u]={url:y,reason:b},l.filter(R=>R).length===s.length&&(e.onclose?.(l),h=()=>{}))},v=u=>e.alreadyHaveEvent?.(u)?!0:i.has(u),f=function(u){i.add(u.id),e.onevent?.call(this,u)},g=Promise.all(s.map(async({url:u,filters:y},b)=>{if(this.allowConnectingToRelay?.(u,["read",y])===!1){h(b,u,"connection skipped by allowConnectingToRelay");return}let R;try{R=await this.ensureRelay(u,{connectionTimeout:this.maxWaitForConnection<(e.maxWait||0)?Math.max(e.maxWait*.8,e.maxWait-1e3):this.maxWaitForConnection,abort:e.abort})}catch(me){this.onRelayConnectionFailure?.(u),h(b,u,me?.message||String(me));return}this.onRelayConnectionSuccess?.(u);let z=R.subscribe(y,{...e,oneose:()=>a(b),onclose:me=>{me.startsWith("auth-required: ")&&e.onauth?R.auth(e.onauth).then(()=>{R.subscribe(y,{...e,oneose:()=>a(b),onclose:pt=>{h(b,u,pt)},onevent:e.onevent&&f,alreadyHaveEvent:v,eoseTimeout:e.maxWait,abort:e.abort})}).catch(pt=>{h(b,u,`auth was required and attempted, but failed with: ${pt}`)}):h(b,u,me)},onevent:e.onevent&&f,alreadyHaveEvent:v,eoseTimeout:e.maxWait,abort:e.abort});o.push(z)}));return{async close(u){await g,o.forEach(y=>{y.close(u)})}}}subscribeEose(t,e,n){let s;return s=this.subscribe(t,e,{...n,oneose(){let i="closed automatically on eose";s?s.close(i):n.onclose?.(t.map(o=>({url:o,reason:i})))}}),s}subscribeManyEose(t,e,n){return this.subscribeEose(t,e,n)}async querySync(t,e,n){return new Promise(async s=>{let i=[];this.subscribeEose(t,e,{...n,onevent(o){i.push(o)},onclose(o){s(i)}})})}async get(t,e,n){e.limit=1;let s=await this.querySync(t,e,n);return s.sort((i,o)=>o.created_at-i.created_at),s[0]||null}async countMany(t,e,n,s){let i=er(e,n),o=[];for(let h=0;h<t.length;h++){let v=fe(t[h]);o.indexOf(v)===-1&&o.push(v)}let r=await Promise.all(o.map(async h=>{if(this.allowConnectingToRelay?.(h,["read",[i]])===!1)return null;let v;try{v=await this.ensureRelay(h,{connectionTimeout:this.maxWaitForConnection<(s?.maxWait||0)?Math.max(s.maxWait*.8,s.maxWait-1e3):this.maxWaitForConnection,abort:s?.abort})}catch{return this.onRelayConnectionFailure?.(h),null}return this.onRelayConnectionSuccess?.(h),v.countWithHLL([i],{id:s?.id}).catch(()=>null)})),a=0,l;for(let h of r){if(!h||(h.count>a&&(a=h.count),!h.hll||h.hll.length!==512))continue;let v=nr(h.hll);v&&(l=ir(l||new Uint8Array(0),v))}return l?{count:a,hll:sr(l)}:{count:a}}publish(t,e,n){return t.map(fe).map(async(s,i,o)=>{if(o.indexOf(s)!==i)return Promise.reject("duplicate url");if(this.allowConnectingToRelay?.(s,["write",e])===!1)return Promise.reject("connection skipped by allowConnectingToRelay");let r;try{r=await this.ensureRelay(s,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(a){return this.onRelayConnectionFailure?.(s),Promise.reject("connection failure: "+String(a))}return r.publish(e).catch(async a=>{if(a instanceof Error&&a.message.startsWith("auth-required: ")&&n?.onauth)return await r.auth(n.onauth),r.publish(e);throw a}).then(a=>{if(this.trackRelays){let l=this.seenOn.get(e.id);l||(l=new Set,this.seenOn.set(e.id,l)),l.add(r)}return a})})}listConnectionStatus(){let t=new Map;return this.relays.forEach((e,n)=>t.set(n,e.connected)),t}destroy(){this.relays.forEach(t=>t.close()),this.relays=new Map}pruneIdleRelays(t=1e4){let e=[];for(let[n,s]of this.relays)s.idleSince&&Date.now()-s.idleSince>=t&&(this.relays.delete(n),e.push(n),s.close());return e}},xi;try{xi=WebSocket}catch{}var rr=class extends or{constructor(t){super({verifyEvent:vi,websocketImplementation:xi,maxWaitForConnection:3e3,...t})}},ki;try{ki=fetch}catch{}var ar=/^bunker:\/\/([0-9a-f]{64})\??([?\/\w:.=&%-]*)$/;async function Ei(t){let e=t.match(ar);if(e)try{let n=e[1],s=new URLSearchParams(e[2]);return{pubkey:n,relays:s.getAll("relay"),secret:s.get("secret")}}catch{}return cr(t)}async function cr(t){let e=t.match(Wo);if(!e)return null;let[n,s="_",i]=e;try{let o=`https://${i}/.well-known/nostr.json?name=${s}`,r=await(await ki(o,{redirect:"error"})).json(),a=r.names[s],l=r.nip46[a]||[];return{pubkey:a,relays:l,secret:null}}catch{return null}}var lr=3e4,pr=3e5;function dr(t){return Array.isArray(t?.errors)?t.errors.length?t.errors.map(e=>String(e?.message||e)).join("; "):"no relay was tried":String(t?.message||t)}var ct=class{params;pool;subCloser;isOpen;serial;idPrefix;subGeneration;listeners;waitingForAuth;secretKey;conversationKey;bp;cachedPubKey;constructor(t,e){this.params=e,this.pool=e.pool||new rr,this.secretKey=t,this.isOpen=!1,this.idPrefix=Math.random().toString(36).substring(7),this.serial=0,this.subGeneration=0,this.listeners={},this.waitingForAuth={}}static fromBunker(t,e,n={}){if(e.relays.length===0)throw new Error("no relays specified for this bunker");let s=new ct(t,n);return s.conversationKey=on(t,e.pubkey),s.bp=e,s.setupSubscription(),s}static async fromURI(t,e,n={},s=3e5){let i=new URL(e),o=i.searchParams.get("secret");if(!o)throw new Error("nostrconnect:// URI has no secret");let r=new ct(t,n),a=gi(t);return new Promise((l,h)=>{let v=!1,f=r.pool.subscribe(i.searchParams.getAll("relay"),{kinds:[rn],"#p":[a],limit:0},{onevent:async g=>{try{let u=on(t,g.pubkey),y=yi(g.content,u);JSON.parse(y).result===o&&(f.close(),r.bp={pubkey:g.pubkey,relays:i.searchParams.getAll("relay"),secret:o},r.conversationKey=on(t,g.pubkey),r.setupSubscription(),v=!0,n.skipSwitchRelays||await Promise.race([new Promise(R=>setTimeout(R,1e3)),r.switchRelays()]),l(r))}catch(u){console.warn("failed to process potential connection event",u)}},onclose:()=>{v||h(new Error("subscription closed before connection was established."))},maxWait:typeof s=="number"?s:void 0,abort:typeof s!="number"?s:void 0})})}setupSubscription(){let t=this.listeners,e=this.waitingForAuth,n=this.conversationKey,s=++this.subGeneration;this.subCloser=this.pool.subscribe(this.bp.relays,{kinds:[rn],authors:[this.bp.pubkey],"#p":[gi(this.secretKey)],limit:0},{onevent:async i=>{let o;try{o=JSON.parse(yi(i.content,n))}catch{return}let{id:r,result:a,error:l}=o;if(r){if(a==="auth_url"&&e[r]){delete e[r],this.params.onauth?(this.armTimeout(r,this.params.authTimeout??pr),this.params.onauth(l??"")):this.rejectListener(r,new Error(`nostr-tools/nip46: remote signer ${this.bp.pubkey} requires auth to answer "${t[r]?.method}" but there was no onauth() callback configured`));return}l!=null?this.rejectListener(r,new Error(l)):a!=null?this.resolveListener(r,a):this.rejectListener(r,new Error("nostr-tools/nip46: remote signer response has neither result nor error"))}},onclose:()=>{this.subGeneration===s&&(this.subCloser=void 0),this.rejectAll(new Error("nostr-tools/nip46: subscription to the remote signer was closed"),s)}}),this.isOpen=!0}armTimeout(t,e){let n=this.listeners[t];if(!n||(n.timeout&&clearTimeout(n.timeout),!Number.isFinite(e)||e<=0))return;let s=setTimeout(()=>{this.rejectListener(t,new Error(`nostr-tools/nip46: timeout after ${e}ms waiting for "${n.method}"`))},e);s?.unref?.(),n.timeout=s}finishRequest(t,e){let n=this.listeners[t];n&&(delete this.listeners[t],delete this.waitingForAuth[t],n.timeout&&clearTimeout(n.timeout),e instanceof Error?n.reject(e):n.resolve(e))}resolveListener(t,e){this.finishRequest(t,e)}rejectListener(t,e){this.finishRequest(t,e instanceof Error?e:new Error(String(e)))}rejectAll(t,e){for(let n of Object.keys(this.listeners))e!==void 0&&this.listeners[n].generation!==e||this.rejectListener(n,t)}async switchRelays(){try{let t=await this.sendRequest("switch_relays",[]),e=JSON.parse(t);if(!e||JSON.stringify(e.sort())===JSON.stringify(this.bp.relays))return!1;this.bp.relays=e;let n=this.subCloser;return setTimeout(()=>{n.close()},5e3),this.subCloser=void 0,this.setupSubscription(),!0}catch{return!1}}async close(){this.isOpen=!1,this.rejectAll(new Error("nostr-tools/nip46: signer was closed")),this.subCloser?.close(),this.subCloser=void 0}async sendRequest(t,e){if(!this.isOpen)throw new Error("this signer is not open anymore, create a new one");this.subCloser||this.setupSubscription(),this.serial++;let n=`${this.idPrefix}-${this.serial}`,s=qo(JSON.stringify({id:n,method:t,params:e}),this.conversationKey),i=Do({kind:rn,tags:[["p",this.bp.pubkey]],content:s,created_at:Math.floor(Date.now()/1e3)},this.secretKey);return new Promise((o,r)=>{this.listeners[n]={method:t,generation:this.subGeneration,timeout:void 0,resolve:o,reject:r},this.waitingForAuth[n]=!0,this.armTimeout(n,this.params.timeout??lr),Promise.any(this.pool.publish(this.bp.relays,i)).catch(a=>{this.rejectListener(n,new Error(`nostr-tools/nip46: failed to send "${t}" to any relay: ${dr(a)}`))})})}async ping(){let t=await this.sendRequest("ping",[]);if(t!=="pong")throw new Error(`result is not pong: ${t}`)}async connect(t){let e=[this.bp.pubkey,this.bp.secret||""];t&&(e.push(""),e.push(JSON.stringify(t))),await this.sendRequest("connect",e)}async logout(){let t=await this.sendRequest("logout",[]);if(t!=="ack")throw new Error(`result is not ack: ${t}`);await this.close()}async getPublicKey(){return this.cachedPubKey||(this.cachedPubKey=await this.sendRequest("get_public_key",[])),this.cachedPubKey}async signEvent(t){let e=await this.sendRequest("sign_event",[JSON.stringify(t)]),n=JSON.parse(e);if(vi(n))return n;throw new Error(`event returned from bunker is improperly signed: ${JSON.stringify(n)}`)}async nip04Encrypt(t,e){return await this.sendRequest("nip04_encrypt",[t,e])}async nip04Decrypt(t,e){return await this.sendRequest("nip04_decrypt",[t,e])}async nip44Encrypt(t,e){return await this.sendRequest("nip44_encrypt",[t,e])}async nip44Decrypt(t,e){return await this.sendRequest("nip44_decrypt",[t,e])}};var hr=t=>[...t].map(e=>e.toString(16).padStart(2,"0")).join(""),ur=t=>Uint8Array.from(t.match(/../g)??[],e=>Number.parseInt(e,16)),Si=(t,e)=>{let{client:n,...s}=t;return ct.fromBunker(ur(n),s,e?{onauth:e}:{})};async function fr(t,e){let n=await Ei(t.trim());if(!n)throw new Error("This is not a bunker address");let s={...n,client:hr(An())},i=Si(s,e);try{return await i.connect(),{pubkey:await i.getPublicKey(),via:"bunker",connection:JSON.stringify(s)}}finally{await i.close()}}function mr(t){let e=new Map,n=({pubkey:s,connection:i})=>{let o=e.get(s);if(o)return o;let r=Si(JSON.parse(i??"{}"),t);return e.set(s,r),r};return{id:"bunker",ready:s=>!!s.connection,signer:s=>({getPublicKey:async()=>s.pubkey,signEvent:async i=>await n(s).signEvent(i),nip44:{encrypt:(i,o)=>n(s).nip44Encrypt(i,o),decrypt:(i,o)=>n(s).nip44Decrypt(i,o)}})}}export{P as DEFAULT_CHAT_MESSAGES,Bt as accountChat,et as addChatTransport,nt as allowNotifications,Xe as browserChatSigner,mr as bunkerBackend,Me as canSaveChat,Ri as chatHistoryPart,Te as closeChat,fr as connectBunker,Ci as createAccounts,He as createChat,D as fetchProfiles,Ii as followColorScheme,Pi as followPageSigner,Ts as forgetChat,Ni as groupSpace,$s as keepChatInAddress,St as messageActionsFor,x as nameOf,Kt as notificationsAllowed,kt as notifyMessages,ke as openConversation,Ti as pageBackend,ce as pageChat,Ct as parsePeople,_e as pictureOf,Ai as registerMessageAction,Li as registerMessageView,jt as saveChat,Os as showNotifications,Wn as startChatHistory,mi as startOfflineCache,ft as textMessage,q as typedContent,Oi as typedMessage};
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
//# sourceMappingURL=nostr-post-chat.js.map
