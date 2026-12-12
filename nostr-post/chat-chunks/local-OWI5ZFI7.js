(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import"./chunk-W2YH76SF.js";import"./chunk-3ITR3TWF.js";import{a as tt}from"./chunk-XSSHXRK4.js";import{b as P,e as A,f as L,h as O,k as z,m as j,o as F,p as R}from"./chunk-C7CLT3FV.js";import"./chunk-SLAA3OMC.js";import{b as y,c as r,g as p,l as w,m as _,n as v,o as g,p as c,q as u}from"./chunk-AS4TUA32.js";import{F as B,G as U,H as K,I as G,J as I,m as D,q as M,v as H,w as T,y as k}from"./chunk-GKO6YHAL.js";import{r as N}from"./chunk-ZHUS66SM.js";import"./chunk-AWPY6VAO.js";var q=o=>`nostr-post:relay-health:${o}`;function $(o){try{let t=JSON.parse(localStorage.getItem(q(o))??"{}");return{dismissed:{},muted:[],...t}}catch{return{dismissed:{},muted:[]}}}function E(o,t){try{localStorage.setItem(q(o),JSON.stringify(t))}catch{}}var C=o=>o.missing.map(t=>t.id).sort().join(","),V=(o,t)=>o.dismissed[t.relay]===C(t);var Y={dropped:(o,t)=>`${o} no longer has ${t} of your events.`,sendAgain:"Send them again",otherRelay:"Use another relay",findRelay:"Find a relay",dismiss:"Dismiss",mute:"Stop checking this relay",checkNow:"Check now",checking:"Checking your relays\u2026",lastChecked:o=>o?`Relays last checked ${o.toLocaleString()}`:"Relays not checked yet",sending:"Sending\u2026",optionalHeading:"Also send these older copies? Only if you know they are your latest.",kinds:{profile:"Profile",follows:"Follow list",relays:"Relay list",other:"Event"},confirm:"Send",sent:(o,t)=>t?`Sent ${o}, ${t} failed.`:`Sent ${o} again.`,skippedNewer:o=>`${o} left out: a newer version is on your relays.`};var J=y`
  :host {
    display: block;
    font-size: var(--np-text-md);
    color: var(--np-color-on-surface);
  }
  .relay {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-2);
    margin-bottom: var(--np-space-2);
  }
  .status {
    justify-content: space-between;
    margin-bottom: var(--np-space-2);
  }
  .note {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }
  .optional {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-1);
  }
  label {
    display: flex;
    gap: var(--np-space-2);
    align-items: center;
  }
`;var m=function(o,t,e,s){var n=arguments.length,i=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,s);else for(var l=o.length-1;l>=0;l--)(a=o[l])&&(i=(n<3?a(i):n>3?a(t,e,i):a(t,e))||i);return n>3&&i&&Object.defineProperty(t,e,i),i},h=class extends v{constructor(){super(...arguments),this.showStatus=!1,this.referenced=!1,this.messages={},this._rows=new Map,this._checking=!1,this._prefsVersion=0}static{this.styles=[..._,J]}get _m(){return{...Y,...this.messages}}connectedCallback(){super.connectedCallback(),this._checkIfDue()}get _pubkey(){return this.pubkey??N()}async _checkIfDue(){let t=this._pubkey;if(!this.store||!t)return;let e=Math.floor(Date.now()/1e3);!B($(t).lastCheck,e,this.every)||!P()||await this.check()}async check(){let t=this._pubkey;if(!this.store||!t||this._checking)return;this._checking=!0;let e=$(t);try{let s=(await U(this.store,t)).filter(n=>!e.muted.includes(n));this.report=await K(this.store,t,{relays:s,since:e.lastCheck,referenced:this.referenced}),E(t,{...$(t),lastCheck:this.report.checkedAt}),this._rows=new Map}catch{}finally{this._checking=!1}}_remember(t){let e=this._pubkey;e&&(E(e,t($(e))),this._prefsVersion++)}_dismiss(t){this._remember(e=>({...e,dismissed:{...e.dismissed,[t.relay]:C(t)}}))}_mute(t){this._remember(e=>({...e,muted:[...new Set([...e.muted,t.relay])]}))}_setRow(t,e){this._rows=new Map(this._rows).set(t,e)}_reportFor(t){let e=this.report?.relays.find(s=>s.relay===t);return e&&this.report?{...this.report,relays:[e]}:void 0}async _sendAgain(t){let e=this._reportFor(t);if(!e)return;this._setRow(t,{step:"busy"});let s=await G(e);s.items.some((i,a)=>!s.ticked[a]&&s.states[a]==="none")?this._setRow(t,{step:"choose",plan:s}):await this._send(t,s)}async _send(t,e){this._setRow(t,{step:"busy"});let s=await I(e),n=new Set(s.filter(b=>b.status!=="failed").map(b=>b.eventId)).size,i=new Set(s.filter(b=>b.status==="failed").map(b=>b.eventId)).size,a=e.states.filter(b=>b==="newer").length,l=this._m,S=[l.sent(n,i),a?l.skippedNewer(a):""].join(" ").trim();this._setRow(t,{step:"done",text:S})}_toggle(t,e,s,n){let i=e.ticked.map((a,l)=>l===s?n:a);this._setRow(t,{step:"choose",plan:{...e,ticked:i}})}_otherRelay(t){this.dispatchEvent(new CustomEvent("relay-health-other",{detail:{relay:t.relay,missing:t.missing},bubbles:!0,composed:!0}))}_renderChoose(t,e){let s=this._m;return r`<div class="optional" part="content">
      <span>${s.optionalHeading}</span>
      ${e.items.map((n,i)=>n.kind!=="other"&&e.states[i]==="none"?r`<label part="label"
              ><input
                type="checkbox"
                .checked=${e.ticked[i]??!1}
                @change=${a=>this._toggle(t,e,i,a.target.checked)}
              />${s.kinds[n.kind]}</label
            >`:p)}
      <div class="np-toolbar" part="actions">
        <button
          class="np-button np-filled np-small"
          part="button primary"
          @click=${()=>this._send(t,e)}
        >
          ${s.confirm}
        </button>
      </div>
    </div>`}_renderActions(t){let e=this._m;return r`<div class="np-toolbar" part="actions">
      <button
        class="np-button np-filled np-small"
        part="button primary"
        @click=${()=>this._sendAgain(t.relay)}
      >
        ${e.sendAgain}
      </button>
      <button class="np-button np-small" part="button" @click=${()=>this._otherRelay(t)}>
        ${e.otherRelay}
      </button>
      ${this.relayPage?r`<a
              class="np-button np-text np-small"
              part="button"
              href=${this.relayPage}
              target="_blank"
              rel="noopener"
              >${e.findRelay}</a
            >`:p}
      <button class="np-button np-text np-small" part="button" @click=${()=>this._dismiss(t)}>
        ${e.dismiss}
      </button>
      <button class="np-button np-text np-small" part="button" @click=${()=>this._mute(t)}>
        ${e.mute}
      </button>
    </div>`}_renderRelay(t){let e=this._m,s=this._rows.get(t.relay)??{step:"idle"};return r`<div class="relay np-message np-warning" part="card">
      <span part="title">${e.dropped(t.relay,t.missing.length)}</span>
      ${s.step==="idle"?this._renderActions(t):p}
      ${s.step==="busy"?r`<span part="hint">${e.sending}</span>`:p}
      ${s.step==="choose"?this._renderChoose(t.relay,s.plan):p}
      ${s.step==="done"?r`<span part="hint">${s.text}</span>`:p}
    </div>`}_renderStatus(t){let e=this._m,s=t.lastCheck?new Date(t.lastCheck*1e3):void 0;return r`<div class="status np-toolbar" part="header">
      <span class="note" part="hint">${this._checking?e.checking:e.lastChecked(s)}</span>
      <button
        class="np-button np-text np-small"
        part="button"
        ?disabled=${this._checking||!this.store}
        @click=${()=>this.check()}
      >
        ${e.checkNow}
      </button>
    </div>`}render(){let t=this._pubkey,e=t?$(t):{dismissed:{},muted:[]};this._prefsVersion;let s=(this.report?.relays??[]).filter(n=>n.answered&&n.missing.length>0&&!e.muted.includes(n.relay)&&!V(e,n));return s.length===0&&!this.showStatus?p:r`<div part="container">
      ${this.showStatus?this._renderStatus(e):p}
      ${s.map(n=>this._renderRelay(n))}
    </div>`}};m([c({attribute:!1})],h.prototype,"store",void 0);m([c({attribute:!1})],h.prototype,"report",void 0);m([c()],h.prototype,"pubkey",void 0);m([c({attribute:"relay-page"})],h.prototype,"relayPage",void 0);m([c({type:Number})],h.prototype,"every",void 0);m([c({type:Boolean,attribute:"show-status"})],h.prototype,"showStatus",void 0);m([c({type:Boolean})],h.prototype,"referenced",void 0);m([c({type:Object,attribute:!1})],h.prototype,"messages",void 0);m([u()],h.prototype,"_rows",void 0);m([u()],h.prototype,"_checking",void 0);m([u()],h.prototype,"_prefsVersion",void 0);h=m([g("nostr-post-relay-health")],h);var et=o=>o<1024?`${o} B`:o<1048576?`${Math.round(o/1024)} KB`:o<1073741824?`${(o/1024/1024).toFixed(1)} MB`:`${(o/1024/1024/1024).toFixed(1)} GB`,W={heading:"Storage on this device",used:(o,t)=>`${o} used of ${t} available`,unknownUsage:"This browser does not say how much space is used.",persisted:"This browser keeps the data.",persist:"Keep data on this device",evictionNote:"Browsers may clear this site's data when they were not asked to keep it: all of it at once, the outbox too. Safari clears it after 7 days without use unless the app is installed on the home screen.",categories:{own:"Your events",referenced:"Events you responded to",followed:"People you follow",conversation:"Open conversations",seen:"Other events you read"},outbox:"Outbox (drafts and posts not sent yet)",amount:(o,t)=>`${o} \xB7 ${t}`,alwaysKept:"Always kept",kept:{},free:"Free space",confirmFree:(o,t,e)=>o==="own"||o==="referenced"?`Remove these ${t} events (${e}) from this device? Relays hold copies of some; for the rest this device may have the only copy, and removing them loses them.`:`Remove ${t} events (${e}) from this device? They are read from relays again when needed.`,limit:o=>`Limit ${o}`,limitLabel:"Limit",overLimit:o=>o==="own"||o==="referenced"?"Over the limit: the rest is kept until relays hold copies (relay health checks them).":"Over the limit: the least recently read go first.",remove:"Remove",removeHeld:"Remove those relays hold",removeAll:"Remove all, also the only copies",cancel:"Cancel",freed:(o,t)=>`Removed ${o} events (${t}).`,size:et};var Q=y`
  :host {
    display: block;
    font-size: var(--np-text-md);
    color: var(--np-color-on-surface);
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--np-space-2);
    padding-inline: 0;
  }
  .label {
    flex: 1;
  }
  .amount,
  .note {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }
  .summary {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-2);
    margin-bottom: var(--np-space-3);
  }
  .confirm,
  .full {
    flex-basis: 100%;
  }
  .limit {
    display: flex;
    align-items: center;
    gap: var(--np-space-1);
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }
  .limit input {
    width: 5rem;
  }
`;var f=function(o,t,e,s){var n=arguments.length,i=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,s);else for(var l=o.length-1;l>=0;l--)(a=o[l])&&(i=(n<3?a(i):n>3?a(t,e,i):a(t,e))||i);return n>3&&i&&Object.defineProperty(t,e,i),i},X=1024*1024,d=class extends v{constructor(){super(...arguments),this.messages={},this._usage=k(),this._outbox={count:0,bytes:0},this._kept=[],this._result=""}static{this.styles=[..._,Q]}get _m(){return{...W,...this.messages}}get _store(){return this.cache?.store??this.store}connectedCallback(){super.connectedCallback(),this._load(),this._unfollow=O(()=>{this._load()})}disconnectedCallback(){super.disconnectedCallback(),this._unfollow?.()}async _load(){let t={count:0,bytes:0},[e,s,n,i,a]=await Promise.all([R(),this._store?.backend.usage().catch(()=>k())??Promise.resolve(k()),this.cache?.budget().catch(()=>{}),(this.outbox??z()).list().catch(()=>[]),Promise.all(L().map(async l=>({data:l,usage:await l.usage().catch(()=>t)})))]);this._kept=a,this._estimate=e,this._usage=s,this._budget=n,this._outbox={count:i.length,bytes:i.reduce((l,S)=>l+D(S),0)}}async _persist(){await A(),this._estimate=await R()}async _free(t,e=!1){let s=this._store;if(!s)return;let n=await s.backend.leastRecentlyUsed(t),i=await T(s,e?n:H(n));t==="own"&&this.cache?.forgetCoverage(),this._confirming=void 0,this._result=this._m.freed(i.count,this._m.size(i.bytes)),await this._load()}async _setLimit(t,e){if(!this.cache||!Number.isFinite(e)||e<0)return;let s={...await this.cache.budget(),[t]:Math.round(e*X)},n=await this.cache.setBudget(s);this._result=n.count?this._m.freed(n.count,this._m.size(n.bytes)):"",await this._load()}_renderSummary(){let t=this._m,e=this._estimate,s=e?.usage!==void 0&&e.quota!==void 0?t.used(t.size(e.usage),t.size(e.quota)):t.unknownUsage;return r`<div class="summary" part="content">
      <span>${s}</span>
      ${e?.persisted?r`<span class="note" part="hint">${t.persisted}</span>`:r`<p class="np-message np-info" part="hint">${t.evictionNote}</p>
              <div class="np-toolbar" part="actions">
                <button class="np-button np-small" part="button" @click=${()=>this._persist()}>
                  ${t.persist}
                </button>
              </div>`}
    </div>`}_renderConfirm(t,e){let s=this._m,n=t==="own"||t==="referenced";return r`<div class="confirm np-message np-warning" part="content">
      <span>${s.confirmFree(t,e.count,s.size(e.bytes))}</span>
      <div class="np-toolbar" part="actions">
        <button
          class="np-button np-filled np-small ${n?"":"np-danger"}"
          part="button primary"
          @click=${()=>this._free(t)}
        >
          ${n?s.removeHeld:s.remove}
        </button>
        ${n?r`<button
                class="np-button np-danger np-small"
                part="button"
                @click=${()=>this._free(t,!0)}
              >
                ${s.removeAll}
              </button>`:p}
        <button
          class="np-button np-text np-small"
          part="button"
          @click=${()=>{this._confirming=void 0}}
        >
          ${s.cancel}
        </button>
      </div>
    </div>`}_renderLimit(t){let e=this._m,s=this._budget?.[t];return s===void 0?p:this.cache?r`<label class="limit" part="label"
      >${e.limitLabel}
      <input
        class="np-input"
        part="input"
        type="number"
        min="0"
        step="1"
        .value=${String(Math.round(s/X))}
        @change=${n=>this._setLimit(t,Number(n.target.value))}
      />
      MB</label
    >`:r`<span class="amount" part="hint">${e.limit(e.size(s))}</span>`}_renderCategory(t){let e=this._m,s=this._usage[t],n=this._budget?.[t],i=n!==void 0&&s.bytes>n;return r`<li class="np-list-item" part="card">
      <span class="label" part="label">${e.categories[t]}</span>
      <span class="amount" part="hint">${e.amount(s.count,e.size(s.bytes))}</span>
      ${this._renderLimit(t)}
      <button
        class="np-button np-text np-small"
        part="button"
        ?disabled=${s.count===0}
        @click=${()=>{this._confirming=t,this._result=""}}
      >
        ${e.free}
      </button>
      ${i?r`<span class="note full" part="hint">${e.overLimit(t)}</span>`:p}
      ${this._confirming===t?this._renderConfirm(t,s):p}
    </li>`}render(){let t=this._m;return r`<div part="container">
      <h3 class="np-title" part="title">${t.heading}</h3>
      ${this._renderSummary()}
      <ul>
        ${this._store?M.map(e=>this._renderCategory(e)):p}
        <li class="np-list-item" part="card">
          <span class="label" part="label">${t.outbox}</span>
          <span class="amount" part="hint"
            >${t.amount(this._outbox.count,t.size(this._outbox.bytes))}</span
          >
          <span class="np-badge" part="badge">${t.alwaysKept}</span>
        </li>
        ${this._kept.map(({data:e,usage:s})=>r`<li class="np-list-item" part="card">
            <span class="label" part="label">${t.kept[e.id]??e.label}</span>
            <span class="amount" part="hint">${t.amount(s.count,t.size(s.bytes))}</span>
            <span class="np-badge" part="badge">${t.alwaysKept}</span>
          </li>`)}
      </ul>
      ${this._result?r`<p class="np-message np-success" part="hint">${this._result}</p>`:p}
    </div>`}};f([c({attribute:!1})],d.prototype,"cache",void 0);f([c({attribute:!1})],d.prototype,"store",void 0);f([c({attribute:!1})],d.prototype,"outbox",void 0);f([c({type:Object,attribute:!1})],d.prototype,"messages",void 0);f([u()],d.prototype,"_estimate",void 0);f([u()],d.prototype,"_usage",void 0);f([u()],d.prototype,"_budget",void 0);f([u()],d.prototype,"_outbox",void 0);f([u()],d.prototype,"_kept",void 0);f([u()],d.prototype,"_confirming",void 0);f([u()],d.prototype,"_result",void 0);d=f([g("nostr-post-storage")],d);var Z=function(o,t,e,s){var n=arguments.length,i=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,s);else for(var l=o.length-1;l>=0;l--)(a=o[l])&&(i=(n<3?a(i):n>3?a(t,e,i):a(t,e))||i);return n>3&&i&&Object.defineProperty(t,e,i),i},x=class extends v{constructor(){super(...arguments),this.noEdit=!1}static{this.styles=[..._,y`
      .sections {
        display: grid;
        gap: var(--np-space-6);
      }
    `]}connectedCallback(){super.connectedCallback(),this._stop=F(()=>this.requestUpdate())}disconnectedCallback(){this._stop?.(),super.disconnectedCallback()}render(){let{cache:t,sync:e}=j();return r`<div class="sections" part="container">
      <nostr-post-outbox exportparts=${w} ?no-edit=${this.noEdit}></nostr-post-outbox>
      ${e?r`<nostr-post-sync exportparts=${w} .sync=${e}></nostr-post-sync>`:p}
      <nostr-post-storage exportparts=${w} .cache=${t}></nostr-post-storage>
      ${t?r`<nostr-post-relay-health
              exportparts=${w}
              show-status
              .store=${t.store}
            ></nostr-post-relay-health>`:p}
    </div>`}};Z([c({type:Boolean,attribute:"no-edit"})],x.prototype,"noEdit",void 0);x=Z([g("nostr-post-local")],x);export{tt as DEFAULT_LOCAL_MESSAGES,x as NostrPostLocal};
//# sourceMappingURL=local-OWI5ZFI7.js.map
