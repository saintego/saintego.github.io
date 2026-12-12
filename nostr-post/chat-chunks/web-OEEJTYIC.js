(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{b as f,c as p,g as u,m as d,n as m,o as y,p as l,q as T}from"./chunk-AS4TUA32.js";import{a as w}from"./chunk-PIYJS5AJ.js";import"./chunk-AWPY6VAO.js";var h=e=>e.toLowerCase().replace(/^#+/,"").replace(/[^\w\u0080-\uffff-]/g,"").trim(),$=e=>/^[\d-]+$/.test(e),N=e=>{let t=e.match(/#[\w\u0080-\uffff][\w\u0080-\uffff-]*/g);return t?[...new Set(t.map(h).filter(r=>r&&!$(r)))]:[]},x={id:"hashtag",type:"string",enrichFormData:(e,t)=>{let r=t.metadata??{};if(r.autoExtract===!1)return{};let i=t.attachTo??r.autoExtractFrom;if(!i)return{};let s=typeof e[i]=="string"?e[i]:"";if(!s)return{};let n=Array.isArray(e[t.id])?e[t.id]:[],a=new Set(n),o=N(s).filter(A=>!a.has(A));return o.length?{[t.id]:[...n,...o]}:{}},validate:(e,t)=>{if(!Array.isArray(e))return{success:!1,error:{field:t.id,message:"Hashtags must be an array of strings",code:"INVALID_TYPE"}};let i=(t.metadata||{}).maxTags??20;if(e.length>i)return{success:!1,error:{field:t.id,message:`Maximum ${i} hashtags allowed`,code:"TOO_MANY_TAGS"}};for(let s of e)if(typeof s!="string"||s.trim().length===0)return{success:!1,error:{field:t.id,message:"Each hashtag must be a non-empty string",code:"INVALID_TAG"}};return{success:!0,data:void 0}},serializeValue:e=>Array.isArray(e)?e.join(","):String(e),deserializeValue:e=>e?e.split(",").map(h).filter(Boolean):[],formatValue:e=>Array.isArray(e)?e.map(t=>`#${t}`).join(" "):"",jsonSchema:()=>({type:"array",items:{type:"string",description:"A lowercase word or words joined by -, without #"}})};var V=f`
  :host {
    display: block;
  }
  .container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  /* Looks like np-input, with chips inside */
  .chip-box {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-2);
    align-items: center;
    min-height: 2.75em;
    padding: var(--np-space-1) var(--np-space-2);
    border: 1px solid var(--np-color-outline);
    border-radius: var(--np-radius-xs);
    background: var(--np-color-surface-container-lowest);
    cursor: text;
  }
  .chip-box:focus-within {
    border-color: var(--np-color-primary);
    box-shadow: inset 0 0 0 1px var(--np-color-primary);
  }

  .chip {
    border-color: transparent;
    background: var(--np-color-tertiary-container);
    color: var(--np-color-on-tertiary-container);
  }
  .chip .remove {
    background: none;
    border: none;
    cursor: pointer;
    color: inherit;
    padding: 0 2px;
    font-size: var(--np-text-lg);
    line-height: 1;
  }

  .inline-input {
    flex: 1;
    min-width: 100px;
    padding: 0.2rem;
    border: none;
    outline: none;
    background: transparent;
    color: inherit;
    font: inherit;
  }

  .suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
  }

