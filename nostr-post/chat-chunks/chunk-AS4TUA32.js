(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
var me=(r,e)=>r==="dark"||r==="system"&&e;var ve=r=>{let{NostrBridge:e}=globalThis;e?.setTheme?.(r==="system"?"auto":r)},ut=(r,e=globalThis.document?.documentElement)=>{if(!e)return()=>{};e===globalThis.document?.documentElement&&ve(r);let t=globalThis.matchMedia?.("(prefers-color-scheme: dark)"),n=()=>{e.classList.toggle("dark",me(r,t?.matches??!1))};return n(),r!=="system"||!t?()=>{}:(t.addEventListener("change",n),()=>t.removeEventListener("change",n))};var j=globalThis,I=j.ShadowRoot&&(j.ShadyCSS===void 0||j.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,G=Symbol(),ge=new WeakMap,Z=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==G)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(I&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ge.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ge.set(t,e))}return e}toString(){return this.cssText}},L=r=>new Z(typeof r=="string"?r:r+"",void 0,G),Y=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((n,o,i)=>n+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+r[i+1],r[0]);return new Z(t,r,G)},be=(r,e)=>{if(I)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),o=j.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=t.cssText,r.appendChild(n)}},ee=I?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return L(t)})(r):r;var{is:ft,defineProperty:mt,getOwnPropertyDescriptor:vt,getOwnPropertyNames:gt,getOwnPropertySymbols:bt,getPrototypeOf:$t}=Object,B=globalThis,$e=B.trustedTypes,yt=$e?$e.emptyScript:"",xt=B.reactiveElementPolyfillSupport,O=(r,e)=>r,P={toAttribute(r,e){switch(e){case Boolean:r=r?yt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},D=(r,e)=>!ft(r,e),ye={attribute:!0,type:String,converter:P,reflect:!1,useDefault:!1,hasChanged:D};Symbol.metadata??=Symbol("metadata"),B.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ye){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),o=this.getPropertyDescriptor(e,n,t);o!==void 0&&mt(this.prototype,e,o)}}static getPropertyDescriptor(e,t,n){let{get:o,set:i}=vt(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:o,set(a){let l=o?.call(this);i?.call(this,a),this.requestUpdate(e,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ye}static _$Ei(){if(this.hasOwnProperty(O("elementProperties")))return;let e=$t(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(O("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(O("properties"))){let t=this.properties,n=[...gt(t),...bt(t)];for(let o of n)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,o]of t)this.elementProperties.set(n,o)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let o=this._$Eu(t,n);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let o of n)t.unshift(ee(o))}else e!==void 0&&t.push(ee(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return be(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,n);if(o!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:P).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,o=n._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let i=n.getPropertyOptions(o),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:P;this._$Em=o;let l=a.fromAttribute(t,i.type);this[o]=l??this._$Ej?.get(o)??l,this._$Em=null}}requestUpdate(e,t,n,o=!1,i){if(e!==void 0){let a=this.constructor;if(o===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??D)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:o,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[o,i]of n){let{wrapped:a}=i,l=this[o];a!==!0||this._$AL.has(o)||l===void 0||this.C(o,void 0,i,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[O("elementProperties")]=new Map,v[O("finalized")]=new Map,xt?.({ReactiveElement:v}),(B.reactiveElementVersions??=[]).push("2.1.2");var re=globalThis,xe=r=>r,V=re.trustedTypes,_e=V?V.createPolicy("lit-html",{createHTML:r=>r}):void 0,ne="$lit$",g=`lit$${Math.random().toFixed(9).slice(2)}$`,oe="?"+g,_t=`<${oe}>`,S=document,z=()=>S.createComment(""),U=r=>r===null||typeof r!="object"&&typeof r!="function",se=Array.isArray,Ce=r=>se(r)||typeof r?.[Symbol.iterator]=="function",te=`[ 	
\f\r]`,R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Se=/-->/g,we=/>/g,x=RegExp(`>|${te}(?:([^\\s"'>=/]+)(${te}*=${te}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ae=/'/g,qe=/"/g,Ee=/^(?:script|style|textarea|title)$/i,ie=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),He=ie(1),Kt=ie(2),Jt=ie(3),w=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),ke=new WeakMap,_=S.createTreeWalker(S,129);function Te(r,e){if(!se(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return _e!==void 0?_e.createHTML(e):e}var Me=(r,e)=>{let t=r.length-1,n=[],o,i=e===2?"<svg>":e===3?"<math>":"",a=R;for(let l=0;l<t;l++){let c=r[l],d,u,p=-1,m=0;for(;m<c.length&&(a.lastIndex=m,u=a.exec(c),u!==null);)m=a.lastIndex,a===R?u[1]==="!--"?a=Se:u[1]!==void 0?a=we:u[2]!==void 0?(Ee.test(u[2])&&(o=RegExp("</"+u[2],"g")),a=x):u[3]!==void 0&&(a=x):a===x?u[0]===">"?(a=o??R,p=-1):u[1]===void 0?p=-2:(p=a.lastIndex-u[2].length,d=u[1],a=u[3]===void 0?x:u[3]==='"'?qe:Ae):a===qe||a===Ae?a=x:a===Se||a===we?a=R:(a=x,o=void 0);let b=a===x&&r[l+1].startsWith("/>")?" ":"";i+=a===R?c+_t:p>=0?(n.push(d),c.slice(0,p)+ne+c.slice(p)+g+b):c+g+(p===-2?l:b)}return[Te(r,i+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},N=class r{constructor({strings:e,_$litType$:t},n){let o;this.parts=[];let i=0,a=0,l=e.length-1,c=this.parts,[d,u]=Me(e,t);if(this.el=r.createElement(d,n),_.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(o=_.nextNode())!==null&&c.length<l;){if(o.nodeType===1){if(o.hasAttributes())for(let p of o.getAttributeNames())if(p.endsWith(ne)){let m=u[a++],b=o.getAttribute(p).split(g),Q=/([.?@])?(.*)/.exec(m);c.push({type:1,index:i,name:Q[2],strings:b,ctor:Q[1]==="."?F:Q[1]==="?"?K:Q[1]==="@"?J:q}),o.removeAttribute(p)}else p.startsWith(g)&&(c.push({type:6,index:i}),o.removeAttribute(p));if(Ee.test(o.tagName)){let p=o.textContent.split(g),m=p.length-1;if(m>0){o.textContent=V?V.emptyScript:"";for(let b=0;b<m;b++)o.append(p[b],z()),_.nextNode(),c.push({type:2,index:++i});o.append(p[m],z())}}}else if(o.nodeType===8)if(o.data===oe)c.push({type:2,index:i});else{let p=-1;for(;(p=o.data.indexOf(g,p+1))!==-1;)c.push({type:7,index:i}),p+=g.length-1}i++}}static createElement(e,t){let n=S.createElement("template");return n.innerHTML=e,n}};function A(r,e,t=r,n){if(e===w)return e;let o=n!==void 0?t._$Co?.[n]:t._$Cl,i=U(e)?void 0:e._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(r),o._$AT(r,t,n)),n!==void 0?(t._$Co??=[])[n]=o:t._$Cl=o),o!==void 0&&(e=A(r,o._$AS(r,e.values),o,n)),e}var W=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,o=(e?.creationScope??S).importNode(t,!0);_.currentNode=o;let i=_.nextNode(),a=0,l=0,c=n[0];for(;c!==void 0;){if(a===c.index){let d;c.type===2?d=new E(i,i.nextSibling,this,e):c.type===1?d=new c.ctor(i,c.name,c.strings,this,e):c.type===6&&(d=new X(i,this,e)),this._$AV.push(d),c=n[++l]}a!==c?.index&&(i=_.nextNode(),a++)}return _.currentNode=S,o}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},E=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,o){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=A(this,e,t),U(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==w&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ce(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&U(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,o=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=N.createElement(Te(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(t);else{let i=new W(o,this),a=i.u(this.options);i.p(t),this.T(a),this._$AH=i}}_$AC(e){let t=ke.get(e.strings);return t===void 0&&ke.set(e.strings,t=new N(e)),t}k(e){se(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,o=0;for(let i of e)o===t.length?t.push(n=new r(this.O(z()),this.O(z()),this,this.options)):n=t[o],n._$AI(i),o++;o<t.length&&(this._$AR(n&&n._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=xe(e).nextSibling;xe(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,o,i){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=h}_$AI(e,t=this,n,o){let i=this.strings,a=!1;if(i===void 0)e=A(this,e,t,0),a=!U(e)||e!==this._$AH&&e!==w,a&&(this._$AH=e);else{let l=e,c,d;for(e=i[0],c=0;c<i.length-1;c++)d=A(this,l[n+c],t,c),d===w&&(d=this._$AH[c]),a||=!U(d)||d!==this._$AH[c],d===h?e=h:e!==h&&(e+=(d??"")+i[c+1]),this._$AH[c]=d}a&&!o&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},F=class extends q{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},K=class extends q{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},J=class extends q{constructor(e,t,n,o,i){super(e,t,n,o,i),this.type=5}_$AI(e,t=this){if((e=A(this,e,t,0)??h)===w)return;let n=this._$AH,o=e===h&&n!==h||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==h&&(n===h||o);o&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},X=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){A(this,e)}},Xt={M:ne,P:g,A:oe,C:1,L:Me,R:W,D:Ce,V:A,I:E,H:q,N:K,U:J,B:F,F:X},St=re.litHtmlPolyfillSupport;St?.(N,E),(re.litHtmlVersions??=[]).push("3.3.2");var Ze=(r,e,t)=>{let n=t?.renderBefore??e,o=n._$litPart$;if(o===void 0){let i=t?.renderBefore??null;n._$litPart$=o=new E(e.insertBefore(z(),i),i,void 0,t??{})}return o._$AI(r),o};var ae=globalThis,$=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ze(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};$._$litElement$=!0,$.finalized=!0,ae.litElementHydrateSupport?.({LitElement:$});var wt=ae.litElementPolyfillSupport;wt?.({LitElement:$});(ae.litElementVersions??=[]).push("4.2.2");var y={app:"np-app",headline:"np-headline",title:"np-title",button:"np-button",iconButton:"np-icon-button",icon:"np-icon",field:"np-field",label:"np-label",input:"np-input",hint:"np-hint",fieldError:"np-field-error",checkbox:"np-checkbox",chip:"np-chip",badge:"np-badge",card:"np-card",cardHeader:"np-card-header",cardIcon:"np-card-icon",cardTitle:"np-card-title",cardSubtitle:"np-card-subtitle",list:"np-list",listItem:"np-list-item",divider:"np-divider",dialog:"np-dialog",dialogHeader:"np-dialog-header",dialogTitle:"np-dialog-title",dialogBody:"np-dialog-body",dialogActions:"np-dialog-actions",menu:"np-menu",menuItem:"np-menu-item",segmented:"np-segmented",segment:"np-segment",tabs:"np-tabs",tab:"np-tab",message:"np-message",snackbar:"np-snackbar",empty:"np-empty",loading:"np-loading",progress:"np-progress",avatar:"np-avatar",toolbar:"np-toolbar",spacer:"np-spacer"};var At={container:"container",card:"card",header:"header",title:"title",content:"content",footer:"footer",actions:"actions",button:"button",primary:"primary",input:"input",label:"label",hint:"hint",error:"error",chip:"chip",badge:"badge",dialog:"dialog",menu:"menu",avatar:"avatar",media:"media"},pr=Object.values(At).join(", ");var k=y,Oe=()=>`
.${k.card} {
  display: flex;
  flex-direction: column;
  gap: var(--np-space-3);
  padding: var(--np-space-4);
  border: 1px solid transparent;
  border-radius: var(--np-radius-md);
  background: var(--np-color-surface-container-low);
  color: var(--np-color-on-surface);
}
.${k.card}.np-outlined {
  background: var(--np-color-surface);
  border-color: var(--np-color-outline-variant);
}
.${k.card}.np-elevated {
  background: var(--np-color-surface-container-low);
  box-shadow: var(--np-elevation-1);
}
.${k.cardHeader} {
  display: flex;
  align-items: center;
  gap: var(--np-space-3);
  min-width: 0;
}
.${k.cardIcon} {
  display: grid;
  flex: none;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--np-radius-full);
  background: var(--np-color-primary-container);
  color: var(--np-color-on-primary-container);
  font-size: var(--np-text-xl);
  line-height: 1;
}
.${k.cardTitle} {
  margin: 0;
  font-size: var(--np-text-lg);
  font-weight: 600;
  line-height: 1.3;
}
.${k.cardSubtitle} {
  margin: 0;
  color: var(--np-color-on-surface-variant);
  font-size: var(--np-text-sm);
  overflow-wrap: anywhere;
}
`;var H=y,Pe=()=>`
.${H.dialog} {
  width: min(36rem, calc(100vw - 2 * var(--np-space-4)));
  max-height: calc(100vh - 2 * var(--np-space-8));
  padding: 0;
  border: 0;
  border-radius: var(--np-radius-lg);
  background: var(--np-color-surface-container-high);
  color: var(--np-color-on-surface);
  box-shadow: var(--np-elevation-3);
  font-family: var(--np-font-family);
  font-size: var(--np-text-md);
}
.${H.dialog}::backdrop {
  background: color-mix(in srgb, var(--np-color-scrim) 40%, transparent);
}
.${H.dialogHeader} {
  display: flex;
  align-items: center;
  gap: var(--np-space-2);
  padding: var(--np-space-4) var(--np-space-4) var(--np-space-2) var(--np-space-6);
}
.${H.dialogTitle} {
  flex: 1;
  margin: 0;
  font-size: var(--np-text-xl);
  font-weight: 500;
}
.${H.dialogBody} {
  padding: var(--np-space-2) var(--np-space-6);
  overflow: auto;
}
.${H.dialogActions} {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--np-space-2);
  padding: var(--np-space-4) var(--np-space-6) var(--np-space-5);
}
/* Their content isn't part of the page, also before the component has loaded */
:is(np-dialog, np-dialog-button):not(:defined) {
  display: none;
}
`;var T=y,Re=()=>`
.${T.snackbar} {
  position: fixed;
  inset-inline: var(--np-space-4);
  inset-block-end: var(--np-space-4);
  z-index: 1000;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--np-space-2) var(--np-space-3);
  max-width: 36rem;
  margin-inline: auto;
  padding: var(--np-space-2) var(--np-space-2) var(--np-space-2) var(--np-space-4);
  border-radius: var(--np-radius-sm);
  background: var(--np-color-inverse-surface);
  color: var(--np-color-inverse-on-surface);
  box-shadow: var(--np-elevation-3);
  font-size: var(--np-text-sm);
}
.${T.snackbar} > :first-child {
  flex: 1 1 12rem;
}
.${T.snackbar} .${T.button} {
  color: var(--np-color-inverse-on-surface);
  border-color: color-mix(in srgb, var(--np-color-inverse-on-surface) 40%, transparent);
  background: transparent;
}
.${T.snackbar} .${T.button}.np-filled {
  background: var(--np-color-inverse-on-surface);
  color: var(--np-color-inverse-surface);
}
`;var qt="np.primitives",s=y,kt=["primary","error","success","warning","info","tertiary"],ze=r=>kt.map(e=>`${r}.np-${e} {
  background: var(--np-color-${e}-container);
  color: var(--np-color-on-${e}-container);
  border-color: color-mix(in srgb, var(--np-color-${e}) 35%, transparent);
}`).join(`
`),Ct=`
[class^='np-'],
[class*=' np-'] {
  box-sizing: border-box;
}
.${s.app} {
  background: var(--np-color-surface);
  color: var(--np-color-on-surface);
  font-family: var(--np-font-family);
  font-size: var(--np-text-md);
  line-height: var(--np-line-height);
}
.${s.headline} {
  margin: 0;
  font-size: var(--np-text-2xl);
  font-weight: 400;
  line-height: 1.25;
}
.${s.title} {
  margin: 0;
  font-size: var(--np-text-lg);
  font-weight: 500;
  line-height: 1.35;
}
.${s.button} {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--np-space-2);
  min-height: 2.5em;
  padding: 0 var(--np-space-4);
  border: 1px solid var(--np-color-outline-variant);
  border-radius: var(--np-radius-full);
  background: transparent;
  color: var(--np-color-primary);
  font: inherit;
  font-size: var(--np-text-md);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: 0.01em;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--np-motion-duration) var(--np-motion-easing),
    box-shadow var(--np-motion-duration) var(--np-motion-easing),
    border-color var(--np-motion-duration) var(--np-motion-easing);
}
.${s.button}:hover:not(:disabled) {
  background: color-mix(in srgb, currentColor 8%, transparent);
}
.${s.button}:focus-visible {
  outline: none;
  box-shadow: var(--np-focus-ring);
}
.${s.button}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.${s.button}.np-filled {
  background: var(--np-color-primary);
  border-color: var(--np-color-primary);
  color: var(--np-color-on-primary);
}
.${s.button}.np-filled:hover:not(:disabled) {
  background: color-mix(in srgb, var(--np-color-on-primary) 10%, var(--np-color-primary));
  box-shadow: var(--np-elevation-1);
}
.${s.button}.np-tonal {
  background: var(--np-color-secondary-container);
  border-color: transparent;
  color: var(--np-color-on-secondary-container);
}
.${s.button}.np-tonal:hover:not(:disabled) {
  background: color-mix(in srgb, var(--np-color-on-secondary-container) 10%, var(--np-color-secondary-container));
}
.${s.button}.np-outlined {
  border-color: var(--np-color-outline);
}
.${s.button}.np-text {
  border-color: transparent;
  padding: 0 var(--np-space-3);
}
.${s.button}.np-danger {
  color: var(--np-color-error);
}
.${s.button}.np-danger.np-filled {
  background: var(--np-color-error);
  border-color: var(--np-color-error);
  color: var(--np-color-on-error);
}
.${s.button}.np-small {
  min-height: 2em;
  padding: 0 var(--np-space-3);
  font-size: var(--np-text-sm);
}
.${s.iconButton} {
  display: inline-grid;
  place-items: center;
  width: 2.25em;
  height: 2.25em;
  padding: 0;
  border: 0;
  border-radius: var(--np-radius-full);
  background: transparent;
  color: var(--np-color-on-surface-variant);
  font: inherit;
  font-size: var(--np-text-md);
  line-height: 1;
  cursor: pointer;
}
.${s.iconButton}:hover:not(:disabled) {
  background: color-mix(in srgb, currentColor 10%, transparent);
}
.${s.iconButton}:focus-visible {
  outline: none;
  box-shadow: var(--np-focus-ring);
}
.${s.iconButton}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.${s.iconButton}.np-filled {
  background: var(--np-color-primary);
  color: var(--np-color-on-primary);
}
.${s.iconButton}.np-filled:hover:not(:disabled) {
  background: color-mix(in srgb, var(--np-color-on-primary) 8%, var(--np-color-primary));
}
.${s.icon} {
  width: 1.25em;
  height: 1.25em;
  flex: none;
  fill: currentColor;
}

.${s.field} {
  display: flex;
  flex-direction: column;
  gap: var(--np-space-1);
  min-width: 0;
}
.${s.label} {
  color: var(--np-color-on-surface);
  font-size: var(--np-text-sm);
  font-weight: 500;
}
.${s.label}.np-required::after {
  content: ' *';
  color: var(--np-color-error);
}
.${s.input} {
  width: 100%;
  min-height: 2.75em;
  padding: var(--np-space-2) var(--np-space-3);
  border: 1px solid var(--np-color-outline);
  border-radius: var(--np-radius-xs);
  background: var(--np-color-surface-container-lowest);
  color: var(--np-color-on-surface);
  font: inherit;
  font-size: var(--np-text-md);
  transition:
    border-color var(--np-motion-duration) var(--np-motion-easing),
    box-shadow var(--np-motion-duration) var(--np-motion-easing);
}
/* The browser's arrow sits against the border: one of ours, in the text color, inset like the text */
select.${s.input}:not([multiple]) {
  appearance: none;
  padding-inline-end: calc(var(--np-space-3) * 2 + 0.6em);
  background-image:
    linear-gradient(45deg, transparent 50%, currentColor 50%),
    linear-gradient(135deg, currentColor 50%, transparent 50%);
  background-position:
    calc(100% - var(--np-space-3) - 0.3em) 55%,
    calc(100% - var(--np-space-3)) 55%;
  background-size: 0.3em 0.3em;
  background-repeat: no-repeat;
}
textarea.${s.input} {
  min-height: 6em;
  resize: vertical;
  line-height: var(--np-line-height);
}
.${s.input}::placeholder {
  color: var(--np-color-on-surface-variant);
  opacity: 0.8;
}
.${s.input}:hover:not(:disabled):not(:focus) {
  border-color: var(--np-color-on-surface);
}
.${s.input}:focus {
  outline: none;
  border-color: var(--np-color-primary);
  box-shadow: inset 0 0 0 1px var(--np-color-primary);
}
.${s.input}:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.${s.input}[aria-invalid='true'],
.${s.input}.np-invalid {
  border-color: var(--np-color-error);
}
.${s.hint} {
  color: var(--np-color-on-surface-variant);
  font-size: var(--np-text-sm);
}
.${s.fieldError} {
  color: var(--np-color-error);
  font-size: var(--np-text-sm);
}
.${s.checkbox} {
  display: inline-flex;
  align-items: center;
  gap: var(--np-space-2);
  color: var(--np-color-on-surface);
  font-size: var(--np-text-md);
  cursor: pointer;
}
.${s.checkbox} input {
  width: 1.15em;
  height: 1.15em;
  margin: 0;
  accent-color: var(--np-color-primary);
}

.${s.chip} {
  display: inline-flex;
  align-items: center;
  gap: var(--np-space-1);
  min-height: 2em;
  padding: 0 var(--np-space-3);
  border: 1px solid var(--np-color-outline-variant);
  border-radius: var(--np-radius-sm);
  background: transparent;
  color: var(--np-color-on-surface-variant);
  font: inherit;
  font-size: var(--np-text-sm);
  font-weight: 500;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
}
button.${s.chip},
a.${s.chip} {
  cursor: pointer;
}
button.${s.chip}:hover,
a.${s.chip}:hover {
  background: color-mix(in srgb, currentColor 8%, transparent);
}
.${s.chip}:focus-visible {
  outline: none;
  box-shadow: var(--np-focus-ring);
}
.${s.chip}.np-selected,
.${s.chip}[aria-pressed='true'] {
  background: var(--np-color-secondary-container);
  border-color: transparent;
  color: var(--np-color-on-secondary-container);
}
.${s.badge} {
  display: inline-flex;
  align-items: center;
  gap: var(--np-space-1);
  padding: 0.1em 0.6em;
  border: 1px solid var(--np-color-outline-variant);
  border-radius: var(--np-radius-full);
  background: var(--np-color-surface-container-high);
  color: var(--np-color-on-surface-variant);
  font-size: var(--np-text-xs);
  font-weight: 500;
  line-height: 1.5;
  white-space: nowrap;
}
${ze(`.${s.badge}`)}

${Oe()}
${Re()}
.${s.list} {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
.${s.listItem} {
  display: flex;
  align-items: center;
  gap: var(--np-space-3);
  min-height: 3em;
  padding: var(--np-space-2) var(--np-space-4);
  color: var(--np-color-on-surface);
  text-align: start;
}
.${s.listItem} + .${s.listItem} {
  border-top: 1px solid var(--np-color-outline-variant);
}
button.${s.listItem} {
  width: 100%;
  border: 0;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
button.${s.listItem}:hover,
.${s.listItem}.np-active {
  background: color-mix(in srgb, var(--np-color-on-surface) 8%, transparent);
}
.${s.divider} {
  height: 0;
  margin: var(--np-space-2) 0;
  border: 0;
  border-top: 1px solid var(--np-color-outline-variant);
}

${Pe()}
.${s.menu} {
  display: flex;
  flex-direction: column;
  min-width: 12rem;
  padding: var(--np-space-2) 0;
  border-radius: var(--np-radius-xs);
  background: var(--np-color-surface-container);
  color: var(--np-color-on-surface);
  box-shadow: var(--np-elevation-2);
}
.${s.menuItem} {
  display: flex;
  align-items: center;
  gap: var(--np-space-3);
  min-height: 2.75em;
  padding: 0 var(--np-space-4);
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: var(--np-text-md);
  text-align: start;
  text-decoration: none;
  cursor: pointer;
}
.${s.menuItem}:hover,
.${s.menuItem}:focus-visible {
  outline: none;
  background: color-mix(in srgb, var(--np-color-on-surface) 8%, transparent);
}
.${s.menuItem}.np-danger {
  color: var(--np-color-error);
}
.${s.segmented} {
  display: inline-flex;
  align-self: flex-start;
  width: fit-content;
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  border: 1px solid var(--np-color-outline);
  border-radius: var(--np-radius-full);
  overflow: hidden;
}
.${s.segment} {
  min-height: 2.25em;
  padding: 0 var(--np-space-4);
  border: 0;
  background: transparent;
  color: var(--np-color-on-surface);
  font: inherit;
  font-size: var(--np-text-sm);
  font-weight: 500;
  cursor: pointer;
}
.${s.segment} + .${s.segment} {
  border-left: 1px solid var(--np-color-outline);
}
.${s.segment}:hover {
  background: color-mix(in srgb, var(--np-color-on-surface) 8%, transparent);
}
.${s.segment}[aria-pressed='true'],
.${s.segment}[aria-selected='true'],
.${s.segment}.np-selected {
  background: var(--np-color-secondary-container);
  color: var(--np-color-on-secondary-container);
}
.${s.tabs} {
  display: flex;
  gap: var(--np-space-1);
  border-bottom: 1px solid var(--np-color-outline-variant);
  overflow-x: auto;
}
.${s.tab} {
  padding: var(--np-space-3) var(--np-space-4);
  border: 0;
  border-bottom: 3px solid transparent;
  background: transparent;
  color: var(--np-color-on-surface-variant);
  font: inherit;
  font-size: var(--np-text-md);
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}
.${s.tab}[aria-selected='true'],
.${s.tab}.np-selected {
  border-bottom-color: var(--np-color-primary);
  color: var(--np-color-primary);
}

.${s.message} {
  padding: var(--np-space-3) var(--np-space-4);
  border: 1px solid var(--np-color-outline-variant);
  border-radius: var(--np-radius-sm);
  background: var(--np-color-surface-container);
  color: var(--np-color-on-surface);
  font-size: var(--np-text-md);
  overflow-wrap: anywhere;
}
${ze(`.${s.message}`)}
.${s.empty},
.${s.loading} {
  padding: var(--np-space-8) var(--np-space-4);
  color: var(--np-color-on-surface-variant);
  text-align: center;
}
.${s.progress} {
  width: 100%;
  height: 4px;
  border: 0;
  border-radius: var(--np-radius-full);
  background: var(--np-color-secondary-container);
  accent-color: var(--np-color-primary);
  overflow: hidden;
  appearance: none;
}
.${s.progress}::-webkit-progress-bar {
  background: var(--np-color-secondary-container);
}
.${s.progress}::-webkit-progress-value {
  background: var(--np-color-primary);
}
.${s.progress}::-moz-progress-bar {
  background: var(--np-color-primary);
}
.${s.avatar} {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 2.5em;
  height: 2.5em;
  border-radius: var(--np-radius-full);
  background: var(--np-color-primary-container);
  color: var(--np-color-on-primary-container);
  font-weight: 500;
  object-fit: cover;
  overflow: hidden;
}
.${s.toolbar} {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--np-space-2);
}
.${s.spacer} {
  flex: 1;
}
@media (prefers-reduced-motion: reduce) {
  .${s.button}, .${s.iconButton}, .${s.input} {
    transition: none;
  }
}
`,Et=()=>Ct.trim(),Ue=()=>`@layer ${qt} {
${Et()}
}
`;var Ne=["primary","on-primary","secondary","on-secondary","tertiary","on-tertiary","error","on-error","success","on-success","warning","on-warning","info","on-info","rating","surface","on-surface","on-surface-variant","surface-container-lowest","surface-container-low","surface-container","surface-container-high","surface-container-highest","outline","outline-variant","inverse-surface","inverse-on-surface","scrim","on-scrim","shadow"],Qe=["primary","secondary","tertiary","error","success","warning","info"],je={light:{primary:"#4f46e5","on-primary":"#ffffff",secondary:"#5c5d72","on-secondary":"#ffffff",tertiary:"#7c3aed","on-tertiary":"#ffffff",error:"#ba1a1a","on-error":"#ffffff",success:"#146c2e","on-success":"#ffffff",warning:"#8a5100","on-warning":"#ffffff",info:"#0b57d0","on-info":"#ffffff",rating:"#e8a200",surface:"#fcfcff","on-surface":"#1b1b21","on-surface-variant":"#46464f","surface-container-lowest":"#ffffff","surface-container-low":"#f6f5fa","surface-container":"#f0eff4","surface-container-high":"#eae9ef","surface-container-highest":"#e4e3e9",outline:"#777680","outline-variant":"#c7c5d0","inverse-surface":"#303036","inverse-on-surface":"#f3f0f7",scrim:"#000000","on-scrim":"#ffffff",shadow:"#000000"},dark:{primary:"#c3c0ff","on-primary":"#1e1a6d",secondary:"#c4c4dd","on-secondary":"#2d2f42",tertiary:"#d2bbff","on-tertiary":"#3b1a75",error:"#ffb4ab","on-error":"#690005",success:"#7fdc8f","on-success":"#003913",warning:"#ffb95c","on-warning":"#472a00",info:"#a8c7fa","on-info":"#062e6f",rating:"#ffc94a",surface:"#131318","on-surface":"#e4e1e9","on-surface-variant":"#c7c5d0","surface-container-lowest":"#0e0e13","surface-container-low":"#1b1b21","surface-container":"#1f1f25","surface-container-high":"#2a292f","surface-container-highest":"#35343a",outline:"#918f9a","outline-variant":"#46464f","inverse-surface":"#e4e1e9","inverse-on-surface":"#303036",scrim:"#000000","on-scrim":"#ffffff",shadow:"#000000"}},ce={light:{container:14,onContainer:72},dark:{container:26,onContainer:62}},Ie={light:{1:"0 1px 2px rgb(0 0 0 / 0.18), 0 1px 3px 1px rgb(0 0 0 / 0.08)",2:"0 1px 2px rgb(0 0 0 / 0.18), 0 2px 6px 2px rgb(0 0 0 / 0.1)",3:"0 4px 8px 3px rgb(0 0 0 / 0.1), 0 1px 3px rgb(0 0 0 / 0.18)"},dark:{1:"0 1px 2px rgb(0 0 0 / 0.5), 0 1px 3px 1px rgb(0 0 0 / 0.3)",2:"0 1px 2px rgb(0 0 0 / 0.5), 0 2px 6px 2px rgb(0 0 0 / 0.3)",3:"0 4px 8px 3px rgb(0 0 0 / 0.3), 0 1px 3px rgb(0 0 0 / 0.5)"}},Le={"font-family":'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',"font-family-mono":"ui-monospace, SFMono-Regular, Menlo, Consolas, monospace","font-size":"14px","line-height":"1.5"},Be=["xs","sm","md","lg","xl","2xl"],De={xs:.786,sm:.857,md:1,lg:1.143,xl:1.286,"2xl":1.714},Ve={radius:"8px",space:"4px"},We=["xs","sm","md","lg"],Fe={xs:.5,sm:1,md:1.5,lg:2},Ke={1:1,2:2,3:3,4:4,5:5,6:6,8:8},Je={duration:"150ms",easing:"cubic-bezier(0.2, 0, 0, 1)"},f=(r,e)=>`--np-${r}-${e}`,M=(r,e)=>`var(${f(r,e)})`;var Ht="np.tokens",le=(r,e)=>`${r} {
${e.map(([t,n])=>`  ${t}: ${n};`).join(`
`)}
}`,Xe=r=>[...Ne.map(e=>[f("color",e),je[r][e]]),...["1","2","3"].map(e=>[f("elevation",e),Ie[r][e]]),["--np-mix-container",`${ce[r].container}%`],["--np-mix-on-container",`${ce[r].onContainer}%`]],Tt=[...Object.entries(Le).map(([r,e])=>[`--np-${r}`,e]),...Object.entries(Ve).map(([r,e])=>[`--np-${r}`,e]),...Object.entries(Je).map(([r,e])=>[f("motion",r),e])],pe=[...Qe.flatMap(r=>[[f("color",`${r}-container`),`color-mix(in srgb, ${M("color",r)} var(--np-mix-container), ${M("color","surface")})`],[f("color",`on-${r}-container`),`color-mix(in srgb, ${M("color",r)} var(--np-mix-on-container), ${M("color","on-surface")})`]]),["--np-focus-ring",`0 0 0 3px color-mix(in srgb, ${M("color","primary")} 35%, transparent)`]],Ge=[...Be.map(r=>[`--np-text-${r}`,`calc(var(--np-font-size) * ${De[r]})`]),...We.map(r=>[f("radius",r),`calc(var(--np-radius) * ${Fe[r]})`]),[f("radius","full"),"9999px"],...Object.entries(Ke).map(([r,e])=>[f("space",r),`calc(var(--np-space) * ${e})`])],Mt=()=>[le(":root",[...Xe("light"),...Tt,...pe,...Ge]),le(".dark",[["color-scheme","dark"],...Xe("dark"),...pe]),le(".np-theme",[...pe,...Ge])].join(`

`),Ye=()=>`@layer ${Ht} {
${Mt()}
}
`;var tt=Y`
  :host {
    color: var(--np-color-on-surface);
    font-family: var(--np-font-family);
    font-size: var(--np-text-md);
    line-height: var(--np-line-height);
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  [hidden] {
    display: none !important;
  }
`,rt=L(Ue()),Zt=[tt,rt],et=new WeakSet,de=(r=globalThis.document)=>{if(!r||et.has(r))return;et.add(r);let e=Ye(),t=r.defaultView;if(t&&"adoptedStyleSheets"in r&&"replaceSync"in t.CSSStyleSheet.prototype){let o=new t.CSSStyleSheet;o.replaceSync(e),r.adoptedStyleSheets=[o,...r.adoptedStyleSheets];return}let n=r.createElement("style");n.dataset.npTokens="",n.textContent=e,r.head.prepend(n)};var nt=new Map,ot=new Set;var Ot=r=>r.toLowerCase();var st=r=>{let e=[...nt.get("*")??[],...nt.get(Ot(r))??[]],t=e.map(n=>n.mode).lastIndexOf("replace");return{replace:t>=0,css:e.slice(Math.max(t,0)).map(n=>n.css).filter(n=>n.trim()!=="")}},it=r=>(ot.add(r),()=>ot.delete(r));var at=new Map,Pt=r=>"adoptedStyleSheets"in r&&typeof CSSStyleSheet<"u"&&"replaceSync"in CSSStyleSheet.prototype,Rt=r=>{let e=at.get(r);if(e)return e;let t=new CSSStyleSheet;return t.replaceSync(r),at.set(r,t),t},ct=(r,e)=>{let{root:t}=r;if(Pt(t)){let i=r.own??t.adoptedStyleSheets.filter(l=>!r.added.includes(l)),a=e.css.map(Rt);return!e.replace&&a.length===0&&r.added.length===0?{root:t,own:i,added:a}:(t.adoptedStyleSheets=[...e.replace?[]:i,...a],{root:t,own:i,added:a})}let n=r.own??[...t.querySelectorAll(":scope > style")].filter(i=>!r.added.includes(i));for(let i of r.added)i.remove();for(let i of n)i.disabled=e.replace;let o=e.css.map(i=>{let a=t.ownerDocument.createElement("style");return a.dataset.npOverride="",a.textContent=i,t.appendChild(a),a});return{root:t,own:n,added:o}};var he=new Set,lt=!1,zt=()=>{for(let r of he)r._applyStyleOverrides()},ue=class extends ${createRenderRoot(){let e=super.createRenderRoot();return e instanceof ShadowRoot&&(this._rootStyles={root:e,own:void 0,added:[]},this._applyStyleOverrides()),e}connectedCallback(){de(this.ownerDocument),super.connectedCallback(),he.add(this),lt||(it(zt),lt=!0),this._applyStyleOverrides()}disconnectedCallback(){super.disconnectedCallback(),he.delete(this)}_applyStyleOverrides(){this._rootStyles&&(this._rootStyles=ct(this._rootStyles,st(this.localName)))}};var fe={add:"M450-450H200v-60h250v-250h60v250h250v60H510v250h-60v-250Z",send:"M120-160v-640l760 320-760 320Zm60-93 544-227-544-230v168l242 62-242 60v167Zm0 0v-457 457Z",close:"m249-207-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z",bold:"M275-200v-560h228q66 0 114.5 42T666-612q0 38-21 70t-56 49v6q43 14 69.5 50t26.5 81q0 68-52.5 112T510-200H275Zm86-76h144q38 0 66-25t28-63q0-37-28-62t-66-25H361v175Zm0-247h136q35 0 60.5-23t25.5-58q0-35-25.5-58.5T497-686H361v163Z",italic:"M224-199v-80h134l139-409H338v-80h380v80H584L445-279h159v80H224Z",strike:"M80-410v-60h800v60H80Zm350-120v-170H200v-100h560v100H530v170H430Zm0 370v-190h100v190H430Z",code:"M320-242 80-482l242-242 43 43-199 199 197 197-43 43Zm318 2-43-43 199-199-197-197 43-43 240 240-242 242Z",heading:"M430-160v-540H200v-100h560v100H530v540H430Z",quote:"m248-240 94-162q-5 1-11 1.5t-11 .5q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 21-5.5 41T458-480L320-240h-72Zm360 0 94-162q-5 1-11 1.5t-11 .5q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 21-5.5 41T818-480L680-240h-72ZM376.5-503.5Q400-527 400-560t-23.5-56.5Q353-640 320-640t-56.5 23.5Q240-593 240-560t23.5 56.5Q287-480 320-480t56.5-23.5Zm360 0Q760-527 760-560t-23.5-56.5Q713-640 680-640t-56.5 23.5Q600-593 600-560t23.5 56.5Q647-480 680-480t56.5-23.5ZM680-560Zm-360 0Z",list:"M377-198v-60h463v60H377Zm0-252v-60h463v60H377Zm0-253v-60h463v60H377ZM189-161q-28.05 0-48.02-19Q121-199 121-227.5t19.5-48q19.5-19.5 48-19.5t47.5 19.98q19 19.97 19 48.02 0 27.23-19.39 46.61Q216.23-161 189-161Zm0-252q-28.05 0-48.02-19.5Q121-452 121-480t19.98-47.5Q160.95-547 189-547q27.23 0 46.61 19.5Q255-508 255-480t-19.39 47.5Q216.23-413 189-413Zm-48.5-272.5Q121-705 121-733t19.5-47.5Q160-800 188-800t47.5 19.5Q255-761 255-733t-19.5 47.5Q216-666 188-666t-47.5-19.5Z",numbered:"M120-80v-60h100v-30h-60v-60h60v-30H120v-60h120q17 0 28.5 11.5T280-280v40q0 17-11.5 28.5T240-200q17 0 28.5 11.5T280-160v40q0 17-11.5 28.5T240-80H120Zm0-280v-110q0-17 11.5-28.5T160-510h60v-30H120v-60h120q17 0 28.5 11.5T280-560v70q0 17-11.5 28.5T240-450h-60v30h100v60H120Zm60-280v-180h-60v-60h120v240h-60Zm189 431v-60h471v60H369Zm0-243v-60h471v60H369Zm0-243v-60h471v60H369Z",link:"M450-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h170v60H280q-58.33 0-99.17 40.76-40.83 40.77-40.83 99Q140-422 180.83-381q40.84 41 99.17 41h170v60ZM325-450v-60h310v60H325Zm185 170v-60h170q58.33 0 99.17-40.76 40.83-40.77 40.83-99Q820-538 779.17-579q-40.84-41-99.17-41H510v-60h170q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H510Z",rule:"M160-450v-60h640v60H160Z",image:"M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm0-60h600v-600H180v600Zm56-97h489L578-473 446-302l-93-127-117 152Zm-56 97v-600 600Z",file:"M319-250h322v-60H319v60Zm0-170h322v-60H319v60ZM220-80q-24 0-42-18t-18-42v-680q0-24 18-42t42-18h361l219 219v521q0 24-18 42t-42 18H220Zm331-554v-186H220v680h520v-494H551ZM220-820v186-186 680-680Z",upload:"M450-313v-371L330-564l-43-43 193-193 193 193-43 43-120-120v371h-60ZM220-160q-24 0-42-18t-18-42v-143h60v143h520v-143h60v143q0 24-18 42t-42 18H220Z",camera:"M479.5-267q72.5 0 121.5-49t49-121.5q0-72.5-49-121T479.5-607q-72.5 0-121 48.5t-48.5 121q0 72.5 48.5 121.5t121 49Zm0-60q-47.5 0-78.5-31.5t-31-79q0-47.5 31-78.5t78.5-31q47.5 0 79 31t31.5 78.5q0 47.5-31.5 79t-79 31.5ZM140-120q-24 0-42-18t-18-42v-513q0-23 18-41.5t42-18.5h147l73-87h240l73 87h147q23 0 41.5 18.5T880-693v513q0 24-18.5 42T820-120H140Zm0-60h680v-513H645l-73-87H388l-73 87H140v513Zm340-257Z",more:"M207.86-432Q188-432 174-446.14t-14-34Q160-500 174.14-514t34-14Q228-528 242-513.86t14 34Q256-460 241.86-446t-34 14Zm272 0Q460-432 446-446.14t-14-34Q432-500 446.14-514t34-14Q500-528 514-513.86t14 34Q528-460 513.86-446t-34 14Zm272 0Q732-432 718-446.14t-14-34Q704-500 718.14-514t34-14Q772-528 786-513.86t14 34Q800-460 785.86-446t-34 14Z",format:"M200-200v-60h560v60H200Zm76-160 175-440h58l175 440h-55l-45-119H376l-45 119h-55Zm117-164h174l-85-222h-4l-85 222Z",location:"M529.5-510.5Q550-531 550-560t-20.5-49.5Q509-630 480-630t-49.5 20.5Q410-589 410-560t20.5 49.5Q451-490 480-490t49.5-20.5ZM480-159q133-121 196.5-219.5T740-552q0-118-75.5-193T480-820q-109 0-184.5 75T220-552q0 75 65 173.5T480-159Zm0 79Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z",date:"M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-60h65v60h340v-60h65v60h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z",star:"m323-245 157-94 157 95-42-178 138-120-182-16-71-168-71 167-182 16 138 120-42 178Zm-90 125 65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-355Z",place:"M840-519v339q0 24-18 42t-42 18H179q-24 0-42-18t-18-42v-339q-28-24-37-59t2-70l43-135q8-27 28-42t46-15h553q28 0 49 15.5t29 41.5l44 135q11 35 1.5 70T840-519Zm-270-31q29 0 49-19t16-46l-25-165H510v165q0 26 17 45.5t43 19.5Zm-187 0q28 0 47.5-19t19.5-46v-165H350l-25 165q-4 26 14 45.5t44 19.5Zm-182 0q24 0 41.5-16.5T263-607l26-173H189l-46 146q-10 31 8 57.5t50 26.5Zm557 0q32 0 50.5-26t8.5-58l-46-146H671l26 173q3 24 20.5 40.5T758-550ZM179-180h601v-311q1 1-6.5 1H758q-25 0-47.5-10.5T666-533q-16 20-40 31.5T573-490q-30 0-51.5-8.5T480-527q-15 18-38 27.5t-52 9.5q-31 0-55-11t-41-32q-24 21-47 32t-46 11h-13.5q-6.5 0-8.5-1v311Zm601 0H179h601Z",tag:"m239-160 40-159H120l15-60h159l51-202H186l15-60h159l39-159h59l-39 159h203l39-159h59l-39 159h159l-15 60H666l-51 202h159l-15 60H600l-40 159h-59l40-159H338l-40 159h-59Zm114-219h203l51-202H404l-51 202Z",payment:"M540-420q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM220-280q-24.75 0-42.37-17.63Q160-315.25 160-340v-400q0-24.75 17.63-42.38Q195.25-800 220-800h640q24.75 0 42.38 17.62Q920-764.75 920-740v400q0 24.75-17.62 42.37Q884.75-280 860-280H220Zm100-60h440q0-42 29-71t71-29v-200q-42 0-71-29t-29-71H320q0 42-29 71t-71 29v200q42 0 71 29t29 71Zm480 180H100q-24.75 0-42.37-17.63Q40-195.25 40-220v-460h60v460h700v60ZM220-340v-400 400Z"},pt="0 -960 960 960";var dt=r=>He`<svg class="np-icon" viewBox=${pt} aria-hidden="true" focusable="false">
    <path d=${fe[r]}></path>
  </svg>`,Ut=r=>Object.hasOwn(fe,r)?dt(r):r;function Nt(r,e){for(let t=r;t;){if(t.hasAttribute(e))return!0;let n=t.getRootNode();t=t.parentElement??(n instanceof ShadowRoot?n.host:null)}return!1}var Fr=r=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(r,e)}):customElements.define(r,e)};var Qt={attribute:!0,type:String,converter:P,reflect:!1,hasChanged:D},jt=(r=Qt,e,t)=>{let{kind:n,metadata:o}=t,i=globalThis.litPropertyMetadata.get(o);if(i===void 0&&globalThis.litPropertyMetadata.set(o,i=new Map),n==="setter"&&((r=Object.create(r)).wrapped=!0),i.set(t.name,r),n==="accessor"){let{name:a}=t;return{set(l){let c=e.get.call(this);e.set.call(this,l),this.requestUpdate(a,c,r,!0,l)},init(l){return l!==void 0&&this.C(a,void 0,r,l),l}}}if(n==="setter"){let{name:a}=t;return function(l){let c=this[a];e.call(this,l),this.requestUpdate(a,c,r,!0,l)}}throw Error("Unsupported decorator location: "+n)};function ht(r){return(e,t)=>typeof t=="object"?jt(r,e,t):((n,o,i)=>{let a=o.hasOwnProperty(i);return o.constructor.createProperty(i,n),a?Object.getOwnPropertyDescriptor(o,i):void 0})(r,e,t)}function Yr(r){return ht({...r,state:!0,attribute:!1})}var C=(r,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(r,e,t),t);function on(r,e){return(t,n,o)=>{let i=a=>a.renderRoot?.querySelector(r)??null;if(e){let{get:a,set:l}=typeof n=="object"?t:o??(()=>{let c=Symbol();return{get(){return this[c]},set(d){this[c]=d}}})();return C(t,n,{get(){let c=a.call(this);return c===void 0&&(c=i(this),(c!==null||this.hasUpdated)&&l.call(this,c)),c}})}return C(t,n,{get(){return i(this)}})}}export{ut as a,Y as b,He as c,Kt as d,Jt as e,w as f,h as g,Xt as h,dt as i,Ut as j,Nt as k,pr as l,Zt as m,ue as n,Fr as o,ht as p,Yr as q,on as r};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=chunk-AS4TUA32.js.map
