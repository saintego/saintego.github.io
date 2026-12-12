(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{g as z}from"./chunk-UFSYTJUK.js";import{b as I,c as p,g as f,m as U,n as j,o as q,p as m,q as y}from"./chunk-AS4TUA32.js";import{c as k,e as D}from"./chunk-5TDOFC73.js";import{q as v,r as N,ra as C,sa as M,ua as O}from"./chunk-ZHUS66SM.js";var re=["wss://relay.nostr.band","wss://search.nos.today"],u=(r,e)=>e?.display_name?.trim()||e?.name?.trim()||`${r.slice(0,8)}\u2026`,W=(r,e)=>{let t=e.toLowerCase(),o=s=>u(s.pubkey,s.profile).toLowerCase().startsWith(t)?0:1;return[...C(r)].map(([s,n])=>({pubkey:s,profile:n})).sort((s,n)=>o(s)-o(n))},J=r=>{let e=k(r)??r;return`${e.slice(0,10)}\u2026${e.slice(-4)}`},b=(r,e)=>{let t=e?.nip05?.trim()||e?.lud16?.trim();return t?`${t} \xB7 ${J(r)}`:J(r)};async function _(r,e={}){let t=r.trim();if(t.length<2)return[];let o=e.onFound,s=await v({kinds:[0],search:t,limit:e.limit??20},e.relays??re,{waitForAll:!0,settleMs:e.settleMs??1e3,relayTimeoutMs:5e3,...o?{onUpdate:n=>o(W(n,t))}:{}});return W(s,t)}var K=r=>{let e=A(r);return{type:"array",items:{type:"object",properties:{name:{type:"string",description:"Their name or npub on Nostr"},role:e.length?{anyOf:[{enum:e},{type:"null"}]}:{type:"null"}},required:["name","role"],additionalProperties:!1}}},P=r=>r.trim().toLowerCase(),oe=async(r,e)=>{let t=g(r);if(t)return t;let o=P(r),s=(await _(r,{relays:e}).catch(()=>[])).filter(n=>P(u(n.pubkey,n.profile))===o||P(n.profile.name??"")===o);return s.length===1&&s[0]?{pubkey:s[0].pubkey}:void 0},se=r=>{if(typeof r=="string")return{name:r};let{name:e,role:t}=r??{};return typeof e=="string"&&e.trim()?{name:e,role:t}:{}},ne=r=>{let e=r.metadata?.searchRelays;return Array.isArray(e)&&e.length?e:void 0},H=async(r,e)=>{let t=A(e),o=ne(e),s=[];for(let n of Array.isArray(r)?r:[r]){let{name:i,role:c}=se(n),d=i?await oe(i,o):void 0;!d||s.some($=>$.pubkey===d.pubkey)||s.push(typeof c=="string"&&t.includes(c)?{...d,role:c}:d)}return{value:s.length?s:void 0}};var ie=500,V=12,ae=1500,Y=(r,e,t)=>Promise.race([r,new Promise(o=>setTimeout(()=>o(t),e))]);function le(r){let e=(r?.tags??[]).flatMap(([t,o])=>t==="p"&&typeof o=="string"&&/^[0-9a-f]{64}$/.test(o)?[o]:[]);return[...new Set(e)]}var ce=r=>[...r].sort((e,t)=>t.created_at-e.created_at)[0],S=new Map;function pe(r,e){let t=S.get(r);if(t)return t;let o=v({kinds:[3],authors:[r],limit:1},e).then(s=>le(ce(s)).slice(0,ie)).catch(()=>(S.delete(r),[]));return S.set(r,o),o}function he(r,e,t){let o=r.trim().toLowerCase();if(!o)return 0;let s=[t?.display_name,t?.name,u(e,t)].filter(n=>typeof n=="string").map(n=>n.toLowerCase());if(s.some(n=>n.startsWith(o)))return 0;if(s.some(n=>n.split(/\s+/).some(i=>i.startsWith(o))))return 1;if(s.some(n=>n.includes(o))||t?.nip05?.toLowerCase().includes(o))return 2}function ue(r,e,t){return e.flatMap((o,s)=>{let n=t.get(o),i=he(r,o,n);return i===void 0?[]:[{pubkey:o,profile:n??{},rank:i,at:s}]}).sort((o,s)=>o.rank-s.rank||o.at-s.at).map(({pubkey:o,profile:s})=>({pubkey:o,profile:s}))}function x(...r){let e=new Set;return r.flat().filter(({pubkey:t})=>!e.has(t)&&!!e.add(t))}async function L(r,e={}){let t=e.self??N(),o=e.waitMs??ae,s=t?await Y(pe(t,e.relays),o,[]):[],n=[...new Set([...e.known??[],...s])].filter(h=>h!==t),i=O(n,e.relays?{relays:e.relays}:{});await Y(i,o,void 0);let c=new Map(n.flatMap(h=>{let w=M(h);return w?[[h,w]]:[]})),d=new Set(e.known??[]),$=new Set(s),te=h=>d.has(h)?"known":$.has(h)?"follows":void 0,F=ue(r,n,c).map(h=>{let w=te(h.pubkey);return w?{...h,relation:w}:h});return x(F.filter(h=>h.relation==="known"),F).slice(0,e.limit??V)}async function G(r,e={}){let[t,o]=await Promise.all([L(r,e),_(r,e.searchRelays?{relays:e.searchRelays}:{}).catch(()=>[])]);return x(t,o).slice(0,e.limit??V)}var E=/^[0-9a-f]{64}$/,B=r=>typeof r=="object"&&r!==null&&typeof Reflect.get(r,"pubkey")=="string"&&E.test(Reflect.get(r,"pubkey")),R=r=>(Array.isArray(r)?r:[r]).filter(B),g=r=>{let e=r.trim().replace(/^nostr:/,"");if(E.test(e.toLowerCase()))return{pubkey:e.toLowerCase()};let t=D(e);if(!t)return;let[o]=t.relays;return o?{pubkey:t.pubkey,relay:o}:{pubkey:t.pubkey}},A=r=>{let e=r?.metadata?.roles;return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]},fe=r=>r.role?["p",r.pubkey,r.relay??"",r.role]:r.relay?["p",r.pubkey,r.relay]:["p",r.pubkey],me=(r,e="p")=>{let t=new Set,o=[];for(let[s,n,i,c]of r)s!==e||!n||!E.test(n)||t.has(n)||(t.add(n),o.push({pubkey:n,...i?{relay:i}:{},...c?{role:c}:{}}));return o},de=(r,e)=>r.some(t=>t.pubkey===e.pubkey)?r.map(t=>t.pubkey===e.pubkey?{...t,...e}:t):[...r,e],Ne=(r,e)=>r.filter(t=>t.pubkey!==e),ye=r=>{let e=[];for(let[,t=""]of r.matchAll(/nostr:((?:npub1|nprofile1)[02-9ac-hj-np-z]+)/gi)){let o=g(t);o&&!e.some(s=>s.pubkey===o.pubkey)&&e.push(o)}return e},_e=(r,e)=>{let t=k(r);if(!t)return;let o=u(r,e);return{label:o,insert:`nostr:${t}`,showAs:`@${o}`,detail:b(r,e),...e.picture?{image:e.picture}:{}}},we=r=>{let e=r.metadata?.searchRelays;return Array.isArray(e)?e.filter(t=>typeof t=="string"):void 0},X=(r,e,t)=>({success:!1,error:{field:r.id,message:e,code:t}}),Ce={id:"profile",type:"profile",validate:(r,e)=>{let t=Array.isArray(r)?r:[r];if(!t.every(B))return X(e,"Pick people from the list","INVALID_PERSON");let o=e.metadata?.max;return typeof o=="number"&&t.length>o?X(e,`At most ${o} people`,"TOO_MANY_PEOPLE"):{success:!0,data:void 0}},formatValue:r=>R(r).map(e=>e.role?`${e.pubkey.slice(0,8)} (${e.role})`:e.pubkey.slice(0,8)).join(", "),jsonSchema:K,parseJson:H,serializeValue:()=>"",extraTags:r=>R(r).map(fe),textareaCompletion:{trigger:"@",search:async(r,e)=>{let t=we(e);return(await G(r,t?{searchRelays:t}:{})).flatMap(({pubkey:s,profile:n})=>_e(s,n)??[])}},enrichFormData:(r,e)=>{let t=e.attachTo?r[e.attachTo]:void 0;if(typeof t!="string")return{};let o=ye(t).reduce(de,R(r[e.id]));return o.length>0?{[e.id]:o}:{}},resolveFromTags:(r,e)=>{let t=Array.isArray(e.mapTo)?e.mapTo[0]:e.mapTo;return me(r,t?.tagName??"p")}};var Q={searchPlaceholder:"Search by name, or paste an npub",searching:"Searching\u2026",noResults:"Nobody found",searchFailed:r=>`Search failed: ${r}`,role:"Role",rolePlaceholder:"Role (optional)",remove:r=>`Remove ${r}`,known:"Known",follows:"Following"};var T=r=>r?.picture?p`<img class="avatar np-avatar" part="avatar" src=${r.picture} alt="" loading="lazy" />`:p`<span class="avatar np-avatar" part="avatar" aria-hidden="true"></span>`,Ue=(r,e,t)=>p`
  ${T(e)}
  <span class="name">${u(r,e)}</span>
  ${t?p`<span class="role">${t}</span>`:f}
`;var Z=I`
  :host {
    display: block;
    font-size: var(--np-text-md);
  }

  .people {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
  }

  .person {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .avatar {
    width: 1.75rem;
    height: 1.75rem;
    background: var(--np-color-surface-container-highest);
  }

  .name {
    font-weight: 500;
    color: var(--np-color-on-surface);
  }

  .role {
    color: var(--np-color-on-surface-variant);
  }

  .role-input {
    width: 9rem;
    min-height: 2.25em;
  }

  .search {
    position: relative;
    margin-top: 0.375rem;
  }

  .results {
    position: absolute;
    z-index: 10;
    left: 0;
    right: 0;
    top: calc(100% + 0.25rem);
    max-height: 16rem;
    overflow-y: auto;

  }

  .result {
    width: 100%;
    height: auto;
    min-height: 3em;
    text-align: start;
  }

  /* A name and what tells it apart, each on one line, cut with … */
  .who {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .who > * {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .detail {
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
  }

  .mark {
    flex: none;
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-xs);
  }


  .note {
    padding: 0.375rem 0.5rem;
    color: var(--np-color-on-surface-variant);
  }
`;var l=function(r,e,t,o){var s=arguments.length,n=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(r,e,t,o);else for(var c=r.length-1;c>=0;c--)(i=r[c])&&(n=(s<3?i(n):s>3?i(e,t,n):i(e,t))||n);return s>3&&n&&Object.defineProperty(e,t,n),n},ge=350,ee=12,a=class extends j{constructor(){super(...arguments),this.known=[],this.exclude=[],this.messages={},this._query="",this._open=!1,this._near=[],this._found=[],this._searching=!1,this._error="",this._active=0,this._lookups=0}static{this.styles=[...U,Z]}get _m(){return{...Q,...this.messages}}get _selfItem(){let{self:e,selfLabel:t}=this,o=this._query.trim().toLowerCase();return!e||!t||o&&!t.toLowerCase().includes(o)?[]:[{pubkey:e,profile:{}}]}get _items(){let e=new Set(this.exclude);return x(this._selfItem,this._near,this._found).filter(t=>!e.has(t.pubkey)).slice(0,ee)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer)}_pick(e){this.dispatchEvent(new CustomEvent("np-person-pick",{detail:e,bubbles:!0,composed:!0})),this._query="",this._found=[],this._active=0,this._lookUp("")}async _lookUp(e){let t=++this._lookups;clearTimeout(this._timer),this._error="",this._found=[],this._active=0;let o=e.trim().length>=2;this._searching=o,o&&(this._timer=setTimeout(()=>{this._search(e,t)},ge));let s={known:this.known,...this.self?{self:this.self}:{}},n=await L(e,{...s,limit:ee+this.exclude.length});t===this._lookups&&(this._near=n)}async _search(e,t){try{let o=n=>{t===this._lookups&&(this._found=n)},s=await _(e,{...this.searchRelays?{relays:this.searchRelays}:{},onFound:o});t===this._lookups&&(this._found=s)}catch(o){t===this._lookups&&(this._error=this._m.searchFailed(o instanceof Error?o.message:String(o)))}finally{t===this._lookups&&(this._searching=!1)}}_onInput(e){this._query=e,this._open=!0;let t=g(e);if(t){this._pick({pubkey:t.pubkey});return}this._lookUp(e)}_onFocus(){this._open=!0,this._lookUp(this._query)}_onKey(e){let t=this._items;if(e.key==="Escape"&&this._open)e.stopPropagation(),this._open=!1;else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault(),this._open=!0;let o=e.key==="ArrowDown"?1:-1;this._active=(this._active+o+t.length)%Math.max(t.length,1)}else if(e.key==="Enter"&&this._open&&t[this._active]){e.preventDefault();let{pubkey:o,profile:s}=t[this._active];this._pick({pubkey:o,profile:s})}}_note(e){return p`<div class="note">${e}</div>`}_row({pubkey:e,profile:t,relation:o},s){let n=this._m,i=e===this.self&&!!this.selfLabel,c=i?"":o==="known"?this.knownLabel??n.known:o==="follows"?n.follows:"";return p`<button
      type="button"
      class="result np-menu-item ${s===this._active?"np-active":""}"
      role="option"
      id=${`person-${s}`}
      aria-selected=${s===this._active?"true":"false"}
      tabindex="-1"
      @mousedown=${d=>d.preventDefault()}
      @click=${()=>this._pick({pubkey:e,profile:t})}
    >
      ${T(t)}
      <span class="who">
        <span class="name">${i?this.selfLabel:u(e,t)}</span>
        ${i?f:p`<span class="detail">${b(e,t)}</span>`}
      </span>
      ${c?p`<span class="mark">${c}</span>`:f}
    </button>`}_renderList(){let e=this._m,t=this._items;return this._open?t.length===0?this._error?p`<div class="results np-menu" part="menu">${this._note(this._error)}</div>`:this._searching?p`<div class="results np-menu" part="menu">${this._note(e.searching)}</div>`:this._query.trim().length<2?f:p`<div class="results np-menu" part="menu">${this._note(e.noResults)}</div>`:p`<div class="results np-menu" part="menu" role="listbox" id="people">
      ${t.map((o,s)=>this._row(o,s))}
      ${this._searching?this._note(e.searching):f}
      ${this._error?this._note(this._error):f}
    </div>`:f}render(){let e=this.placeholder??this._m.searchPlaceholder;return p`<div class="search">
      <input
        class="np-input"
        part="input"
        type="search"
        role="combobox"
        autocomplete="off"
        aria-autocomplete="list"
        aria-controls="people"
        aria-expanded=${this._open&&this._items.length>0?"true":"false"}
        aria-activedescendant=${this._open&&this._items.length>0?`person-${this._active}`:""}
        placeholder=${e}
        aria-label=${e}
        .value=${z(this._query)}
        @input=${t=>this._onInput(t.target.value)}
        @focus=${()=>this._onFocus()}
        @blur=${()=>{this._open=!1}}
        @keydown=${t=>this._onKey(t)}
      />
      ${this._renderList()}
    </div>`}};l([m({attribute:!1})],a.prototype,"known",void 0);l([m({attribute:!1})],a.prototype,"exclude",void 0);l([m()],a.prototype,"self",void 0);l([m({attribute:!1})],a.prototype,"searchRelays",void 0);l([m({attribute:!1})],a.prototype,"messages",void 0);l([m()],a.prototype,"placeholder",void 0);l([m()],a.prototype,"selfLabel",void 0);l([m()],a.prototype,"knownLabel",void 0);l([y()],a.prototype,"_query",void 0);l([y()],a.prototype,"_open",void 0);l([y()],a.prototype,"_near",void 0);l([y()],a.prototype,"_found",void 0);l([y()],a.prototype,"_searching",void 0);l([y()],a.prototype,"_error",void 0);l([y()],a.prototype,"_active",void 0);a=l([q("np-people-search")],a);export{u as a,R as b,A as c,de as d,Ne as e,Ce as f,Q as g,Ue as h,Z as i,a as j};
//# sourceMappingURL=chunk-ISLIUOYP.js.map
