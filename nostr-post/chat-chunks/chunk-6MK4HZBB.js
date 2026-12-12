(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as B}from"./chunk-HX42NYLF.js";import{a as E,b as U,c as Y}from"./chunk-D3WNQLMN.js";import{b as v,c as m,g as k,i as K,m as _,n as N,o as T,p,q as z,r as G}from"./chunk-AS4TUA32.js";import{a as M,d as C}from"./chunk-5TDOFC73.js";import{U as R,X as w,ba as O,ca as $,ga as x,ha as D,ja as P,ka as A,na as S}from"./chunk-ZHUS66SM.js";var Z=t=>[t.mapTo].flat(),ne=(t,e)=>!$(e)&&Z(t).some(s=>s.kind===e&&s.target==="tag"&&s.tagName==="a")&&Z(t).some(s=>s.kind===e&&s.target==="content"),W=t=>{if(typeof t=="string")return t.trim()!=="";let e=Array.isArray(t)?t:[t];return e.length>0&&e.every(s=>typeof s=="string"?s.trim()!=="":typeof s=="object"&&s)},I=t=>{if(typeof t=="string")return t.startsWith("30818:")?t:void 0;let e=t;if(e&&typeof e.dTag=="string"&&e.dTag&&typeof e.resolvedPubkey=="string"&&e.resolvedPubkey)return`30818:${e.resolvedPubkey}:${e.dTag}`;let s=e?.wikiEntity;if(s&&typeof s.dTag=="string"&&typeof s.pubkey=="string")return`30818:${s.pubkey}:${s.dTag}`};function L(t){return(Array.isArray(t)?t:[t]).flatMap(e=>I(e)??[])}var oe=t=>typeof t=="string"&&/^https?:\/\/[^\s(),]+$/.test(t),ie=t=>{if(I(t)||typeof t!="object"||!t)return;let{displayName:e,externalIds:s}=t,n=typeof e=="string"?e.replace(/\s+/g," ").trim():"",r=Array.isArray(s)?s.filter(oe):[];return n?{name:n,links:r}:void 0};function ae(t,e){let s=A(t);return(Array.isArray(e)?e:[e]).flatMap(n=>{let r=I(n);if(r){let a=M(r);return a?[`${s}: nostr:${a}`]:[]}let o=ie(n);return o?[`${s}: ${o.name}${o.links.length?` (${o.links.join(", ")})`:""}`]:[]})}var q=/^(.+?):\s*nostr:(naddr1[02-9ac-hj-np-z]+)\s*$/i;var ce=/^(.+?):\s*(\S.*?)(?:\s*\((https?:\/\/[^\s(),]+(?:,\s*https?:\/\/[^\s(),]+)*)\))?$/,J=(t,e)=>{let[,s="",n="",r=""]=t.match(ce)??[],o=e.find(a=>A(a)===s.trim());if(!(!o||!n))return{field:o,named:{name:n,links:r?r.split(/,\s*/):[]}}};function de(t,e){let s=t.split(`
`),n=c=>q.test(c)||!!J(c,e),r=s.length;for(;r>0&&n(s[r-1]?.trim()??"");)r--;let o=new Map,a=new Map,i=(c,l,f)=>c.set(l,[...c.get(l)??[],f]),d=0;for(let c of s.slice(r).map(l=>l.trim())){let[,l="",f=""]=c.match(q)??[],g=f?void 0:J(c,e);if(g&&i(a,g.field.id,g.named),!f)continue;let F=C(f),V=e.find(re=>A(re)===l.trim())??e[d++];F&&V&&i(o,V.id,F)}return{text:s.slice(0,r).join(`
`).trimEnd(),roles:o,named:a}}function Q(t,e){let s=i=>typeof i=="object"&&i!==null,n=i=>Array.isArray(i)&&i.length===0,r=i=>{let d=e[i.id];return i.type==="ref"||(Array.isArray(d)?d.some(s):s(d))},o=t.filter(i=>!r(i)).map(i=>e[i.id]).filter(i=>i!=null&&!n(i)).map(i=>Array.isArray(i)?i.join(", "):i),a=t.filter(r).flatMap(i=>ae(i,e[i.id]));return[...o,...a].join(`
`)}var H=(t,e)=>t.type==="ref"||t.metadata?.linkOnly===!0?L(e)[0]??e:e,pe=t=>{let[,e="",...s]=t.split(":"),n=s.join(":");return{dTag:n,resolvedPubkey:e,externalIds:[],wikiEntity:{pubkey:e,dTag:n}}},le=({name:t,links:e})=>({dTag:"",resolvedPubkey:"",externalIds:e,displayName:t,unlinked:!0}),fe=(t,e)=>{let s=new Set(e.flatMap(r=>r.links)),n=t.flatMap(r=>r[0]==="i"&&r[1]&&!s.has(r[1])?[r[1]]:[]);return n.length?[{dTag:"",resolvedPubkey:"",externalIds:n,unlinked:!0}]:[]};function Ee(t,e){let s=e.filter(c=>ne(c,t.kind));if(s.length===0)return{text:t.content,values:{},tags:t.tags};let{text:n,roles:r,named:o}=de(t.content,s),a={};for(let c of s){let l=o.get(c.id)??[],f=[...(r.get(c.id)??[]).map(pe),...l.map(le)];f.length!==0&&(a[c.id]=c.metadata?.multiple?[...f,...fe(t.tags,l)]:f[0])}let i=new Set([...r.values()].flat()),d=t.tags.filter(c=>!(c[0]==="a"&&i.has(c[1]??"")));return{text:n,values:a,tags:d}}function X(t,e){switch(t.type){case"string":if(typeof e!="string"&&!Array.isArray(e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a string or string array`,code:"INVALID_TYPE"}};if(Array.isArray(e)&&e.some(s=>typeof s!="string"))return{success:!1,error:{field:t.id,message:`Field "${t.id}" array must contain only strings`,code:"INVALID_TYPE"}};break;case"number":if(typeof e!="number"||Number.isNaN(e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a valid number`,code:"INVALID_TYPE"}};break;case"boolean":if(typeof e!="boolean")return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a boolean`,code:"INVALID_TYPE"}};break;case"enum":if(!w(t,e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be one of: ${t.options?.map(R).join(", ")}`,code:"INVALID_ENUM_VALUE"}};break;case"geo":if(typeof e=="object"&&e!==null&&"geohash"in e){if(!E(e.geohash))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must contain a valid geohash`,code:"INVALID_GEO"}}}else if(!E(e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a valid geohash string`,code:"INVALID_GEO"}};break;case"ref":if(!W(e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a reference`,code:"INVALID_REF"}};break;case"date":{let s=typeof e=="object"&&e!==null?Reflect.get(e,"start"):"";if(typeof s!="string"||s.trim()==="")return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a date`,code:"INVALID_DATE"}};break}case"profile":{if(!(Array.isArray(e)?e:[e]).every(r=>{let o=typeof r=="object"&&r!==null?Reflect.get(r,"pubkey"):"";return typeof o=="string"&&/^[0-9a-f]{64}$/.test(o)}))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must name people by their public key`,code:"INVALID_PROFILE"}};break}case"object":{if(!(Array.isArray(e)?e:[e]).every(n=>typeof n=="object"&&n!==null&&!Array.isArray(n)))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be an object or a list of objects`,code:"INVALID_TYPE"}};break}}return{success:!0,data:void 0}}var ue=(t,e,s={})=>{let n=[],r=x(t,s);for(let o of t.fields){let a=r.length===0||O(o).some(i=>r.includes(i.kind));o.required&&a&&!(o.id in e)&&n.push({field:o.id,message:`Required field "${o.id}" is missing`,code:"MISSING_REQUIRED_FIELD"})}for(let[o,a]of Object.entries(e)){let i=t.fields.find(c=>c.id===o);if(!i){n.push({field:o,message:`Unknown field "${o}" not in manifest`,code:"UNKNOWN_FIELD"});continue}let d=X(i,a);d.success||n.push(d.error)}return n.length>0?{success:!1,error:n}:{success:!0,data:void 0}},me=(t,e,s,n)=>{if(!(t<3e4||t>=4e4||e.some(o=>o.mapTo.tagName==="d"))){if(n!==void 0){s.push(["d",n]);return}s.push(["d",""])}},he=(t,e,s)=>{if(e.length===0)return $(t)?"{}":"";if(!$(t))return Q(e,s);let n={};for(let r of e){let o=s[r.id];if(o===void 0)continue;let a=H(r,o);r.mapTo.path?ke(n,r.mapTo.path,a):n[r.id]=a}return JSON.stringify(n)},j=(t,e,s,n,r)=>{let a=n.tagSerializer?.(s,r)??(r.type==="ref"?L(s)[0]:void 0)??Ae(s);if(!a)return;let i=Array.isArray(r.mapTo)?[]:r.mapTo.tagExtra??[];t.push([e,a,...i])},ge=(t,e,s,n)=>{let r=U(e);if(!r){j(t,"g",e,s,n);return}t.push(...Y(r))},ye=(t,e,s,n)=>{for(let r of t){let o=e[r.id];if(!(o===void 0||!r.mapTo.tagName)){if(Array.isArray(o)){for(let a of o)j(n,r.mapTo.tagName,a,s,r);continue}if(r.mapTo.tagName==="g"){ge(n,o,s,r);continue}j(n,r.mapTo.tagName,o,s,r)}}},be=(t,e,s,n)=>{if(s)for(let r of t){let o=e[r.id];if(o===void 0)continue;let a=s(o,r);if(a)for(let i of a)n.push(i)}},ee=t=>{let e=new Set,s=[];for(let n of t){let r=JSON.stringify(n);e.has(r)||(e.add(r),s.push(n))}return s},$e=(t,e,s,n)=>{let r=[],o=e.filter(d=>d.mapTo.target==="content"),a=e.filter(d=>d.mapTo.target==="tag");me(t,a,r,n.dTag);let i=he(t,o,s);return ye(a,s,n,r),be(a,s,n.extraTagsFn,r),n.manifestRef&&r.push(["a",n.manifestRef]),{kind:t,created_at:n.createdAt||Math.floor(Date.now()/1e3),tags:B(ee(r)),content:i,pubkey:n.pubkey||""}},Ae=t=>typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):typeof t=="object"&&t!==null?JSON.stringify(t):String(t),ke=(t,e,s)=>{let n=e.split("."),r=t;for(let o=0;o<n.length-1;o++){let a=n[o];a in r||(r[a]={}),r=r[a]}r[n[n.length-1]]=s},_e=t=>t,Ce=(t,e,s={})=>{let n=P(t);if(!n.success)return n;let r=ue(t,e,s);if(!r.success)return r;let o=x(t,s),a=t.linkManifest===!1?{...s,manifestRef:void 0}:s,i=[];for(let l of o){let f=D(t,l,o);if(f.length===0)continue;let g=$e(l,f,e,a);i.push(t.linkManifest===!1?g:{...g,tags:ee([...g.tags,...S(t.id)])})}return{success:!0,data:{events:_e(i),manifest:t,metadata:{createdAt:s.createdAt||Math.floor(Date.now()/1e3),sourceForm:e,addressableDTag:s.dTag}}}};var te=v`
  :host {
    display: block;
  }
  .drop {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--np-space-2);
    padding: var(--np-space-4) var(--np-space-3);
    border: 2px dashed var(--np-color-outline-variant);
    border-radius: var(--np-radius-sm);
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
    text-align: center;
  }
  .drop.over {
    border-color: var(--np-color-primary);
    background: color-mix(in srgb, var(--np-color-primary) 6%, transparent);
  }
  .drop .np-icon {
    width: 2em;
    height: 2em;
    color: var(--np-color-primary);
  }
  input[type='file'] {
    display: none;
  }
`,se=v`
  :host {
    display: block;
  }
  fieldset {
    margin: 0;
    padding: 0;
    border: 0;
  }
  legend {
    margin-bottom: var(--np-space-1);
    padding: 0;
    font-weight: 600;
  }
  .option {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0 var(--np-space-2);
    padding: var(--np-space-1) var(--np-space-1);
    border-radius: var(--np-radius-sm);
    cursor: pointer;
  }
  .option:hover {
    background: var(--np-color-surface-container-low);
  }
  .option input {
    grid-row: span 2;
    align-self: start;
    margin: 0.2em 0 0;
  }
  .description,
  .hint {
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
  }
  .hint {
    margin: var(--np-space-2) 0 0;
  }
`;var b=function(t,e,s,n){var r=arguments.length,o=r<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,s):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,s,n);else for(var i=t.length-1;i>=0;i--)(a=t[i])&&(o=(r<3?a(o):r>3?a(e,s,o):a(e,s))||o);return r>3&&o&&Object.defineProperty(e,s,o),o},Ne=0,y=class extends N{constructor(){super(...arguments),this.label="",this.hint="",this.value="",this.options=[],this.disabled=!1,this._name=`np-choice-${++Ne}`}static{this.styles=[..._,se]}_pick(e){this.value=e,this.dispatchEvent(new CustomEvent("change",{detail:e,bubbles:!0,composed:!0}))}render(){return m`<fieldset ?disabled=${this.disabled}>
        ${this.label?m`<legend>${this.label}</legend>`:k}
        ${this.options.map(e=>m`<label class="option">
            <input
              type="radio"
              name=${this._name}
              .value=${e.value}
              .checked=${e.value===this.value}
              @change=${()=>this._pick(e.value)}
            />
            <span>${e.label}</span>
            ${e.description?m`<span class="description">${e.description}</span>`:k}
          </label>`)}
      </fieldset>
      ${this.hint?m`<p class="hint">${this.hint}</p>`:k}`}};b([p()],y.prototype,"label",void 0);b([p()],y.prototype,"hint",void 0);b([p()],y.prototype,"value",void 0);b([p({attribute:!1})],y.prototype,"options",void 0);b([p({type:Boolean})],y.prototype,"disabled",void 0);y=b([T("np-choice-list")],y);var h=function(t,e,s,n){var r=arguments.length,o=r<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,s):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,s,n);else for(var i=t.length-1;i>=0;i--)(a=t[i])&&(o=(r<3?a(o):r>3?a(e,s,o):a(e,s))||o);return r>3&&o&&Object.defineProperty(e,s,o),o},u=class extends N{constructor(){super(...arguments),this.label="",this.hint="",this.accept="",this.multiple=!1,this.disabled=!1,this.pick="files",this._over=!1}static{this.styles=[..._,te]}_fire(e,s){this.dispatchEvent(new CustomEvent(e,{detail:s,bubbles:!0,composed:!0}))}_choose(){this.pick==="none"?this._fire("choose"):this._input?.click()}_drop(e){e.preventDefault(),this._over=!1;let s=[...e.dataTransfer?.files??[]];s.length>0&&!this.disabled&&this._fire("files",s)}render(){return m`<div
      class="drop ${this._over?"over":""}"
      @dragover=${e=>{this.disabled||(e.preventDefault(),this._over=!0)}}
      @dragleave=${()=>{this._over=!1}}
      @drop=${e=>this._drop(e)}
    >
      ${K("upload")}
      <button
        type="button"
        class="np-button np-filled np-small"
        part="button primary"
        ?disabled=${this.disabled}
        @click=${()=>this._choose()}
      >
        ${this.label}
      </button>
      ${this.hint?m`<span>${this.hint}</span>`:""}
      <input
        type="file"
        accept=${this.accept}
        ?multiple=${this.multiple}
        @change=${e=>{let s=e.target,n=[...s.files??[]];s.value="",n.length>0&&this._fire("files",n)}}
      />
    </div>`}};h([p()],u.prototype,"label",void 0);h([p()],u.prototype,"hint",void 0);h([p()],u.prototype,"accept",void 0);h([p({type:Boolean})],u.prototype,"multiple",void 0);h([p({type:Boolean})],u.prototype,"disabled",void 0);h([p()],u.prototype,"pick",void 0);h([z()],u.prototype,"_over",void 0);h([G("input[type=file]")],u.prototype,"_input",void 0);u=h([T("np-drop-zone")],u);export{L as a,de as b,Ee as c,Ce as d};
//# sourceMappingURL=chunk-6MK4HZBB.js.map
