import{L as g,N as b,a as h,b as c,h as u,i as s,k as m}from"./chunk-YBRLNX5A.js";var n=function(l,o,i,p){var r=arguments.length,t=r<3?o:p===null?p=Object.getOwnPropertyDescriptor(o,i):p,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(l,o,i,p);else for(var d=l.length-1;d>=0;d--)(a=l[d])&&(t=(r<3?a(t):r>3?a(o,i,t):a(o,i))||t);return r>3&&t&&Object.defineProperty(o,i,t),t},e=class extends b{constructor(){super(...arguments),this.label="",this.heading="",this.variant="tonal"}static{this.styles=[...g,h`
      :host {
        display: inline-block;
      }
      np-dialog::part(dialog) {
        width: min(44rem, 100vw - 2rem);
      }
    `]}open(){this._dialog?.showModal(),this.dispatchEvent(new Event("np-open"))}close(){this._dialog?.close()}render(){return c`<button
        type="button"
        class="np-button np-${this.variant}"
        part="button"
        @click=${()=>this.open()}
      >
        ${this.label}
      </button>
      <np-dialog
        heading=${this.heading||this.label}
        backdrop-close
        exportparts="dialog, header"
        @close=${()=>this.dispatchEvent(new Event("close"))}
      >
        <slot></slot>
      </np-dialog>`}};n([s()],e.prototype,"label",void 0);n([s()],e.prototype,"heading",void 0);n([s()],e.prototype,"variant",void 0);n([m("np-dialog")],e.prototype,"_dialog",void 0);e=n([u("np-dialog-button")],e);
//# sourceMappingURL=chunk-FEPHOR6Z.js.map
