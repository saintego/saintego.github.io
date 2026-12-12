(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{b as g,c as r,g as l,m as h,n as u,o as v,p as i}from"./chunk-AS4TUA32.js";var m={tags:"Tags",json:"JSON",copyJson:"Copy event JSON",signature:"Signature"};var y=g`
  :host {
    display: block;
    font-size: var(--np-text-sm);
  }
  dl {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: var(--np-space-1) var(--np-space-3);
    margin: 0;
  }
  dt {
    color: var(--np-color-on-surface-variant);
  }
  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }
  ul {
    margin: 0;
    padding-left: var(--np-space-4);
  }
  h4 {
    display: flex;
    gap: var(--np-space-3);
    align-items: center;
    margin: var(--np-space-4) 0 var(--np-space-1);
  }
  td {
    padding: 0 var(--np-space-2) var(--np-space-1) 0;
    vertical-align: top;
    overflow-wrap: anywhere;
  }
  pre,
  .sig {
    display: block;
    margin: 0;
    padding: var(--np-space-2);
    overflow: auto;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    background: var(--np-color-surface-container-low);
    border-radius: var(--np-radius-xs);
  }
`;var c=function(d,e,t,s){var p=arguments.length,o=p<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(d,e,t,s);else for(var f=d.length-1;f>=0;f--)(a=d[f])&&(o=(p<3?a(o):p>3?a(e,t,o):a(e,t))||o);return p>3&&o&&Object.defineProperty(e,t,o),o},n=class extends u{constructor(){super(...arguments),this.facts=[],this.tags=[],this.json="",this.signature=""}static{this.styles=[...h,y]}_fact({label:e,value:t,code:s,copy:p}){let o=a=>s?r`<code>${a}</code>`:a;return r`<dt>${e}</dt>
      <dd>
        ${typeof t=="string"?o(t):r`<ul>${t.map(a=>r`<li>${o(a)}</li>`)}</ul>`}
        ${p&&typeof t=="string"?r`<np-copy exportparts="button" .text=${t} .label=${p}></np-copy>`:l}
      </dd>`}render(){let e={...m,...this.messages};return r`<dl>${this.facts.map(t=>this._fact(t))}</dl>
      ${this.tags.length>0?r`<h4>${e.tags}</h4>
              <table>
                ${this.tags.map(t=>r`<tr>${t.map(s=>r`<td><code>${s}</code></td>`)}</tr>`)}
              </table>`:l}
      ${this.json?r`<h4>
                ${e.json}
                <np-copy exportparts="button" .text=${this.json} .label=${e.copyJson}></np-copy>
              </h4>
              <pre>${this.json}</pre>`:l}
      ${this.signature?r`<h4>${e.signature}</h4>
              <code class="sig">${this.signature}</code>`:l}`}};c([i({attribute:!1})],n.prototype,"facts",void 0);c([i({attribute:!1})],n.prototype,"tags",void 0);c([i()],n.prototype,"json",void 0);c([i()],n.prototype,"signature",void 0);c([i({attribute:!1})],n.prototype,"messages",void 0);n=c([v("np-event-data")],n);
//# sourceMappingURL=chunk-YKLSMV62.js.map
