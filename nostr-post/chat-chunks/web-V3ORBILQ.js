(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{b as u,c as p,m as f,n as h,o as d,p as l}from"./chunk-AS4TUA32.js";import{a as x}from"./chunk-PIYJS5AJ.js";import"./chunk-AWPY6VAO.js";var g={id:"stars",type:"number",validate:(n,t)=>{if(typeof n!="number")return{success:!1,error:{field:t.id,message:"Rating must be a number",code:"INVALID_TYPE"}};let e=t.metadata||{},s=e.min??1,a=e.max??5,r=e.step&&e.step>0?e.step:void 0;if(n<s||n>a)return{success:!1,error:{field:t.id,message:`Rating must be between ${s} and ${a}`,code:"OUT_OF_RANGE"}};if(r){let i=s+Math.round((n-s)/r)*r;if(Math.abs(i-n)>1e-8)return{success:!1,error:{field:t.id,message:`Rating must use step ${r}`,code:"INVALID_VALUE"}}}return{success:!0,data:void 0}},jsonSchema:n=>{let t=n.metadata||{};return{type:"number",description:`From ${t.min??1} to ${t.max??5}`}},formatValue:n=>typeof n!="number"?"0":"\u2605".repeat(n)+"\u2606".repeat(Math.max(0,5-n)),serializeValue:(n,t)=>{let e=typeof n=="number"?n:0,a=(t?.metadata||{}).max??5;return`${e.toString()}/${a}`},deserializeValue:n=>n.includes("/")?Number(n.split("/")[0]):Number(n)};var v=function(n,t,e,s){var a=arguments.length,r=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(n,t,e,s);else for(var o=n.length-1;o>=0;o--)(i=n[o])&&(r=(a<3?i(r):a>3?i(t,e,r):i(t,e))||r);return a>3&&r&&Object.defineProperty(t,e,r),r},c=class extends h{constructor(){super(...arguments),this.value=0,this.field=null}static{this.styles=[...f,u`
    :host {
      display: block;
    }

    .stars-row {
      display: flex;
      align-items: center;
      gap: 0.125rem;
      flex-wrap: wrap;
    }

    .star {
      font-size: var(--np-text-2xl);
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0.125rem;
      transition:
        transform 0.1s,
        color 0.15s;
      line-height: 1;
      position: relative;
      width: 1.75rem;
      height: 1.75rem;
    }

    .star:hover {
      transform: scale(1.2);
    }

    .star-glyph {
      position: absolute;
      inset: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      user-select: none;
    }

    .star-bg {
      color: var(--np-color-outline-variant);
    }

    .star-fill {
      color: var(--np-color-rating);
      overflow: hidden;
      white-space: nowrap;
    }

    .value-label {
      margin-left: 0.5rem;
      font-size: var(--np-text-md);
      color: var(--np-color-on-surface-variant);
    }

    .value-input {
      margin-left: 0.5rem;
      width: 5rem;
      min-height: 2.25em;
      padding: var(--np-space-1) var(--np-space-2);
    }
  `]}get config(){return this.field?.metadata||{}}get max(){return this.config.max??5}get min(){return this.config.min??1}get step(){let t=this.config.step??1;return t>0?t:1}clampAndSnap(t){let e=Math.min(this.max,Math.max(this.min,t)),s=this.min+Math.round((e-this.min)/this.step)*this.step;return Number(s.toFixed(10))}emitValue(t){this.value=t,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}selectStar(t,e){if(this.step>=1){this.emitValue(this.clampAndSnap(e));return}let a=t.currentTarget.getBoundingClientRect(),r=Math.min(a.width,Math.max(0,t.clientX-a.left)),i=a.width>0?r/a.width:1,o=e-1+i;this.emitValue(this.clampAndSnap(o))}onManualInput(t){let e=t.target,s=Number.parseFloat(e.value);Number.isNaN(s)||this.emitValue(this.clampAndSnap(s))}fillPercent(t){let e=this.value-(t-1);return Math.max(0,Math.min(1,e))*100}render(){let t=[];for(let e=1;e<=this.max;e++){let s=this.fillPercent(e);t.push(p`
        <button
          type="button"
          class="star"
          @click=${a=>this.selectStar(a,e)}
          title="${e} star${e>1?"s":""}"
        >
          <span class="star-glyph star-bg">★</span>
          <span class="star-glyph star-fill" style="width: ${s}%">★</span>
        </button>
      `)}return p`
      <div class="stars-row">
        ${t}
        <input
          class="value-input np-input"
          part="input"
          type="number"
          min="${this.min}"
          max="${this.max}"
          step="${this.step}"
          .value=${String(this.value||"")}
          @input=${this.onManualInput}
          aria-label="Rating value"
        />
        ${this.config.showNumber?p`<span class="value-label">${this.value}/${this.max}</span>`:""}
      </div>
    `}};v([l({type:Number})],c.prototype,"value",void 0);v([l({type:Object})],c.prototype,"field",void 0);c=v([d("np-stars-input")],c);var b=function(n,t,e,s){var a=arguments.length,r=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(n,t,e,s);else for(var o=n.length-1;o>=0;o--)(i=n[o])&&(r=(a<3?i(r):a>3?i(t,e,r):i(t,e))||r);return a>3&&r&&Object.defineProperty(t,e,r),r},m=class extends h{constructor(){super(...arguments),this.value=0,this.field=null}static{this.styles=[...f,u`
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
    }

    .stars {
      display: inline-flex;
      gap: 0.0625rem;
    }

    .star {
      font-size: var(--np-text-xl);
      line-height: 1;
    }

    .active {
      color: var(--np-color-rating);
    }

    .inactive {
      color: var(--np-color-outline-variant);
    }

    .rating-text {
      font-size: var(--np-text-md);
      color: var(--np-color-on-surface-variant);
      margin-left: 0.25rem;
    }
  `]}get config(){return this.field?.metadata||{}}render(){let t=this.config.max??5,e=typeof this.value=="number"?this.value:0,s=[];for(let a=1;a<=t;a++){let r=a<=e;s.push(p`<span class="star ${r?"active":"inactive"}"
          >${r?"\u2605":"\u2606"}</span
        >`)}return p`
      <span class="stars">${s}</span>
      <span class="rating-text">${e}/${t}</span>
    `}};b([l({type:Number})],m.prototype,"value",void 0);b([l({type:Object})],m.prototype,"field",void 0);m=b([d("np-stars-view")],m);x.register({...g,inputTagName:"np-stars-input",viewTagName:"np-stars-view"});export{c as NpStarsInput,m as NpStarsView,g as starsPlugin};
//# sourceMappingURL=web-V3ORBILQ.js.map
