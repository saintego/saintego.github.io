(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{b as _,c as d,g as u,m as f,n as v,o as E,p as c,q as h}from"./chunk-AS4TUA32.js";var m={more:"More"};var p=function(t,e,o,i){var r=arguments.length,n=r<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,o):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,e,o,i);else for(var a=t.length-1;a>=0;a--)(l=t[a])&&(n=(r<3?l(n):r>3?l(e,o,n):l(e,o))||n);return r>3&&n&&Object.defineProperty(e,o,n),n},y=(t,e,o)=>{let i=t.bottom>o/2&&t.top>o-t.bottom,r=i?t.top:o-t.bottom,n=i?`bottom: ${o-t.top+4}px`:`top: ${t.bottom+4}px`,l=t.right<e/2?`left: ${Math.max(8,t.left)}px`:`right: ${Math.max(8,e-t.right)}px`;return`${n}; ${l}; max-height: ${r-12}px; overflow-y: auto`},s=class extends v{constructor(){super(...arguments),this.icon="\u22EF",this._open=!1,this._place="",this._onOutside=e=>{e.composedPath().includes(this)||(this._open=!1)},this._onKey=e=>{e.key==="Escape"&&(this._open=!1)},this._close=()=>{this._open=!1}}static{this.styles=[...f,_`
      :host {
        position: relative;
        display: inline-block;
      }
      .np-menu {
        position: fixed;
        z-index: 1000;
      }
    `]}_toggle(e){let o=e.getBoundingClientRect();this._place=y(o,window.innerWidth,window.innerHeight),this._open=!this._open}updated(e){e.has("_open")&&(this._open?this._listen():this._unlisten())}_listen(){document.addEventListener("click",this._onOutside,!0),document.addEventListener("keydown",this._onKey),window.addEventListener("scroll",this._close,!0),window.addEventListener("resize",this._close)}_unlisten(){document.removeEventListener("click",this._onOutside,!0),document.removeEventListener("keydown",this._onKey),window.removeEventListener("scroll",this._close,!0),window.removeEventListener("resize",this._close)}disconnectedCallback(){super.disconnectedCallback(),this._unlisten()}render(){let e=this.label??{...m,...this.messages}.more;return d`<button
        type="button"
        class="np-icon-button"
        part="button"
        aria-label=${e}
        title=${e}
        aria-haspopup="menu"
        aria-expanded=${this._open?"true":"false"}
        @click=${o=>this._toggle(o.currentTarget)}
      >
        <slot name="icon">${this.icon}</slot>
      </button>
      ${this._open?d`<div
              class="np-menu"
              part="menu"
              role="menu"
              style=${this._place}
              @click=${()=>{this._open=!1}}
            >
              <slot></slot>
            </div>`:u}`}};p([c()],s.prototype,"label",void 0);p([c()],s.prototype,"icon",void 0);p([c({attribute:!1})],s.prototype,"messages",void 0);p([h()],s.prototype,"_open",void 0);p([h()],s.prototype,"_place",void 0);s=p([E("np-menu-button")],s);
//# sourceMappingURL=chunk-DZ2OJTKE.js.map
