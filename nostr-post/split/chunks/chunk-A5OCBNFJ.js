import{a as gt}from"./chunk-VBII5VCR.js";import{a as ht}from"./chunk-NX6HG3JL.js";import{a as mt,e as ft,l as _t}from"./chunk-OJ232SAX.js";import{a as pt}from"./chunk-P3T2ZQMY.js";import{L as A,N,a as ut,b as l,f as u,h as E,i as d,j as c}from"./chunk-YBRLNX5A.js";import{A as F,G as at,H as lt,Oa as L,Pa as dt,Qa as U,Ua as ct,w as P}from"./chunk-V7ZTH4LS.js";var h={set:30003,standard:10003},ie={set:31924};var zt=[10003],bt=[30003,31924],X=(e,t)=>e.find(s=>s[0]===t)?.[1],O=(e,t,s)=>`${e}:${t}:${s}`;function y(e){let t=bt.includes(e.kind);if(!t&&!zt.includes(e.kind))return null;let s=t?X(e.tags,"d")??"":"";if(t&&!s)return null;let i=[];for(let[r,n,o]of e.tags)(r==="a"||r==="e")&&n&&i.push({tag:r,value:n,relay:o||void 0});return{address:O(e.kind,e.pubkey,s),kind:e.kind,pubkey:e.pubkey,dTag:s,title:X(e.tags,"title")||void 0,description:X(e.tags,"description")||void 0,items:i,createdAt:e.created_at,event:e}}var yt=e=>{let t=e.match(/^(\d+):[^:]*:(.+)$/);return t&&Number(t[1])===30818?t[2]:void 0};function wt(e,t){if(e.tag!==t.tag)return!1;if(e.value===t.value)return!0;let s=e.tag==="a"?yt(e.value):void 0;return s!==void 0&&s===yt(t.value)}var D=(e,t)=>e.items.some(s=>wt(s,t)),K=(e,t)=>/^\d+:/.test(e)?{tag:"a",value:e,relay:t}:{tag:"e",value:e,relay:t},Z=(e,t)=>Math.max(t,e.created_at+1),Gt=e=>e.relay?[e.tag,e.value,e.relay]:[e.tag,e.value];function vt(e,t,s){let i=y(e);return i&&D(i,t)?e:{...e,created_at:Z(e,s),tags:[...e.tags,Gt(t)]}}function Tt(e,t,s){let i=e.tags.filter(([r,n])=>!((r==="a"||r==="e")&&n&&wt({tag:r,value:n},t)));return{...e,created_at:Z(e,s),tags:i}}var kt=(e,t)=>({kind:10003,pubkey:e,created_at:t,content:"",tags:[]}),Lt=(e,t)=>`nostr-post:${gt(e,{foldAccents:!0,punctuation:"separate"})||t}`,St=e=>e.dTag.match(/^nostr-post:([^:]+):./)?.[1],V=(e,t,s=i=>i.title)=>{let i=t.trim().toLowerCase();return e.find(r=>s(r)?.trim().toLowerCase()===i)};function tt(e,t){let s=[["d",e.dTag],["title",e.title]];return e.description&&s.push(["description",e.description]),{kind:e.kind??30003,pubkey:e.pubkey,created_at:t,content:"",tags:s}}var $t=(e,t)=>({kind:5,pubkey:e.pubkey,created_at:Z(e.event,t),content:"",tags:[["a",e.address],["k",String(e.kind)]]});function Ht(e){let t=new Map;for(let s of e){if(s.kind!==5)continue;let i=s.tags.filter(([r,n])=>r==="a"&&n?.split(":")[1]===s.pubkey).map(([,r])=>r??"");for(let r of i)t.set(r,Math.max(t.get(r)??0,s.created_at))}return t}function xt(e){let t=new Map;for(let i of e){let r=y(i),n=r&&t.get(r.address);r&&(!n||r.createdAt>n.createdAt)&&t.set(r.address,r)}let s=Ht(e);return[...t.values()].filter(i=>i.createdAt>(s.get(i.address)??-1)).sort((i,r)=>+(r.kind===10003)-+(i.kind===10003)||(i.title??i.dTag).localeCompare(r.title??r.dTag))}function q(e,t,s=h){if(s.standard!==10003||e.some(r=>r.kind===10003&&r.pubkey===t))return e;let i=y(kt(t,0));return i?[i,...e]:e}var Yt=(e,t)=>e.map(s=>({dTag:s.dTag??`nostr-post:${t}:${s.id}`,label:s.label})),S=e=>e?Yt(e.lists??[],e.listType??e.id):[];function et(e,t){let[s,i="",...r]=e.split(":"),n=r.join(":");return Number(s)===10003?y(kt(i,0)):!bt.includes(Number(s))||!i||!n?null:y(tt({pubkey:i,dTag:n,title:t??n,kind:Number(s)},0))}function Et(e,t,s,i=h){let r=t.flatMap(o=>{let a=O(i.set,s,o.dTag),j=e.find(Vt=>Vt.address===a)??et(a,o.label);return j?[j]:[]}),n=new Set(r.map(o=>o.address));return[...r,...e.filter(o=>!n.has(o.address))]}function At(e){let t=e.tags.find(s=>s[0]==="d")?.[1];return e.kind>=3e4&&e.kind<4e4&&t!==void 0?K(O(e.kind,e.pubkey,t)):e.id?K(e.id):void 0}function st(e){if(Array.isArray(e))return e.flatMap(st);if(typeof e=="string")return/^30818:[^:]+:.+/.test(e)?[K(e)]:[];if(!e||typeof e!="object")return[];let t=e,s=t.wikiEntity??{pubkey:t.resolvedPubkey??t.pubkey,dTag:t.dTag};return s.pubkey&&s.dTag?[K(O(30818,s.pubkey,s.dTag))]:[]}var it=()=>Math.floor(Date.now()/1e3),Nt=(e,t)=>at(e,t.relays??P);async function C(e,t={}){let s=t.listKind??h,i=await Nt(e,t),r=s.standard?[s.standard,s.set]:[s.set],n=await F([{kinds:r,authors:[e]},{kinds:[5],authors:[e],"#k":[String(s.set)]}],i,{waitForAll:!0,complete:!0});return q(xt(n),e,s)}async function Kt(e={}){return C(await L(),e)}async function It(e,t){let s=e.dTag!==""?{kinds:[e.kind],authors:[e.pubkey],"#d":[e.dTag]}:{kinds:[e.kind],authors:[e.pubkey]};return(await F(s,await Nt(e.pubkey,t),{waitForAll:!0,complete:!0})).reduce((r,n)=>n.created_at>r.created_at?n:r,e.event)}var k=e=>({success:!1,error:e instanceof Error?e:new Error(String(e))});async function Ot(e,t){try{let s=await lt(e.pubkey,t.relays??P),i=e.tags.filter(o=>o.length>0),{signedEvent:r,publishResults:n}=await ct({...e,tags:i},s);return n.success===0?k(new Error("No relay accepted the event")):{success:!0,data:r}}catch(s){return k(s)}}async function Dt(e,t){let s=await Ot(e,t);if(!s.success)return s;let i=y(s.data);return i?{success:!0,data:i}:k(new Error("Not a list event"))}var Mt=(e,t,s={})=>z(e,[t],s);async function z(e,t,s={}){try{let i=await It(e,s),r=it(),n=t.reduce((a,j)=>vt(a,j,r),i),o=n===i&&i.created_at>0&&y(i);return o?{success:!0,data:o}:Dt({...n,created_at:Math.max(r,i.created_at+1)},s)}catch(i){return k(i)}}async function G(e,t,s={}){try{let i=await It(e,s);return Dt(Tt(i,t,it()),s)}catch(i){return k(i)}}async function H(e,t={}){try{let s=await L(),i=Lt(e.title,Math.random().toString(36).slice(2,8)),r=(t.listKind??h).set,n=y(tt({...e,pubkey:s,dTag:i,kind:r},0));return n?z(n,e.items??[],t):k(new Error("Not a list event"))}catch(s){return k(s)}}async function Rt(e,t={}){if(e.dTag==="")return k(new Error("Only sets can be deleted"));let s=await Ot($t(e,it()),t);return s.success?{success:!0,data:void 0}:s}var rt="new:",Pt=e=>e.address??`${rt}${e.title??""}`,Y=e=>(Array.isArray(e)?e:[]).filter(t=>typeof t=="string"&&t.length>0).map(t=>t.startsWith(rt)?{title:t.slice(rt.length)}:{address:t});async function nt(e,t){let s=e?.metadata?.saveField;if(typeof s!="string")return S(t);let i=t?.fields.find(o=>o.id===s),r=i?.metadata?.wikiEntity??i?.metadata?.entityManifest,n=_t();return!r||!n?[]:S(await n.resolve(r).catch(()=>{}))}function Jt(e,t){let s=e.metadata?.saveField;if(typeof s=="string")return st(t.formData[s]);let i=t.events[0]&&At(t.events[0]);return i?[i]:[]}async function Qt(e,t,s={}){if(t.length===0||e.length===0)return;let i=n=>s.presets?.find(o=>s.pubkey&&O(30003,s.pubkey,o.dTag)===n)?.label,r=[];for(let n of e){let o=n.address?et(n.address,n.title??i(n.address)):null,a=o?await z(o,t,s):await H({title:n.title??"",items:t},s);a.success||r.push(`${n.title??n.address}: ${a.error.message}`)}if(r.length>0)throw new Error(`Saving to lists failed (${r.join("; ")})`)}var _e=e=>({id:e.id??`${e.saveField??"post"}_lists`,type:"string",uiPlugin:"list",mapTo:{kind:1,target:"tag",tagName:"lists"},required:e.required,metadata:{label:e.label,...e.saveField?{saveField:e.saveField}:{}}}),Ft={id:"list",type:"string",serializeValue:()=>"",formatValue:e=>Y(e).map(t=>t.title??t.address).join(", "),afterPublish:async(e,t,s)=>{let i=t.metadata?.relays;await Qt(Y(e),Jt(t,s),{relays:Array.isArray(i)?i:void 0,presets:await nt(t,s.manifest),pubkey:s.pubkey})}};var b=(e,t)=>e.title??(e.kind===10003?t.bookmarks:t.untitled);function M(e,t){let s=new Map;for(let i of e){let r=b(i,t).toLowerCase();s.set(r,(s.get(r)??0)+1)}return new Map(e.map(i=>{let r=b(i,t),n=(s.get(r.toLowerCase())??0)>1?St(i):void 0;return[i.address,n?t.titleWithType(r,n):r]}))}var $={pubkey:"",lists:null,waitingForSigner:!1,error:""},Xt=2e4,Bt=Symbol("timed out"),Zt=(e,t)=>new Promise((s,i)=>{let r=setTimeout(()=>i(Bt),t);e.then(n=>{clearTimeout(r),s(n)},n=>{clearTimeout(r),i(n)})}),jt=e=>e instanceof Error?e.message:String(e);async function J(e,t,s,i,r=h){if(i){s({...$,pubkey:i}),await Ct(i,{relays:e,listKind:r},t,s);return}if(!U()){s({error:t.noSigner});return}s({...$,waitingForSigner:!0});let n=L(),o;try{o=await Zt(n,Xt)}catch(a){if(a!==Bt){s({waitingForSigner:!1,error:t.failed(jt(a))});return}if(dt(),s({waitingForSigner:!1,error:t.signerNoAnswer}),o=await n.catch(()=>""),!o)return}s({pubkey:o,waitingForSigner:!1,error:""}),await Ct(o,{relays:e,listKind:r},t,s)}async function Ct(e,t,s,i){try{i({lists:await C(e,t)})}catch(r){i({error:s.failed(jt(r))})}}var B=(e,t,s=h)=>e.pubkey?Et(e.lists??q([],e.pubkey,s),t,e.pubkey,s):[];var x={save:"Save",saved:"Saved",bookmarks:"Bookmarks",untitled:"Untitled list",loading:"Loading your lists\u2026",waitingForSigner:"Waiting for your signer\u2026",signerNoAnswer:"Your signer didn't answer. Check it for a pending request, then try again.",retry:"Try again",noSigner:"Sign in with a Nostr signer to use lists.",itemCount:e=>e===1?"1 item":`${e} items`,newListPlaceholder:"New list",createList:"Create",creating:"Creating\u2026",close:"Close",emptyList:"Nothing saved yet",noLists:"No lists yet",remove:"Remove",deleteList:"Delete list",confirmDelete:e=>`Delete the list "${e}"?`,unknownItem:e=>e,fieldHint:"Saved to the lists you tick when you publish. Lists for its type come first.",titleWithType:(e,t)=>`${e} (${t})`,newListChoice:e=>`${e} (new)`,addNewList:"Add",failed:e=>`Failed: ${e}`};function Q(e,t,s){return e.error?l`<div class="np-message np-error" part="error">
      ${e.error}
      <button type="button" class="np-button np-small" part="button" @click=${s}>${t.retry}</button>
    </div>`:e.waitingForSigner?l`<div class="np-hint">${t.waitingForSigner}</div>`:e.lists?u:l`<div class="np-hint">${t.loading}</div>`}var R=ut`
  :host {
    display: inline-block;
    position: relative;
    font-size: var(--np-text-md);
    color: var(--np-color-on-surface);
  }

  .save-btn[aria-pressed='true'] {
    background: var(--np-color-secondary-container);
    border-color: transparent;
    color: var(--np-color-on-secondary-container);
  }

  .panel {
    position: absolute;
    z-index: 10;
    top: calc(100% + 0.25rem);
    left: 0;
    min-width: 16rem;
    padding: var(--np-space-3);
    border: 0;
    gap: var(--np-space-2);
  }

  /* Shown as a popover (top layer): placed by <np-list-save> next to its button */
  .panel[popover] {
    position: fixed;
    inset: auto;
    margin: 0;
    color: inherit;
    max-height: calc(100vh - 1rem);
    overflow: auto;
  }
  /* In a view's header the button sits at the right edge: open the panel leftwards */
  :host(.view-action) .panel {
    left: auto;
    right: 0;
  }

  .list-option {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.25rem;
    cursor: pointer;
  }

  .count {
    margin-left: auto;
  }

  .new-list .np-input {
    flex: 1;
    min-width: 0;
    min-height: 2.25em;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
  }

  /* <np-list-view>, <np-list-input> */
  :host(np-list-view),
  :host(np-list-input) {
    display: block;
  }

  .list {
    margin-bottom: 1rem;
  }

  .list-header {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
  }

  .list-header h3 {
    margin: 0 0 0.375rem;
    font-size: var(--np-text-lg);
    font-weight: 500;
  }

  .list-description {
    margin: 0 0 0.375rem;
    color: var(--np-color-on-surface-variant);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.25rem 0;
    border-bottom: 1px solid var(--np-color-outline-variant);
  }

  .item-title {
    flex: 1;
    padding: 0;
    border: 0;
    background: none;
    color: var(--np-color-primary);
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
`;var w=function(e,t,s,i){var r=arguments.length,n=r<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,s):i,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,s,i);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(n=(r<3?o(n):r>3?o(t,s,n):o(t,s))||n);return r>3&&n&&Object.defineProperty(t,s,n),n},f=class extends N{constructor(){super(...arguments),this.value=null,this.field=null,this.messages={},this._my=$,this._presets=[],this._newTitle="",this._loads=0}static{this.styles=[...A,R]}get _m(){return{...x,...this.messages}}get _choices(){return Y(this.value)}updated(t){(t.has("field")||t.has("manifest"))&&nt(this.field,this.manifest).then(s=>{this._presets=s})}firstUpdated(){this._load()}willUpdate(t){t.has("pubkey")&&this.pubkey&&this.pubkey!==this._my.pubkey&&this.hasUpdated&&this._load()}_load(){let t=this.field?.metadata?.relays,s=++this._loads;return J(t,this._m,i=>{s===this._loads&&(this._my={...this._my,...i})},this.pubkey)}_emit(t){this.value=t.length>0?t.map(Pt):null,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:this.value},bubbles:!0,composed:!0}))}_toggle(t,s){let i=this._choices.filter(r=>r.address!==t.address);this._emit(s?[...i,{address:t.address}]:i)}_addNew(t){t.preventDefault();let s=this._newTitle.trim();if(!s||this._choices.some(r=>!r.address&&r.title===s))return;this._newTitle="";let i=V(B(this._my,this._presets),s,r=>b(r,this._m));if(i){this._choices.some(r=>r.address===i.address)||this._toggle(i,!0);return}this._emit([...this._choices,{title:s}])}render(){let t=this._m,s=new Set(this._choices.map(o=>o.address)),i=this._choices.filter(o=>!o.address&&o.title),r=B(this._my,this._presets),n=M(r,t);return l`
      ${r.map(o=>l`<label class="list-option">
          <input
            type="checkbox"
            .checked=${s.has(o.address)}
            @change=${a=>this._toggle(o,a.target.checked)}
          />
          <span>${n.get(o.address)}</span>
          <span class="count np-badge" part="badge">${t.itemCount(o.items.length)}</span>
        </label>`)}
      ${i.map(o=>l`<label class="list-option">
          <input
            type="checkbox"
            checked
            @change=${()=>this._emit(this._choices.filter(a=>a.title!==o.title||a.address))}
          />
          <span>${t.newListChoice(o.title??"")}</span>
        </label>`)}
      ${Q(this._my,t,()=>{this._load()})}
      <form class="new-list np-toolbar" @submit=${this._addNew}>
        <input
          class="np-input"
          part="input"
          .value=${this._newTitle}
          placeholder=${t.newListPlaceholder}
          aria-label=${t.newListPlaceholder}
          @input=${o=>{this._newTitle=o.target.value}}
        />
        <button type="submit" class="np-button np-small" part="button" ?disabled=${!this._newTitle.trim()}>${t.addNewList}</button>
      </form>
      <div class="np-hint">${t.fieldHint}</div>
    `}};w([d({attribute:!1})],f.prototype,"value",void 0);w([d({attribute:!1})],f.prototype,"field",void 0);w([d({attribute:!1})],f.prototype,"manifest",void 0);w([d({attribute:!1})],f.prototype,"pubkey",void 0);w([d({type:Object})],f.prototype,"messages",void 0);w([c()],f.prototype,"_my",void 0);w([c()],f.prototype,"_presets",void 0);w([c()],f.prototype,"_newTitle",void 0);f=w([E("np-list-input")],f);var m=function(e,t,s,i){var r=arguments.length,n=r<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,s):i,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,s,i);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(n=(r<3?o(n):r>3?o(t,s,n):o(t,s))||n);return r>3&&n&&Object.defineProperty(t,s,n),n},p=class extends N{constructor(){super(...arguments),this.target="",this.messages={},this.listKind=h,this._open=!1,this._my=$,this._busy="",this._error="",this._newTitle="",this._placePanel=()=>{let t=this.renderRoot.querySelector(".panel"),s=this.renderRoot.querySelector(".save-btn");if(!t||!s||typeof t.showPopover!="function")return;t.matches(":popover-open")||t.showPopover();let{top:i,left:r}=ht(s.getBoundingClientRect(),t.getBoundingClientRect(),{width:window.innerWidth,height:window.innerHeight});t.style.top=`${i}px`,t.style.left=`${r}px`,t.style.right="auto"},this._loads=0}static{this.styles=[...A,R]}get _m(){return{...x,...this.messages}}get _item(){return K(this.target,this.relay)}get _lists(){let t=this.listKind===h?S(this.manifest):[];return B(this._my,t,this.listKind)}updated(t){if(t.has("target")&&t.get("target")!==void 0&&(this._loads++,this._my=$,this._open&&this._load()),t.has("_open")){let s=this._open?window.addEventListener:window.removeEventListener;s("scroll",this._placePanel,!0),s("resize",this._placePanel)}this._open&&this._placePanel()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("scroll",this._placePanel,!0),window.removeEventListener("resize",this._placePanel)}async _toggleOpen(){this._open=!this._open,this._open&&!this._my.lists&&!this._my.waitingForSigner&&await this._load()}_load(){let t=++this._loads;return J(this.relays,this._m,s=>{t===this._loads&&(this._my={...this._my,...s})},void 0,this.listKind)}_published(t){let s=this._my.lists??[];this._my={...this._my,lists:s.some(i=>i.address===t.address)?s.map(i=>i.address===t.address?t:i):[...s,t]},this.dispatchEvent(new CustomEvent("np-list-change",{detail:{list:t},bubbles:!0,composed:!0}))}async _toggle(t){this._busy=t.address,this._error="";let s={relays:this.relays,listKind:this.listKind},i=D(t,this._item)?await G(t,this._item,s):await Mt(t,this._item,s);this._busy="",i.success?this._published(i.data):this._error=this._m.failed(i.error.message)}async _create(t){t.preventDefault();let s=this._newTitle.trim();if(!s)return;let i=V(this._lists,s,n=>b(n,this._m));if(i){this._newTitle="",D(i,this._item)||await this._toggle(i);return}this._busy="new",this._error="";let r=await H({title:s,items:[this._item]},{relays:this.relays,listKind:this.listKind});this._busy="",r.success?(this._newTitle="",this._published(r.data)):this._error=this._m.failed(r.error.message)}_renderPanel(){let t=this._m,s=this._item,i=this._lists,r=M(i,t);return l`
      <div class="panel np-menu" part="menu" popover="manual" role="dialog" aria-label=${t.save}>
        ${this._error?l`<div class="np-message np-error" part="error">${this._error}</div>`:u}
        ${i.map(n=>l`
            <label class="list-option">
              <input
                type="checkbox"
                .checked=${D(n,s)}
                ?disabled=${this._busy!==""||!this._my.lists}
                @change=${()=>this._toggle(n)}
              />
              <span>${r.get(n.address)}</span>
              <span class="count np-badge" part="badge">${t.itemCount(n.items.length)}</span>
            </label>
          `)}
        ${Q(this._my,t,()=>{this._load()})}
        ${this._my.lists?l`<form class="new-list np-toolbar" @submit=${this._create}>
                <input
                  class="np-input"
                  part="input"
                  .value=${this._newTitle}
                  placeholder=${t.newListPlaceholder}
                  aria-label=${t.newListPlaceholder}
                  @input=${n=>{this._newTitle=n.target.value}}
                />
                <button type="submit" class="np-button np-small" part="button" ?disabled=${this._busy!==""||!this._newTitle.trim()}>
                  ${this._busy==="new"?t.creating:t.createList}
                </button>
              </form>`:u}
        <div class="actions">
          <button type="button" class="np-button np-small" part="button" @click=${this._toggleOpen}>${t.close}</button>
        </div>
      </div>
    `}render(){if(!this.target)return u;let t=(this._my.lists??[]).some(s=>D(s,this._item));return l`
      <button
        type="button"
        class="save-btn np-button np-small"
        part="button"
        aria-pressed=${t?"true":"false"}
        aria-expanded=${this._open?"true":"false"}
        @click=${this._toggleOpen}
      >
        ${t?`\u2605 ${this._m.saved}`:`\u2606 ${this._m.save}`}
      </button>
      ${this._open?this._renderPanel():u}
    `}};m([d()],p.prototype,"target",void 0);m([d()],p.prototype,"relay",void 0);m([d({type:Array})],p.prototype,"relays",void 0);m([d({attribute:!1})],p.prototype,"manifest",void 0);m([d({type:Object})],p.prototype,"messages",void 0);m([d({attribute:!1})],p.prototype,"listKind",void 0);m([c()],p.prototype,"_open",void 0);m([c()],p.prototype,"_my",void 0);m([c()],p.prototype,"_busy",void 0);m([c()],p.prototype,"_error",void 0);m([c()],p.prototype,"_newTitle",void 0);p=m([E("np-list-save")],p);var Ut=e=>{let t=e.match(/^(\d+):([^:]*):(.*)$/);return t?{kind:Number(t[1]),pubkey:t[2]??"",dTag:t[3]??""}:null},ot=(e,t)=>e.tags.find(s=>s[0]===t)?.[1];function te(e){let t=ot(e,"title")||ot(e,"d");if(t)return t;let s=e.content.trim().replace(/\s+/g," ");return s.length>80?`${s.slice(0,79)}\u2026`:s}function ee(e){let t=[],s=[],i=[];for(let r of e){if(r.tag==="e"){s.push(r.value);continue}let n=Ut(r.value);n&&(n.kind===30818?t.push(n.dTag):i.push({kinds:[n.kind],authors:[n.pubkey],"#d":[n.dTag]}))}return t.length>0&&i.push({kinds:[30818],"#d":t}),s.length>0&&i.push({ids:s}),i}function se(e,t){let s=e.tag==="a"?Ut(e.value):null;return t.filter(r=>e.tag==="e"?r.id===e.value:!s||r.kind!==s.kind||ot(r,"d")!==s.dTag?!1:s.kind===30818||r.pubkey===s.pubkey).reduce((r,n)=>!r||n.created_at>r.created_at?n:r,void 0)}async function Wt(e,t=P){let s=ee(e),i=new Map;if(s.length===0)return i;let r=await F(s,t,{waitForAll:!0});for(let n of e){let o=se(n,r);o&&i.set(n.value,te(o))}return i}var v=function(e,t,s,i){var r=arguments.length,n=r<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,s):i,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,s,i);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(n=(r<3?o(n):r>3?o(t,s,n):o(t,s))||n);return r>3&&n&&Object.defineProperty(t,s,n),n},_=class extends N{constructor(){super(...arguments),this.address="",this.messages={},this._lists=null,this._titles=new Map,this._me="",this._busy=!1,this._error=""}static{this.styles=[...A,R]}get _m(){return{...x,...this.messages}}updated(t){(t.has("address")||t.has("relays"))&&this._load()}async _load(){this._lists=null,this._error="";let t={relays:this.relays};try{this._me=U()?await L().catch(()=>""):"";let s=this.address.split(":")[1];if(!this.address&&!this._me){this._error=this._m.noSigner;return}let i=s?await C(s,t):await Kt(t);this._lists=this.address?i.filter(r=>r.address===this.address):i,this._titles=await Wt(this._lists.flatMap(r=>r.items),this.relays)}catch(s){this._error=this._m.failed(s instanceof Error?s.message:String(s))}}_changed(t,s=!1){this._lists=(this._lists??[]).flatMap(i=>i.address!==t.address?[i]:s?[]:[t]),this.dispatchEvent(new CustomEvent("np-list-change",{detail:s?{list:t,deleted:s}:{list:t},bubbles:!0,composed:!0}))}async _remove(t,s){this._busy=!0;let i=await G(t,s,{relays:this.relays});this._busy=!1,i.success?this._changed(i.data):this._error=this._m.failed(i.error.message)}async _delete(t){if(!confirm(this._m.confirmDelete(b(t,this._m))))return;this._busy=!0;let s=await Rt(t,{relays:this.relays});this._busy=!1,s.success?this._changed(t,!0):this._error=this._m.failed(s.error.message)}_select(t,s,i){this.dispatchEvent(new CustomEvent("np-list-item-select",{detail:{item:s,list:t,title:i},bubbles:!0,composed:!0}))}_renderList(t){let s=this._m,i=t.pubkey===this._me;return l`
      <section class="list" part="card">
        <div class="list-header" part="header">
          <h3>${M(this._lists??[],s).get(t.address)??b(t,s)}</h3>
          <span class="count np-badge" part="badge">${s.itemCount(t.items.length)}</span>
          ${i&&t.kind===30003?l`<button class="np-button np-text np-small np-danger" part="button" ?disabled=${this._busy} @click=${()=>this._delete(t)}>
                  ${s.deleteList}
                </button>`:u}
        </div>
        ${t.description?l`<p class="list-description">${t.description}</p>`:u}
        ${t.items.length===0?l`<div class="np-hint">${s.emptyList}</div>`:l`<ul>
                ${t.items.map(r=>{let n=this._titles.get(r.value)??s.unknownItem(r.value);return l`<li>
                    <button class="item-title" @click=${()=>this._select(t,r,n)}>
                      ${n}
                    </button>
                    ${i?l`<button
                          class="np-button np-text np-small"
                          part="button"
                          ?disabled=${this._busy}
                          @click=${()=>this._remove(t,r)}
                        >
                            ${s.remove}
                          </button>`:u}
                  </li>`})}
              </ul>`}
      </section>
    `}render(){let t=this._m;if(this._error&&!this._lists)return l`<div class="np-message np-error" part="error">${this._error}</div>`;if(!this._lists)return l`<div class="np-hint">${t.loading}</div>`;let s=this._lists.filter(i=>i.items.length>0||i.createdAt>0);return l`
      ${this._error?l`<div class="np-message np-error" part="error">${this._error}</div>`:u}
      ${s.length===0?l`<div class="np-hint">${t.noLists}</div>`:s.map(i=>this._renderList(i))}
    `}};v([d()],_.prototype,"address",void 0);v([d({type:Array})],_.prototype,"relays",void 0);v([d({type:Object})],_.prototype,"messages",void 0);v([c()],_.prototype,"_lists",void 0);v([c()],_.prototype,"_titles",void 0);v([c()],_.prototype,"_me",void 0);v([c()],_.prototype,"_busy",void 0);v([c()],_.prototype,"_error",void 0);_=v([E("np-list-view")],_);pt.register({...Ft,inputTagName:"np-list-input"});mt({tagName:"np-list-save",matches:e=>S(e).length>0});ft({kinds:[10003,30003],tagName:"np-list-view"});export{h as a,ie as b,D as c,K as d,xt as e,C as f,Kt as g,Mt as h,G as i,H as j,Rt as k,Jt as l,Qt as m,_e as n,Ft as o,x as p,f as q,p as r,_ as s};
//# sourceMappingURL=chunk-A5OCBNFJ.js.map
