import{x as E,y as $}from"./chunk-IUAXS7KH.js";import{a as b,c as U,d as m,j as M,l as j}from"./chunk-HNWBY2CC.js";import{a as v,g as w,i as g,j as c,k as y,l as x}from"./chunk-2QHUSHEF.js";import{L as A,N as L,a as O,b as a,f as p,h as S,i as u,j as f}from"./chunk-YBRLNX5A.js";import{Oa as _}from"./chunk-V7ZTH4LS.js";var B={heading:"On this device"};var T=o=>o<60?"just now":o<3600?`${Math.floor(o/60)} min`:o<86400?`${Math.floor(o/3600)} h`:`${Math.floor(o/86400)} days`,k={heading:"Outbox",empty:"Nothing waiting",states:{draft:"Draft",waiting:"Waiting",uploading:"Uploading\u2026",publishing:"Publishing\u2026",published:"Published",failed:"Failed"},interrupted:"Stopped (the app was closed or the signer did not answer): retries by itself",actions:{"upload-now":"Upload now","send-now":"Send now",retry:"Retry",cancel:"Cancel",edit:"Edit",remove:"Remove"},sendAll:"Send all now",size:o=>o>=1048576?`${(o/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(o/1024))} kB`,waited:o=>o<60?"just now":`waiting ${T(o)}`,sendAt:o=>`at ${o.toLocaleString()}`,late:"late: sent when the app opened",onWifi:"uploads on wifi",signLater:"signed when sent",oldWarning:"Some items have waited for days: browsers may clear a site\u2019s data after a week without use.",filesElsewhere:"photos on another device",changedElsewhere:"changed on another device",untitled:"Untitled"};var C=O`
  :host {
    display: block;
    font-size: var(--np-text-md);
    color: var(--np-color-on-surface);
  }
  .head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  li {
    align-items: flex-start;
    padding-inline: 0;
  }
  .thumb {
    width: 3rem;
    height: 3rem;
    flex: none;
    object-fit: cover;
    border-radius: var(--np-radius-xs);
    background: var(--np-color-surface-container);
  }
  .body {
    flex: 1;
    min-width: 0;
  }
  .title {
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--np-space-1) var(--np-space-2);
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
  }
  .late {
    color: var(--np-color-error);
  }
  .actions {
    margin-top: var(--np-space-2);
  }
`;var d=function(o,t,e,s){var n=arguments.length,i=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,s);else for(var h=o.length-1;h>=0;h--)(r=o[h])&&(i=(n<3?r(i):n>3?r(t,e,i):r(t,e))||i);return n>3&&i&&Object.defineProperty(t,e,i),i},D=4*86400,N={draft:"",waiting:"np-warning",uploading:"np-info",publishing:"np-info",published:"np-success",failed:"np-error"},l=class extends L{constructor(){super(...arguments),this.noEdit=!1,this.messages={},this._items=[],this._thumbs=new Map,this._reload=()=>{this._load()}}static{this.styles=[...A,C]}get _box(){return this.outbox??M()}get _m(){return{...k,...this.messages}}connectedCallback(){super.connectedCallback(),this._unsubscribe=this._box.subscribe(()=>{this._load()}),document.addEventListener("nlAuth",this._reload),window.addEventListener("focus",this._reload),window.addEventListener(m,this._reload),this.outbox||j(),this._load()}disconnectedCallback(){this._unsubscribe?.(),document.removeEventListener("nlAuth",this._reload),window.removeEventListener("focus",this._reload),window.removeEventListener(m,this._reload);for(let t of this._thumbs.values())URL.revokeObjectURL(t);this._thumbs=new Map,super.disconnectedCallback()}updated(t){(t.has("pubkey")||t.has("outbox"))&&(t.has("outbox")&&t.get("outbox")!==void 0&&(this._unsubscribe?.(),this._unsubscribe=this._box.subscribe(()=>{this._load()})),this._load())}async _load(){this._owner=this.pubkey??await _().catch(()=>{}),this._items=this._owner?await this._box.list(this._owner):[];for(let t of this._items){let e=t.uploads.find(n=>n.type.startsWith("image/"));if(!e||this._thumbs.has(e.fileKey))continue;let s=await this._box.file(e.fileKey);s&&(this._thumbs=new Map(this._thumbs).set(e.fileKey,URL.createObjectURL(s)))}}_act(t,e){e==="remove"?this._box.remove(t.id):e==="cancel"?this._box.cancel(t.id):e==="edit"?this.dispatchEvent(new CustomEvent("outbox-edit",{detail:t,bubbles:!0,composed:!0})):this._box.run(t.id,{...b(),force:!0})}_sendAll(){this._owner&&this._box.runAll(this._owner,{...b(),force:!0})}_meta(t,e){let s=this._m,n=[w(t,e)?s.interrupted:s.states[t.state]],i=x(t);i>0&&n.push(s.size(i)),t.sendAt!==void 0?n.push(s.sendAt(new Date(t.sendAt*1e3))):t.state!=="draft"&&n.push(s.waited(c(t,e))),i>0&&t.wifiOnly&&t.state==="waiting"&&n.push(s.onWifi),t.signLater&&t.events.length===0&&n.push(s.signLater);let r=U();E(t,r)&&n.push(s.filesElsewhere),$(t,r)&&n.push(s.changedElsewhere);let[h,...R]=n;return a`<div class="meta">
      <span class="np-badge ${N[t.state]}" part="badge">${h}</span>
      ${R.join(" \xB7 ")}
      ${g(t,e)?a` · <span class="late">${s.late}</span>`:p}
    </div>`}_row(t,e){let s=this._m,n=t.uploads.find(r=>r.type.startsWith("image/")),i=n?this._thumbs.get(n.fileKey):void 0;return a`<li class="np-list-item" part="card">
      ${i?a`<img class="thumb" part="media" src=${i} alt="" />`:p}
      <div class="body">
        <div class="title">${t.title||s.untitled}</div>
        ${this._meta(t,e)}
        ${t.error?a`<div class="np-field-error" part="error">${t.error}</div>`:p}
        <div class="actions np-toolbar" part="actions">
          ${y(t,e).filter(r=>!(this.noEdit&&r==="edit")).map(r=>a`<button
              type="button"
              class="np-button np-small ${r==="remove"?"np-danger np-text":""}"
              part="button"
              @click=${()=>this._act(t,r)}
            >
              ${s.actions[r]}
            </button>`)}
        </div>
      </div>
    </li>`}render(){let t=this._m,e=v(),s=this._items.some(i=>i.state==="waiting"||i.state==="failed"),n=this._items.some(i=>c(i,e)>D);return a`
      <div class="head" part="header">
        <h3 class="np-title" part="title">${t.heading}</h3>
        ${s?a`<button
                type="button"
                class="np-button np-filled np-small"
                part="button primary"
                @click=${()=>this._sendAll()}
              >
                ${t.sendAll}
              </button>`:p}
      </div>
      ${this._items.length===0?a`<div class="empty np-empty">${t.empty}</div>`:a`<ul class="np-list">${this._items.map(i=>this._row(i,e))}</ul>`}
      ${n?a`<p class="np-message np-warning">${t.oldWarning}</p>`:p}
    `}};d([u({attribute:!1})],l.prototype,"outbox",void 0);d([u()],l.prototype,"pubkey",void 0);d([u({type:Boolean,attribute:"no-edit"})],l.prototype,"noEdit",void 0);d([u({type:Object,attribute:!1})],l.prototype,"messages",void 0);d([f()],l.prototype,"_items",void 0);d([f()],l.prototype,"_thumbs",void 0);l=d([S("nostr-post-outbox")],l);export{B as a,k as b};
//# sourceMappingURL=chunk-4QTB5WZC.js.map
