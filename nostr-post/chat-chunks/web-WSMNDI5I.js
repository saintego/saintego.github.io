(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as U,b as B,c as H}from"./chunk-4S3YZIOE.js";import{a as A}from"./chunk-KI3FDJC5.js";import"./chunk-DXRK5S27.js";import{b as m,c as p,m as u,n as h,o as f,p as s,q as D,r as _}from"./chunk-AS4TUA32.js";import{b as $,c as M,h as S,j as k,k as O}from"./chunk-HH2S3UYE.js";import{a as R}from"./chunk-PIYJS5AJ.js";import"./chunk-AWPY6VAO.js";var E={placeholder:"Write your content...",visual:"Visual",markdown:"Markdown",length:o=>`${o} characters \xB7 Markdown`};var I=m`
  :host {
    display: block;
  }
  .container {
    border: 1px solid var(--np-color-outline);
    border-radius: var(--np-radius-xs);
    overflow: hidden;
    background: var(--np-color-surface-container-lowest);
  }
  .container:focus-within {
    border-color: var(--np-color-primary);
    box-shadow: inset 0 0 0 1px var(--np-color-primary);
  }
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--np-space-2);
    padding: var(--np-space-1) var(--np-space-2);
    border-bottom: 1px solid var(--np-color-outline-variant);
    background: var(--np-color-surface-container-low);
  }
  .toolbar-spacer {
    flex: 1;
  }
  /* The editor fills the card: its own border and the chat's height limit aren't wanted here */
  .editor {
    --np-markdown-live-max-height: none;
    --np-markdown-wysiwyg-max-height: none;
  }
  .editor::part(input) {
    min-height: var(--np-markdown-input-min-height, 200px);
    padding: var(--np-space-3) var(--np-space-4);
    border: 0;
    border-radius: 0;
    box-shadow: none;
    background: transparent;
  }
  .footer {
    padding: var(--np-space-1) var(--np-space-3);
    border-top: 1px solid var(--np-color-outline-variant);
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-xs);
    text-align: right;
  }
`;var N=o=>o.replace(/[&<>\u00a0]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;","\xA0":"&nbsp;"})[t]??t),W='<br data-end="">',K=o=>N(o).replace(/"/g,"&quot;"),F=({text:o,marks:t},e)=>{let n=t.filter(a=>a!=="item"),r=t.includes("mention")?e?.(o):void 0,i=r?` contenteditable="false" data-name="${K(r)}"`:"";return n.length?`<span class="${n.map(a=>`m-${a}`).join(" ")}"${i}>${N(o)}</span>`:N(o)};function z(o,t){let e="",n=!1;for(let r of S(o))!n&&r.marks.includes("item")&&(e+='<span class="m-item">',n=!0),e+=F(r,t),n&&r.text===`
`&&(e+="</span>",n=!1);return n&&(e+="</span>"),o.endsWith(`
`)?e+W:e}var q=o=>o instanceof HTMLElement&&(o.tagName==="DIV"||o.tagName==="P"),G=o=>o instanceof HTMLBRElement&&o.dataset.end!==void 0,V=(o,t)=>o.nodeType===Node.TEXT_NODE?o.textContent?.length??0:o instanceof HTMLBRElement?G(o)||!o.nextSibling?0:1:q(o)&&t>0&&o.previousSibling?1:0;function C(o){let t=[],e=0,n=r=>{for(let i of r.childNodes){let a=V(i,e);a>0&&t.push({node:i,start:e,length:a}),e+=a,i.nodeType===Node.ELEMENT_NODE&&n(i)}};return n(o),t}function x(o){return C(o).map(({node:t})=>t.nodeType===Node.TEXT_NODE?t.textContent??"":`
`).join("")}function L(o,t,e){let n=document.createRange();return n.setStart(o,0),n.setEnd(t,e),x(n.cloneContents()).length}function P(o,t){for(let n of C(o)){let r=n.start+n.length,i=t===r&&n.node.parentElement?.classList.contains("m-item")&&n.node.textContent?.endsWith(`
`);if(n.node.nodeType===Node.TEXT_NODE&&t<=r&&!i)return[n.node,t-n.start];if(n.node.nodeType!==Node.TEXT_NODE&&t===n.start){let a=n.node.parentNode??o;return[a,Array.prototype.indexOf.call(a.childNodes,n.node)]}}let e=o.lastChild instanceof HTMLBRElement?o.childNodes.length-1:o.childNodes.length;return[o,Math.max(0,e)]}function v(o){let t=o.getRootNode(),e=document.getSelection(),n;if(t instanceof ShadowRoot&&e&&"getComposedRanges"in e){let r=e.getComposedRanges;try{n=r.call(e,{shadowRoots:[t]})[0]}catch{n=r.call(e,t)[0]}}else if(t instanceof ShadowRoot&&"getSelection"in t){let r=t.getSelection();n=r&&r.rangeCount>0?r.getRangeAt(0):void 0}else e&&e.rangeCount>0&&(n=e.getRangeAt(0));if(!(!n||!o.contains(n.startContainer)||!o.contains(n.endContainer)))return{start:L(o,n.startContainer,n.startOffset),end:L(o,n.endContainer,n.endOffset)}}function w(o,t,e){let[n,r]=P(o,t),[i,a]=P(o,e);document.getSelection()?.setBaseAndExtent(n,r,i,a)}var j=m`
  :host {
    display: block;
  }
  .box {
    min-height: 2.75em;
    max-height: var(--np-markdown-live-max-height, 10em);
    overflow-y: auto;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    line-height: var(--np-line-height);
    cursor: text;
  }
  .box:empty::before {
    content: attr(placeholder);
    color: var(--np-color-on-surface-variant);
    opacity: 0.8;
    pointer-events: none;
  }
  .m-sign {
    color: var(--np-color-on-surface-variant);
    opacity: 0.6;
  }
  .m-bold,
  .m-heading {
    font-weight: 700;
  }
  .m-h1 {
    font-size: var(--np-text-2xl);
  }
  .m-h2 {
    font-size: var(--np-text-xl);
  }
  .m-h3 {
    font-size: var(--np-text-lg);
  }
  /* A list item's line: wrapped lines start under its text, not under the sign */
  .m-item {
    display: block;
    padding-left: var(--np-space-5);
  }
  .m-bullet {
    display: inline-block;
    min-width: var(--np-space-5);
    margin-left: calc(-1 * var(--np-space-5));
    color: var(--np-color-primary);
    opacity: 1;
  }
  /* A mention shows its name; its text (nostr:npub1…) stays in the box, hidden */
  .m-mention[data-name] {
    font-size: 0;
  }
  .m-mention[data-name]::before {
    content: attr(data-name);
    padding: 0 var(--np-space-1);
    border-radius: var(--np-radius-xs);
    background: var(--np-color-surface-container-high);
    color: var(--np-color-primary);
    font-size: var(--np-text-md);
  }
  .m-image {
    color: var(--np-color-primary);
  }
  .m-rule {
    display: inline-block;
    width: 100%;
    background: linear-gradient(var(--np-color-outline-variant), var(--np-color-outline-variant))
      center / 100% 1px no-repeat;
  }
  .m-italic {
    font-style: italic;
  }
  .m-strike {
    text-decoration: line-through;
  }
  .m-code {
    font-family: var(--np-font-family-mono);
    background: var(--np-color-surface-container-high);
    border-radius: var(--np-radius-xs);
  }
  .m-link {
    color: var(--np-color-primary);
  }
  .m-quote {
    color: var(--np-color-on-surface-variant);
    font-style: italic;
  }
`;var g=function(o,t,e,n){var r=arguments.length,i=r<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,e):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,n);else for(var l=o.length-1;l>=0;l--)(a=o[l])&&(i=(r<3?a(i):r>3?a(t,e,i):a(t,e))||i);return r>3&&i&&Object.defineProperty(t,e,i),i},X=o=>o.replace(/(^|[^:\w])((?:npub1|nprofile1)[a-z0-9]{20,})/g,"$1nostr:$2"),Y=1e3,J=100,c=class extends h{constructor(){super(...arguments),this.value="",this.placeholder="",this.label="",this._history=[],this._step=-1,this._typedAt=0,this._composing=!1}static{this.styles=[...u,j]}updated(t){let e=this._box;if(!e)return;if(x(e)===this.value){let r=t.has("names")?v(e):void 0;this._paint()&&r&&w(e,r.start,r.end);return}let n=this.value.length;this._history=[{text:this.value,start:n,end:n}],this._step=0,this._paint(),this._focused()&&w(e,n,n)}focus(t){let e=this._box;if(!e)return;let n=this._focused();e.focus(t),(!n||!v(e))&&w(e,this.value.length,this.value.length)}format(t){let e=this._box;if(!e)return;let n=v(e)??{start:this.value.length,end:this.value.length};e.focus(),this._apply(M({text:this.value,...n},t))}_focused(){return this.shadowRoot?.activeElement===this._box}_paint(){let t=this._box,e=z(this.value,this.names);return!t||t.innerHTML===e?!1:(t.innerHTML=e,!0)}_remember(t,e){let n=Date.now(),r=e&&n-this._typedAt<Y&&this._step>0;this._typedAt=e?n:0,this._history=[...this._history.slice(0,r?this._step:this._step+1),t].slice(-J),this._step=this._history.length-1}_show(t){this.value=t.text,this._paint(),this._box&&w(this._box,t.start,t.end),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}_apply(t){this._remember(t,!1),this._show(t)}_undo(t){let e=this._history[this._step+t];e&&(this._step+=t,this._show(e))}_onInput(t){let e=this._box;if(this._composing||!e)return;let n=x(e).replaceAll("\xA0"," "),r=v(e)??{start:n.length,end:n.length};this._remember({text:n,...r},!0),this.value=n,this._paint()&&w(e,r.start,r.end),t&&this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}_onBeforeInput(t){if(this._box)if(t.inputType==="historyUndo"||t.inputType==="historyRedo")t.preventDefault(),this._undo(t.inputType==="historyUndo"?-1:1);else if(t.inputType==="insertFromPaste"&&this.names){let n=t.dataTransfer?.getData("text/plain")??"",r=X(n);if(r===n)return;t.preventDefault(),this._insert(r)}else(t.inputType==="insertParagraph"||t.inputType==="insertLineBreak")&&(t.preventDefault(),this._insert(`
`))}_insert(t){let e=this._box;if(!e)return;let n=this.value.length,r=v(e)??{start:n,end:n},i=this.value.slice(0,r.start)+t+this.value.slice(r.end),a=r.start+t.length;this._apply({text:i,start:a,end:a})}_onKey(t){let e=$(t);if(e){t.preventDefault(),this.format(e);return}let n=t.key.toLowerCase();(t.ctrlKey||t.metaKey)&&(n==="z"||n==="y")&&(t.preventDefault(),this._undo(n==="y"||t.shiftKey?1:-1))}render(){return p`<div
      class="box np-input"
      part="input"
      contenteditable="plaintext-only"
      role="textbox"
      aria-multiline="true"
      aria-label=${this.label||this.placeholder}
      placeholder=${this.placeholder}
      aria-placeholder=${this.placeholder}
      @input=${()=>this._onInput(!1)}
      @beforeinput=${t=>this._onBeforeInput(t)}
      @keydown=${t=>this._onKey(t)}
      @compositionstart=${()=>{this._composing=!0}}
      @compositionend=${()=>{this._composing=!1,this._onInput(!0)}}
    ></div>`}};g([s()],c.prototype,"value",void 0);g([s()],c.prototype,"placeholder",void 0);g([s()],c.prototype,"label",void 0);g([s({attribute:!1})],c.prototype,"names",void 0);g([_(".box")],c.prototype,"_box",void 0);c=g([f("np-markdown-live")],c);var y=function(o,t,e,n){var r=arguments.length,i=r<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,e):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,n);else for(var l=o.length-1;l>=0;l--)(a=o[l])&&(i=(r<3?a(i):r>3?a(t,e,i):a(t,e))||i);return r>3&&i&&Object.defineProperty(t,e,i),i},d=class extends h{constructor(){super(...arguments),this.value="",this.field=null}static{this.styles=[...u,I]}get _config(){return this.field?.metadata||{}}get _current(){return this._mode??this._config.defaultMode??"wysiwyg"}_onInput(t){let e=t.currentTarget.value;e!==(this.value??"")&&(this.value=e,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:e},bubbles:!0,composed:!0})))}_switch(t){this._mode=t}_modeButton(t,e){return p`<button
      type="button"
      class="np-segment"
      part="button"
      aria-pressed=${this._current===t}
      @click=${()=>this._switch(t)}
    >
      ${e}
    </button>`}render(){let t={...E,...this.messages},e=this.value??"",n={label:this.field?.metadata?.label??"",placeholder:this._config.placeholder??t.placeholder,style:`--np-markdown-input-min-height:${this._config.minHeight??200}px`},r=i=>this._onInput(i);return p`<div class="container" part="card">
      <div class="toolbar">
        <np-markdown-toolbar
          .messages=${t.toolbar}
          @markdown-format=${i=>this._editor?.format(i.detail)}
        ></np-markdown-toolbar>
        <span class="toolbar-spacer"></span>
        <div class="np-segmented" role="group">
          ${this._modeButton("wysiwyg",t.visual)} ${this._modeButton("raw",t.markdown)}
        </div>
      </div>
      ${this._current==="wysiwyg"?p`<np-markdown-wysiwyg
              class="editor"
              style=${n.style}
              label=${n.label}
              placeholder=${n.placeholder}
              .value=${e}
              .messages=${t.editor}
              @input=${r}
            ></np-markdown-wysiwyg>`:p`<np-markdown-live
              class="editor"
              style=${n.style}
              label=${n.label}
              placeholder=${n.placeholder}
              .value=${e}
              @input=${r}
            ></np-markdown-live>`}
      <div class="footer">${t.length(e.length)}</div>
    </div>`}};y([s({type:String})],d.prototype,"value",void 0);y([s({type:Object})],d.prototype,"field",void 0);y([s({attribute:!1})],d.prototype,"messages",void 0);y([D()],d.prototype,"_mode",void 0);y([_(".editor")],d.prototype,"_editor",void 0);d=y([f("np-markdown-input")],d);var T=function(o,t,e,n){var r=arguments.length,i=r<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,e):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,n);else for(var l=o.length-1;l>=0;l--)(a=o[l])&&(i=(r<3?a(i):r>3?a(t,e,i):a(t,e))||i);return r>3&&i&&Object.defineProperty(t,e,i),i},b=class extends h{constructor(){super(...arguments),this.value="",this.field=null}static{this.styles=[...u,m`
    :host {
      display: block;
    }

    .markdown-view {
      line-height: 1.7;
      color: var(--np-color-on-surface);
      font-size: var(--np-text-md);
    }

    .markdown-view h1 {
      font-size: var(--np-text-2xl);
      margin: 1rem 0 0.5rem;
      font-weight: 700;
    }

    .markdown-view h2 {
      font-size: var(--np-text-xl);
      margin: 1rem 0 0.5rem;
      font-weight: 600;
    }

    .markdown-view h3 {
      font-size: var(--np-text-xl);
      margin: 0.75rem 0 0.5rem;
      font-weight: 600;
    }

    .markdown-view strong {
      font-weight: 700;
    }

    .markdown-view em {
      font-style: italic;
    }

    .markdown-view s {
      text-decoration: line-through;
    }

    .markdown-view code {
      background: var(--np-color-surface-container);
      padding: 2px 5px;
      border-radius: var(--np-radius-xs);
      font-family: var(--np-font-family-mono);
      font-size: 0.875em;
    }

    .markdown-view pre {
      background: var(--np-color-inverse-surface);
      color: var(--np-color-on-surface-variant);
      padding: 0.75rem 1rem;
      border-radius: var(--np-radius-sm);
      overflow-x: auto;
      font-family: var(--np-font-family-mono);
      font-size: var(--np-text-md);
      line-height: 1.5;
    }

    .markdown-view pre code {
      background: none;
      padding: 0;
      color: inherit;
    }

    .markdown-view blockquote {
      border-left: 3px solid var(--np-color-outline-variant);
      padding-left: 0.75rem;
      margin: 0.5rem 0;
      color: var(--np-color-on-surface-variant);
      font-style: italic;
    }

    .markdown-view a {
      color: var(--np-color-primary);
      text-decoration: underline;
    }

    .markdown-view a:hover {
      color: var(--np-color-primary);
    }

    .markdown-view img {
      max-width: 100%;
      border-radius: var(--np-radius-sm);
    }

    .markdown-view hr {
      border: none;
      border-top: 1px solid var(--np-color-outline-variant);
      margin: 1rem 0;
    }

    .markdown-view ul,
    .markdown-view ol {
      padding-left: 1.5rem;
      margin: 0.5rem 0;
    }

    .markdown-view li {
      margin: 0.25rem 0;
    }

    .empty {
      font-size: var(--np-text-md);
      color: var(--np-color-on-surface-variant);
      font-style: italic;
    }

  `]}render(){return this.value?p`
      <div class="markdown-view">${A(O(this.value))}</div>
    `:p`<span class="empty">No content</span>`}};T([s({type:String})],b.prototype,"value",void 0);T([s({type:Object})],b.prototype,"field",void 0);b=T([f("np-markdown-view")],b);R.register({...k,inputTagName:"np-markdown-input",viewTagName:"np-markdown-view"});export{E as DEFAULT_MARKDOWN_INPUT_MESSAGES,B as DEFAULT_MARKDOWN_WYSIWYG_MESSAGES,d as NpMarkdownInput,c as NpMarkdownLive,U as NpMarkdownToolbar,b as NpMarkdownView,H as NpMarkdownWysiwyg,k as markdownPlugin};
//# sourceMappingURL=web-WSMNDI5I.js.map
