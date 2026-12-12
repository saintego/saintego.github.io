var I=globalThis,L=I.ShadowRoot&&(I.ShadyCSS===void 0||I.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ee=Symbol(),ye=new WeakMap,O=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ee)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(L&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ye.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ye.set(t,e))}return e}toString(){return this.cssText}},B=r=>new O(typeof r=="string"?r:r+"",void 0,ee),te=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((n,o,s)=>n+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+r[s+1],r[0]);return new O(t,r,ee)},xe=(r,e)=>{if(L)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),o=I.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=t.cssText,r.appendChild(n)}},re=L?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return B(t)})(r):r;var{is:mt,defineProperty:vt,getOwnPropertyDescriptor:gt,getOwnPropertyNames:bt,getOwnPropertySymbols:$t,getPrototypeOf:yt}=Object,D=globalThis,_e=D.trustedTypes,xt=_e?_e.emptyScript:"",_t=D.reactiveElementPolyfillSupport,P=(r,e)=>r,R={toAttribute(r,e){switch(e){case Boolean:r=r?xt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},V=(r,e)=>!mt(r,e),Se={attribute:!0,type:String,converter:R,reflect:!1,useDefault:!1,hasChanged:V};Symbol.metadata??=Symbol("metadata"),D.litPropertyMetadata??=new WeakMap;var g=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Se){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),o=this.getPropertyDescriptor(e,n,t);o!==void 0&&vt(this.prototype,e,o)}}static getPropertyDescriptor(e,t,n){let{get:o,set:s}=gt(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:o,set(a){let l=o?.call(this);s?.call(this,a),this.requestUpdate(e,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Se}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let e=yt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let t=this.properties,n=[...bt(t),...$t(t)];for(let o of n)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,o]of t)this.elementProperties.set(n,o)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let o=this._$Eu(t,n);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let o of n)t.unshift(re(o))}else e!==void 0&&t.push(re(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xe(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,n);if(o!==void 0&&n.reflect===!0){let s=(n.converter?.toAttribute!==void 0?n.converter:R).toAttribute(t,n.type);this._$Em=e,s==null?this.removeAttribute(o):this.setAttribute(o,s),this._$Em=null}}_$AK(e,t){let n=this.constructor,o=n._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let s=n.getPropertyOptions(o),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:R;this._$Em=o;let l=a.fromAttribute(t,s.type);this[o]=l??this._$Ej?.get(o)??l,this._$Em=null}}requestUpdate(e,t,n,o=!1,s){if(e!==void 0){let a=this.constructor;if(o===!1&&(s=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??V)(s,t)||n.useDefault&&n.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:o,wrapped:s},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),s!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,s]of this._$Ep)this[o]=s;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[o,s]of n){let{wrapped:a}=s,l=this[o];a!==!0||this._$AL.has(o)||l===void 0||this.C(o,void 0,s,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};g.elementStyles=[],g.shadowRootOptions={mode:"open"},g[P("elementProperties")]=new Map,g[P("finalized")]=new Map,_t?.({ReactiveElement:g}),(D.reactiveElementVersions??=[]).push("2.1.2");var oe=globalThis,we=r=>r,W=oe.trustedTypes,Ae=W?W.createPolicy("lit-html",{createHTML:r=>r}):void 0,se="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,ie="?"+b,St=`<${ie}>`,w=document,U=()=>w.createComment(""),N=r=>r===null||typeof r!="object"&&typeof r!="function",ae=Array.isArray,Te=r=>ae(r)||typeof r?.[Symbol.iterator]=="function",ne=`[ 	
\f\r]`,z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qe=/-->/g,ke=/>/g,_=RegExp(`>|${ne}(?:([^\\s"'>=/]+)(${ne}*=${ne}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ce=/'/g,Ee=/"/g,Me=/^(?:script|style|textarea|title)$/i,ce=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),Ze=ce(1),Ft=ce(2),Kt=ce(3),A=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),He=new WeakMap,S=w.createTreeWalker(w,129);function Oe(r,e){if(!ae(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ae!==void 0?Ae.createHTML(e):e}var Pe=(r,e)=>{let t=r.length-1,n=[],o,s=e===2?"<svg>":e===3?"<math>":"",a=z;for(let l=0;l<t;l++){let c=r[l],d,u,p=-1,v=0;for(;v<c.length&&(a.lastIndex=v,u=a.exec(c),u!==null);)v=a.lastIndex,a===z?u[1]==="!--"?a=qe:u[1]!==void 0?a=ke:u[2]!==void 0?(Me.test(u[2])&&(o=RegExp("</"+u[2],"g")),a=_):u[3]!==void 0&&(a=_):a===_?u[0]===">"?(a=o??z,p=-1):u[1]===void 0?p=-2:(p=a.lastIndex-u[2].length,d=u[1],a=u[3]===void 0?_:u[3]==='"'?Ee:Ce):a===Ee||a===Ce?a=_:a===qe||a===ke?a=z:(a=_,o=void 0);let $=a===_&&r[l+1].startsWith("/>")?" ":"";s+=a===z?c+St:p>=0?(n.push(d),c.slice(0,p)+se+c.slice(p)+b+$):c+b+(p===-2?l:$)}return[Oe(r,s+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},Q=class r{constructor({strings:e,_$litType$:t},n){let o;this.parts=[];let s=0,a=0,l=e.length-1,c=this.parts,[d,u]=Pe(e,t);if(this.el=r.createElement(d,n),S.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(o=S.nextNode())!==null&&c.length<l;){if(o.nodeType===1){if(o.hasAttributes())for(let p of o.getAttributeNames())if(p.endsWith(se)){let v=u[a++],$=o.getAttribute(p).split(b),j=/([.?@])?(.*)/.exec(v);c.push({type:1,index:s,name:j[2],strings:$,ctor:j[1]==="."?K:j[1]==="?"?J:j[1]==="@"?X:k}),o.removeAttribute(p)}else p.startsWith(b)&&(c.push({type:6,index:s}),o.removeAttribute(p));if(Me.test(o.tagName)){let p=o.textContent.split(b),v=p.length-1;if(v>0){o.textContent=W?W.emptyScript:"";for(let $=0;$<v;$++)o.append(p[$],U()),S.nextNode(),c.push({type:2,index:++s});o.append(p[v],U())}}}else if(o.nodeType===8)if(o.data===ie)c.push({type:2,index:s});else{let p=-1;for(;(p=o.data.indexOf(b,p+1))!==-1;)c.push({type:7,index:s}),p+=b.length-1}s++}}static createElement(e,t){let n=w.createElement("template");return n.innerHTML=e,n}};function q(r,e,t=r,n){if(e===A)return e;let o=n!==void 0?t._$Co?.[n]:t._$Cl,s=N(e)?void 0:e._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),s===void 0?o=void 0:(o=new s(r),o._$AT(r,t,n)),n!==void 0?(t._$Co??=[])[n]=o:t._$Cl=o),o!==void 0&&(e=q(r,o._$AS(r,e.values),o,n)),e}var F=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,o=(e?.creationScope??w).importNode(t,!0);S.currentNode=o;let s=S.nextNode(),a=0,l=0,c=n[0];for(;c!==void 0;){if(a===c.index){let d;c.type===2?d=new H(s,s.nextSibling,this,e):c.type===1?d=new c.ctor(s,c.name,c.strings,this,e):c.type===6&&(d=new G(s,this,e)),this._$AV.push(d),c=n[++l]}a!==c?.index&&(s=S.nextNode(),a++)}return S.currentNode=w,o}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},H=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,o){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=q(this,e,t),N(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==A&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Te(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(w.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,o=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=Q.createElement(Oe(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(t);else{let s=new F(o,this),a=s.u(this.options);s.p(t),this.T(a),this._$AH=s}}_$AC(e){let t=He.get(e.strings);return t===void 0&&He.set(e.strings,t=new Q(e)),t}k(e){ae(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,o=0;for(let s of e)o===t.length?t.push(n=new r(this.O(U()),this.O(U()),this,this.options)):n=t[o],n._$AI(s),o++;o<t.length&&(this._$AR(n&&n._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=we(e).nextSibling;we(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},k=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,o,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=s,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=h}_$AI(e,t=this,n,o){let s=this.strings,a=!1;if(s===void 0)e=q(this,e,t,0),a=!N(e)||e!==this._$AH&&e!==A,a&&(this._$AH=e);else{let l=e,c,d;for(e=s[0],c=0;c<s.length-1;c++)d=q(this,l[n+c],t,c),d===A&&(d=this._$AH[c]),a||=!N(d)||d!==this._$AH[c],d===h?e=h:e!==h&&(e+=(d??"")+s[c+1]),this._$AH[c]=d}a&&!o&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},K=class extends k{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},J=class extends k{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},X=class extends k{constructor(e,t,n,o,s){super(e,t,n,o,s),this.type=5}_$AI(e,t=this){if((e=q(this,e,t,0)??h)===A)return;let n=this._$AH,o=e===h&&n!==h||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,s=e!==h&&(n===h||o);o&&this.element.removeEventListener(this.name,this,n),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},G=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){q(this,e)}},Jt={M:se,P:b,A:ie,C:1,L:Pe,R:F,D:Te,V:q,I:H,H:k,N:J,U:X,B:K,F:G},wt=oe.litHtmlPolyfillSupport;wt?.(Q,H),(oe.litHtmlVersions??=[]).push("3.3.2");var Re=(r,e,t)=>{let n=t?.renderBefore??e,o=n._$litPart$;if(o===void 0){let s=t?.renderBefore??null;n._$litPart$=o=new H(e.insertBefore(U(),s),s,void 0,t??{})}return o._$AI(r),o};var le=globalThis,y=class extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Re(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};y._$litElement$=!0,y.finalized=!0,le.litElementHydrateSupport?.({LitElement:y});var At=le.litElementPolyfillSupport;At?.({LitElement:y});(le.litElementVersions??=[]).push("4.2.2");var lr=r=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(r,e)}):customElements.define(r,e)};var qt={attribute:!0,type:String,converter:R,reflect:!1,hasChanged:V},kt=(r=qt,e,t)=>{let{kind:n,metadata:o}=t,s=globalThis.litPropertyMetadata.get(o);if(s===void 0&&globalThis.litPropertyMetadata.set(o,s=new Map),n==="setter"&&((r=Object.create(r)).wrapped=!0),s.set(t.name,r),n==="accessor"){let{name:a}=t;return{set(l){let c=e.get.call(this);e.set.call(this,l),this.requestUpdate(a,c,r,!0,l)},init(l){return l!==void 0&&this.C(a,void 0,r,l),l}}}if(n==="setter"){let{name:a}=t;return function(l){let c=this[a];e.call(this,l),this.requestUpdate(a,c,r,!0,l)}}throw Error("Unsupported decorator location: "+n)};function ze(r){return(e,t)=>typeof t=="object"?kt(r,e,t):((n,o,s)=>{let a=o.hasOwnProperty(s);return o.constructor.createProperty(s,n),a?Object.getOwnPropertyDescriptor(o,s):void 0})(r,e,t)}function fr(r){return ze({...r,state:!0,attribute:!1})}var C=(r,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(r,e,t),t);function br(r,e){return(t,n,o)=>{let s=a=>a.renderRoot?.querySelector(r)??null;if(e){let{get:a,set:l}=typeof n=="object"?t:o??(()=>{let c=Symbol();return{get(){return this[c]},set(d){this[c]=d}}})();return C(t,n,{get(){let c=a.call(this);return c===void 0&&(c=s(this),(c!==null||this.hasUpdated)&&l.call(this,c)),c}})}return C(t,n,{get(){return s(this)}})}}var Ue=(r,e)=>r==="dark"||r==="system"&&e;var Ne=r=>{let{NostrBridge:e}=globalThis;e?.setTheme?.(r==="system"?"auto":r)},Ct=(r,e=globalThis.document?.documentElement)=>{if(!e)return()=>{};e===globalThis.document?.documentElement&&Ne(r);let t=globalThis.matchMedia?.("(prefers-color-scheme: dark)"),n=()=>{e.classList.toggle("dark",Ue(r,t?.matches??!1))};return n(),r!=="system"||!t?()=>{}:(t.addEventListener("change",n),()=>t.removeEventListener("change",n))};var Y={add:"M450-450H200v-60h250v-250h60v250h250v60H510v250h-60v-250Z",send:"M120-160v-640l760 320-760 320Zm60-93 544-227-544-230v168l242 62-242 60v167Zm0 0v-457 457Z",close:"m249-207-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z",bold:"M275-200v-560h228q66 0 114.5 42T666-612q0 38-21 70t-56 49v6q43 14 69.5 50t26.5 81q0 68-52.5 112T510-200H275Zm86-76h144q38 0 66-25t28-63q0-37-28-62t-66-25H361v175Zm0-247h136q35 0 60.5-23t25.5-58q0-35-25.5-58.5T497-686H361v163Z",italic:"M224-199v-80h134l139-409H338v-80h380v80H584L445-279h159v80H224Z",strike:"M80-410v-60h800v60H80Zm350-120v-170H200v-100h560v100H530v170H430Zm0 370v-190h100v190H430Z",code:"M320-242 80-482l242-242 43 43-199 199 197 197-43 43Zm318 2-43-43 199-199-197-197 43-43 240 240-242 242Z",heading:"M430-160v-540H200v-100h560v100H530v540H430Z",quote:"m248-240 94-162q-5 1-11 1.5t-11 .5q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 21-5.5 41T458-480L320-240h-72Zm360 0 94-162q-5 1-11 1.5t-11 .5q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 21-5.5 41T818-480L680-240h-72ZM376.5-503.5Q400-527 400-560t-23.5-56.5Q353-640 320-640t-56.5 23.5Q240-593 240-560t23.5 56.5Q287-480 320-480t56.5-23.5Zm360 0Q760-527 760-560t-23.5-56.5Q713-640 680-640t-56.5 23.5Q600-593 600-560t23.5 56.5Q647-480 680-480t56.5-23.5ZM680-560Zm-360 0Z",list:"M377-198v-60h463v60H377Zm0-252v-60h463v60H377Zm0-253v-60h463v60H377ZM189-161q-28.05 0-48.02-19Q121-199 121-227.5t19.5-48q19.5-19.5 48-19.5t47.5 19.98q19 19.97 19 48.02 0 27.23-19.39 46.61Q216.23-161 189-161Zm0-252q-28.05 0-48.02-19.5Q121-452 121-480t19.98-47.5Q160.95-547 189-547q27.23 0 46.61 19.5Q255-508 255-480t-19.39 47.5Q216.23-413 189-413Zm-48.5-272.5Q121-705 121-733t19.5-47.5Q160-800 188-800t47.5 19.5Q255-761 255-733t-19.5 47.5Q216-666 188-666t-47.5-19.5Z",numbered:"M120-80v-60h100v-30h-60v-60h60v-30H120v-60h120q17 0 28.5 11.5T280-280v40q0 17-11.5 28.5T240-200q17 0 28.5 11.5T280-160v40q0 17-11.5 28.5T240-80H120Zm0-280v-110q0-17 11.5-28.5T160-510h60v-30H120v-60h120q17 0 28.5 11.5T280-560v70q0 17-11.5 28.5T240-450h-60v30h100v60H120Zm60-280v-180h-60v-60h120v240h-60Zm189 431v-60h471v60H369Zm0-243v-60h471v60H369Zm0-243v-60h471v60H369Z",link:"M450-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h170v60H280q-58.33 0-99.17 40.76-40.83 40.77-40.83 99Q140-422 180.83-381q40.84 41 99.17 41h170v60ZM325-450v-60h310v60H325Zm185 170v-60h170q58.33 0 99.17-40.76 40.83-40.77 40.83-99Q820-538 779.17-579q-40.84-41-99.17-41H510v-60h170q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H510Z",rule:"M160-450v-60h640v60H160Z",image:"M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm0-60h600v-600H180v600Zm56-97h489L578-473 446-302l-93-127-117 152Zm-56 97v-600 600Z",file:"M319-250h322v-60H319v60Zm0-170h322v-60H319v60ZM220-80q-24 0-42-18t-18-42v-680q0-24 18-42t42-18h361l219 219v521q0 24-18 42t-42 18H220Zm331-554v-186H220v680h520v-494H551ZM220-820v186-186 680-680Z",upload:"M450-313v-371L330-564l-43-43 193-193 193 193-43 43-120-120v371h-60ZM220-160q-24 0-42-18t-18-42v-143h60v143h520v-143h60v143q0 24-18 42t-42 18H220Z",camera:"M479.5-267q72.5 0 121.5-49t49-121.5q0-72.5-49-121T479.5-607q-72.5 0-121 48.5t-48.5 121q0 72.5 48.5 121.5t121 49Zm0-60q-47.5 0-78.5-31.5t-31-79q0-47.5 31-78.5t78.5-31q47.5 0 79 31t31.5 78.5q0 47.5-31.5 79t-79 31.5ZM140-120q-24 0-42-18t-18-42v-513q0-23 18-41.5t42-18.5h147l73-87h240l73 87h147q23 0 41.5 18.5T880-693v513q0 24-18.5 42T820-120H140Zm0-60h680v-513H645l-73-87H388l-73 87H140v513Zm340-257Z",more:"M207.86-432Q188-432 174-446.14t-14-34Q160-500 174.14-514t34-14Q228-528 242-513.86t14 34Q256-460 241.86-446t-34 14Zm272 0Q460-432 446-446.14t-14-34Q432-500 446.14-514t34-14Q500-528 514-513.86t14 34Q528-460 513.86-446t-34 14Zm272 0Q732-432 718-446.14t-14-34Q704-500 718.14-514t34-14Q772-528 786-513.86t14 34Q800-460 785.86-446t-34 14Z",format:"M200-200v-60h560v60H200Zm76-160 175-440h58l175 440h-55l-45-119H376l-45 119h-55Zm117-164h174l-85-222h-4l-85 222Z",location:"M529.5-510.5Q550-531 550-560t-20.5-49.5Q509-630 480-630t-49.5 20.5Q410-589 410-560t20.5 49.5Q451-490 480-490t49.5-20.5ZM480-159q133-121 196.5-219.5T740-552q0-118-75.5-193T480-820q-109 0-184.5 75T220-552q0 75 65 173.5T480-159Zm0 79Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z",date:"M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-60h65v60h340v-60h65v60h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z",star:"m323-245 157-94 157 95-42-178 138-120-182-16-71-168-71 167-182 16 138 120-42 178Zm-90 125 65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-355Z",place:"M840-519v339q0 24-18 42t-42 18H179q-24 0-42-18t-18-42v-339q-28-24-37-59t2-70l43-135q8-27 28-42t46-15h553q28 0 49 15.5t29 41.5l44 135q11 35 1.5 70T840-519Zm-270-31q29 0 49-19t16-46l-25-165H510v165q0 26 17 45.5t43 19.5Zm-187 0q28 0 47.5-19t19.5-46v-165H350l-25 165q-4 26 14 45.5t44 19.5Zm-182 0q24 0 41.5-16.5T263-607l26-173H189l-46 146q-10 31 8 57.5t50 26.5Zm557 0q32 0 50.5-26t8.5-58l-46-146H671l26 173q3 24 20.5 40.5T758-550ZM179-180h601v-311q1 1-6.5 1H758q-25 0-47.5-10.5T666-533q-16 20-40 31.5T573-490q-30 0-51.5-8.5T480-527q-15 18-38 27.5t-52 9.5q-31 0-55-11t-41-32q-24 21-47 32t-46 11h-13.5q-6.5 0-8.5-1v311Zm601 0H179h601Z",tag:"m239-160 40-159H120l15-60h159l51-202H186l15-60h159l39-159h59l-39 159h203l39-159h59l-39 159h159l-15 60H666l-51 202h159l-15 60H600l-40 159h-59l40-159H338l-40 159h-59Zm114-219h203l51-202H404l-51 202Z",payment:"M540-420q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM220-280q-24.75 0-42.37-17.63Q160-315.25 160-340v-400q0-24.75 17.63-42.38Q195.25-800 220-800h640q24.75 0 42.38 17.62Q920-764.75 920-740v400q0 24.75-17.62 42.37Q884.75-280 860-280H220Zm100-60h440q0-42 29-71t71-29v-200q-42 0-71-29t-29-71H320q0 42-29 71t-71 29v200q42 0 71 29t29 71Zm480 180H100q-24.75 0-42.37-17.63Q40-195.25 40-220v-460h60v460h700v60ZM220-340v-400 400Z"},pe="0 -960 960 960",Ir=r=>`<svg class="np-icon" viewBox="${pe}" aria-hidden="true" focusable="false"><path d="${Y[r]}"/></svg>`;var f=new Map,de=new Set,he=()=>{for(let r of de)r()},ue=r=>r.toLowerCase(),Et=(r,e,t={})=>{let n={css:e,mode:t.mode??"add"},o=ue(r),s=new Map(f);return s.set(o,[...f.get(o)??[],n]),f=s,he(),()=>{let l=(f.get(o)??[]).filter(d=>d!==n),c=new Map(f);l.length?c.set(o,l):c.delete(o),f=c,he()}},Br=(r="*")=>Et(r,"",{mode:"replace"}),Dr=r=>{if(r===void 0)f=new Map;else{let e=new Map(f);e.delete(ue(r)),f=e}he()},Qe=r=>{let e=[...f.get("*")??[],...f.get(ue(r))??[]],t=e.map(n=>n.mode).lastIndexOf("replace");return{replace:t>=0,css:e.slice(Math.max(t,0)).map(n=>n.css).filter(n=>n.trim()!=="")}},je=r=>(de.add(r),()=>de.delete(r));var x={app:"np-app",headline:"np-headline",title:"np-title",button:"np-button",iconButton:"np-icon-button",icon:"np-icon",field:"np-field",label:"np-label",input:"np-input",hint:"np-hint",fieldError:"np-field-error",checkbox:"np-checkbox",chip:"np-chip",badge:"np-badge",card:"np-card",cardHeader:"np-card-header",cardIcon:"np-card-icon",cardTitle:"np-card-title",cardSubtitle:"np-card-subtitle",list:"np-list",listItem:"np-list-item",divider:"np-divider",dialog:"np-dialog",dialogHeader:"np-dialog-header",dialogTitle:"np-dialog-title",dialogBody:"np-dialog-body",dialogActions:"np-dialog-actions",menu:"np-menu",menuItem:"np-menu-item",segmented:"np-segmented",segment:"np-segment",tabs:"np-tabs",tab:"np-tab",message:"np-message",snackbar:"np-snackbar",empty:"np-empty",loading:"np-loading",progress:"np-progress",avatar:"np-avatar",toolbar:"np-toolbar",spacer:"np-spacer"};var Ht={container:"container",card:"card",header:"header",title:"title",content:"content",footer:"footer",actions:"actions",button:"button",primary:"primary",input:"input",label:"label",hint:"hint",error:"error",chip:"chip",badge:"badge",dialog:"dialog",menu:"menu",avatar:"avatar",media:"media"},Wr=Object.values(Ht).join(", ");var E=x,Ie=()=>`
.${E.card} {
  display: flex;
  flex-direction: column;
  gap: var(--np-space-3);
  padding: var(--np-space-4);
  border: 1px solid transparent;
  border-radius: var(--np-radius-md);
  background: var(--np-color-surface-container-low);
  color: var(--np-color-on-surface);
}
.${E.card}.np-outlined {
  background: var(--np-color-surface);
  border-color: var(--np-color-outline-variant);
}
.${E.card}.np-elevated {
  background: var(--np-color-surface-container-low);
  box-shadow: var(--np-elevation-1);
}
.${E.cardHeader} {
  display: flex;
  align-items: center;
  gap: var(--np-space-3);
  min-width: 0;
}
.${E.cardIcon} {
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
.${E.cardTitle} {
  margin: 0;
  font-size: var(--np-text-lg);
  font-weight: 600;
  line-height: 1.3;
}
.${E.cardSubtitle} {
  margin: 0;
  color: var(--np-color-on-surface-variant);
  font-size: var(--np-text-sm);
  overflow-wrap: anywhere;
}
`;var T=x,Le=()=>`
.${T.dialog} {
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
.${T.dialog}::backdrop {
  background: color-mix(in srgb, var(--np-color-scrim) 40%, transparent);
}
.${T.dialogHeader} {
  display: flex;
  align-items: center;
  gap: var(--np-space-2);
  padding: var(--np-space-4) var(--np-space-4) var(--np-space-2) var(--np-space-6);
}
.${T.dialogTitle} {
  flex: 1;
  margin: 0;
  font-size: var(--np-text-xl);
  font-weight: 500;
}
.${T.dialogBody} {
  padding: var(--np-space-2) var(--np-space-6);
  overflow: auto;
}
.${T.dialogActions} {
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
`;var M=x,Be=()=>`
.${M.snackbar} {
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
.${M.snackbar} > :first-child {
  flex: 1 1 12rem;
}
.${M.snackbar} .${M.button} {
  color: var(--np-color-inverse-on-surface);
  border-color: color-mix(in srgb, var(--np-color-inverse-on-surface) 40%, transparent);
  background: transparent;
}
.${M.snackbar} .${M.button}.np-filled {
  background: var(--np-color-inverse-on-surface);
  color: var(--np-color-inverse-surface);
}
`;var Tt="np.primitives",i=x,Mt=["primary","error","success","warning","info","tertiary"],De=r=>Mt.map(e=>`${r}.np-${e} {
  background: var(--np-color-${e}-container);
  color: var(--np-color-on-${e}-container);
  border-color: color-mix(in srgb, var(--np-color-${e}) 35%, transparent);
}`).join(`
`),Zt=`
[class^='np-'],
[class*=' np-'] {
  box-sizing: border-box;
}
.${i.app} {
  background: var(--np-color-surface);
  color: var(--np-color-on-surface);
  font-family: var(--np-font-family);
  font-size: var(--np-text-md);
  line-height: var(--np-line-height);
}
.${i.headline} {
  margin: 0;
  font-size: var(--np-text-2xl);
  font-weight: 400;
  line-height: 1.25;
}
.${i.title} {
  margin: 0;
  font-size: var(--np-text-lg);
  font-weight: 500;
  line-height: 1.35;
}
.${i.button} {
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
.${i.button}:hover:not(:disabled) {
  background: color-mix(in srgb, currentColor 8%, transparent);
}
.${i.button}:focus-visible {
  outline: none;
  box-shadow: var(--np-focus-ring);
}
.${i.button}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.${i.button}.np-filled {
  background: var(--np-color-primary);
  border-color: var(--np-color-primary);
  color: var(--np-color-on-primary);
}
.${i.button}.np-filled:hover:not(:disabled) {
  background: color-mix(in srgb, var(--np-color-on-primary) 10%, var(--np-color-primary));
  box-shadow: var(--np-elevation-1);
}
.${i.button}.np-tonal {
  background: var(--np-color-secondary-container);
  border-color: transparent;
  color: var(--np-color-on-secondary-container);
}
.${i.button}.np-tonal:hover:not(:disabled) {
  background: color-mix(in srgb, var(--np-color-on-secondary-container) 10%, var(--np-color-secondary-container));
}
.${i.button}.np-outlined {
  border-color: var(--np-color-outline);
}
.${i.button}.np-text {
  border-color: transparent;
  padding: 0 var(--np-space-3);
}
.${i.button}.np-danger {
  color: var(--np-color-error);
}
.${i.button}.np-danger.np-filled {
  background: var(--np-color-error);
  border-color: var(--np-color-error);
  color: var(--np-color-on-error);
}
.${i.button}.np-small {
  min-height: 2em;
  padding: 0 var(--np-space-3);
  font-size: var(--np-text-sm);
}
.${i.iconButton} {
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
.${i.iconButton}:hover:not(:disabled) {
  background: color-mix(in srgb, currentColor 10%, transparent);
}
.${i.iconButton}:focus-visible {
  outline: none;
  box-shadow: var(--np-focus-ring);
}
.${i.iconButton}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.${i.iconButton}.np-filled {
  background: var(--np-color-primary);
  color: var(--np-color-on-primary);
}
.${i.iconButton}.np-filled:hover:not(:disabled) {
  background: color-mix(in srgb, var(--np-color-on-primary) 8%, var(--np-color-primary));
}
.${i.icon} {
  width: 1.25em;
  height: 1.25em;
  flex: none;
  fill: currentColor;
}

.${i.field} {
  display: flex;
  flex-direction: column;
  gap: var(--np-space-1);
  min-width: 0;
}
.${i.label} {
  color: var(--np-color-on-surface);
  font-size: var(--np-text-sm);
  font-weight: 500;
}
.${i.label}.np-required::after {
  content: ' *';
  color: var(--np-color-error);
}
.${i.input} {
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
select.${i.input}:not([multiple]) {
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
textarea.${i.input} {
  min-height: 6em;
  resize: vertical;
  line-height: var(--np-line-height);
}
.${i.input}::placeholder {
  color: var(--np-color-on-surface-variant);
  opacity: 0.8;
}
.${i.input}:hover:not(:disabled):not(:focus) {
  border-color: var(--np-color-on-surface);
}
.${i.input}:focus {
  outline: none;
  border-color: var(--np-color-primary);
  box-shadow: inset 0 0 0 1px var(--np-color-primary);
}
.${i.input}:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.${i.input}[aria-invalid='true'],
.${i.input}.np-invalid {
  border-color: var(--np-color-error);
}
.${i.hint} {
  color: var(--np-color-on-surface-variant);
  font-size: var(--np-text-sm);
}
.${i.fieldError} {
  color: var(--np-color-error);
  font-size: var(--np-text-sm);
}
.${i.checkbox} {
  display: inline-flex;
  align-items: center;
  gap: var(--np-space-2);
  color: var(--np-color-on-surface);
  font-size: var(--np-text-md);
  cursor: pointer;
}
.${i.checkbox} input {
  width: 1.15em;
  height: 1.15em;
  margin: 0;
  accent-color: var(--np-color-primary);
}

.${i.chip} {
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
button.${i.chip},
a.${i.chip} {
  cursor: pointer;
}
button.${i.chip}:hover,
a.${i.chip}:hover {
  background: color-mix(in srgb, currentColor 8%, transparent);
}
.${i.chip}:focus-visible {
  outline: none;
  box-shadow: var(--np-focus-ring);
}
.${i.chip}.np-selected,
.${i.chip}[aria-pressed='true'] {
  background: var(--np-color-secondary-container);
  border-color: transparent;
  color: var(--np-color-on-secondary-container);
}
.${i.badge} {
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
${De(`.${i.badge}`)}

${Ie()}
${Be()}
.${i.list} {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
.${i.listItem} {
  display: flex;
  align-items: center;
  gap: var(--np-space-3);
  min-height: 3em;
  padding: var(--np-space-2) var(--np-space-4);
  color: var(--np-color-on-surface);
  text-align: start;
}
.${i.listItem} + .${i.listItem} {
  border-top: 1px solid var(--np-color-outline-variant);
}
button.${i.listItem} {
  width: 100%;
  border: 0;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
button.${i.listItem}:hover,
.${i.listItem}.np-active {
  background: color-mix(in srgb, var(--np-color-on-surface) 8%, transparent);
}
.${i.divider} {
  height: 0;
  margin: var(--np-space-2) 0;
  border: 0;
  border-top: 1px solid var(--np-color-outline-variant);
}

${Le()}
.${i.menu} {
  display: flex;
  flex-direction: column;
  min-width: 12rem;
  padding: var(--np-space-2) 0;
  border-radius: var(--np-radius-xs);
  background: var(--np-color-surface-container);
  color: var(--np-color-on-surface);
  box-shadow: var(--np-elevation-2);
}
.${i.menuItem} {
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
.${i.menuItem}:hover,
.${i.menuItem}:focus-visible {
  outline: none;
  background: color-mix(in srgb, var(--np-color-on-surface) 8%, transparent);
}
.${i.menuItem}.np-danger {
  color: var(--np-color-error);
}
.${i.segmented} {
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
.${i.segment} {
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
.${i.segment} + .${i.segment} {
  border-left: 1px solid var(--np-color-outline);
}
.${i.segment}:hover {
  background: color-mix(in srgb, var(--np-color-on-surface) 8%, transparent);
}
.${i.segment}[aria-pressed='true'],
.${i.segment}[aria-selected='true'],
.${i.segment}.np-selected {
  background: var(--np-color-secondary-container);
  color: var(--np-color-on-secondary-container);
}
.${i.tabs} {
  display: flex;
  gap: var(--np-space-1);
  border-bottom: 1px solid var(--np-color-outline-variant);
  overflow-x: auto;
}
.${i.tab} {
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
.${i.tab}[aria-selected='true'],
.${i.tab}.np-selected {
  border-bottom-color: var(--np-color-primary);
  color: var(--np-color-primary);
}

.${i.message} {
  padding: var(--np-space-3) var(--np-space-4);
  border: 1px solid var(--np-color-outline-variant);
  border-radius: var(--np-radius-sm);
  background: var(--np-color-surface-container);
  color: var(--np-color-on-surface);
  font-size: var(--np-text-md);
  overflow-wrap: anywhere;
}
${De(`.${i.message}`)}
.${i.empty},
.${i.loading} {
  padding: var(--np-space-8) var(--np-space-4);
  color: var(--np-color-on-surface-variant);
  text-align: center;
}
.${i.progress} {
  width: 100%;
  height: 4px;
  border: 0;
  border-radius: var(--np-radius-full);
  background: var(--np-color-secondary-container);
  accent-color: var(--np-color-primary);
  overflow: hidden;
  appearance: none;
}
.${i.progress}::-webkit-progress-bar {
  background: var(--np-color-secondary-container);
}
.${i.progress}::-webkit-progress-value {
  background: var(--np-color-primary);
}
.${i.progress}::-moz-progress-bar {
  background: var(--np-color-primary);
}
.${i.avatar} {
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
.${i.toolbar} {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--np-space-2);
}
.${i.spacer} {
  flex: 1;
}
@media (prefers-reduced-motion: reduce) {
  .${i.button}, .${i.iconButton}, .${i.input} {
    transition: none;
  }
}
`,Ot=()=>Zt.trim(),Ve=()=>`@layer ${Tt} {
${Ot()}
}
`;var We=["primary","on-primary","secondary","on-secondary","tertiary","on-tertiary","error","on-error","success","on-success","warning","on-warning","info","on-info","rating","surface","on-surface","on-surface-variant","surface-container-lowest","surface-container-low","surface-container","surface-container-high","surface-container-highest","outline","outline-variant","inverse-surface","inverse-on-surface","scrim","on-scrim","shadow"],Fe=["primary","secondary","tertiary","error","success","warning","info"],Ke={light:{primary:"#4f46e5","on-primary":"#ffffff",secondary:"#5c5d72","on-secondary":"#ffffff",tertiary:"#7c3aed","on-tertiary":"#ffffff",error:"#ba1a1a","on-error":"#ffffff",success:"#146c2e","on-success":"#ffffff",warning:"#8a5100","on-warning":"#ffffff",info:"#0b57d0","on-info":"#ffffff",rating:"#e8a200",surface:"#fcfcff","on-surface":"#1b1b21","on-surface-variant":"#46464f","surface-container-lowest":"#ffffff","surface-container-low":"#f6f5fa","surface-container":"#f0eff4","surface-container-high":"#eae9ef","surface-container-highest":"#e4e3e9",outline:"#777680","outline-variant":"#c7c5d0","inverse-surface":"#303036","inverse-on-surface":"#f3f0f7",scrim:"#000000","on-scrim":"#ffffff",shadow:"#000000"},dark:{primary:"#c3c0ff","on-primary":"#1e1a6d",secondary:"#c4c4dd","on-secondary":"#2d2f42",tertiary:"#d2bbff","on-tertiary":"#3b1a75",error:"#ffb4ab","on-error":"#690005",success:"#7fdc8f","on-success":"#003913",warning:"#ffb95c","on-warning":"#472a00",info:"#a8c7fa","on-info":"#062e6f",rating:"#ffc94a",surface:"#131318","on-surface":"#e4e1e9","on-surface-variant":"#c7c5d0","surface-container-lowest":"#0e0e13","surface-container-low":"#1b1b21","surface-container":"#1f1f25","surface-container-high":"#2a292f","surface-container-highest":"#35343a",outline:"#918f9a","outline-variant":"#46464f","inverse-surface":"#e4e1e9","inverse-on-surface":"#303036",scrim:"#000000","on-scrim":"#ffffff",shadow:"#000000"}},fe={light:{container:14,onContainer:72},dark:{container:26,onContainer:62}},Je={light:{1:"0 1px 2px rgb(0 0 0 / 0.18), 0 1px 3px 1px rgb(0 0 0 / 0.08)",2:"0 1px 2px rgb(0 0 0 / 0.18), 0 2px 6px 2px rgb(0 0 0 / 0.1)",3:"0 4px 8px 3px rgb(0 0 0 / 0.1), 0 1px 3px rgb(0 0 0 / 0.18)"},dark:{1:"0 1px 2px rgb(0 0 0 / 0.5), 0 1px 3px 1px rgb(0 0 0 / 0.3)",2:"0 1px 2px rgb(0 0 0 / 0.5), 0 2px 6px 2px rgb(0 0 0 / 0.3)",3:"0 4px 8px 3px rgb(0 0 0 / 0.3), 0 1px 3px rgb(0 0 0 / 0.5)"}},Xe={"font-family":'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',"font-family-mono":"ui-monospace, SFMono-Regular, Menlo, Consolas, monospace","font-size":"14px","line-height":"1.5"},Ge=["xs","sm","md","lg","xl","2xl"],Ye={xs:.786,sm:.857,md:1,lg:1.143,xl:1.286,"2xl":1.714},et={radius:"8px",space:"4px"},tt=["xs","sm","md","lg"],rt={xs:.5,sm:1,md:1.5,lg:2},nt={1:1,2:2,3:3,4:4,5:5,6:6,8:8},ot={duration:"150ms",easing:"cubic-bezier(0.2, 0, 0, 1)"},m=(r,e)=>`--np-${r}-${e}`,Z=(r,e)=>`var(${m(r,e)})`;var Pt="np.tokens",me=(r,e)=>`${r} {
${e.map(([t,n])=>`  ${t}: ${n};`).join(`
`)}
}`,st=r=>[...We.map(e=>[m("color",e),Ke[r][e]]),...["1","2","3"].map(e=>[m("elevation",e),Je[r][e]]),["--np-mix-container",`${fe[r].container}%`],["--np-mix-on-container",`${fe[r].onContainer}%`]],Rt=[...Object.entries(Xe).map(([r,e])=>[`--np-${r}`,e]),...Object.entries(et).map(([r,e])=>[`--np-${r}`,e]),...Object.entries(ot).map(([r,e])=>[m("motion",r),e])],ve=[...Fe.flatMap(r=>[[m("color",`${r}-container`),`color-mix(in srgb, ${Z("color",r)} var(--np-mix-container), ${Z("color","surface")})`],[m("color",`on-${r}-container`),`color-mix(in srgb, ${Z("color",r)} var(--np-mix-on-container), ${Z("color","on-surface")})`]]),["--np-focus-ring",`0 0 0 3px color-mix(in srgb, ${Z("color","primary")} 35%, transparent)`]],it=[...Ge.map(r=>[`--np-text-${r}`,`calc(var(--np-font-size) * ${Ye[r]})`]),...tt.map(r=>[m("radius",r),`calc(var(--np-radius) * ${rt[r]})`]),[m("radius","full"),"9999px"],...Object.entries(nt).map(([r,e])=>[m("space",r),`calc(var(--np-space) * ${e})`])],zt=()=>[me(":root",[...st("light"),...Rt,...ve,...it]),me(".dark",[["color-scheme","dark"],...st("dark"),...ve]),me(".np-theme",[...ve,...it])].join(`

`),at=()=>`@layer ${Pt} {
${zt()}
}
`;var lt=te`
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
`,pt=B(Ve()),Ut=[lt,pt],ct=new WeakSet,ge=(r=globalThis.document)=>{if(!r||ct.has(r))return;ct.add(r);let e=at(),t=r.defaultView;if(t&&"adoptedStyleSheets"in r&&"replaceSync"in t.CSSStyleSheet.prototype){let o=new t.CSSStyleSheet;o.replaceSync(e),r.adoptedStyleSheets=[o,...r.adoptedStyleSheets];return}let n=r.createElement("style");n.dataset.npTokens="",n.textContent=e,r.head.prepend(n)};var dt=new Map,Nt=r=>"adoptedStyleSheets"in r&&typeof CSSStyleSheet<"u"&&"replaceSync"in CSSStyleSheet.prototype,Qt=r=>{let e=dt.get(r);if(e)return e;let t=new CSSStyleSheet;return t.replaceSync(r),dt.set(r,t),t},ht=(r,e)=>{let{root:t}=r;if(Nt(t)){let s=r.own??t.adoptedStyleSheets.filter(l=>!r.added.includes(l)),a=e.css.map(Qt);return!e.replace&&a.length===0&&r.added.length===0?{root:t,own:s,added:a}:(t.adoptedStyleSheets=[...e.replace?[]:s,...a],{root:t,own:s,added:a})}let n=r.own??[...t.querySelectorAll(":scope > style")].filter(s=>!r.added.includes(s));for(let s of r.added)s.remove();for(let s of n)s.disabled=e.replace;let o=e.css.map(s=>{let a=t.ownerDocument.createElement("style");return a.dataset.npOverride="",a.textContent=s,t.appendChild(a),a});return{root:t,own:n,added:o}};var be=new Set,ut=!1,jt=()=>{for(let r of be)r._applyStyleOverrides()},$e=class extends y{createRenderRoot(){let e=super.createRenderRoot();return e instanceof ShadowRoot&&(this._rootStyles={root:e,own:void 0,added:[]},this._applyStyleOverrides()),e}connectedCallback(){ge(this.ownerDocument),super.connectedCallback(),be.add(this),ut||(je(jt),ut=!0),this._applyStyleOverrides()}disconnectedCallback(){super.disconnectedCallback(),be.delete(this)}_applyStyleOverrides(){this._rootStyles&&(this._rootStyles=ht(this._rootStyles,Qe(this.localName)))}};var ft=r=>Ze`<svg class="np-icon" viewBox=${pe} aria-hidden="true" focusable="false">
    <path d=${Y[r]}></path>
  </svg>`,It=r=>Object.hasOwn(Y,r)?ft(r):r;function Lt(r,e){for(let t=r;t;){if(t.hasAttribute(e))return!0;let n=t.getRootNode();t=t.parentElement??(n instanceof ShadowRoot?n.host:null)}return!1}export{te as a,Ze as b,Ft as c,Kt as d,A as e,h as f,Jt as g,lr as h,ze as i,fr as j,br as k,Ct as l,Y as m,pe as n,Ir as o,ft as p,It as q,Lt as r,Et as s,Br as t,Dr as u,x as v,Ht as w,Wr as x,Ve as y,Fe as z,Ke as A,fe as B,Je as C,Xe as D,Ge as E,Ye as F,et as G,tt as H,rt as I,nt as J,at as K,Ut as L,ge as M,$e as N};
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
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/event-options.js:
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
//# sourceMappingURL=chunk-YBRLNX5A.js.map
