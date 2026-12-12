import{a as E,b as O,c as N,d as m,e as P,f as _,g as k,h as I,i as A,j as M,k as b,l as U}from"./chunk-EOGTXTDQ.js";import{a as S}from"./chunk-HOCSIAUO.js";import"./chunk-OAE3HAV4.js";import"./chunk-LNI6SP6M.js";import"./chunk-EYPDKL2M.js";import"./chunk-HKY7ZJBF.js";import"./chunk-KI32AWVW.js";import"./chunk-4QTB5WZC.js";import"./chunk-LJX647Q5.js";import"./chunk-2IMXTCOH.js";import"./chunk-SEJYDMPU.js";import"./chunk-TK4JHKX4.js";import"./chunk-VIQ7L2FZ.js";import"./chunk-MQAJVXYV.js";import"./chunk-ECYVHMWA.js";import"./chunk-7N5NXUB7.js";import"./chunk-DK523ZSQ.js";import"./chunk-D5ZH46QQ.js";import"./chunk-6FFPCOS2.js";import"./chunk-VRZDX2EP.js";import"./chunk-DV3T4XLY.js";import"./chunk-JE5SCA6J.js";import"./chunk-76U4BQK3.js";import"./chunk-AUTKU3DR.js";import"./chunk-NX6HG3JL.js";import"./chunk-OJ232SAX.js";import"./chunk-P3T2ZQMY.js";import"./chunk-GNX5OY6P.js";import"./chunk-ZXHZK7DE.js";import"./chunk-DETAKSF4.js";import"./chunk-TW2ZKLBI.js";import"./chunk-DU374IZA.js";import"./chunk-LFMJBBEF.js";import"./chunk-4LHBBRQZ.js";import"./chunk-UEFROF55.js";import"./chunk-IUAXS7KH.js";import"./chunk-MMFXEE5Z.js";import"./chunk-HNWBY2CC.js";import"./chunk-2QHUSHEF.js";import"./chunk-EK7NM6EV.js";import{L as w,N as x,a as f,b as n,f as h,h as g,i as d,j as l,k as $,x as y}from"./chunk-YBRLNX5A.js";import"./chunk-V7ZTH4LS.js";import"./chunk-KVMUXFPB.js";var D=new Map([[Boolean,"boolean"],[String,"string"],[void 0,"string"],[Number,"number"],[Array,"list"],[Object,"json"]]);function v(u){return[...customElements.get(u)?.elementProperties?.entries()??[]].flatMap(([e,s])=>{let r=D.get(s.type);return s.state||s.attribute===!1||!r||String(e).startsWith("_")?[]:[{name:typeof s.attribute=="string"?s.attribute:String(e).toLowerCase(),kind:r}]})}var j=f`
  :host {
    display: block;
    color: var(--np-color-on-surface);
  }
  .body,
  .group {
    display: grid;
    gap: var(--np-space-3);
  }
  .group {
    border: none;
    margin: 0;
    padding: 0;
  }
  pre {
    margin: 0;
    padding: var(--np-space-3);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    font-family: var(--np-font-family-mono);
    font-size: var(--np-text-sm);
    background: var(--np-color-surface-container-low);
    border-radius: var(--np-radius-xs);
  }
  .url {
    overflow-wrap: anywhere;
    color: var(--np-color-primary);
  }
`;var p=function(u,t,e,s){var r=arguments.length,i=r<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(u,t,e,s);else for(var c=u.length-1;c>=0;c--)(a=u[c])&&(i=(r<3?a(i):r>3?a(t,e,i):a(t,e))||i);return r>3&&i&&Object.defineProperty(t,e,i),i},B={calendar:()=>import("./web-4GHXVXCF.js"),article:()=>import("./web-PQZJ4LMG.js"),list:()=>import("./web-6NGGHHZV.js"),chat:()=>import("./web-CWIBEPBD.js"),wiki:()=>import("./web-HPTUZPMD.js")},R=()=>`p${crypto.randomUUID().replace(/-/g,"").slice(0,11)}`,o=class extends x{constructor(){super(...arguments),this.component="feed",this.initial={},this.preview=!1,this.messages={},this._tab="snippet",this._value={},this._more="",this._on={signIn:!0,offline:!1,sync:!1,preview:!0,installable:!1,reuse:!0},this._text={name:R()}}static{this.styles=[...w,j]}get _m(){return{...S,...this.messages}}willUpdate(t){if(t.has("event")&&this.event){let{component:e,attributes:s}=P(this.event);this.component=e;let{title:r,description:i,image:a}=I(this.event),c=location.protocol==="https:"?location.href:void 0;this._text={...this._text,title:r,description:i,image:a,sourceUrl:c},this._load(s)}else t.has("component")?this._load(this.initial):t.has("initial")&&(this._value={...this._value,...b(this._options,this.initial)})}async _load(t){let e=m(this.component);await B[e?.module??""]?.(),this._value=b(v(e?.tagName??""),t)}get _options(){return v(m(this.component)?.tagName??"")}get _embed(){let{signIn:t,offline:e,sync:s}=this._on,r={...M(this._options,this._value),...U(this._more)};return{component:this.component,attributes:r,signIn:t,offline:e,sync:s}}get _page(){let t=this._text;return{title:t.title||m(this.component)?.label||"",description:t.description||void 0,image:t.image||void 0,preview:this._on.preview,source:t.sourceUrl?{label:t.sourceLabel||"See more",url:t.sourceUrl}:void 0,openIn:t.openIn||void 0,installable:this._on.installable}}async _deploy(t=!1){this._error=this._done=void 0;let e=k(this._embed,this._page);if(!e.success){this._error=e.error.message;return}let{title:s,description:r}=this._page,i=await O(e.data,{name:this._text.name??"",title:s,description:r,reuse:this._on.reuse,replace:t,onStep:a=>{this._step=a}});this._step=void 0,i.success?this._done=i.data:this._error=i.error.message}updated(){let t=this._previewBox,e=m(this.component)?.tagName,{attributes:s}=this._embed,r=JSON.stringify([e,s]);if(!t||!e||t.dataset.key===r||!_(this._embed).success)return;t.dataset.key=r;let i=document.createElement(e);for(let[a,c]of Object.entries(s))i.setAttribute(a,c);t.replaceChildren(i)}_switch(t){return n`<label class="np-checkbox" part="label"
      ><input
        type="checkbox"
        .checked=${this._on[t]}
        @change=${e=>{this._on={...this._on,[t]:e.target.checked}}}
      />${this._m[t]}</label
    >`}_input(t,e){return n`<label part="label"
      >${this._m[t]}
      <input
        class="np-input"
        part="input"
        .value=${this._text[t]??""}
        @input=${s=>{this._text={...this._text,[t]:s.target.value}}}
      />${e?n`<span class="np-hint" part="hint">${e}</span>`:h}</label
    >`}_renderSnippet(){let t=_(this._embed);return t.success?n`<span class="np-hint" part="hint">${this._m.snippetHint}</span>
      <pre part="content">${t.data}</pre>
      <np-copy .text=${t.data} exportparts="button"></np-copy>`:n`<div class="np-message np-error" part="error">${t.error.message}</div>`}_renderResult(){let t=this._m;if(this._step)return n`<span class="np-hint" role="status">${t.steps[this._step]}</span>`;if(this._error===E)return n`<div class="np-message np-warning" part="error">${t.exists}</div>
        <button type="button" class="np-button" part="button" @click=${()=>this._deploy(!0)}>
          ${t.replace}
        </button>`;if(this._error)return n`<div class="np-message np-error" part="error">${this._error}</div>`;if(!this._done)return h;let{url:e,reused:s,dryRun:r}=this._done,i=r?t.testMode:s?t.reused:t.deployed;return n`<div class="np-message np-success" role="status">
        ${i} <a class="url" href=${e} target="_blank" rel="noopener">${e}</a>
      </div>
      <np-copy .text=${e} exportparts="button"></np-copy>`}_renderPage(){let t=this._m;return n`<span class="np-hint" part="hint">${t.pageHint}</span>
      ${this._input("title")} ${this._input("description")} ${this._input("image")}
      <details part="content">
        <summary>${t.more}</summary>
        <div class="group">
          ${this._switch("preview")} ${this._switch("reuse")} ${this._switch("installable")}
          ${this._input("sourceLabel")} ${this._input("sourceUrl")} ${this._input("openIn")}
          ${this._input("name",t.nameHint)}
        </div>
      </details>
      <div class="np-toolbar" part="actions">
        <button
          type="button"
          class="np-button np-filled"
          part="button primary"
          ?disabled=${!!this._step}
          @click=${()=>this._deploy()}
        >
          ${t.deploy}
        </button>
      </div>
      ${this._renderResult()}`}_renderOptions(){let t=this._m;return n`<details part="content">
      <summary>${t.options}</summary>
      <div class="group">
        <nostr-post-fields
          exportparts=${y}
          .manifest=${A(this._options)}
          .value=${this._value}
          @change=${e=>{e.detail?.value&&(this._value=e.detail.value)}}
        ></nostr-post-fields>
        <label part="label"
          >${t.moreAttributes}
          <textarea
            class="np-input"
            part="input"
            rows="3"
            .value=${this._more}
            @input=${e=>{this._more=e.target.value}}
          ></textarea>
          <span class="np-hint" part="hint">${t.moreAttributesHint}</span></label
        >
      </div>
    </details>`}render(){let t=this._m,e=s=>n`<button
      type="button"
      class="np-segment"
      part="button"
      aria-pressed=${this._tab===s}
      @click=${()=>{this._tab=s}}
    >
      ${t[s]}
    </button>`;return n`<div class="body" part="container">
      ${this.event?h:n`<label part="label"
              >${t.component}
              <select
                class="np-input"
                part="input"
                @change=${s=>{this.component=s.target.value}}
              >
                ${N.map(s=>n`<option value=${s.id} ?selected=${s.id===this.component}>${s.label}</option>`)}
              </select></label
            >`}
      ${this._renderOptions()}
      <fieldset class="group">
        ${this._switch("signIn")} ${this._switch("offline")} ${this._switch("sync")}
      </fieldset>
      <div class="np-segmented" role="group">${e("snippet")} ${e("page")}</div>
      ${this._tab==="snippet"?this._renderSnippet():this._renderPage()}
      ${this.preview?n`<h3 class="np-title" part="title">${t.livePreview}</h3>
              <div class="preview"></div>`:h}
    </div>`}};p([d({attribute:!1})],o.prototype,"event",void 0);p([d()],o.prototype,"component",void 0);p([d({attribute:!1})],o.prototype,"initial",void 0);p([d({type:Boolean})],o.prototype,"preview",void 0);p([d({type:Object,attribute:!1})],o.prototype,"messages",void 0);p([l()],o.prototype,"_tab",void 0);p([l()],o.prototype,"_value",void 0);p([l()],o.prototype,"_more",void 0);p([l()],o.prototype,"_on",void 0);p([l()],o.prototype,"_text",void 0);p([l()],o.prototype,"_step",void 0);p([l()],o.prototype,"_done",void 0);p([l()],o.prototype,"_error",void 0);p([$(".preview")],o.prototype,"_previewBox",void 0);o=p([g("nostr-post-embed")],o);export{o as NostrPostEmbed};
//# sourceMappingURL=embedElement-FLOVZC24.js.map
