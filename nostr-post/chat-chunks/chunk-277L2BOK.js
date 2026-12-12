(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as f}from"./chunk-SLAA3OMC.js";import{b as g,c as i,g as r,m as v,n as b,o as x,p as u,q as _,r as h}from"./chunk-AS4TUA32.js";var m={label:"Photos and videos",previous:"Previous",next:"Next",position:(a,e)=>`${a} / ${e}`,fullScreen:"Full screen",close:"Close"};var y=g`
  dialog {
    width: min(64rem, calc(100vw - 2 * var(--np-space-4)));
    max-height: calc(100dvh - 2 * var(--np-space-4));
    padding: var(--np-space-3);
  }
  dialog::backdrop {
    background: var(--np-color-scrim);
    opacity: 0.8;
  }
  .slide {
    margin: 0;
  }
  /* Full screen: the photo as large as the screen, on the scrim */
  .slide:fullscreen {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: var(--np-space-3);
    box-sizing: border-box;
    background: var(--np-color-scrim);
    color: var(--np-color-on-scrim);
  }
  .stage {
    position: relative;
    touch-action: pan-y;
  }
  img,
  video {
    display: block;
    max-width: 100%;
    max-height: 78dvh;
    margin: 0 auto;
    border-radius: var(--np-radius-sm);
  }
  .slide:fullscreen img,
  .slide:fullscreen video {
    max-height: calc(100vh - 6rem);
  }
  .nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: var(--np-color-scrim);
    color: var(--np-color-on-scrim);
    opacity: 0.7;
    font-size: var(--np-text-xl);
  }
  .nav:hover,
  .nav:focus-visible {
    opacity: 1;
  }
  .prev {
    left: var(--np-space-2);
  }
  .next {
    right: var(--np-space-2);
  }
  figcaption {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1rem;
    margin-top: 0.5rem;
    font-size: var(--np-text-md);
  }
  .alt {
    flex-basis: 100%;
  }
  .byline {
    color: var(--np-color-on-surface-variant);
    font-size: var(--np-text-sm);
  }
  .tools {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-left: auto;
  }
  .slide:fullscreen .count,
  .slide:fullscreen button {
    color: var(--np-color-on-scrim);
  }
  a {
    color: var(--np-color-primary);
  }
`;var c=function(a,e,t,o){var n=arguments.length,s=n<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(a,e,t,o);else for(var d=a.length-1;d>=0;d--)(p=a[d])&&(s=(n<3?p(s):n>3?p(e,t,s):p(e,t))||s);return n>3&&s&&Object.defineProperty(e,t,s),s},$=40,l=class extends b{constructor(){super(...arguments),this.slides=[]}static{this.styles=[...v,y]}get _m(){return{...m,...this.messages}}async open(e=0){this._index=f(e,0,this.slides.length),await this.updateComplete,this._dialog?.open||this._dialog?.showModal()}close(){document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),this._dialog?.close()}_go(e){this._index!==void 0&&(this._index=f(this._index,e,this.slides.length))}_onKey(e){if(e.key==="ArrowRight")this._go(1);else if(e.key==="ArrowLeft")this._go(-1);else return;e.preventDefault()}_onTouchEnd(e){let t=this._touchX,o=e.changedTouches[0]?.clientX;this._touchX=void 0,!(t===void 0||o===void 0||Math.abs(o-t)<$)&&this._go(o<t?1:-1)}_fullScreen(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):this._slide?.requestFullscreen().catch(()=>{})}_renderSlide(e){return e.media==="video"?i`<video src=${e.url} poster=${e.poster??r} controls autoplay playsinline></video>`:i`<img src=${e.url} alt=${e.alt??""} referrerpolicy="no-referrer" />`}render(){let e=this._m,t=this._index===void 0?void 0:this.slides[this._index],o=this.slides.length>1;return i`<dialog
      class="np-dialog"
      part="dialog"
      aria-label=${e.label}
      @close=${()=>{this._index=void 0}}
      @keydown=${n=>this._onKey(n)}
      @touchstart=${n=>{this._touchX=n.touches[0]?.clientX}}
      @touchend=${n=>this._onTouchEnd(n)}
    >
      ${t?i`<figure class="slide">
              <div class="stage">
                ${this._renderSlide(t)}
                ${o?i`<button type="button" class="nav prev np-icon-button" part="button" aria-label=${e.previous} @click=${()=>this._go(-1)}>‹</button>
                      <button type="button" class="nav next np-icon-button" part="button" aria-label=${e.next} @click=${()=>this._go(1)}>›</button>`:r}
              </div>
              <figcaption>
                ${t.alt?i`<div class="alt">${t.alt}</div>`:r}
                ${t.caption??r}
                <span class="tools">
                  ${o?i`<span class="count np-hint">${e.position((this._index??0)+1,this.slides.length)}</span>`:r}
                  ${document.fullscreenEnabled?i`<button type="button" class="np-button np-text np-small" part="button" @click=${()=>this._fullScreen()}>${e.fullScreen}</button>`:r}
                  <button type="button" class="close np-button np-text np-small" part="button" @click=${()=>this.close()}>${e.close}</button>
                </span>
              </figcaption>
            </figure>`:r}
    </dialog>`}};c([u({attribute:!1})],l.prototype,"slides",void 0);c([u({attribute:!1})],l.prototype,"messages",void 0);c([_()],l.prototype,"_index",void 0);c([h("dialog")],l.prototype,"_dialog",void 0);c([h(".slide")],l.prototype,"_slide",void 0);l=c([x("np-lightbox")],l);
//# sourceMappingURL=chunk-277L2BOK.js.map
