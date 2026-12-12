(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{c as d,m,n as f,o as h,p as l,q as _}from"./chunk-AS4TUA32.js";var u={copy:"Copy",copied:"Copied",failed:"Couldn't copy"};var s=function(r,t,o,n){var p=arguments.length,e=p<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,o):n,c;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(r,t,o,n);else for(var a=r.length-1;a>=0;a--)(c=r[a])&&(e=(p<3?c(e):p>3?c(t,o,e):c(t,o))||e);return p>3&&e&&Object.defineProperty(t,o,e),e},y=1500,b=async r=>typeof navigator>"u"||!navigator.clipboard?!1:navigator.clipboard.writeText(r).then(()=>!0).catch(()=>!1),i=class extends f{constructor(){super(...arguments),this.text=""}static{this.styles=[...m]}get _m(){return{...u,...this.messages}}async _copy(){let t=await b(this.text);this._result=t,this.dispatchEvent(new CustomEvent("np-copied",{detail:{ok:t},bubbles:!0,composed:!0})),clearTimeout(this._timer),this._timer=setTimeout(()=>{this._result=void 0},y)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer)}render(){let t=this._m,o=this._result===void 0?this.label??t.copy:this._result?t.copied:t.failed;return d`<button
      type="button"
      class="np-button np-small"
      part="button"
      aria-live="polite"
      ?disabled=${!this.text}
      @click=${()=>this._copy()}
    >
      ${o}
    </button>`}};s([l()],i.prototype,"text",void 0);s([l()],i.prototype,"label",void 0);s([l({attribute:!1})],i.prototype,"messages",void 0);s([_()],i.prototype,"_result",void 0);i=s([h("np-copy")],i);export{b as a};
//# sourceMappingURL=chunk-R5BGWEVQ.js.map
