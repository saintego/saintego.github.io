import"./chunk-IGGHKYOM.js";import{a as M,b as B,c as le,d as O,e as ue,f as N,g as he,h as L,i as x,k as ce,l as pe,m as de,n as ge,o as me,p as fe,q as ve,r as _e}from"./chunk-XT4OLXCR.js";import{a as J,b as X,f as Te,h as Z,i as ee,j as te,k as ie,l as se,m as T,n as oe,p as ne,q as C,r as re,v as ae}from"./chunk-HHWBWFWU.js";import"./chunk-PBX4S4NF.js";import{a as z}from"./chunk-T2SR3SHI.js";import{A as H,I as Y,b as E,c as P,o as K,y as Q}from"./chunk-BCL2OBS5.js";import"./chunk-DLB7RWLG.js";import"./chunk-A6YRLVAU.js";import"./chunk-XRFB4MPQ.js";import"./chunk-IJRLKGQQ.js";import"./chunk-MSWOGABT.js";import"./chunk-CZVQ5RHV.js";import"./chunk-Z76QEYHF.js";import{b as D,c as j}from"./chunk-SEJYDMPU.js";import{g as F}from"./chunk-TK4JHKX4.js";import"./chunk-VIQ7L2FZ.js";import"./chunk-MQAJVXYV.js";import"./chunk-ECYVHMWA.js";import"./chunk-7N5NXUB7.js";import"./chunk-DK523ZSQ.js";import"./chunk-D5ZH46QQ.js";import"./chunk-6FFPCOS2.js";import"./chunk-VRZDX2EP.js";import"./chunk-DV3T4XLY.js";import"./chunk-JE5SCA6J.js";import"./chunk-76U4BQK3.js";import"./chunk-AUTKU3DR.js";import{b as q}from"./chunk-VBII5VCR.js";import{b as W}from"./chunk-OJ232SAX.js";import{a as A}from"./chunk-P3T2ZQMY.js";import"./chunk-TW2ZKLBI.js";import"./chunk-DU374IZA.js";import"./chunk-LFMJBBEF.js";import"./chunk-4LHBBRQZ.js";import"./chunk-UEFROF55.js";import"./chunk-IUAXS7KH.js";import"./chunk-MMFXEE5Z.js";import"./chunk-HNWBY2CC.js";import"./chunk-2QHUSHEF.js";import"./chunk-EK7NM6EV.js";import{L as m,N as f,a as k,b as r,f as a,h as g,i as c,j as h}from"./chunk-YBRLNX5A.js";import"./chunk-V7ZTH4LS.js";import"./chunk-KVMUXFPB.js";var V=s=>!!s&&typeof s=="object"&&!Array.isArray(s)&&!!s.wikiEntity&&!s.geohash;function Oe(s,e){let t=x.resolveFromTags?.(s.tags,e);if(!t)return;let i=s.tags.find(n=>n[0]==="title")?.[1],o=s.tags.find(n=>n[0]==="d")?.[1]??"";return{...t,name:i??t.name,wikiEntity:{pubkey:s.pubkey,dTag:o}}}async function I(s,e,t=H){let i=s.wikiEntity;if(!i)return s;let o=await Y(i.dTag,t).catch(()=>[]),n=o.find(u=>u.pubkey===i.pubkey)??K(o),l=n?Oe(n,e):void 0;return l?{...s,...l,wikiEntity:i}:s}var ye=(s,e)=>{let t=i=>{let o=new FormData(i).get("name");typeof o=="string"&&o.trim()&&e(o.trim())};return r`<form
    class="search-row short-name"
    @submit=${i=>{i.preventDefault(),t(i.target)}}
  >
    <input
      class="search-input np-input"
      part="input"
      name="name"
      placeholder=${s.googleShortNamePlaceholder}
      aria-label=${s.googleShortNamePlaceholder}
    />
    <button class="np-button" part="button" type="submit">${s.googleShortFind}</button>
  </form>`},ke=(s,e,t)=>s.length?r`<div class="results" role="listbox" aria-label=${e.googleShortPick}>
        ${s.map(i=>r`<div
            class="result-item"
            role="option"
            tabindex="0"
            @click=${()=>t(i)}
            @keydown=${o=>{o.key==="Enter"&&t(i)}}
          >
            ${i.name??i.id}
            ${i.address?r`<div class="result-type">${i.address}</div>`:a}
          </div>`)}
      </div>`:a;var be=(s,e,t,i)=>r`<div class="results">
    ${s.map(o=>r`
        <div class="result-item" @click=${()=>i(o)}>
          ${o.display_name}
          <div class="result-type">
            ${e.length>1?`${t.levelLabel[X(o)]} \xB7 `:""}${o.class}/${o.type} ·
            ${o.osm_type}:${o.osm_id}
          </div>
        </div>
      `)}
  </div>`,we=(s,e,t)=>r`
  <div class="venue-card">
    ${s.name?r`<div class="venue-name">📍 ${s.name}</div>`:a}
    <div class="venue-meta">
      ${s.osmType&&s.osmId?r`<a href="${O(s.osmType,s.osmId)}" target="_blank" rel="noopener">
              OSM ${s.osmType}:${s.osmId} ↗
            </a>`:a}
    </div>
    <button class="np-button np-text np-small np-danger" part="button" @click=${t}>
      ${e.clearVenue}
    </button>
  </div>
`;var S=k`
  :host {
    display: block;
  }

  .container {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  /* Venue search */
  .search-row {
    display: flex;
    gap: 0.5rem;
  }

  .search-input {
    flex: 1;
  }

  /* Results */
  .results {
    border: 1px solid var(--np-color-outline-variant);
    border-radius: var(--np-radius-sm);
    max-height: 200px;
    overflow-y: auto;
    background: var(--np-color-surface-container-lowest);
    box-shadow: 0 4px 6px -1px color-mix(in srgb, var(--np-color-shadow) 10%, transparent);
  }

  .result-item {
    padding: 0.5rem 0.75rem;
    cursor: pointer;
    font-size: var(--np-text-sm);
    border-bottom: 1px solid var(--np-color-outline-variant);
    line-height: 1.4;
  }

  .result-item:last-child {
    border-bottom: none;
  }

  .result-item:hover {
    background: var(--np-color-primary-container);
  }

  .result-type {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }

  /* Venue card */
  .venue-card {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.625rem 0.75rem;
    background: var(--np-color-surface-container-low);
    border: 1px solid var(--np-color-outline-variant);
    border-radius: var(--np-radius-md);
  }

  .venue-name {
    font-weight: 600;
    font-size: var(--np-text-md);
    color: var(--np-color-success);
  }

  .venue-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }

  .venue-meta a {
    color: var(--np-color-primary);
    text-decoration: none;
  }

  .venue-meta a:hover {
    text-decoration: underline;
  }

  .loading {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
    padding: 0.25rem 0;
  }

`;var $e={syncLabel:"Also create/update the venue's wiki page",checking:"Checking the wiki page\u2026",willCreate:"No wiki page yet: it will be created from OpenStreetMap.",upToDate:s=>`Wiki page "${s}" is up to date and will be linked.`,willUpdate:s=>`OpenStreetMap changed: wiki page "${s}" will be updated.`,checkFailed:"Couldn't check the wiki page; it will be checked again when publishing.",osmAttribution:"\xA9 OpenStreetMap contributors",slugLabel:"Wiki page slug (permanent):",slugChecking:"checking\u2026",slugFree:"\u2713 free",slugTaken:"\u2717 used by another venue: change it, e.g. add a detail",slugUnknown:"? couldn't verify (a relay didn't answer)",googleLinkLabel:"Google Maps link (optional):",googleLinkPlaceholder:"https://www.google.com/maps/place/\u2026",googleLinkInvalid:"Not a Google Maps link to a place: open the place on Google Maps and copy the address bar's link.",googleShortLink:"Short links can only be opened by Google: open it, then paste the full link from the address bar (or add a Google key in the app to look them up).",googleShortLooking:"Looking it up on Google\u2026"},Se={viewOnOsm:"View on OSM \u2197",googleMaps:"Google Maps \u2197",wikiPage:"Venue wiki page",wikiPageLooking:"Looking for its page\u2026",wikiPageNone:"No wiki page for this place yet",googleCard:"On Google Maps"},U={searchPlaceholder:s=>s.length===1&&s[0]==="place"?"Search for a venue (OSM)\u2026":`Search for a ${s.map(e=>U.levelLabel[e]).join(", ")} (OSM)\u2026`,search:"\u{1F50D} Search",searching:"Searching\u2026",levelLabel:{country:"country",city:"city",place:"place"},googleShortLink:"Short links can only be opened by Google: open it, then paste the full link from the address bar (or add a Google key in the app to look them up).",googleShortName:"This link has no name with it: type the place's name to find it on Google.",googleShortNamePlaceholder:"Name of the place",googleShortFind:"Find",googleShortSearching:"Looking it up on Google\u2026",googleShortPick:"Which place is it?",googleShortNotFound:s=>`"${s}" wasn't found on Google: search for it by name, or click its spot on the map.`,googleNotOnOsm:s=>`${s?`"${s}" wasn't`:"This place wasn't"} found on OpenStreetMap around the link's spot: search for it by name (the Google link is kept), or click its spot on the map.`,googleNearby:s=>`Not found at the link's spot, but ${s?`"${s}"`:"places with its name"} nearby on OpenStreetMap: pick it if it's the same place, search by name, or click its spot on the map.`,googleLinkKept:"The Google Maps link goes with the place you pick (clear the search to drop it).",clearVenue:"Clear venue info"},Ee={intro:"Find the place on OpenStreetMap: its wiki page is created from it, or linked if it exists.",searchPlaceholder:"Search for a place (OSM)\u2026",search:"\u{1F50D} Search",searching:"Searching\u2026",noResults:"No places found",create:"Create / link the wiki page",creating:"Publishing\u2026",nothingLinked:'Nothing was linked: keep "Also create/update the wiki page" ticked'};var d=function(s,e,t,i){var o=arguments.length,n=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(n=(o<3?l(n):o>3?l(e,t,n):l(e,t))||n);return o>3&&n&&Object.defineProperty(e,t,n),n},p=class extends f{constructor(){super(...arguments),this.value=null,this.field=null,this.searchOnly=!1,this.searchQuery="",this.searchResults=[],this.isSearching=!1,this.showResults=!1,this.isResolving=!1,this.resolutionError=null,this._googlePlaces=[],this.searchTimeout=null,this.resolvedOsmId=null}static{this.styles=[...m,S]}get m(){return{...U,...this.messages}}get levels(){return J(this.config.levels)}get config(){return this.field?.metadata??{}}get precision(){return this.config.precision??6}async resolveVenueFromOsm(e,t){this.isResolving=!0,this.resolutionError=null;try{let i=await he(e,t);if(!i)throw new Error(`OSM ${e}:${t} not found`);return L(i,this.precision)}catch(i){let o=i instanceof Error?i.message:"Unknown error";return this.resolutionError=`Failed to resolve OSM data: ${o}`,console.error("OSM resolution failed:",i),null}finally{this.isResolving=!1}}async updated(e){if(super.updated(e),e.has("value")&&V(this.value)&&this.field){let t=this.value,i=await I(t,this.field);this.value===t&&i.geohash&&this.emitValue(i);return}if(e.has("value")&&this.value&&!this.config.multiple){let{osmType:t,osmId:i,geohash:o}=this.value,n=i?`${t}:${i}`:null;if(t&&i&&!o&&n!==this.resolvedOsmId){this.resolvedOsmId=n;let l=await this.resolveVenueFromOsm(t,i);if(l){let u={...this.value,...l};this.value=u,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:u},bubbles:!0,composed:!0})),this.requestUpdate()}}}}onSearchInput(e){if(this.searchQuery=e.target.value,this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchQuery.trim()||(this._googleLink=void 0,this._googleNote=void 0,this._shortLink=void 0,this._googlePlaces=[]),this.searchQuery.length<3){this.searchResults=[],this.showResults=!1;return}this.searchTimeout=setTimeout(()=>this.doSearch(),400)}async doSearch(){if(this.searchQuery.length<3)return;let e=M(this.searchQuery);if(e)return this._searchGoogleLink(e);this._googleLink&&(this._googleNote=this.m.googleLinkKept),this.isSearching=!0,this.showResults=!0;try{this.searchResults=await N(this.searchQuery,this.levels)}catch(t){console.error("Nominatim search failed:",t),this.searchResults=[]}finally{this.isSearching=!1}}async _searchGoogleLink(e){if(e.short)return this._lookUpShortLink(e);this._googleLink=e,this.showResults=!0,this.isSearching=!0;let{results:t,spot:i}=await ge(e,this.levels).catch(()=>({results:[],spot:!1}));this.searchResults=t,this.isSearching=!1,t.length===0?this._googleNote=this.m.googleNotOnOsm(e.name):this._googleNote=i?void 0:this.m.googleNearby(e.name)}async _lookUpShortLink(e){this._googleLink=void 0,this._shortLink=e,this._googlePlaces=[],this.searchResults=[],this._googleNote=e.name?this.m.googleShortSearching:this.m.googleShortName;let t=await ce(e);if(this._shortLink===e&&t.status!=="needs-name"){if(t.status==="found"&&t.places.length>1){this._googlePlaces=t.places,this._googleNote=this.m.googleShortPick;return}if(this._shortLink=void 0,t.status==="found"&&t.places[0])return this._pickGooglePlace(e,t.places[0]);this._googleNote=t.status==="no-key"?this.m.googleShortLink:this.m.googleShortNotFound(e.name??"")}}_pickGooglePlace(e,t){this._shortLink=void 0,this._googlePlaces=[],this._searchGoogleLink(pe(e,t))}_onPaste(e){let t=e.clipboardData?.getData("text")??"",i=t.includes(`
`)?M(t):void 0;i?.short&&(e.preventDefault(),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchQuery=t.replace(/\s*\n\s*/g," \xB7 ").trim(),this._searchGoogleLink(i))}onSearchKeydown(e){e.key==="Enter"&&(e.preventDefault(),this.searchTimeout&&clearTimeout(this.searchTimeout),this.doSearch()),e.key==="Escape"&&(this.showResults=!1)}selectResult(e){this.resolvedOsmId=null;let t=L(e,this.precision),i=this.value&&!this.value.osmId?this.value.googleCid:void 0,o=this._googleLink?.placeId;this.emitValue({...t,googleCid:this._googleLink?.cid??i,...o?{googlePlaceId:o}:{}}),this._googleLink=void 0,this._googleNote=void 0,this.searchQuery="",this.showResults=!1,this.searchResults=[]}onGeoValueChanged(e){e.stopPropagation();let t=e.detail.value;if(!t){this.resolvedOsmId=null,this.value=null,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:null},bubbles:!0,composed:!0}));return}if(this.value&&this.value.geohash===t)return;this.resolvedOsmId=null;let i=this._googleLink;if(i){this._googleLink=void 0,this._googleNote=void 0,fe(i,t,this.precision).then(o=>this.emitValue(o));return}this.emitValue({geohash:t,lat:0,lon:0})}async ensureComplete(){if(!this.value)return!0;if(this.resolutionError)throw new Error(this.resolutionError);if(this.isResolving)throw new Error("Venue resolution in progress, please wait");let{osmType:e,osmId:t,geohash:i}=this.value;if(e&&t&&!i){let o=await this.resolveVenueFromOsm(e,t);if(!o)throw new Error(this.resolutionError||`Cannot resolve OSM ${e}:${t}`);return this.value={...this.value,...o},!0}return!0}emitValue(e){this.value=e,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}clearVenue(){this.resolvedOsmId=null,this.value&&this.emitValue({geohash:this.value.geohash,lat:this.value.lat,lon:this.value.lon})}render(){if(this.config.multiple)return r`<np-venue-list .value=${this.value??[]} .field=${this.field}></np-venue-list>`;if(this.searchOnly){let t=this._googleLink&&this._googleNote?this._renderMap():a;return r`<div class="container">${this.renderVenueSearch()} ${t}</div>`}let e=this.value?.name||this.value?.osmId;return r`
      <div class="container">
        ${this.renderVenueSearch()}
        
        ${this.isResolving?r`<div class="np-message np-info">🔄 Resolving OSM venue data…</div>`:a}
        
        ${this.resolutionError?r`<div class="np-message np-error" part="error">❌ ${this.resolutionError}</div>`:a}
        
        ${e?this.renderVenueCard():a}

        ${this._renderMap()}
      </div>
    `}_renderMap(){return r`<np-geo-input
      .value=${this.value?.geohash??null}
      .focusPoint=${me(this._googleLink)}
      .field=${this.field}
      .hideSearch=${!0}
      @np-value-changed=${this.onGeoValueChanged}
    ></np-geo-input>`}renderVenueSearch(){return r`
      <div class="search-row">
        <input
          class="search-input np-input" part="input"
          type="text"
          placeholder=${this.m.searchPlaceholder(this.levels)}
          .value=${this.searchQuery}
          @input=${this.onSearchInput}
          @paste=${e=>this._onPaste(e)}
          @keydown=${this.onSearchKeydown}
          @focus=${()=>{this.searchResults.length>0&&(this.showResults=!0)}}
        />
        <button
          class="np-button" part="button"
          @click=${()=>this.doSearch()}
          ?disabled=${this.isSearching}
        >
          ${this.isSearching?this.m.searching:this.m.search}
        </button>
      </div>

      ${this.isSearching?r`<div class="loading">${this.m.searching}</div>`:a}
      ${this._googleNote?r`<div class="loading">${this._googleNote}</div>`:a}
      ${this._renderShortLink()}
      ${this.showResults&&this.searchResults.length>0?be(this.searchResults,this.levels,this.m,e=>this.selectResult(e)):a}
    `}_renderShortLink(){let e=this._shortLink;return e?e.name?ke(this._googlePlaces,this.m,t=>this._pickGooglePlace(e,t)):ye(this.m,t=>{this._lookUpShortLink({...e,name:t})}):a}renderVenueCard(){return this.value?we(this.value,this.m,()=>this.clearVenue()):a}};d([c({type:Object})],p.prototype,"value",void 0);d([c({type:Object})],p.prototype,"field",void 0);d([c({attribute:!1})],p.prototype,"searchOnly",void 0);d([c({attribute:!1})],p.prototype,"messages",void 0);d([h()],p.prototype,"searchQuery",void 0);d([h()],p.prototype,"searchResults",void 0);d([h()],p.prototype,"isSearching",void 0);d([h()],p.prototype,"showResults",void 0);d([h()],p.prototype,"isResolving",void 0);d([h()],p.prototype,"resolutionError",void 0);d([h()],p.prototype,"_googleLink",void 0);d([h()],p.prototype,"_googleNote",void 0);d([h()],p.prototype,"_shortLink",void 0);d([h()],p.prototype,"_googlePlaces",void 0);p=d([g("np-venue-input")],p);var b=function(s,e,t,i){var o=arguments.length,n=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(n=(o<3?l(n):o>3?l(e,t,n):l(e,t))||n);return o>3&&n&&Object.defineProperty(e,t,n),n},v=class extends f{constructor(){super(...arguments),this.value=null,this.field=null,this.wikiOpen=!1,this._googleOpen=!1}static{this.styles=[...m,k`
    :host {
      display: block;
    }

    .venue-name {
      font-weight: 600;
      font-size: var(--np-text-md);
      color: var(--np-color-success);
      display: flex;
      align-items: center;
      gap: 0.375rem;
      margin-bottom: 0.125rem;
    }

    .venue-action {
      margin-left: auto;
      font-weight: 400;
    }

    .venue-wiki {
      margin-top: 0.5rem;
      font-size: var(--np-text-md);
    }

    .venue-wiki summary {
      cursor: pointer;
      color: var(--np-color-success);
      font-weight: 500;
      margin-bottom: 0.375rem;
    }

    .google-card {
      width: 100%;
      height: 18rem;
      border: 0;
      border-radius: var(--np-radius-sm);
    }

    .venue-links {
      display: flex;
      gap: 0.75rem;
      margin-top: 0.125rem;
    }

    .venue-link {
      font-size: var(--np-text-sm);
      color: var(--np-color-primary);
      text-decoration: none;
    }

    .venue-link:hover {
      text-decoration: underline;
    }

    .osm-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      font-size: var(--np-text-sm);
      color: var(--np-color-on-success-container);
      background: var(--np-color-success-container);
      padding: 0.125rem 0.5rem;
      border-radius: var(--np-radius-full);
    }

  `]}get m(){return{...Se,...this.messages}}willUpdate(e){if(!e.has("value"))return;this._fromPage=void 0,this._foundPage=void 0;let t=this.value;!V(t)||!this.field||t===this._loadingFor||(this._loadingFor=t,I(t,this.field).then(i=>{this.value===t&&i.geohash&&(this._fromPage=i)}))}render(){if(!this.value)return r`<span>No location</span>`;if(typeof this.value=="string")return r`<np-geo-view .value=${this.value} .field=${this.field}></np-geo-view>`;let e=this._fromPage??this.value;return r`
      ${e.name?r`<div class="venue-name">
              📍 ${e.name}
              ${this._renderActions(e)}
            </div>`:a}
      ${e.osmType&&e.osmId?r`<span class="osm-badge">OSM ${e.osmType}:${e.osmId}</span>`:a}

      ${e.geohash?r`<np-geo-view .value=${e.geohash} .field=${this.field}></np-geo-view>`:a}

      ${this.renderVenueLinks(e)}
      ${this.renderWikiPage(e)}
      ${this._renderGoogleCard(e)}
    `}_renderGoogleCard(e){let t=Z(e);return t?r`
      <details class="venue-wiki" @toggle=${i=>{this._googleOpen=i.target.open}}>
        <summary>${this.m.googleCard}</summary>
        ${this._googleOpen?r`<iframe class="google-card" src=${t} title=${this.m.googleCard} loading="lazy"
                referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`:a}
      </details>
    `:a}_renderActions(e){if(!e.wikiEntity)return a;let t=this.field?.metadata?.wikiEntity,i=E(t);return!i&&t&&P(t).then(o=>o&&this.requestUpdate()),i?W(i).map(o=>{let n=D(o.tagName);return j`<${n}
        class="venue-action"
        .target=${le(e)}
        .manifest=${i}
      ></${n}>`}):a}_mayHavePage(e){return e.wikiEntity?!0:!!this.field?.metadata?.wikiEntity&&T(e)}_onWikiToggle(e,t){this.wikiOpen=e,!(!e||t.wikiEntity||this._foundPage!==void 0)&&(this._foundPage="looking",ae(t).then(i=>{(this.value===t||this._fromPage===t)&&(this._foundPage=i??null)}))}renderWikiPage(e){if(!this._mayHavePage(e))return a;let t=this.field?.metadata?.wikiEntity,i=E(t);!i&&t&&this.wikiOpen&&P(t).then(u=>u&&this.requestUpdate());let o=this._foundPage,n=e.wikiEntity??(o&&o!=="looking"?o:void 0),l=n?r`<nostr-wiki-view .manifest=${i} .entityId=${n.dTag}></nostr-wiki-view>`:r`<p class="np-hint">${o==="looking"?this.m.wikiPageLooking:this.m.wikiPageNone}</p>`;return r`
      <details
        class="venue-wiki"
        @toggle=${u=>this._onWikiToggle(u.target.open,e)}
      >
        <summary>${this.m.wikiPage}</summary>
        ${this.wikiOpen?l:a}
      </details>
    `}renderVenueLinks(e){let t=e.osmType,i=e.osmId,o=e.googlePlaceId?ue(e.googlePlaceId):e.googleCid&&B(e.googleCid),n=!!(t&&i);return!n&&!o?a:r`
      <div class="venue-links">
        ${n?r`<a
              class="venue-link"
              href="${O(t,i)}"
              target="_blank"
              rel="noopener"
              >${this.m.viewOnOsm}</a
            >`:a}
        ${o?r`<a
              class="venue-link"
              href="${o}"
              target="_blank"
              rel="noopener"
              >${this.m.googleMaps}</a
            >`:a}
      </div>
    `}};b([c({type:Object})],v.prototype,"value",void 0);b([c({type:Object})],v.prototype,"field",void 0);b([c({attribute:!1})],v.prototype,"messages",void 0);b([h()],v.prototype,"wikiOpen",void 0);b([h()],v.prototype,"_foundPage",void 0);b([h()],v.prototype,"_fromPage",void 0);b([h()],v.prototype,"_googleOpen",void 0);v=b([g("np-venue-view")],v);var Pe=k`
  :host { display: block; margin: 0.75rem 0; font-size: var(--np-text-md); }
  .wiki-publish {
    gap: var(--np-space-2);
  }
  label.sync { display: flex; align-items: center; gap: 0.4rem; font-weight: 500; }
  .plan { margin: 0.35rem 0; color: var(--np-color-on-surface-variant); }
  .slug { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; margin: 0.35rem 0; }
  .slug-input { display: inline-flex; align-items: center; gap: 0.15rem; }
  .slug-input input {
    min-width: 12rem;
    min-height: 2.25em;
    font-family: var(--np-font-family-mono);
  }
  .slug code { font-size: 0.85em; color: var(--np-color-on-surface-variant); }
  .slug.free .slug-status { color: var(--np-color-success); }
  .slug.taken .slug-status { color: var(--np-color-error); font-weight: 500; }
  .slug.unknown .slug-status, .slug.checking .slug-status { color: var(--np-color-warning); }
  .qualifier { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; margin-bottom: 0.35rem; }
  .extra-link { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; margin: 0.35rem 0; }
  .extra-link input {
    flex: 1;
    min-width: 12rem;
    min-height: 2.25em;
  }
  .link-note { margin-bottom: 0.35rem; color: var(--np-color-warning); }
  .attribution { font-size: var(--np-text-xs); color: var(--np-color-on-surface-variant); }
  .attribution a { color: inherit; }
