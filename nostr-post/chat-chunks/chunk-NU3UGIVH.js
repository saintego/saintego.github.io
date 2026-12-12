(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{M as gt}from"./chunk-BFKZ7TKW.js";import{i as ft}from"./chunk-UGYCQWNO.js";import{j as Q}from"./chunk-C7CLT3FV.js";import{a as W,b as z,c as B,d as Z,i as tt,j as et,k as it,l as P,m as R,n as rt,o as ot,p as at,q as st,r as nt,s as lt,t as pt,u as dt}from"./chunk-FGJBIK3J.js";import{a as J,b as X}from"./chunk-T2NDYMVM.js";import{b as w,c as s,g as p,m as M,n as k,o as L,p as d,q as h,r as N}from"./chunk-AS4TUA32.js";import{a as Y}from"./chunk-EZWMLDZ5.js";import{a as ct,b as ht,c as ut}from"./chunk-5TDOFC73.js";import{A,c as b,d as V,e as E,f as F,g as I,h as x,l as $,m as y,n as q,p as H,q as K,y as D,z as O}from"./chunk-I5QENR7G.js";import{m as C,ua as G}from"./chunk-ZHUS66SM.js";import{a as mt}from"./chunk-PIYJS5AJ.js";var _t=()=>typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,T=(r,t)=>r.split(",").map(e=>e.trim()).some(e=>e==="*/*"||e===`${t}/*`||e.startsWith(`${t}/`)),vt=(r,t,e,i,o)=>{let a=(n,l)=>T(r,n)?s`<label class="camera np-button np-tonal np-small" part="button">
          ${l}
          <input
            class="camera-input"
            type="file"
            accept="${n}/*"
            capture="environment"
            @change=${g=>{let U=g.target;o(Array.from(U.files??[])),U.value=""}}
          />
        </label>`:p;return s`<div class="phone-picker np-toolbar">
      <button type="button" class="np-button np-tonal np-small" part="button" @click=${i}>
        ${t.chooseFiles}
      </button>
      ${a("image",t.takePhoto)} ${a("video",t.recordVideo)}
    </div>
    <div class="np-hint" part="hint">${e}</div>`};var St=r=>{let e=(r.startsWith("blob:")?decodeURIComponent(r.split("#")[1]??""):"")||r;return e.length>30?`${e.slice(0,27)}\u2026`:e},Et=(r,t)=>y(r)?s`<img src=${dt(r)} alt="Media ${t+1}" />`:$(r)?s`<video src=${r} muted></video>
      <span class="badge">▶</span>`:s`<div class="placeholder">${St(r)}</div>`,At=(r,{messages:t,onAlt:e})=>s`<input
    class="alt-input np-input"
    part="input"
    type="text"
    .value=${E(r).alt??""}
    placeholder=${t.altPlaceholder}
    aria-label=${t.altLabel}
    @change=${i=>e(r,i.target.value.trim())}
  />`,yt=r=>{let{urls:t,messages:e}=r;return s`<div class="gallery">
    ${t.map((i,o)=>s`<div class="gallery-item">
        <div class="gallery-card">
          ${Et(i,o)}
          <button
            type="button"
            class="remove-btn"
            part="button"
            title=${e.remove}
            aria-label=${e.remove}
            @click=${()=>r.onRemove(o)}
          >
            ×
          </button>
        </div>
        ${r.alt&&y(i)?At(i,r):p}
      </div>`)}
  </div>`};var bt=w`
  :host {
    display: block;
  }
  .container {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .upload-later {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    margin-top: 0.5rem;
    font-size: var(--np-text-sm);
  }
  /* Gallery */
  .gallery {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .gallery-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    width: 120px;
  }
  .alt-input {
    min-height: 2em;
    padding: var(--np-space-1) var(--np-space-2);
    font-size: var(--np-text-sm);
  }

  .gallery-card {
    position: relative;
    border: 1px solid var(--np-color-outline-variant);
    border-radius: var(--np-radius-sm);
    overflow: hidden;
    width: 120px;
    height: 90px;
    background: var(--np-color-surface-container);
  }
  .gallery-card img,
  .gallery-card video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .gallery-card .badge {
    position: absolute;
    bottom: 4px;
    left: 4px;
    background: color-mix(in srgb, var(--np-color-scrim) 60%, transparent);
    color: var(--np-color-on-scrim);
    padding: 0 4px;
    border-radius: var(--np-radius-xs);
    font-size: var(--np-text-xs);
  }
  .gallery-card .placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--np-text-xs);
    color: var(--np-color-on-surface-variant);
    padding: 0.25rem;
    word-break: break-all;
    text-align: center;
  }
  .gallery-card .remove-btn {
    position: absolute;
    top: 2px;
    right: 2px;
    background: color-mix(in srgb, var(--np-color-scrim) 60%, transparent);
    color: var(--np-color-on-scrim);
    border: none;
    border-radius: 50%;
    width: 22px;
    height: 22px;
    cursor: pointer;
    font-size: var(--np-text-sm);
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .gallery-card .remove-btn:hover {
    background: color-mix(in srgb, var(--np-color-error) 80%, transparent);
  }

  /* Phones: one row of buttons, no "or" */
  .phone-picker {
    flex-wrap: wrap;
    gap: var(--np-space-2);
  }
  .touch .separator {
    display: none;
  }
  .camera-input,
  .file-input {
    display: none;
  }

  /* URL input */
  .url-row {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }
  .separator {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 0.05em;
  }
  .url-input {
    flex: 1;
  }

  /* Progress & status */
  .progress-bar {
    height: 4px;
    background: var(--np-color-secondary-container);
    border-radius: var(--np-radius-full);
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: var(--np-color-primary);
    transition: width 0.3s;
    border-radius: var(--np-radius-xs);
  }
  .upload-status {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
    text-align: center;
  }

`;var m=function(r,t,e,i){var o=arguments.length,a=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(r,t,e,i);else for(var l=r.length-1;l>=0;l--)(n=r[l])&&(a=(o<3?n(a):o>3?n(t,e,a):n(t,e))||a);return o>3&&a&&Object.defineProperty(t,e,a),a},c=class extends k{constructor(){super(...arguments),this.value=[],this.field=null,this.messages={},this._uploading="",this._uploadDetail="",this._uploadProgress=0,this._uploadError="",this.defer=!1,this.uploadLater=!1,this._uploadLater=st(),this._uploadNote="",this._urlInput="",this._touch=_t(),this._quality="",this.addFiles=t=>this._uploadFiles(t),this._handlePaste=t=>{let e=W(t,this._config.accept);e.length!==0&&(t.preventDefault(),this._uploadFiles(e))}}static{this.styles=[...M,bt]}connectedCallback(){super.connectedCallback(),this.addEventListener("paste",this._handlePaste)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("paste",this._handlePaste)}get _m(){return D(this.messages)}get _config(){return this.field?.metadata||{}}get _accept(){return this._config.accept?.join(",")??"image/*,video/*"}get _maxSize(){return this._config.maxSize??et}get _maxMb(){return Math.round(this._maxSize/(1024*1024))}get _maxFiles(){return this._config.maxFiles??10}get _urls(){return b(this.value)}_emitValue(t){this.value=t,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}_addUrl(t){this._urls.length>=this._maxFiles||this._emitValue([...this._urls,t])}_removeUrl(t){this._emitValue(this._urls.filter((e,i)=>i!==t))}_openFilePicker(){this.shadowRoot?.querySelector(".file-input")?.click()}_handleFileSelected(t){let e=t.target;e.files&&(this._uploadFiles(Array.from(e.files)),e.value="")}_pickQuality(t){x(t)&&(this._quality=t,z(t))}async _uploadFiles(t){let e=t.slice(0,this._maxFiles-this._urls.length),i=new AbortController;this._abort=i,this._uploadError="";for(let[o,a]of e.entries()){if(i.signal.aborted)break;let n=e.length>1?` (${o+1}/${e.length})`:"";await this._uploadFile(a,n,i)}this._uploading=""}async _uploadFile(t,e,i){let o=this._m;this._uploading=`${o.preparing(t.name)}${e}`,this._uploadDetail="",this._uploadProgress=0;let a=X(o.uploading(t.name),{blocksPublish:!0,hidden:!0,cancel:()=>i.abort()});try{let n=x(this._quality)?this._quality:P(this._config),l=await B(t,n);if(l.size>this._maxSize)throw new Error(o.tooLarge(this._maxMb));if(this._uploadDetail=o.sizes(O(t.size),O(l.size)),this.defer){this._addUrl(Z(l)),a.done();return}let g=this._offersUploadLater&&this._uploadLater?await this._prepareLater(l):void 0;if(g){this._addUrl(g),a.done();return}this._uploading=`${o.uploading(t.name)}${e}`;let{url:U}=await tt(l,{config:this._config,signal:i.signal,onProgress:v=>{this._uploadProgress=Math.round(v*100)},onWait:v=>{this._uploading=v?o.waitingForConnection(t.name):o.interrupted(t.name),this._uploadProgress=void 0},onRetry:(v,Lt)=>{this._uploading=o.retrying(t.name,v,Lt),this._uploadProgress=0},onServer:v=>{this._uploading=o.otherServer(t.name,v),this._uploadProgress=0}});this._addUrl(U),a.done()}catch(n){if(i.signal.aborted){J(a.id);return}this._uploadError=it(n,t.name,o),a.fail(this._uploadError)}}get _offersUploadLater(){return this.uploadLater&&this._config.uploadLater!==!1}async _prepareLater(t){let{url:e}=await lt(t,this._config);return e.startsWith("pending:")&&(this._uploadNote=this._m.uploadLaterSignLater),e}_handleUrlKeypress(t){t.key==="Enter"&&(t.preventDefault(),this._applyUrl())}_applyUrl(){let t=this._urlInput.trim();t&&(this._addUrl(t),this._urlInput="")}render(){let t=this._m,e=this._config.allowUpload!==!1,i=this._showUrl,o=this._urls.length<this._maxFiles;return s`
      <div class="container ${this._touch?"touch":""}">
        ${this._urls.length>0?this._renderGallery():p}
        ${o&&e?this._renderDropZone():p}
        ${o&&e&&this._config.qualityChoice!==!1&&T(this._accept,"image")?this._renderQuality():p}
        ${o&&e&&this._offersUploadLater?this._renderUploadLater():p}
        ${o&&e&&i?s`<div class="url-row"><span class="separator">${t.or}</span></div>`:p}
        ${o&&i?s`
              <div class="url-row">
                <input
                  class="url-input np-input" part="input"
                  type="url"
                  placeholder=${t.urlPlaceholder}
                  .value=${this._urlInput}
                  @input=${a=>{this._urlInput=a.target.value}}
                  @keypress=${this._handleUrlKeypress}
                />
              </div>
            `:p}
        ${this._uploading?this._renderUploadStatus():p}
        ${this._uploadError?s`<div class="np-message np-error" part="error">${this._uploadError}</div>`:p}

        ${this._renderCount(o&&e)}
      </div>
    `}_renderCount(t){if(this._touch&&t)return p;let e=this._m;return s`<div class="np-hint" part="hint">${e.fileCount(this._urls.length,this._maxFiles)}</div>`}_renderUploadStatus(){return s`
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${this._uploadProgress??0}%"></div>
      </div>
      <div class="upload-status" role="status">
        ${this._uploading}
        ${this._uploadProgress===void 0?p:`${this._uploadProgress}%`}
        ${this._uploadDetail?s`· ${this._uploadDetail}`:p}
        <button type="button" class="np-button np-text np-small" part="button" @click=${()=>this._abort?.abort()}>
          ${this._m.cancel}
        </button>
      </div>
    `}_renderUploadLater(){let t=this._m;return s`
      <label class="upload-later np-checkbox">
        <input
          type="checkbox"
          .checked=${this._uploadLater}
          @change=${e=>{this._uploadLater=e.target.checked,this._uploadNote="",nt(this._uploadLater)}}
        />
        ${t.uploadLater}
      </label>
      <span class="np-hint" part="hint">${this._uploadNote||(this._uploadLater?t.uploadLaterHint:"")}</span>
    `}_renderQuality(){let t=this._m,e=x(this._quality)?this._quality:P(this._config),i=F.map(o=>({value:o,label:t.qualityLevels[o],description:t.qualityDescription(o,I[o]?.maxSide)}));return s`<np-choice-list
      class="quality"
      label=${t.quality}
      hint=${this._config.keepMetadata?t.qualityHintKeepsMetadata:t.qualityHint}
      value=${e}
      .options=${i}
      ?disabled=${this._uploading!==""}
      @change=${o=>this._pickQuality(o.detail)}
    ></np-choice-list>`}_renderGallery(){return yt({urls:this._urls,messages:this._m,alt:this._config.alt===!0,onRemove:t=>this._removeUrl(t),onAlt:(t,e)=>{V({url:t,alt:e}),this._emitValue([...this._urls])}})}get _showUrl(){return this._config.allowUrl!==!1&&!this.defer}_dropHint(t){return this.defer?this._m.keptHint(this._maxMb):this._m.dropHint(t,this._maxMb)}_renderDropZone(){let t=this._m,[e]=H(this._config),i=e?K(e):"";if(this._touch){let o=`${this._dropHint(i)} \xB7 ${t.fileCount(this._urls.length,this._maxFiles)}`;return s`${vt(this._accept,t,o,()=>this._openFilePicker(),a=>{this._uploadFiles(a)})}
        <input class="file-input" type="file" accept=${this._accept} multiple @change=${this._handleFileSelected} />`}return s`<np-drop-zone
      class="drop-zone"
      label=${A(this._config.accept,t)}
      hint=${`${t.dropOrPaste} \xB7 ${this._dropHint(i)}`}
      accept=${this._accept}
      multiple
      ?disabled=${this._uploading!==""}
      @files=${o=>{this._uploadFiles(o.detail)}}
    ></np-drop-zone>`}};m([d({type:Array})],c.prototype,"value",void 0);m([d({type:Object})],c.prototype,"field",void 0);m([d({type:Object})],c.prototype,"messages",void 0);m([h()],c.prototype,"_uploading",void 0);m([h()],c.prototype,"_uploadDetail",void 0);m([h()],c.prototype,"_uploadProgress",void 0);m([h()],c.prototype,"_uploadError",void 0);m([d({type:Boolean})],c.prototype,"defer",void 0);m([d({type:Boolean,attribute:"upload-later"})],c.prototype,"uploadLater",void 0);m([h()],c.prototype,"_uploadLater",void 0);m([h()],c.prototype,"_uploadNote",void 0);m([h()],c.prototype,"_urlInput",void 0);m([h()],c.prototype,"_quality",void 0);c=m([L("np-media-input")],c);var xt=w`
    :host {
      display: block;
      line-height: 1.3;
    }
    .gallery {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .media-view {
      border-radius: var(--np-radius-sm);
      overflow: hidden;
      background: var(--np-color-surface-container-low);
      border: 1px solid var(--np-color-outline-variant);
      max-width: min(220px, 100%);
    }
    /* One photo (e.g. an event's image): shown large */
    .gallery.single .media-view {
      max-width: 100%;
    }
    .gallery.single img,
    .gallery.single video {
      max-height: min(28rem, 70vh);
    }
    .open {
      display: block;
      width: 100%;
      padding: 0;
      border: 0;
      background: none;
      cursor: zoom-in;
    }
    img {
      display: block;
      width: 100%;
      max-height: 180px;
      object-fit: contain;
      border-radius: var(--np-radius-sm);
    }
    video {
      display: block;
      width: 100%;
      max-height: 180px;
      border-radius: var(--np-radius-sm);
    }
    .media-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem;
      color: var(--np-color-primary);
      text-decoration: none;
      font-size: var(--np-text-md);
      word-break: break-all;
      border: 1px solid var(--np-color-outline-variant);
      border-radius: var(--np-radius-sm);
    }
    .media-link:hover {
      text-decoration: underline;
    }
    .media-icon {
      font-size: var(--np-text-xl);
      flex-shrink: 0;
    }
    .empty {
      font-size: var(--np-text-md);
      color: var(--np-color-on-surface-variant);
    }
  `;var S=function(r,t,e,i){var o=arguments.length,a=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(r,t,e,i);else for(var l=r.length-1;l>=0;l--)(n=r[l])&&(a=(o<3?n(a):o>3?n(t,e,a):n(t,e))||a);return o>3&&a&&Object.defineProperty(t,e,a),a},_=class extends k{constructor(){super(...arguments),this.value=[],this.field=null,this._shown=new Map,this._alternatives=new Map}static{this.styles=[...M,xt]}get _slides(){return b(this.value).flatMap(t=>$(t)?[{url:t,media:"video"}]:y(t)?[{url:this._shown.get(t)??t,media:"image",alt:E(t).alt}]:[])}_openSlide(t){let e=b(this.value).filter(i=>$(i)||y(i)).indexOf(t);this._lightbox?.open(Math.max(e,0))}async _tryElsewhere(t){if(!this._alternatives.has(t)){let i=this.field?.metadata?.blossomServers;this._alternatives.set(t,await at(t,this.author,i))}let e=this._alternatives.get(t)?.shift();e&&(this._shown=new Map(this._shown).set(t,e))}render(){let t=b(this.value);return t.length===0?s`<span class="empty">No media</span>`:s`<div class="gallery ${t.length===1?"single":""}">
        ${t.map(e=>this.renderItem(e))}
      </div>
      <np-lightbox exportparts="dialog, button" .slides=${this._slides}></np-lightbox>`}renderItem(t){return $(t)?s`
        <div class="media-view">
          <video src=${t} controls preload="metadata"></video>
        </div>
      `:y(t)?s`
        <div class="media-view">
          <button type="button" class="open" part="button" @click=${()=>this._openSlide(t)}>
            <img
              src=${this._shown.get(t)??t}
              alt=${E(t).alt??"Media"}
              @error=${()=>{this._tryElsewhere(t)}}
            />
          </button>
        </div>
      `:s`
      <a class="media-link" href=${t} target="_blank" rel="noopener">
        <span class="media-icon">🔗</span>
        ${t}
      </a>
    `}};S([d({type:Array})],_.prototype,"value",void 0);S([d({type:Object})],_.prototype,"field",void 0);S([d({type:String})],_.prototype,"author",void 0);S([h()],_.prototype,"_shown",void 0);S([N("np-lightbox")],_.prototype,"_lightbox",void 0);_=S([L("np-media-view")],_);var j={heading:"Photos and videos",loading:"Loading photos\u2026",empty:"No photos yet",showMore:"Show more",close:"Close",openPost:"Open post",byline:(r,t)=>`${r} \xB7 ${t}`,photoAlt:r=>`Photo by ${r}`,video:"Video"};var Pt=(r,t="https://njump.me/")=>{let{id:e,pubkey:i,kind:o,tags:a}=r.event,n=a.find(g=>g[0]==="d")?.[1],l=o>=3e4&&o<4e4&&n!==void 0?ct(`${o}:${i}:${n}`):void 0;return`${t}${l??ht(e,{author:i,kind:o})??e}`},$t=(r,t)=>{let e=t.get(r);return e||`${(ut(r)??r).slice(0,12)}\u2026`},Ut=r=>new Date(r.event.created_at*1e3).toLocaleDateString(),Ft=(r,t,e)=>{if(r.media==="image")return s`<img src=${r.url} alt=${t} loading="lazy" referrerpolicy="no-referrer" />`;let i=r.image?s`<img src=${r.image} alt=${t} loading="lazy" referrerpolicy="no-referrer" />`:s`<video src=${r.url} preload="metadata" muted></video>`;return s`${i}<span class="badge" aria-label=${e.video}>▶</span>`},wt=(r,t,e,i)=>s`<div class="grid">
  ${r.map(o=>{let a=o.alt??e.photoAlt($t(o.event.pubkey,t));return s`<button type="button" class="thumb" title=${a} @click=${()=>i(o)}>
      ${Ft(o,a,e)}
    </button>`})}
</div>`,Mt=(r,t,e)=>{let i=$t(r.event.pubkey,t);return{url:r.url,media:r.media,alt:r.alt??(r.media==="image"?e.photoAlt(i):void 0),poster:r.image,caption:s`<span class="byline">${e.byline(i,Ut(r))}</span>
      <a href=${Pt(r)} target="_blank" rel="noopener noreferrer">${e.openPost}</a>`}};var kt=w`
  :host {
    display: block;
    margin-top: 1rem;
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  h3 {
    font-size: var(--np-text-lg);
    margin: 0 0 0.375rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(6rem, 1fr));
    gap: 0.375rem;
  }
  .thumb {
    padding: 0;
    border: none;
    background: var(--np-color-surface-container);
    border-radius: var(--np-radius-sm);
    overflow: hidden;
    cursor: pointer;
    aspect-ratio: 1;
  }
  .thumb {
    position: relative;
  }
  .thumb img,
  .thumb video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .badge {
    position: absolute;
    right: 0.25rem;
    bottom: 0.25rem;
    padding: 0.125rem 0.375rem;
    font-size: var(--np-text-sm);
    color: var(--np-color-on-scrim);
    background: color-mix(in srgb, var(--np-color-scrim) 55%, transparent);
    border-radius: var(--np-radius-xs);
  }
  .status {
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
  }
  button.more {
    margin-top: 0.5rem;
  }
`;var f=function(r,t,e,i){var o=arguments.length,a=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(r,t,e,i);else for(var l=r.length-1;l>=0;l--)(n=r[l])&&(a=(o<3?n(a):o>3?n(t,e,a):n(t,e))||a);return o>3&&a&&Object.defineProperty(t,e,a),a},u=class extends k{constructor(){super(...arguments),this.targets=[],this.config={},this.relays=C,this._shown=12,this._names=new Map,this._loads=0}static{this.styles=[...M,kt]}get _m(){return{...j,...this.messages}}updated(t){["items","targets","events","config","excludeKinds","relays"].some(i=>t.has(i))&&this._load()}async _posts(){if(this.items)return this.items;let{targets:t,posts:e}=await gt(this.targets,{kinds:this.config.kinds,relays:this.relays,loadTargets:this.events===void 0}).catch(()=>({targets:[],posts:[]})),i=new Set(this.excludeKinds??[]);return[...this.events??[],...t,...e.filter(o=>!i.has(o.kind))]}async _load(){let t=++this._loads;this._items=void 0,this._shown=this.section?.limit??this.config.limit??12;let e=await this._posts();if(t!==this._loads)return;let i=new Set;this._items=e.flatMap(a=>Y([a]).filter(n=>{let l=n.sha256??n.url;return i.has(l)?!1:(i.add(l),!0)}));let o=await G(this._items.map(a=>a.event.pubkey)).catch(()=>new Map);t===this._loads&&(this._names=new Map([...o].flatMap(([a,n])=>{let l=n?.display_name||n?.name;return l?[[a,l]]:[]})))}_openItem(t){this._lightbox?.open(this._items?.indexOf(t)??0)}render(){let t=this._m,e=this._items;return s`
      ${this.items?p:s`<h3>${this.config.label??t.heading}</h3>`}
      ${e===void 0?s`<div class="np-hint">${t.loading}</div>`:p}
      ${e?.length===0?s`<div class="np-hint">${t.empty}</div>`:p}
      ${e?.length?wt(e.slice(0,this._shown),this._names,t,i=>this._openItem(i)):p}
      ${e&&e.length>this._shown?s`<button type="button" class="more np-button np-text np-small" part="button" @click=${()=>{this._shown*=2}}>${t.showMore}</button>`:p}
      <np-lightbox
        exportparts="dialog, button"
        .slides=${(e??[]).map(i=>Mt(i,this._names,t))}
        .messages=${{close:t.close}}
      ></np-lightbox>
    `}};f([d({attribute:!1})],u.prototype,"items",void 0);f([d({attribute:!1})],u.prototype,"section",void 0);f([d({type:Array})],u.prototype,"targets",void 0);f([d({attribute:!1})],u.prototype,"events",void 0);f([d({attribute:!1})],u.prototype,"config",void 0);f([d({type:Array,attribute:"exclude-kinds"})],u.prototype,"excludeKinds",void 0);f([d({type:Array})],u.prototype,"relays",void 0);f([d({attribute:!1})],u.prototype,"messages",void 0);f([h()],u.prototype,"_items",void 0);f([h()],u.prototype,"_shown",void 0);f([h()],u.prototype,"_names",void 0);f([N("np-lightbox")],u.prototype,"_lightbox",void 0);u=f([L("np-media-gallery")],u);Q({upload:pt});ft({view:"gallery",tagName:"np-media-gallery"});var It=r=>/^(image|video)\//.test(r.type);mt.register({...q,inputTagName:"np-media-input",viewTagName:"np-media-view",handleTextareaPaste:rt,handleTextareaDrop:ot,getFieldActions:r=>{let t=r.metadata??{},e=D();return[{id:"media-upload",icon:"image",label:e.addMedia,runLabel:A(t.accept,e),dropLabel:e.dropMedia,onDropFiles:(i,{targetField:o,formData:a,getFormData:n,onUpdateField:l})=>R(i.filter(It),o,{formData:a,getFormData:n,onUpdateField:l,attachedField:r}),setting:t.qualityChoice===!1?void 0:{label:e.quality,options:F.map(i=>({value:i,label:e.qualityLevels[i],description:e.qualityDescription(i,I[i]?.maxSide)})),value:P(t),onChange:i=>{x(i)&&z(i)},hint:t.keepMetadata?e.qualityHintKeepsMetadata:e.qualityHint},onClick:({targetField:i,formData:o,getFormData:a,onUpdateField:n})=>{let l=document.createElement("input");l.type="file",l.accept=t.accept?.join(",")??"image/*,video/*",l.multiple=!0,l.onchange=()=>{let g=Array.from(l.files??[]);g.length&&R(g,i,{formData:o,getFormData:a,onUpdateField:n,attachedField:r})},l.click()}}]}});export{c as a,_ as b,j as c,u as d};
//# sourceMappingURL=chunk-NU3UGIVH.js.map
