(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{c as h,m as f,n as u,o as g,p as r,r as _}from"./chunk-AS4TUA32.js";var c={close:"Close"};var n=function(l,t,e,o){var p=arguments.length,s=p<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(l,t,e,o);else for(var d=l.length-1;d>=0;d--)(a=l[d])&&(s=(p<3?a(s):p>3?a(t,e,s):a(t,e))||s);return p>3&&s&&Object.defineProperty(t,e,s),s},m=(l,t,e)=>{let o=l.getBoundingClientRect();return t<o.left||t>o.right||e<o.top||e>o.bottom},i=class extends u{constructor(){super(...arguments),this.heading="",this.open=!1,this.backdropClose=!1,this._pressedOutside=!1}static{this.styles=[...f]}get _m(){return{...c,...this.messages}}showModal(){this.open=!0}close(){this.open=!1}updated(){let t=this._dialog;t&&(this.open&&!t.open?t.showModal():!this.open&&t.open&&t.close())}_onClose(){this._dialog?.open||(this.open=!1,this.dispatchEvent(new Event("close")))}_onPointerDown(t){this._pressedOutside=t.target===this._dialog&&m(this._dialog,t.clientX,t.clientY)}_onClick(t){let e=this._dialog,o=this._pressedOutside;this._pressedOutside=!1,!(!this.backdropClose||!o||!e||t.target!==e)&&m(e,t.clientX,t.clientY)&&this.close()}render(){return h`<dialog
      class="np-dialog"
      part="dialog"
      aria-label=${this.heading}
      @close=${()=>this._onClose()}
      @pointerdown=${t=>this._onPointerDown(t)}
      @click=${t=>this._onClick(t)}
    >
      <div class="np-dialog-header" part="header">
        <h2 class="np-dialog-title">${this.heading}</h2>
        <button type="button" class="np-button np-text" part="button" @click=${()=>this.close()}>
          ${this._m.close}
        </button>
      </div>
      <div class="np-dialog-body"><slot></slot></div>
    </dialog>`}};n([r()],i.prototype,"heading",void 0);n([r({type:Boolean,reflect:!0})],i.prototype,"open",void 0);n([r({type:Boolean,attribute:"backdrop-close"})],i.prototype,"backdropClose",void 0);n([r({attribute:!1})],i.prototype,"messages",void 0);n([_("dialog")],i.prototype,"_dialog",void 0);i=n([g("np-dialog")],i);
//# sourceMappingURL=chunk-VVXCRJIO.js.map