`;var v=function(e,t,r,i){var s=arguments.length,n=s<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,r):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,r,i);else for(var o=e.length-1;o>=0;o--)(a=e[o])&&(n=(s<3?a(n):s>3?a(t,r,n):a(t,r))||n);return s>3&&n&&Object.defineProperty(t,r,n),n},c=class extends m{constructor(){super(...arguments),this.value=[],this.field=null,this.inputValue=""}static{this.styles=[...d,V]}get tags(){return Array.isArray(this.value)?this.value.filter(t=>typeof t=="string"):typeof this.value=="string"?this.value.split(/[\s,]+/).map(h).filter(t=>t.length>0):[]}get config(){return this.field?.metadata||{}}get maxTags(){return this.config.maxTags??20}get suggestions(){return(this.config.suggestions??[]).filter(t=>!this.tags.includes(t))}emitValue(t){this.value=t,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}addTags(t){let r=this.tags,i=t.split(/[,\s]+/).map(h).filter(s=>s.length>0&&!r.includes(s));i.length!==0&&(r.length+i.length>this.maxTags||(this.emitValue([...r,...i]),this.inputValue=""))}removeTag(t){this.emitValue(this.tags.filter(r=>r!==t))}handleKeydown(t){(t.key==="Enter"||t.key===",")&&(t.preventDefault(),this.addTags(this.inputValue)),t.key==="Backspace"&&this.inputValue===""&&this.tags.length>0&&this.emitValue(this.tags.slice(0,-1))}handleBlur(){this.inputValue.trim()&&this.addTags(this.inputValue)}focusInput(){this.shadowRoot?.querySelector(".inline-input")?.focus()}render(){let t=this.tags;return p`
      <div class="container">
        <div class="chip-box" @click=${this.focusInput}>
          ${t.map(r=>p`
              <span class="chip np-chip" part="chip">
                #${r}
                <button
                  type="button"
                  class="remove" part="button"
                  @click=${()=>this.removeTag(r)}
                >
                  ×
                </button>
              </span>
            `)}
          ${t.length<this.maxTags?p`
                <input
                  class="inline-input"
                  type="text"
                  placeholder=${t.length===0?"Add hashtags\u2026":""}
                  .value=${this.inputValue}
                  @input=${r=>{this.inputValue=r.target.value}}
                  @keydown=${this.handleKeydown}
                  @blur=${this.handleBlur}
                />
              `:u}
        </div>

        ${this.suggestions.length>0?p`
              <div class="suggestions">
                ${this.suggestions.map(r=>p`
                    <button
                      type="button"
                      class="np-chip" part="chip"
                      @click=${()=>this.addTags(r)}
                    >
                      #${r}
                    </button>
                  `)}
              </div>
            `:u}

        <div class="np-hint" part="hint">
          Press Enter or comma to add. #hashtags in your post content are
          auto-included.
        </div>
      </div>
    `}};v([l({type:Object})],c.prototype,"value",void 0);v([l({type:Object})],c.prototype,"field",void 0);v([T()],c.prototype,"inputValue",void 0);c=v([y("np-hashtag-input")],c);var b=function(e,t,r,i){var s=arguments.length,n=s<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,r):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,r,i);else for(var o=e.length-1;o>=0;o--)(a=e[o])&&(n=(s<3?a(n):s>3?a(t,r,n):a(t,r))||n);return s>3&&n&&Object.defineProperty(t,r,n),n},g=class extends m{constructor(){super(...arguments),this.value=[],this.field=null}static{this.styles=[...d,f`
    :host {
      display: block;
    }
    .tags {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      align-items: center;
      max-width: 100%;
    }
    .tag {
      border-color: transparent;
      background: var(--np-color-tertiary-container);
      color: var(--np-color-on-tertiary-container);
    }
  `]}render(){let t=Array.isArray(this.value)?this.value:[];return t.length===0?u:p`<div class="tags">${t.map(r=>p`<span class="tag np-chip" part="chip">#${r}</span>`)}</div>`}};b([l({type:Array})],g.prototype,"value",void 0);b([l({type:Object})],g.prototype,"field",void 0);g=b([y("np-hashtag-view")],g);w.register({...x,inputTagName:"np-hashtag-input",viewTagName:"np-hashtag-view"});export{c as NpHashtagInput,g as NpHashtagView,x as hashtagPlugin};
//# sourceMappingURL=web-OEEJTYIC.js.map
