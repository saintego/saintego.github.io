(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as $}from"./chunk-XNATTPV7.js";import{b as h}from"./chunk-6MB4YYUX.js";import{c as w}from"./chunk-UGYCQWNO.js";import{a as d}from"./chunk-XSSHXRK4.js";import{b as u,c as m,g as f,j as _,m as g,n as v,o as b,p as x,q as c}from"./chunk-AS4TUA32.js";w({id:"local",label:d.heading,tagName:"nostr-post-local",load:()=>import("./local-OWI5ZFI7.js"),attributes:{"no-edit":""},count:h});var y=u`
    :host {
      display: inline-block;
    }
    .panel {
      position: fixed;
      inset: auto;
      margin: 0;
      width: min(20rem, calc(100vw - 1rem));
      max-height: calc(100vh - 1rem);
      overflow: auto;
      padding: 0.75rem;
      background: var(--np-color-surface-container-lowest);
      color: var(--np-color-on-surface);
      border: 1px solid var(--np-color-outline-variant);
      border-radius: var(--np-radius-sm);
      box-shadow: 0 8px 24px color-mix(in srgb, var(--np-color-shadow) 15%, transparent);
      font-size: var(--np-text-md);
    }
    np-choice-list {
      margin-top: var(--np-space-3);
    }
`;var s=function(l,t,e,i){var o=arguments.length,n=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(l,t,e,i);else for(var p=l.length-1;p>=0;p--)(a=l[p])&&(n=(o<3?a(n):o>3?a(t,e,n):a(t,e))||n);return o>3&&n&&Object.defineProperty(t,e,n),n},r=class extends v{constructor(){super(...arguments),this._value="",this._open=!1,this._place=()=>{let t=this._panel(),e=this.renderRoot.querySelector(".field-action");if(!t||!e)return;t.style.maxHeight="";let{top:i,left:o}=$(e.getBoundingClientRect(),t.getBoundingClientRect(),{width:window.innerWidth,height:window.innerHeight},"start");t.style.top=`${i}px`,t.style.left=`${o}px`,t.style.maxHeight=`${window.innerHeight-i-8}px`}}static{this.styles=[...g,y]}disconnectedCallback(){super.disconnectedCallback(),this._listen(!1)}_panel(){return this.renderRoot.querySelector(".panel")}_listen(t){let e=t?"addEventListener":"removeEventListener";window[e]("scroll",this._place,!0),window[e]("resize",this._place)}_onToggle(t){this._open=t.newState==="open",this._listen(this._open),this._open&&this._place()}_close(){let t=this._panel();t?.matches(":popover-open")&&t.hidePopover()}_run(){this._close(),this.action?.run()}get addFiles(){let t=this.action?.dropFiles;return t?e=>t(e):void 0}_dropped(t){this.action?.dropFiles&&(this._close(),this.action.dropFiles(t))}_pick(t){this._value=t,this.action?.setting.onChange(t)}render(){let t=this.action;if(!t)return f;let{setting:e}=t,i=this._value||e.value;return m`
      <button
        type="button"
        class="field-action np-icon-button"
        part="button"
        title=${t.label}
        aria-label=${t.label}
        aria-haspopup="dialog"
        aria-expanded=${this._open?"true":"false"}
        popovertarget="panel"
      >${_(t.icon)}</button>
      <div
        id="panel"
        class="panel"
        part="menu"
        popover="auto"
        role="dialog"
        aria-label=${t.label}
        @toggle=${this._onToggle}
      >
        <np-drop-zone
          pick="none"
          label=${t.runLabel??t.label}
          hint=${t.dropFiles?t.dropLabel??"":""}
          @choose=${this._run}
          @files=${o=>this._dropped(o.detail)}
        ></np-drop-zone>
        <np-choice-list
          label=${e.label}
          hint=${e.hint??""}
          value=${i}
          .options=${e.options}
          @change=${o=>this._pick(o.detail)}
        ></np-choice-list>
      </div>
    `}};s([x({attribute:!1})],r.prototype,"action",void 0);s([c()],r.prototype,"_value",void 0);s([c()],r.prototype,"_open",void 0);r=s([b("np-field-action-panel")],r);
//# sourceMappingURL=chunk-AUWJYELO.js.map