`;var $=function(s,e,t,i){var o=arguments.length,n=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(n=(o<3?l(n):o>3?l(e,t,n):l(e,t))||n);return o>3&&n&&Object.defineProperty(e,t,n),n},w=class extends f{constructor(){super(...arguments),this.value=null,this.field=null,this._plan={kind:"checking"},this._slug="checking",this._link={text:""},this._plannedKey="",this._checkedDTag="",this._planId=0,this._slugId=0}static{this.styles=[...m,Pe]}get _m(){return{...$e,...this.messages}}get _venue(){return Array.isArray(this.value)?null:this.value}get _manifest(){return E(this.field?.metadata?.wikiEntity)}_resolveManifest(){let e=this.field?.metadata?.wikiEntity;!e||e===this._resolvedRef||this._manifest||(this._resolvedRef=e,P(e).then(t=>{t&&this.requestUpdate()}))}get _enabled(){let e=!this._venue?.level||this._venue.level==="place";return!!this._manifest&&!!this._venue&&e&&T(this._venue)}get _dTag(){let e=this._manifest;if(!(this._plan.kind!=="create"||!e||!this._venue))return re(e,this._plan.data,this._venue.wikiSlug)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._slugTimer)}updated(){if(Array.isArray(this.value))return;this._resolveManifest();let e=this._enabled&&this._venue?oe(this._venue):"";e&&e!==this._plannedKey&&(this._plannedKey=e,this._loadPlan());let t=this._dTag;t&&t!==this._checkedDTag&&(this._checkedDTag=t,this._checkSlug(t))}async _loadPlan(){let e=++this._planId,t=this._venue,i=this._manifest;if(!(!t||!i)){this._plan={kind:"checking"};try{let{planVenueEntity:o}=await import("./wikiSync-CXIUBWBB.js"),{action:n,osm:l}=await o(t);if(e!==this._planId)return;this._plan=n.kind==="create"?{kind:"create",data:te(t,l,i)}:{kind:n.kind,title:n.base.tags.find(u=>u[0]==="title")?.[1]??""}}catch{e===this._planId&&(this._plan={kind:"error"})}}}_checkSlug(e){clearTimeout(this._slugTimer);let t=++this._slugId;this._slug="checking",this._slugTimer=setTimeout(async()=>{let{slugAvailability:i}=await import("./wikiSync-CXIUBWBB.js"),{DEFAULT_WIKI_RELAYS:o}=await import("./dist-SZKK5OHV.js"),n=await i(e,o).catch(()=>"unknown");t===this._slugId&&(this._slug=n)},400)}_emit(e){this._venue&&this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:{...this._venue,...e}},bubbles:!0,composed:!0}))}_planText(){let e=this._m,t=this._plan;return t.kind==="create"?e.willCreate:t.kind==="update"?e.willUpdate(t.title):t.kind==="none"?e.upToDate(t.title):t.kind==="error"?e.checkFailed:e.checking}_renderSlug(){let e=this._dTag,t=this._manifest;if(!e||!t||!this._venue)return a;let i=this._m,o=Q(t),n={checking:i.slugChecking,free:i.slugFree,taken:i.slugTaken,unknown:i.slugUnknown}[this._slug];return r`
      <label class="slug ${this._slug}">
        ${i.slugLabel}
        <span class="slug-input">
          ${o.prefix?r`<code>${o.prefix}</code>`:a}
          <input
            type="text"
            .value=${this._venue.wikiSlug??C(e,o)}
            @input=${l=>this._emit({wikiSlug:l.target.value})}
          />
          ${o.suffix?r`<code>${o.suffix}</code>`:a}
        </span>
        <span class="slug-status">${n}</span>
      </label>
      ${this._slug==="taken"?this._renderSuggestions(C(e,o)):a}
    `}_renderGoogleLink(){if(!this._venue)return a;let{text:e,problem:t}=this._link;if(!e&&(this._plan.kind!=="create"||!ve(this._venue)))return a;let i=this._m,o=t==="short"?i.googleShortLink:t==="looking"?i.googleShortLooking:t&&i.googleLinkInvalid;return r`
      <label class="extra-link">
        ${i.googleLinkLabel}
        <input
          class="np-input"
          part="input"
          type="url"
          .value=${e}
          placeholder=${i.googleLinkPlaceholder}
          @input=${n=>this._setLink(n.target.value)}
        />
      </label>
      ${o?r`<div class="link-note">${o}</div>`:a}
    `}_setLink(e){let t=_e(e);this._link={text:e,problem:"problem"in t?t.problem:void 0},"change"in t?this._emit({...t.change,googlePlaceId:void 0}):t.problem==="short"&&this._lookUpShortLink(e)}async _lookUpShortLink(e){let t=this._venue;if(!t)return;this._link={text:e,problem:"looking"};let i=await de(t);this._link.text===e&&(this._link={text:e,problem:i?void 0:"short"},i&&this._emit({googleCid:void 0,googlePlaceId:i}))}_renderSuggestions(e){return this._venue?r`
      <div class="qualifier">
        ${ne(this._venue).map(t=>r`<button type="button" class="np-chip" part="chip" @click=${()=>this._emit({wikiSlug:`${e}-${q(t)}`})}>
              + ${t}
            </button>`)}
      </div>
    `:a}_renderList(e){return e.map((t,i)=>r`<np-venue-wiki-publish
        .value=${t}
        .field=${this.field}
        .messages=${this.messages}
        @np-value-changed=${o=>{o.stopPropagation();let n=e.map((l,u)=>u===i?o.detail.value:l);this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:n},bubbles:!0,composed:!0}))}}
      ></np-venue-wiki-publish>`)}render(){if(Array.isArray(this.value))return this._renderList(this.value);if(!this._enabled||!this._venue)return a;let e=this._m,t=!!this.field&&ie(this.field),i=!!this.field&&se(this._venue,this.field);return r`
      <div class="wiki-publish np-card" part="card">
        ${t?a:r`<label class="sync np-checkbox">
                <input
                  type="checkbox"
                  .checked=${i}
                  @change=${o=>this._emit({syncWiki:o.target.checked})}
                />
                ${e.syncLabel}
              </label>`}
        ${i?r`<p class="plan">${this._planText()}</p>
                ${this._renderSlug()}${this._renderGoogleLink()}`:a}
        <div class="attribution">
          <a href=${ee} target="_blank" rel="noopener">${e.osmAttribution}</a>
        </div>
      </div>
    `}};$([c({attribute:!1})],w.prototype,"value",void 0);$([c({attribute:!1})],w.prototype,"field",void 0);$([c({attribute:!1})],w.prototype,"messages",void 0);$([h()],w.prototype,"_plan",void 0);$([h()],w.prototype,"_slug",void 0);$([h()],w.prototype,"_link",void 0);w=$([g("np-venue-wiki-publish")],w);var y=function(s,e,t,i){var o=arguments.length,n=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(n=(o<3?l(n):o>3?l(e,t,n):l(e,t))||n);return o>3&&n&&Object.defineProperty(e,t,n),n},Le=s=>({id:"venue",type:"geo",uiPlugin:"venue",mapTo:{kind:30818,target:"tag",tagName:"g"},metadata:{wikiEntity:s}}),Ne=(s,e)=>{let t=s.find(i=>i[0]==="a")?.[1]?.match(/^30818:([^:]+):(.+)$/);return t?{pubkey:t[1],dTag:t[2],displayName:e.name?.split(",")[0]?.trim()||void 0}:void 0},_=class extends f{constructor(){super(...arguments),this.query="",this._busy=!1}static{this.styles=[...m,S]}get _m(){return{...Ee,...this.messages}}async _search(){this._busy=!0,this._error=void 0;try{this._results=await N(this.query,["place"])}catch(e){this._error=e instanceof Error?e.message:String(e)}finally{this._busy=!1}}async _create(){if(!(!this._venue||!this.manifest)){this._busy=!0,this._error=void 0;try{let{syncVenueEntity:e}=await import("./wikiSync-CXIUBWBB.js"),t=Ne(await e(this._venue,Le(this.manifest)),this._venue);if(!t)throw new Error(this._m.nothingLinked);this.dispatchEvent(new CustomEvent("wiki-entity-created",{detail:t,bubbles:!0,composed:!0}))}catch(e){this._error=e instanceof Error?e.message:String(e)}finally{this._busy=!1}}}render(){let e=this._m;return this._venue&&this.manifest?r`
        <div class="venue-name">📍 ${this._venue.name}</div>
        <np-venue-wiki-publish
          .value=${this._venue}
          .field=${Le(this.manifest)}
          @np-value-changed=${t=>{this._venue=t.detail.value}}
        ></np-venue-wiki-publish>
        ${this._error?r`<div class="np-message np-error" part="error">${this._error}</div>`:a}
        <button class="np-button" part="button" type="button" ?disabled=${this._busy} @click=${()=>this._create()}>
          ${this._busy?e.creating:e.create}
        </button>
      `:r`
      <p>${e.intro}</p>
      <div class="search-row">
        <input
          class="search-input np-input" part="input"
          type="text"
          placeholder=${e.searchPlaceholder}
          .value=${this.query}
          @input=${t=>{this.query=t.target.value}}
          @keydown=${t=>t.key==="Enter"&&this._search()}
        />
        <button class="np-button" part="button" type="button" ?disabled=${this._busy} @click=${()=>this._search()}>
          ${this._busy?e.searching:e.search}
        </button>
      </div>
      ${this._error?r`<div class="np-message np-error" part="error">${this._error}</div>`:a}
      ${this._results?.length===0?r`<div class="loading">${e.noResults}</div>`:a}
      ${this._results?.length?r`<div class="results">
              ${this._results.map(t=>r`
                  <div class="result-item" @click=${()=>{this._venue=L(t)}}>
                    ${t.display_name}
                    <div class="result-type">${t.class}/${t.type} · ${t.osm_type}:${t.osm_id}</div>
                  </div>
                `)}
            </div>`:a}
    `}firstUpdated(){this.query.trim().length>=3&&this._search()}};y([c({attribute:!1})],_.prototype,"manifest",void 0);y([c({attribute:!1})],_.prototype,"query",void 0);y([c({attribute:!1})],_.prototype,"relays",void 0);y([c({attribute:!1})],_.prototype,"messages",void 0);y([h()],_.prototype,"_results",void 0);y([h()],_.prototype,"_venue",void 0);y([h()],_.prototype,"_busy",void 0);y([h()],_.prototype,"_error",void 0);_=y([g("np-venue-entity-create")],_);var G=function(s,e,t,i){var o=arguments.length,n=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(n=(o<3?l(n):o>3?l(e,t,n):l(e,t))||n);return o>3&&n&&Object.defineProperty(e,t,n),n},xe=s=>s.osmId?`${s.osmType}:${s.osmId}`:s.googleCid?`gcid:${s.googleCid}`:s.wikiEntity?.dTag??s.geohash,Ve=s=>s.name?.split(",")[0]?.trim()||s.wikiEntity?.dTag||s.geohash,R=class extends f{constructor(){super(...arguments),this.value=[],this.field=null}static{this.styles=[...m,S,k`
      /* One venue per row: its name, and × to remove it at the end */
      .venue-entry {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 0.375rem;
      }
      .venue-entry .clear-btn {
        color: var(--np-color-error);
      }
    `]}_emit(e){this.value=e,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}_onPicked(e){e.stopPropagation();let t=e.detail.value;if(!t?.osmId&&!t?.googleCid)return;let i=this.value.filter(o=>xe(o)!==xe(t));this._emit([...i,t])}render(){let e=this.field&&{...this.field,metadata:{...this.field.metadata,multiple:!1}};return r`
      ${this.value.map((t,i)=>r`
          <div class="venue-card venue-entry">
            <span class="venue-name">📍 ${Ve(t)}</span>
            <button
              type="button"
              class="clear-btn np-icon-button" part="button"
              aria-label="Remove"
              @click=${()=>this._emit(this.value.filter((o,n)=>n!==i))}
            >
              ×
            </button>
          </div>
        `)}
      <np-venue-input
        .value=${F(null)}
        .field=${e}
        .searchOnly=${!0}
        @np-value-changed=${t=>this._onPicked(t)}
      ></np-venue-input>
    `}};G([c({attribute:!1})],R.prototype,"value",void 0);G([c({attribute:!1})],R.prototype,"field",void 0);R=G([g("np-venue-list")],R);A.register({...x,inputTagName:"np-venue-input",viewTagName:"np-venue-view",publishSummaryTagName:"np-venue-wiki-publish"});z({tagName:"np-venue-entity-create",matches:s=>s.fields.some(e=>e.metadata?.sources?.osm!==void 0)});export{p as NpVenueInput,v as NpVenueView,Te as configureVenuePlugin,x as venuePlugin};
//# sourceMappingURL=web-4P5WOSU7.js.map
