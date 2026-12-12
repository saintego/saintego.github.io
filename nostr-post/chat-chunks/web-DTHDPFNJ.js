(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import"./chunk-ICYA3CSD.js";import"./chunk-VVXCRJIO.js";import"./chunk-R5BGWEVQ.js";import"./chunk-KI3FDJC5.js";import"./chunk-DXRK5S27.js";import{b as et,c as o,g as u,m as _,n as v,o as $,p as c,q as h}from"./chunk-AS4TUA32.js";import{e as X,f as D,g as R}from"./chunk-5TDOFC73.js";import{Aa as Y,m as H,q as J,t as Q,ta as V,wa as K}from"./chunk-ZHUS66SM.js";import{a as tt}from"./chunk-PIYJS5AJ.js";import"./chunk-AWPY6VAO.js";var wt="qpzry9x8gf2tvdw0s3jn54khce6mua7l";var At=e=>{let t=[996825010,642813549,513874426,1027748829,705979059],n=1;for(let s of e){let r=n>>>25;n=(n&33554431)<<5^s,t.forEach((i,a)=>{r>>>a&1&&(n^=i)})}return n>>>0},Pt=e=>{let t=e.toLowerCase();if(t!==e&&e.toUpperCase()!==e)return!1;let n=t.lastIndexOf("1"),s=t.slice(0,n);if(s!=="bc"&&s!=="tb")return!1;let r=[...t.slice(n+1)].map(m=>wt.indexOf(m));if(r.length<8||r.some(m=>m<0))return!1;let i=[...[...s].map(m=>m.charCodeAt(0)>>5),0,...[...s].map(m=>m.charCodeAt(0)&31)],a=At([...i,...r]);return r[0]===0?a===1:a===734539939},St=/^[13mn2][1-9A-HJ-NP-Za-km-z]{25,34}$/,Z=e=>{let t=e.trim().replace(/^bitcoin:/i,"").split("?")[0];if(t)return/^(bc|tb)1/i.test(t)?Pt(t)?t:void 0:St.test(t)?t:void 0},Et=e=>(e/1e8).toFixed(8).replace(/0+$/,"").replace(/\.$/,""),Nt=(e,t)=>t&&t>0?`bitcoin:${e}?amount=${Et(t)}`:`bitcoin:${e}`,nt={id:"bitcoin",name:"Bitcoin",icon:"\u20BF",description:"On-chain payment",detect:e=>{let t=Z(e);return t?`bitcoin:${t}`:void 0},display:e=>Z(e)??e,qr:(e,t)=>{let n=Z(e);return n?Nt(n,t):void 0}};var x=(e,t)=>({success:!1,error:{code:e,message:t}}),st=/^([a-z0-9\-_.+]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+)$/i,rt=e=>st.test(e.trim()),Lt=e=>{let t=e.trim().match(st);if(!t)return;let[,n="",s=""]=t;return`https://${s.toLowerCase()}/.well-known/lnurlp/${n.toLowerCase()}`},P=e=>{let t=e.trim().replace(/^(lightning|nostr):/i,"").trim();if(rt(t))return{type:"address",address:t.toLowerCase()};let n=D(t);if(n)return{type:"lnurl",url:n};let s=X(t);return s?{type:"pubkey",pubkey:s.pubkey,relays:s.relays}:void 0},it=e=>{let t=e?.lud16?.trim();if(t&&rt(t))return{type:"address",address:t.toLowerCase()};let n=e?.lud06?D(e.lud06):void 0;return n?{type:"lnurl",url:n}:void 0},I=e=>{if(e.type==="address")return Lt(e.address);if(e.type==="lnurl")return e.url},at=e=>`lightning:${R(e)}`,Rt=e=>typeof e=="string"&&/^[0-9a-f]{64}$/.test(e),Tt=e=>{if(!e||typeof e!="object")return x("bad-response","Not an LNURL-pay answer");let t=e;if(t.status==="ERROR")return x("service",typeof t.reason=="string"?t.reason:"The service refused");let{callback:n,minSendable:s,maxSendable:r,metadata:i}=t;if(t.tag!=="payRequest"||typeof n!="string"||!/^https:\/\//i.test(n)||typeof s!="number"||typeof r!="number"||s>r)return x("bad-response","Not an LNURL-pay answer");let a=t.allowsNostr===!0&&Rt(t.nostrPubkey);return{success:!0,data:{callback:n,minSendable:s,maxSendable:r,metadata:typeof i=="string"?i:"[]",commentAllowed:typeof t.commentAllowed=="number"?t.commentAllowed:0,allowsNostr:a,...a?{nostrPubkey:t.nostrPubkey}:{}}}},T=async e=>(await fetch(e,{headers:{Accept:"application/json"}})).json(),W=async(e,t)=>{try{return{success:!0,data:await t(e)}}catch{return x("network","Couldn't reach the Lightning service")}},ot=async(e,t=T)=>{let n=await W(e,t);return n.success?Tt(n.data):n},zt=(e,t)=>Number.isInteger(t)&&t>=e.minSendable&&t<=e.maxSendable,Ct=(e,t,n={})=>{let s=new URL(e.callback);s.searchParams.set("amount",String(t));let r=n.comment?.trim().slice(0,e.commentAllowed);return r&&s.searchParams.set("comment",r),n.zapRequest&&e.allowsNostr&&(s.searchParams.set("nostr",JSON.stringify(n.zapRequest)),n.lnurl&&s.searchParams.set("lnurl",n.lnurl)),s.toString()},pt=async(e,t,n={})=>{if(!zt(e,t))return x("amount",`Amount must be ${Math.ceil(e.minSendable/1e3)}\u2013${Math.floor(e.maxSendable/1e3)} sats`);let s=await W(Ct(e,t,n),n.fetchJson??T);if(!s.success)return s;let r=s.data;return r?.status==="ERROR"?x("service",typeof r.reason=="string"?r.reason:"The service refused"):typeof r?.pr!="string"||!/^ln(bc|tb|bcrt)/i.test(r.pr)?x("bad-response","The service sent no invoice"):{success:!0,data:{pr:r.pr,...typeof r.verify=="string"&&/^https:\/\//i.test(r.verify)?{verify:r.verify}:{}}}},ct=async(e,t=T)=>{let n=await W(e,t);return n.success&&n.data?.settled===!0};var ut={id:"lightning",name:"Lightning",icon:"\u26A1",description:"Instant Bitcoin payment",dynamic:!0,detect:e=>{let t=P(e);if(t)return t.type==="address"?t.address:e.trim().replace(/^(lightning|nostr):/i,"")}};var kt=[ut,nt];var y=e=>{let t=e.trim();if(t)for(let n of kt){let s=n.detect(t);if(s)return{method:n,value:s}}};var S=[21,100,1e3,5e3],dt=e=>{let t=e?.metadata?.amounts,n=Array.isArray(t)?t.filter(s=>typeof s=="number"&&s>0&&Number.isInteger(s)):[];return n.length>0?n:S},B=e=>(Array.isArray(e)?e:[e]).filter(t=>typeof t=="string"&&t.trim()!==""),F={id:"payment",type:"string",validate:(e,t)=>(Array.isArray(e)?e:[e]).find(r=>typeof r!="string"||!y(r))===void 0?{success:!0,data:void 0}:{success:!1,error:{field:t.id,message:"Not a way to pay (a Lightning address, npub or Bitcoin address)",code:"INVALID_VALUE"}},jsonSchema:e=>{let t={type:"string",description:"A Lightning address (name@domain), an npub or a Bitcoin address"};return e.metadata?.multiple===!0?{type:"array",items:t}:t},formatValue:e=>B(e).join(", ")};var lt=e=>({kind:9734,created_at:e.createdAt??Math.floor(Date.now()/1e3),content:e.content??"",tags:[["relays",...e.relays],["amount",String(e.amountMsat)],...e.lnurl?[["lnurl",e.lnurl]]:[],["p",e.recipient],...e.eventId?[["e",e.eventId]]:[],...e.address?[["a",e.address]]:[]]}),It={m:1e8,u:1e5,n:100,p:.1},qt=e=>{let t=e.trim().toLowerCase().replace(/^lightning:/,"").match(/^ln(?:bcrt|bc|tbs|tb)(\d+)([munp]?)1[02-9ac-hj-np-z]+$/);if(!t)return;let[,n="",s=""]=t,r=s?Number(n)*(It[s]??0):Number(n)*1e11;return Number.isInteger(r)?r:void 0},mt=(e,t)=>({kinds:[9735],"#p":[e],since:t}),q=(e,t)=>e.tags.find(n=>n[0]===t)?.[1],ht=(e,t)=>{if(e.kind!==9735||e.pubkey!==t.nostrPubkey||q(e,"p")!==t.recipient)return!1;let n=q(e,"bolt11");if(t.invoice&&n?.toLowerCase()!==t.invoice.toLowerCase())return!1;let s;try{s=JSON.parse(q(e,"description")??"")}catch{return!1}if(s?.kind!==9734||t.zapRequestId&&s.id!==t.zapRequestId)return!1;let r=q(s,"amount"),i=n?qt(n):void 0;return!r||i===void 0||Number(r)===i};var Mt=6,ft=()=>({fetchJson:T,fetchProfile:(e,t)=>V(e,t?{hints:t}:void 0),userRelays:e=>Q(e),signEvent:Y()?e=>K(e):void 0,fetchReceipts:(e,t)=>J(e,t)}),E=(e,t)=>({success:!1,error:{code:e,message:t}}),gt=async(e,t,n)=>{let s=P(e);if(!s)return E("invalid-target","Not a Lightning address, LNURL or npub");let r=t,i=s;if(s.type==="pubkey"&&(r=s.pubkey,i=it(await n.fetchProfile(s.pubkey,s.relays)),!i))return E("no-lightning","This profile has no Lightning address");let a=I(i);if(!a)return E("invalid-target","Not a Lightning address, LNURL or npub");let p=await ot(a,n.fetchJson);if(!p.success)return p;let m=i.type==="address"?i.address:void 0;return{success:!0,data:{target:s,url:a,params:p.data,...r?{pubkey:r}:{},...m?{address:m}:{}}}},M=e=>e.params.allowsNostr&&e.pubkey!==void 0&&e.params.nostrPubkey!==void 0,yt=async(e,t,n)=>{let s=Math.round(t.amountSats*1e3),r=Math.floor(Date.now()/1e3)-5,i,a=[];if(t.zap&&M(e)&&n.signEvent&&e.pubkey){a=(await n.userRelays(e.pubkey).catch(()=>H)).slice(0,Mt);try{i=await n.signEvent(lt({recipient:e.pubkey,amountMsat:s,relays:a,lnurl:R(e.url),content:t.comment?.trim()??"",address:t.address}))}catch{return E("service","The zap was not signed")}}let p=await pt(e.params,s,{comment:i?void 0:t.comment,zapRequest:i,lnurl:i?R(e.url):void 0,fetchJson:n.fetchJson});return p.success?{success:!0,data:{...p.data,amountMsat:s,relays:a,since:r,...i?{zapRequest:i}:{}}}:p},bt=async(e,t,n)=>{if(!t.zapRequest||!e.pubkey||!e.params.nostrPubkey)return;let s=await n.fetchReceipts(mt(e.pubkey,t.since),t.relays).catch(()=>[]),r={recipient:e.pubkey,nostrPubkey:e.params.nostrPubkey,invoice:t.pr,zapRequestId:t.zapRequest.id};return s.find(i=>ht(i,r))},_t=()=>globalThis.webln,j=()=>_t()!==void 0,vt=async e=>{let t=_t();if(!t)return E("service","No wallet in this browser");try{await t.enable();let{preimage:n}=await t.sendPayment(e);return{success:!0,data:n}}catch(n){return E("service",n instanceof Error?n.message:"The wallet did not pay")}};var z={title:"Lightning",description:"Instant Bitcoin payment",setAmount:"Pay or zap a set amount",loading:"Loading\u2026",retry:"Try again",sats:e=>`${e.toLocaleString()} sats`,customAmount:"Other amount",message:"Message (optional)",asZap:"Send as a zap",zapPublic:"Zaps are public: anyone can see who zapped whom, how much and the message.",zapPrivateContext:"This is a private conversation, but a zap is not: its receipt on relays shows who paid whom.",zapNeedsSigner:"Sign in with Nostr to send a zap, or pay without one.",zapButton:e=>`\u26A1 Zap ${e.toLocaleString()} sats`,invoiceButton:e=>`\u26A1 Pay ${e.toLocaleString()} sats`,requesting:"Getting the invoice\u2026",payWithWallet:"Pay with browser wallet",paying:"Paying\u2026",waiting:"Waiting for the payment\u2026",zapReceived:"Zap received. Thank you!",paid:"Paid. Thank you!",newPayment:"Back",amountRange:(e,t)=>`Amount must be ${e.toLocaleString()}\u2013${t.toLocaleString()} sats`,placeholder:"name@wallet.com or npub1\u2026",add:"Add",remove:"Remove",invalidTarget:"Not a Lightning address, LNURL or npub"};var G=e=>{let t=e.replace(/^(lightning|nostr):/i,"");return t.includes("@")||t.length<=24?t:`${t.slice(0,12)}\u2026${t.slice(-6)}`},U=(e,t,n,s)=>{let r=e.includes(t)?"":String(t);return o`<div class="amounts" role="group">
    ${e.map(i=>o`<button
        type="button"
        class="np-chip ${i===t?"np-selected":""}"
        part="button"
        aria-pressed=${i===t}
        @click=${()=>s(i)}
      >
        ${n.sats(i)}
      </button>`)}
    <input
      class="np-input"
      part="input"
      type="number"
      min="1"
      step="1"
      inputmode="numeric"
      placeholder=${n.customAmount}
      aria-label=${n.customAmount}
      .value=${r}
      @input=${i=>{let a=Math.floor(Number(i.target.value));a>0&&s(a)}}
    />
  </div>`},$t=(e,t,n,s)=>{let r=o`<button type="button" class="np-button np-small" part="button" @click=${s.onNew}>
    ${n.newPayment}
  </button>`;if(t==="paid"||t==="zapped")return o`<p class="np-message np-success" role="status">
        ${t==="zapped"?n.zapReceived:n.paid}
      </p>
      <div>${r}</div>`;let i=e.zapRequest!==void 0||e.verify!==void 0;return o`<np-qr .text=${`lightning:${e.pr}`}></np-qr>
    <div class="ln-actions">
      ${s.onWallet?o`<button
              type="button"
              class="np-button np-filled"
              part="button primary"
              ?disabled=${t==="paying"}
              @click=${s.onWallet}
            >
              ${t==="paying"?n.paying:n.payWithWallet}
            </button>`:u}
      ${r}
    </div>
    ${i?o`<p class="np-hint" role="status">${n.waiting}</p>`:u}`},xt=e=>{let{signerCanZap:t,serviceZaps:n,zap:s,privateContext:r,m:i,onChange:a}=e,p=t?o`<label class="zap-choice">
        <input
          type="checkbox"
          class="np-checkbox"
          .checked=${s}
          @change=${k=>a(k.target.checked)}
        />
        ${i.asZap}
      </label>`:n?o`<p class="np-hint">${i.zapNeedsSigner}</p>`:u,m=s?o`<p class="np-hint">${r?i.zapPrivateContext:i.zapPublic}</p>`:u;return o`${p}${m}`},O=(e,t,n)=>o`<div class="np-card-header">
    <span class="np-card-icon" aria-hidden="true">${e}</span>
    <div>
      <p class="np-card-title">${t}</p>
      ${n?o`<p class="np-card-subtitle">${n}</p>`:u}
    </div>
  </div>`;var w=et`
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
`;var l=function(e,t,n,s){var r=arguments.length,i=r<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,n):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(e,t,n,s);else for(var p=e.length-1;p>=0;p--)(a=e[p])&&(i=(r<3?a(i):r>3?a(t,n,i):a(t,n))||i);return r>3&&i&&Object.defineProperty(t,n,i),i},Ut=3e3,Ot=600*1e3,d=class extends v{constructor(){super(...arguments),this.target="",this.amounts=S,this.privateContext=!1,this.messages={},this._comment="",this._zap=!0,this._status="idle",this._amountOpen=!1}static{this.styles=[..._,w]}get _m(){return{...z,...this.messages}}get _deps(){return this.deps??ft()}willUpdate(t){let n=`${this.target}|${this.recipient??""}`;(t.has("target")||t.has("recipient"))&&n!==this._loaded&&(this._loaded=n,this._load())}disconnectedCallback(){super.disconnectedCallback(),this._stopWatching()}async _load(){this._reset(),this._payee=void 0,this.target.trim()&&(this._payee=await gt(this.target,this.recipient,this._deps))}_reset(){this._stopWatching(),this._payment=void 0,this._status="idle",this._error=void 0}get _canZap(){return this._payee?.success===!0&&M(this._payee.data)&&this._deps.signEvent!==void 0}async _request(t){let n=this._amount??this.amounts[0]??S[0]??21;this._status="requesting",this._error=void 0;let s=await yt(t,{amountSats:n,comment:this._comment,zap:this._zap&&this._canZap,address:this.address},this._deps);if(!s.success){this._status="idle",this._error=s.error.message;return}this._payment=s.data,this._status="invoice",this._watch(t,s.data),j()&&this._payWithWallet()}async _payWithWallet(){if(!this._payment)return;this._status="paying";let t=await vt(this._payment.pr);this._status==="paying"&&(t.success?this._status=this._payment.zapRequest?"invoice":"paid":(this._status="invoice",this._error=t.error.message))}_watch(t,n){if(this._stopWatching(),!n.zapRequest&&!n.verify)return;let s=Date.now()+Ot;this._timer=setInterval(async()=>{if(Date.now()>s)return this._stopWatching();(n.zapRequest?await bt(t,n,this._deps)!==void 0:await ct(n.verify??"",this._deps.fetchJson))&&this._payment===n&&(this._status=n.zapRequest?"zapped":"paid",this._stopWatching())},Ut)}_stopWatching(){clearInterval(this._timer),this._timer=void 0}_form(t){let n=this._m,s=this._zap&&this._canZap,r=this._amount??this.amounts[0]??0,{minSendable:i,maxSendable:a,commentAllowed:p}=t.params,m=r*1e3>=i&&r*1e3<=a,k=this._status==="requesting";return o`
      ${U(this.amounts,r,n,L=>{this._amount=L})}
      ${s||p>0?o`<textarea
              class="np-input"
              part="input"
              rows="2"
              maxlength=${s?280:p}
              placeholder=${n.message}
              aria-label=${n.message}
              .value=${this._comment}
              @input=${L=>{this._comment=L.target.value}}
            ></textarea>`:u}
      ${xt({signerCanZap:this._canZap,serviceZaps:M(t),zap:s,privateContext:this.privateContext,m:n,onChange:L=>{this._zap=L}})}
      ${m?u:o`<p class="np-message np-error">
              ${n.amountRange(Math.ceil(i/1e3),Math.floor(a/1e3))}
            </p>`}
      <div class="ln-actions">
        <button
          type="button"
          class="np-button np-filled"
          part="button primary"
          ?disabled=${k||!m}
          @click=${()=>this._request(t)}
        >
          ${k?n.requesting:s?n.zapButton(r):n.invoiceButton(r)}
        </button>
      </div>
    `}_staticQr(t){let n=this._payee?.success?this._payee.data:void 0,s=P(t),r=n?.url??(s?I(s):void 0);if(!r)return o`<p class="np-hint">${this._m.loading}</p>`;let i=n?.address??(s?.type==="address"?s.address:void 0);return o`<np-qr .text=${at(r)} .caption=${i??G(t)}></np-qr>`}_amountPart(){let t=this._m,n=this._payee;return n&&!n.success?o`<p class="np-message np-error">${n.error.message}</p>
        <div>
          <button type="button" class="np-button np-small" part="button" @click=${()=>this._load()}>
            ${t.retry}
          </button>
        </div>`:this._amountOpen?n?this._form(n.data):u:o`<button
        type="button"
        class="np-button np-tonal wide"
        part="button"
        ?disabled=${!n}
        @click=${()=>{this._amountOpen=!0}}
      >
        ${t.setAmount}
      </button>`}render(){let t=this._m,n=this.target.trim();if(!n)return u;let s=this._payment?$t(this._payment,this._status,t,{onWallet:j()?()=>this._payWithWallet():void 0,onNew:()=>this._reset()}):o`${this._staticQr(n)}${this._amountPart()}`;return o`<div class="ln np-card np-outlined" part="card">
      ${O("\u26A1",t.title,t.description)}
      ${s}
      ${this._error?o`<p class="np-message np-error">${this._error}</p>`:u}
    </div>`}};l([c()],d.prototype,"target",void 0);l([c()],d.prototype,"recipient",void 0);l([c()],d.prototype,"address",void 0);l([c({attribute:!1})],d.prototype,"amounts",void 0);l([c({type:Boolean,attribute:"private-context"})],d.prototype,"privateContext",void 0);l([c({attribute:!1})],d.prototype,"messages",void 0);l([c({attribute:!1})],d.prototype,"deps",void 0);l([h()],d.prototype,"_payee",void 0);l([h()],d.prototype,"_amount",void 0);l([h()],d.prototype,"_comment",void 0);l([h()],d.prototype,"_zap",void 0);l([h()],d.prototype,"_status",void 0);l([h()],d.prototype,"_payment",void 0);l([h()],d.prototype,"_error",void 0);l([h()],d.prototype,"_amountOpen",void 0);d=l([$("np-lightning")],d);var C={...z,methods:{},qrAmount:"Set an amount",anyAmount:"Any amount",placeholder:"name@wallet.com, npub1\u2026 or a Bitcoin address",detected:(e,t)=>`${e} ${t}`,invalidPayment:"Not a Lightning address, npub or Bitcoin address"};var N=function(e,t,n,s){var r=arguments.length,i=r<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,n):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(e,t,n,s);else for(var p=e.length-1;p>=0;p--)(a=e[p])&&(i=(r<3?a(i):r>3?a(t,n,i):a(t,n))||i);return r>3&&i&&Object.defineProperty(t,n,i),i},b=class extends v{constructor(){super(...arguments),this.value="",this.amounts=S,this.messages={},this._amountOpen=!1}static{this.styles=[..._,w]}get _m(){return{...C,...this.messages}}_amountPart(t){let n=this._m;return t?this._amountOpen?o`${U(this.amounts,this._amount??0,n,s=>{this._amount=s})}
      <div>
        <button
          type="button"
          class="np-button np-small"
          part="button"
          @click=${()=>{this._amountOpen=!1,this._amount=void 0}}
        >
          ${n.anyAmount}
        </button>
      </div>`:o`<button
        type="button"
        class="np-button np-tonal wide"
        part="button"
        @click=${()=>{this._amountOpen=!0,this._amount=this.amounts[0]}}
      >
        ${n.qrAmount}
      </button>`:u}render(){let t=y(this.value);if(!t?.method.qr)return u;let{method:n,value:s}=t,r=this._m.methods[n.id]??{},i=n.qr?.(s,this._amount),a=n.qr?.(s,1)!==n.qr?.(s);return o`<div class="ln np-card np-outlined" part="card">
      ${O(n.icon,r.name??n.name,r.description??n.description)}
      ${i?o`<np-qr .text=${i} .caption=${n.display?.(s)??s}></np-qr>`:u}
      ${this._amountPart(a)}
    </div>`}};N([c()],b.prototype,"value",void 0);N([c({attribute:!1})],b.prototype,"amounts",void 0);N([c({attribute:!1})],b.prototype,"messages",void 0);N([h()],b.prototype,"_amount",void 0);N([h()],b.prototype,"_amountOpen",void 0);b=N([$("np-payment-qr")],b);var f=function(e,t,n,s){var r=arguments.length,i=r<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,n):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(e,t,n,s);else for(var p=e.length-1;p>=0;p--)(a=e[p])&&(i=(r<3?a(i):r>3?a(t,n,i):a(t,n))||i);return r>3&&i&&Object.defineProperty(t,n,i),i},g=class extends v{constructor(){super(...arguments),this.privateContext=!1,this.gridItems=!1,this.messages={}}static{this.styles=[..._,w]}render(){let t=B(this.value);if(t.length===0)return u;let n=dt(this.field);return o`<div class="lns">
      ${t.map(s=>{let r=y(s);return r?r.method.dynamic?o`<np-lightning
            .target=${r.value}
            .recipient=${this.recipient??this.author}
            .address=${this.address}
            .amounts=${n}
            .privateContext=${this.privateContext}
            .messages=${this.messages}
            exportparts="card, button, input"
          ></np-lightning>`:o`<np-payment-qr
          .value=${r.value}
          .amounts=${n}
          .messages=${this.messages}
          exportparts="card, button, input"
        ></np-payment-qr>`:u})}
    </div>`}};f([c({attribute:!1})],g.prototype,"value",void 0);f([c({attribute:!1})],g.prototype,"field",void 0);f([c({attribute:!1})],g.prototype,"author",void 0);f([c({attribute:!1})],g.prototype,"recipient",void 0);f([c({attribute:!1})],g.prototype,"address",void 0);f([c({type:Boolean,attribute:"private-context"})],g.prototype,"privateContext",void 0);f([c({type:Boolean,reflect:!0,attribute:"grid-items"})],g.prototype,"gridItems",void 0);f([c({attribute:!1})],g.prototype,"messages",void 0);g=f([$("np-payment-view")],g);var A=class extends v{constructor(){super(...arguments),this.messages={},this._blank=0}static{this.styles=[..._,w]}get _m(){return{...C,...this.messages}}get _multiple(){return this.field?.metadata?.multiple===!0}get _rows(){let n=[...(Array.isArray(this.value)?this.value:[this.value]).filter(s=>typeof s=="string"),...Array(this._blank).fill("")];return n.length>0?n:[""]}_emit(t){this._blank=t.filter(r=>!r.trim()).length;let n=t.map(r=>r.trim()).filter(Boolean).map(r=>y(r)?.value??r),s=n.length===0?void 0:this._multiple?n:n[0];this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:s},bubbles:!0,composed:!0}))}_status(t){let n=this._m;if(!t.trim())return u;let s=y(t);if(!s)return o`<span class="np-field-error" part="error">${n.invalidPayment}</span>`;let r=n.methods[s.method.id]?.name??s.method.name;return o`<span class="np-hint">${n.detected(s.method.icon,r)} ✓</span>`}render(){let t=this._m,n=this._rows;return o`<div class="ln-rows">
      ${n.map((s,r)=>{let i=s.trim()!==""&&!y(s);return o`<div>
          <div class="ln-row">
            <input
              class="np-input ${i?"np-invalid":""}"
              part="input"
              .value=${s}
              placeholder=${t.placeholder}
              aria-invalid=${i?"true":"false"}
              @change=${a=>{let p=[...n];p[r]=a.target.value,this._emit(p)}}
            />
            ${n.length>1?o`<button
                    type="button"
                    class="np-button np-small"
                    part="button"
                    @click=${()=>this._emit(n.filter((a,p)=>p!==r))}
                  >
                    ${t.remove}
                  </button>`:u}
          </div>
          ${this._status(s)}
        </div>`})}
      ${this._multiple&&n.every(s=>s.trim())?o`<div>
              <button
                type="button"
                class="np-button np-small"
                part="button"
                @click=${()=>{this._blank+=1}}
              >
                ${t.add}
              </button>
            </div>`:u}
    </div>`}};f([c({attribute:!1})],A.prototype,"value",void 0);f([c({attribute:!1})],A.prototype,"field",void 0);f([c({attribute:!1})],A.prototype,"messages",void 0);f([h()],A.prototype,"_blank",void 0);A=f([$("np-payment-input")],A);tt.register({...F,inputTagName:"np-payment-input",viewTagName:"np-payment-view"});export{z as DEFAULT_LIGHTNING_MESSAGES,C as DEFAULT_PAYMENT_MESSAGES,d as NpLightning,A as NpPaymentInput,b as NpPaymentQr,g as NpPaymentView,F as paymentPlugin,G as targetLabel};
//# sourceMappingURL=web-DTHDPFNJ.js.map
