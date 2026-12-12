import{a as N,b,c as g}from"./chunk-7LX2HQV7.js";import{b as j,i as u,k as A,n as $,o as w,q as E}from"./chunk-X2CHNC7R.js";import{a as x}from"./chunk-P3T2ZQMY.js";import{L as y,N as _,b as n,f as S,h as d,i as a,j as v}from"./chunk-YBRLNX5A.js";import{Ja as h}from"./chunk-V7ZTH4LS.js";var c=function(l,t,r,o){var p=arguments.length,e=p<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(l,t,r,o);else for(var s=l.length-1;s>=0;s--)(i=l[s])&&(e=(p<3?i(e):p>3?i(t,r,e):i(t,r))||e);return p>3&&e&&Object.defineProperty(t,r,e),e},f=class extends _{constructor(){super(...arguments),this.messages={},this._profiles=new Map}static{this.styles=[...y,g]}get _m(){return{...N,...this.messages}}get _people(){return u(this.value)}updated(t){if(!t.has("value"))return;let r=this._people.map(o=>o.pubkey).filter(o=>!this._profiles.has(o));r.length!==0&&h(r).then(o=>{o.size>0&&(this._profiles=new Map([...this._profiles,...o]))})}_emit(t){this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:t.length>0?t:void 0},bubbles:!0,composed:!0}))}_pick({pubkey:t,profile:r}){r&&(this._profiles=new Map([...this._profiles,[t,r]])),this._emit($(this._people,{pubkey:t}))}render(){let t=this._m,r=A(this.field),o=this.field?.metadata?.searchRelays,p=Array.isArray(o)?o.filter(e=>typeof e=="string"):void 0;return n`
      <div class="people">
        ${this._people.map(e=>{let i=this._profiles.get(e.pubkey),s=j(e.pubkey,i);return n`
            <div class="person">
              ${b(e.pubkey,i)}
              <input
                class="role-input np-input"
                part="input"
                list="np-profile-roles"
                aria-label=${t.role}
                placeholder=${t.rolePlaceholder}
                .value=${e.role??""}
                @change=${M=>{let O=M.target.value.trim(),{role:k,...R}=e;this._emit($(w(this._people,e.pubkey),O?{...R,role:O}:R))}}
              />
              <button
                type="button"
                class="remove np-icon-button"
                part="button"
                aria-label=${t.remove(s)}
                @click=${()=>this._emit(w(this._people,e.pubkey))}
              >
                ×
              </button>
            </div>
          `})}
      </div>
      <datalist id="np-profile-roles">
        ${r.map(e=>n`<option value=${e}></option>`)}
      </datalist>
      <np-people-search
        .exclude=${this._people.map(e=>e.pubkey)}
        .searchRelays=${p}
        .messages=${this.messages}
        exportparts="input, menu"
        @np-person-pick=${e=>this._pick(e.detail)}
      ></np-people-search>
    `}};c([a({type:Array})],f.prototype,"value",void 0);c([a({type:Object})],f.prototype,"field",void 0);c([a({type:Object})],f.prototype,"messages",void 0);c([v()],f.prototype,"_profiles",void 0);f=c([d("np-profile-input")],f);var P=function(l,t,r,o){var p=arguments.length,e=p<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(l,t,r,o);else for(var s=l.length-1;s>=0;s--)(i=l[s])&&(e=(p<3?i(e):p>3?i(t,r,e):i(t,r))||e);return p>3&&e&&Object.defineProperty(t,r,e),e},m=class extends _{constructor(){super(...arguments),this._profiles=new Map}static{this.styles=[...y,g]}updated(t){if(!t.has("value"))return;let r=u(this.value);r.length!==0&&h(r.map(o=>o.pubkey),{hints:r.flatMap(o=>o.relay?[o.relay]:[])}).then(o=>{this._profiles=o})}render(){let t=u(this.value);return t.length===0?S:n`<div class="people">
      ${t.map(r=>n`<div class="person">
          ${b(r.pubkey,this._profiles.get(r.pubkey),r.role)}
        </div>`)}
    </div>`}};P([a({type:Array})],m.prototype,"value",void 0);P([a({type:Object})],m.prototype,"field",void 0);P([v()],m.prototype,"_profiles",void 0);m=P([d("np-profile-view")],m);x.register({...E,inputTagName:"np-profile-input",viewTagName:"np-profile-view"});export{f as a,m as b};
//# sourceMappingURL=chunk-2ULZP7OU.js.map
