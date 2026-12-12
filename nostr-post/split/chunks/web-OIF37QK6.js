import"./chunk-2NOEU4N4.js";import{c as I,d as k,e as G,h as Z,k as b,l as A,m as D,n as U,o as q,s as B,t as j,u as C,v as F,w as H,x as R,y as Q}from"./chunk-5X2HRCOU.js";import"./chunk-ACSSHPWU.js";import"./chunk-KI32AWVW.js";import"./chunk-LJX647Q5.js";import"./chunk-VIQ7L2FZ.js";import"./chunk-JE5SCA6J.js";import{a as O}from"./chunk-P3T2ZQMY.js";import"./chunk-DETAKSF4.js";import{L as y,N as v,a as M,b as a,f as l,h as _,i as p,j as d}from"./chunk-YBRLNX5A.js";import"./chunk-V7ZTH4LS.js";import"./chunk-KVMUXFPB.js";var P={title:"Lightning",description:"Instant Bitcoin payment",setAmount:"Pay or zap a set amount",loading:"Loading\u2026",retry:"Try again",sats:r=>`${r.toLocaleString()} sats`,customAmount:"Other amount",message:"Message (optional)",asZap:"Send as a zap",zapPublic:"Zaps are public: anyone can see who zapped whom, how much and the message.",zapPrivateContext:"This is a private conversation, but a zap is not: its receipt on relays shows who paid whom.",zapNeedsSigner:"Sign in with Nostr to send a zap, or pay without one.",zapButton:r=>`\u26A1 Zap ${r.toLocaleString()} sats`,invoiceButton:r=>`\u26A1 Pay ${r.toLocaleString()} sats`,requesting:"Getting the invoice\u2026",payWithWallet:"Pay with browser wallet",paying:"Paying\u2026",waiting:"Waiting for the payment\u2026",zapReceived:"Zap received. Thank you!",paid:"Paid. Thank you!",newPayment:"Back",amountRange:(r,e)=>`Amount must be ${r.toLocaleString()}\u2013${e.toLocaleString()} sats`,placeholder:"name@wallet.com or npub1\u2026",add:"Add",remove:"Remove",invalidTarget:"Not a Lightning address, LNURL or npub"};var W=r=>{let e=r.replace(/^(lightning|nostr):/i,"");return e.includes("@")||e.length<=24?e:`${e.slice(0,12)}\u2026${e.slice(-6)}`},L=(r,e,t,n)=>{let s=r.includes(e)?"":String(e);return a`<div class="amounts" role="group">
    ${r.map(i=>a`<button
        type="button"
        class="np-chip ${i===e?"np-selected":""}"
        part="button"
        aria-pressed=${i===e}
        @click=${()=>n(i)}
      >
        ${t.sats(i)}
      </button>`)}
    <input
      class="np-input"
      part="input"
      type="number"
      min="1"
      step="1"
      inputmode="numeric"
      placeholder=${t.customAmount}
      aria-label=${t.customAmount}
      .value=${s}
      @input=${i=>{let o=Math.floor(Number(i.target.value));o>0&&n(o)}}
    />
  </div>`},Y=(r,e,t,n)=>{let s=a`<button type="button" class="np-button np-small" part="button" @click=${n.onNew}>
    ${t.newPayment}
  </button>`;if(e==="paid"||e==="zapped")return a`<p class="np-message np-success" role="status">
        ${e==="zapped"?t.zapReceived:t.paid}
      </p>
      <div>${s}</div>`;let i=r.zapRequest!==void 0||r.verify!==void 0;return a`<np-qr .text=${`lightning:${r.pr}`}></np-qr>
    <div class="ln-actions">
      ${n.onWallet?a`<button
              type="button"
              class="np-button np-filled"
              part="button primary"
              ?disabled=${e==="paying"}
              @click=${n.onWallet}
            >
              ${e==="paying"?t.paying:t.payWithWallet}
            </button>`:l}
      ${s}
    </div>
    ${i?a`<p class="np-hint" role="status">${t.waiting}</p>`:l}`},V=r=>{let{signerCanZap:e,serviceZaps:t,zap:n,privateContext:s,m:i,onChange:o}=r,u=e?a`<label class="zap-choice">
        <input
          type="checkbox"
          class="np-checkbox"
          .checked=${n}
          @change=${z=>o(z.target.checked)}
        />
        ${i.asZap}
      </label>`:t?a`<p class="np-hint">${i.zapNeedsSigner}</p>`:l,N=n?a`<p class="np-hint">${s?i.zapPrivateContext:i.zapPublic}</p>`:l;return a`${u}${N}`},T=(r,e,t)=>a`<div class="np-card-header">
    <span class="np-card-icon" aria-hidden="true">${r}</span>
    <div>
      <p class="np-card-title">${e}</p>
      ${t?a`<p class="np-card-subtitle">${t}</p>`:l}
    </div>
  </div>`;var $=M`
  :host {
    display: block;
  }

  .ln {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-3);
    min-width: 0;
  }

  .wide {
    width: 100%;
    justify-content: center;
  }

  .amounts {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-2);
    align-items: center;
  }

  .amounts input {
    width: 10rem;
  }

  .ln textarea {
    width: 100%;
    box-sizing: border-box;
  }

  .ln-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-2);
    align-items: center;
  }

  .zap-choice {
    display: flex;
    gap: var(--np-space-2);
    align-items: center;
  }

  /* Cards of one shape in a grid; with grid-items they join the parent's grid */
  .lns {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
    gap: var(--np-space-4);
    align-items: start;
  }

  :host([grid-items]) {
    display: contents;
  }

  :host([grid-items]) .lns {
    display: contents;
  }

  .ln-rows {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-3);
  }

  .ln-row {
    display: flex;
    gap: var(--np-space-2);
    align-items: center;
  }

  .ln-row input {
    flex: 1;
    min-width: 0;
  }
`;var m=function(r,e,t,n){var s=arguments.length,i=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(r,e,t,n);else for(var u=r.length-1;u>=0;u--)(o=r[u])&&(i=(s<3?o(i):s>3?o(e,t,i):o(e,t))||i);return s>3&&i&&Object.defineProperty(e,t,i),i},J=3e3,K=600*1e3,c=class extends v{constructor(){super(...arguments),this.target="",this.amounts=A,this.privateContext=!1,this.messages={},this._comment="",this._zap=!0,this._status="idle",this._amountOpen=!1}static{this.styles=[...y,$]}get _m(){return{...P,...this.messages}}get _deps(){return this.deps??B()}willUpdate(e){let t=`${this.target}|${this.recipient??""}`;(e.has("target")||e.has("recipient"))&&t!==this._loaded&&(this._loaded=t,this._load())}disconnectedCallback(){super.disconnectedCallback(),this._stopWatching()}async _load(){this._reset(),this._payee=void 0,this.target.trim()&&(this._payee=await j(this.target,this.recipient,this._deps))}_reset(){this._stopWatching(),this._payment=void 0,this._status="idle",this._error=void 0}get _canZap(){return this._payee?.success===!0&&C(this._payee.data)&&this._deps.signEvent!==void 0}async _request(e){let t=this._amount??this.amounts[0]??A[0]??21;this._status="requesting",this._error=void 0;let n=await F(e,{amountSats:t,comment:this._comment,zap:this._zap&&this._canZap,address:this.address},this._deps);if(!n.success){this._status="idle",this._error=n.error.message;return}this._payment=n.data,this._status="invoice",this._watch(e,n.data),R()&&this._payWithWallet()}async _payWithWallet(){if(!this._payment)return;this._status="paying";let e=await Q(this._payment.pr);this._status==="paying"&&(e.success?this._status=this._payment.zapRequest?"invoice":"paid":(this._status="invoice",this._error=e.error.message))}_watch(e,t){if(this._stopWatching(),!t.zapRequest&&!t.verify)return;let n=Date.now()+K;this._timer=setInterval(async()=>{if(Date.now()>n)return this._stopWatching();(t.zapRequest?await H(e,t,this._deps)!==void 0:await Z(t.verify??"",this._deps.fetchJson))&&this._payment===t&&(this._status=t.zapRequest?"zapped":"paid",this._stopWatching())},J)}_stopWatching(){clearInterval(this._timer),this._timer=void 0}_form(e){let t=this._m,n=this._zap&&this._canZap,s=this._amount??this.amounts[0]??0,{minSendable:i,maxSendable:o,commentAllowed:u}=e.params,N=s*1e3>=i&&s*1e3<=o,z=this._status==="requesting";return a`
      ${L(this.amounts,s,t,S=>{this._amount=S})}
      ${n||u>0?a`<textarea
              class="np-input"
              part="input"
              rows="2"
              maxlength=${n?280:u}
              placeholder=${t.message}
              aria-label=${t.message}
              .value=${this._comment}
              @input=${S=>{this._comment=S.target.value}}
            ></textarea>`:l}
      ${V({signerCanZap:this._canZap,serviceZaps:C(e),zap:n,privateContext:this.privateContext,m:t,onChange:S=>{this._zap=S}})}
      ${N?l:a`<p class="np-message np-error">
              ${t.amountRange(Math.ceil(i/1e3),Math.floor(o/1e3))}
            </p>`}
      <div class="ln-actions">
        <button
          type="button"
          class="np-button np-filled"
          part="button primary"
          ?disabled=${z||!N}
          @click=${()=>this._request(e)}
        >
          ${z?t.requesting:n?t.zapButton(s):t.invoiceButton(s)}
        </button>
      </div>
    `}_staticQr(e){let t=this._payee?.success?this._payee.data:void 0,n=I(e),s=t?.url??(n?k(n):void 0);if(!s)return a`<p class="np-hint">${this._m.loading}</p>`;let i=t?.address??(n?.type==="address"?n.address:void 0);return a`<np-qr .text=${G(s)} .caption=${i??W(e)}></np-qr>`}_amountPart(){let e=this._m,t=this._payee;return t&&!t.success?a`<p class="np-message np-error">${t.error.message}</p>
        <div>
          <button type="button" class="np-button np-small" part="button" @click=${()=>this._load()}>
            ${e.retry}
          </button>
        </div>`:this._amountOpen?t?this._form(t.data):l:a`<button
        type="button"
        class="np-button np-tonal wide"
        part="button"
        ?disabled=${!t}
        @click=${()=>{this._amountOpen=!0}}
      >
        ${e.setAmount}
      </button>`}render(){let e=this._m,t=this.target.trim();if(!t)return l;let n=this._payment?Y(this._payment,this._status,e,{onWallet:R()?()=>this._payWithWallet():void 0,onNew:()=>this._reset()}):a`${this._staticQr(t)}${this._amountPart()}`;return a`<div class="ln np-card np-outlined" part="card">
      ${T("\u26A1",e.title,e.description)}
      ${n}
      ${this._error?a`<p class="np-message np-error">${this._error}</p>`:l}
    </div>`}};m([p()],c.prototype,"target",void 0);m([p()],c.prototype,"recipient",void 0);m([p()],c.prototype,"address",void 0);m([p({attribute:!1})],c.prototype,"amounts",void 0);m([p({type:Boolean,attribute:"private-context"})],c.prototype,"privateContext",void 0);m([p({attribute:!1})],c.prototype,"messages",void 0);m([p({attribute:!1})],c.prototype,"deps",void 0);m([d()],c.prototype,"_payee",void 0);m([d()],c.prototype,"_amount",void 0);m([d()],c.prototype,"_comment",void 0);m([d()],c.prototype,"_zap",void 0);m([d()],c.prototype,"_status",void 0);m([d()],c.prototype,"_payment",void 0);m([d()],c.prototype,"_error",void 0);m([d()],c.prototype,"_amountOpen",void 0);c=m([_("np-lightning")],c);var E={...P,methods:{},qrAmount:"Set an amount",anyAmount:"Any amount",placeholder:"name@wallet.com, npub1\u2026 or a Bitcoin address",detected:(r,e)=>`${r} ${e}`,invalidPayment:"Not a Lightning address, npub or Bitcoin address"};var w=function(r,e,t,n){var s=arguments.length,i=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(r,e,t,n);else for(var u=r.length-1;u>=0;u--)(o=r[u])&&(i=(s<3?o(i):s>3?o(e,t,i):o(e,t))||i);return s>3&&i&&Object.defineProperty(e,t,i),i},f=class extends v{constructor(){super(...arguments),this.value="",this.amounts=A,this.messages={},this._amountOpen=!1}static{this.styles=[...y,$]}get _m(){return{...E,...this.messages}}_amountPart(e){let t=this._m;return e?this._amountOpen?a`${L(this.amounts,this._amount??0,t,n=>{this._amount=n})}
      <div>
        <button
          type="button"
          class="np-button np-small"
          part="button"
          @click=${()=>{this._amountOpen=!1,this._amount=void 0}}
        >
          ${t.anyAmount}
        </button>
      </div>`:a`<button
        type="button"
        class="np-button np-tonal wide"
        part="button"
        @click=${()=>{this._amountOpen=!0,this._amount=this.amounts[0]}}
      >
        ${t.qrAmount}
      </button>`:l}render(){let e=b(this.value);if(!e?.method.qr)return l;let{method:t,value:n}=e,s=this._m.methods[t.id]??{},i=t.qr?.(n,this._amount),o=t.qr?.(n,1)!==t.qr?.(n);return a`<div class="ln np-card np-outlined" part="card">
      ${T(t.icon,s.name??t.name,s.description??t.description)}
      ${i?a`<np-qr .text=${i} .caption=${t.display?.(n)??n}></np-qr>`:l}
      ${this._amountPart(o)}
    </div>`}};w([p()],f.prototype,"value",void 0);w([p({attribute:!1})],f.prototype,"amounts",void 0);w([p({attribute:!1})],f.prototype,"messages",void 0);w([d()],f.prototype,"_amount",void 0);w([d()],f.prototype,"_amountOpen",void 0);f=w([_("np-payment-qr")],f);var h=function(r,e,t,n){var s=arguments.length,i=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(r,e,t,n);else for(var u=r.length-1;u>=0;u--)(o=r[u])&&(i=(s<3?o(i):s>3?o(e,t,i):o(e,t))||i);return s>3&&i&&Object.defineProperty(e,t,i),i},g=class extends v{constructor(){super(...arguments),this.privateContext=!1,this.gridItems=!1,this.messages={}}static{this.styles=[...y,$]}render(){let e=U(this.value);if(e.length===0)return l;let t=D(this.field);return a`<div class="lns">
      ${e.map(n=>{let s=b(n);return s?s.method.dynamic?a`<np-lightning
            .target=${s.value}
            .recipient=${this.recipient??this.author}
            .address=${this.address}
            .amounts=${t}
            .privateContext=${this.privateContext}
            .messages=${this.messages}
            exportparts="card, button, input"
          ></np-lightning>`:a`<np-payment-qr
          .value=${s.value}
          .amounts=${t}
          .messages=${this.messages}
          exportparts="card, button, input"
        ></np-payment-qr>`:l})}
    </div>`}};h([p({attribute:!1})],g.prototype,"value",void 0);h([p({attribute:!1})],g.prototype,"field",void 0);h([p({attribute:!1})],g.prototype,"author",void 0);h([p({attribute:!1})],g.prototype,"recipient",void 0);h([p({attribute:!1})],g.prototype,"address",void 0);h([p({type:Boolean,attribute:"private-context"})],g.prototype,"privateContext",void 0);h([p({type:Boolean,reflect:!0,attribute:"grid-items"})],g.prototype,"gridItems",void 0);h([p({attribute:!1})],g.prototype,"messages",void 0);g=h([_("np-payment-view")],g);var x=class extends v{constructor(){super(...arguments),this.messages={},this._blank=0}static{this.styles=[...y,$]}get _m(){return{...E,...this.messages}}get _multiple(){return this.field?.metadata?.multiple===!0}get _rows(){let t=[...(Array.isArray(this.value)?this.value:[this.value]).filter(n=>typeof n=="string"),...Array(this._blank).fill("")];return t.length>0?t:[""]}_emit(e){this._blank=e.filter(s=>!s.trim()).length;let t=e.map(s=>s.trim()).filter(Boolean).map(s=>b(s)?.value??s),n=t.length===0?void 0:this._multiple?t:t[0];this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:n},bubbles:!0,composed:!0}))}_status(e){let t=this._m;if(!e.trim())return l;let n=b(e);if(!n)return a`<span class="np-field-error" part="error">${t.invalidPayment}</span>`;let s=t.methods[n.method.id]?.name??n.method.name;return a`<span class="np-hint">${t.detected(n.method.icon,s)} ✓</span>`}render(){let e=this._m,t=this._rows;return a`<div class="ln-rows">
      ${t.map((n,s)=>{let i=n.trim()!==""&&!b(n);return a`<div>
          <div class="ln-row">
            <input
              class="np-input ${i?"np-invalid":""}"
              part="input"
              .value=${n}
              placeholder=${e.placeholder}
              aria-invalid=${i?"true":"false"}
              @change=${o=>{let u=[...t];u[s]=o.target.value,this._emit(u)}}
            />
            ${t.length>1?a`<button
                    type="button"
                    class="np-button np-small"
                    part="button"
                    @click=${()=>this._emit(t.filter((o,u)=>u!==s))}
                  >
                    ${e.remove}
                  </button>`:l}
          </div>
          ${this._status(n)}
        </div>`})}
      ${this._multiple&&t.every(n=>n.trim())?a`<div>
              <button
                type="button"
                class="np-button np-small"
                part="button"
                @click=${()=>{this._blank+=1}}
              >
                ${e.add}
              </button>
            </div>`:l}
    </div>`}};h([p({attribute:!1})],x.prototype,"value",void 0);h([p({attribute:!1})],x.prototype,"field",void 0);h([p({attribute:!1})],x.prototype,"messages",void 0);h([d()],x.prototype,"_blank",void 0);x=h([_("np-payment-input")],x);O.register({...q,inputTagName:"np-payment-input",viewTagName:"np-payment-view"});export{P as DEFAULT_LIGHTNING_MESSAGES,E as DEFAULT_PAYMENT_MESSAGES,c as NpLightning,x as NpPaymentInput,f as NpPaymentQr,g as NpPaymentView,q as paymentPlugin,W as targetLabel};
//# sourceMappingURL=web-OIF37QK6.js.map
