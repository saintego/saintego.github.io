(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{b as y,c as r,g as i,m as g,n as f,o as v,p as u,q as d}from"./chunk-AS4TUA32.js";var b={heading:"Sync between your devices",off:"Drafts and settings stay on this device. Turn sync on to have them on every device you sign in on (photos stay where they were added).",turnOn:"Turn sync on",signedOut:"Sync starts once you sign in.",connecting:"Connecting\u2026",slow:"Still connecting. Your signer may be waiting for you: check its window or app (e.g. Amber), then wait, or turn sync off and on again.",steps:{publicKey:"Waiting for your signer to say who you are.",signerInfo:"Asking your signer what it supports.",signerKey:"Waiting for your signer\u2019s key for this app. It may ask you to approve.",signature:"Waiting for your signer to sign. Approve it in your signer.",encryption:"Waiting for your signer to encrypt or decrypt. Approve it in your signer.",passkey:"Waiting for your passkey.",lookingUpVault:"Looking for your synced data on the relays.",creatingVault:"Setting up sync for this app.",publishingVault:"Saving the sync setup to the relays.",openingDatabase:"Opening the synced data on this device."},otherTab:"Sync is on in another tab of this app. It continues here when you close that tab.",ready:o=>o?"Synced. Only you can read it.":"Synced. As private as your Nostr direct messages: apps you let decrypt can read it.",turnOff:"Turn sync off on this device",partsHeading:"What syncs",secretsHeading:"Keys and passwords",secretsWarning:o=>o?"They sync encrypted: only you can read them. Keep one on this device if you never want it elsewhere.":"They sync encrypted, readable with your Nostr sign-in: an app or device that has your signer could read them. Keep one on this device if that\u2019s too much.",thisDevice:"This device",allDevices:"All devices",actions:{confirmWeak:"First time on this device: your data opens through your Nostr signer. If you made it strict on another device, use your passkey or recovery phrase instead.",signerUnlock:"Your signer opens your synced data.",passkey:"Use your passkey to open your synced data.",recoveryPhrase:"Enter your recovery phrase to open your synced data on this device.",setupStrong:"Set up a passkey or recovery phrase to continue."},unlock:"Unlock",phraseLabel:"Recovery phrase (12 words)",reasons:{replaced:"Your synced data's key on the relays was replaced by something this device doesn't trust.",ambiguous:"Your synced data's key on the relays changed, and this device can't verify the change.",missing:"Your synced data's key wasn't found, or not every relay answered."},useAnotherDevice:"Open the app on a device that is still signed in: it restores the key. Then sign in here again.",choices:{republishCopy:"Restore this device's copy",followRelay:"Use the version on the relays",restorePhrase:"Use recovery phrase",startNew:"Start over (empty)"},retry:"Try again"};var m=y`
  :host {
    display: block;
    font-size: var(--np-text-md);
    color: var(--np-color-on-surface);
  }
  .body {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-2);
  }
  .note {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }
  .parts {
    border: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--np-space-1);
  }
  .parts label {
    flex-direction: row;
    align-items: center;
    gap: var(--np-space-2);
  }
  .secret {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--np-space-2);
  }
  label {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-1);
  }
`;var l=function(o,e,t,s){var n=arguments.length,a=n<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(o,e,t,s);else for(var h=o.length-1;h>=0;h--)(p=o[h])&&(a=(n<3?p(a):n>3?p(e,t,a):p(e,t))||a);return n>3&&a&&Object.defineProperty(e,t,a),a},c=class extends f{constructor(){super(...arguments),this.messages={},this._state={state:"off"},this._phrase="",this._secrets=[]}static{this.styles=[...g,m]}get _m(){return{...b,...this.messages}}connectedCallback(){super.connectedCallback(),this._listen()}disconnectedCallback(){this._unsubscribe?.(),super.disconnectedCallback()}updated(e){e.has("sync")&&this._listen()}_listen(){this._unsubscribe?.(),this.sync&&(this._state=this.sync.state(),this._unsubscribe=this.sync.subscribe(e=>{this._state=e,this._loadSecrets()}),this._loadSecrets())}_button(e,t,s=!1){return r`<button
      type="button"
      class="np-button np-small ${s?"np-filled":""}"
      part=${s?"button primary":"button"}
      ?disabled=${!this.sync}
      @click=${t}
    >
      ${e}
    </button>`}_phraseInput(){return r`<label part="label"
      >${this._m.phraseLabel}
      <input
        class="np-input"
        part="input"
        autocomplete="off"
        .value=${this._phrase}
        @input=${e=>{this._phrase=e.target.value}}
    /></label>`}_renderParts(){let e=this.sync?.parts()??[];return e.length<2&&e.every(t=>t.on)?i:r`<fieldset class="parts" part="content">
      <legend class="note" part="hint">${this._m.partsHeading}</legend>
      ${e.map(t=>r`<label class="np-checkbox" part="label"
          ><input
            type="checkbox"
            .checked=${t.on}
            @change=${async s=>{await this.sync?.setPart(t.name,s.target.checked),await this._loadSecrets(),this.requestUpdate()}}
          />${t.label}</label
        >`)}
    </fieldset>`}async _loadSecrets(){this._secrets=this.sync?await this.sync.secrets().catch(()=>[]):[]}_renderSecrets(e){if(this._secrets.length===0)return i;let t=this._m,s=(n,a,p,h)=>r`<button
        type="button"
        class="np-segment"
        part="button"
        aria-pressed=${h}
        @click=${async()=>{await this.sync?.setSynced(n,a),await this._loadSecrets()}}
      >
        ${p}
      </button>`;return r`<fieldset class="parts" part="content">
      <legend class="note" part="hint">${t.secretsHeading}</legend>
      <span class="np-message np-warning" part="hint">${t.secretsWarning(e)}</span>
      ${this._secrets.map(n=>r`<div class="secret">
          <span>${n.label}</span>
          <div class="np-segmented" role="group" aria-label=${n.label}>
            ${s(n.name,!1,t.thisDevice,!n.synced)}
            ${s(n.name,!0,t.allDevices,n.synced)}
          </div>
        </div>`)}
    </fieldset>`}_choose(e){this.sync?.resolveVaultChange(e,e==="restorePhrase"?this._phrase:void 0)}_renderConnecting(e){let t=this._m,s=e.step&&!e.otherTab?r`<span part="hint">${t.steps[e.step]}</span>`:i;return e.slow?r`<span class="note" part="hint">${t.slow}</span>${s}
      <div class="np-toolbar" part="actions">
        ${this._button(t.turnOff,()=>this.sync?.turnOff())}
      </div>`:r`<span class="note" part="hint">${e.otherTab?t.otherTab:t.connecting}</span>${s}`}_renderState(){let e=this._m,t=this._state,s=this.sync;if(t.state==="off")return r`<span>${e.off}</span>
        <div class="np-toolbar" part="actions">${this._button(e.turnOn,()=>s?.turnOn(),!0)}</div>`;if(t.state==="connecting")return this._renderConnecting(t);if(t.state==="signedOut")return r`<span class="note" part="hint">${e.signedOut}</span>`;if(t.state==="ready")return r`<span>${e.ready(t.status?.level==="strong")}</span>
        ${this._renderParts()} ${this._renderSecrets(t.status?.level==="strong")}
        <div class="np-toolbar" part="actions">${this._button(e.turnOff,()=>s?.turnOff())}</div>`;if(t.state==="needsUserAction"){let n=t.action==="recoveryPhrase";return r`<span>${e.actions[t.action]}</span>
        ${n?this._phraseInput():i}
        <div class="np-toolbar" part="actions">
          ${this._button(e.unlock,()=>s?.unlock(n?this._phrase:void 0),!0)}
        </div>`}return t.state==="vaultChanged"?r`<span class="np-message np-warning" part="hint">${e.reasons[t.reason]}</span>
        ${t.advice==="useAnotherDevice"?r`<span>${e.useAnotherDevice}</span>`:i}
        ${t.options.includes("restorePhrase")?this._phraseInput():i}
        <div class="np-toolbar" part="actions">
          ${t.options.map(n=>this._button(e.choices[n],()=>this._choose(n)))}
        </div>`:r`<span class="np-message np-error" part="error">${t.message}</span>
      <div class="np-toolbar" part="actions">${this._button(e.retry,()=>s?.turnOn())}</div>`}render(){return r`<div class="body" part="container">
      <h3 class="np-title" part="title">${this._m.heading}</h3>
      ${this._renderState()}
    </div>`}};l([u({attribute:!1})],c.prototype,"sync",void 0);l([u({type:Object,attribute:!1})],c.prototype,"messages",void 0);l([d()],c.prototype,"_state",void 0);l([d()],c.prototype,"_phrase",void 0);l([d()],c.prototype,"_secrets",void 0);c=l([v("nostr-post-sync")],c);export{b as a,c as b};
//# sourceMappingURL=chunk-W2YH76SF.js.map
