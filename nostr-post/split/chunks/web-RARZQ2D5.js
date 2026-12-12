import{a as D,b as Z,c as $,f as A,j,k as O,l as P,q as N,t as E}from"./chunk-EMHMIQOO.js";import"./chunk-DV3T4XLY.js";import{a as S}from"./chunk-P3T2ZQMY.js";import{L as b,N as w,a as v,b as s,f as _,h as y,i as l,j as z}from"./chunk-YBRLNX5A.js";import"./chunk-KVMUXFPB.js";var R=(r,e,t,i)=>s`
  <label>
    ${t}
    <input
      class="tz np-input"
      part="input"
      type="text"
      list="np-date-time-zones"
      autocomplete="off"
      aria-invalid=${e?"true":"false"}
      .value=${r??$()}
      @focus=${n=>n.target.select()}
      @change=${n=>i(n.target.value.trim())}
    />
    <datalist id="np-date-time-zones">
      ${D().map(n=>s`<option value=${n}></option>`)}
    </datalist>
  </label>
`,G=(r,e,t)=>e?[]:[r.endTooEarly?t.endBeforeStart:void 0,r.unknownZone!==void 0?t.unknownTimeZone(r.unknownZone):void 0].flatMap(n=>n?[s`<p class="error np-field-error" role="alert">${n}</p>`]:[]);var f={start:"Start",end:"End",addEnd:"Add end",removeEnd:"Remove end",timeZone:"Time zone",endBeforeStart:"The end is before the start",unknownTimeZone:r=>`Unknown time zone: ${r}. Pick one from the list`,yourTime:r=>`Your time: ${r}`,inYourTime:"your time",zoneGuessed:"guessed from the place"};var m=function(r,e,t,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(r,e,t,i);else for(var p=r.length-1;p>=0;p--)(a=r[p])&&(o=(n<3?a(o):n>3?a(e,t,o):a(e,t))||o);return n>3&&o&&Object.defineProperty(e,t,o),o},d=class extends w{constructor(){super(...arguments),this.messages={},this._endShown=!1}static{this.styles=[...b,v`
    :host {
      display: block;
    }

    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: 0.5rem 0.75rem;
    }

    label {
      display: flex;
      flex-direction: column;
      gap: var(--np-space-1);
      font-size: var(--np-text-sm);
      font-weight: 500;
    }

    label .np-input {
      width: auto;
      font-weight: 400;
    }

    .tz {
      width: 12rem;
    }

    .error {
      margin: var(--np-space-1) 0 0;
    }

  `]}get _m(){return{...f,...this.messages}}_emit(e){this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}_update(e,t){let i={...this.value??{start:""},...e};t&&!i.tzid&&(i.tzid=$()),i.end||delete i.end,this._emit(i.start?i:void 0)}_removeEnd(){if(this._endShown=!1,!this.value?.end)return;let{end:e,...t}=this.value;this._emit(t)}render(){let e=this.field?N(this.field,this.activeKinds)==="time":!1,t=e?"time":"day",i=e?"datetime-local":"date",n=u=>u?A(u,t):"",o=this._m,a=this._endShown||!!this.value?.end,p=u=>V=>this._update({[u]:V.target.value},e),T=this.value?O(this.value,t):!1,h=this.value?.tzid,x=e&&h!==void 0&&!Z(h);return s`
      <div class="row">
        <label>
          ${o.start}
          <input
            class="np-input"
            part="input"
            type=${i}
            .value=${n(this.value?.start)}
            @change=${p("start")}
          />
        </label>
        ${a?s`
              <label>
                ${o.end}
                <input
                  class="np-input"
                  part="input"
                  type=${i}
                  min=${n(this.value?.start)}
                  aria-invalid=${T||this.error?"true":"false"}
                  .value=${n(this.value?.end)}
                  @change=${p("end")}
                />
              </label>
              <button type="button" class="np-button np-text np-small" part="button" @click=${this._removeEnd}>${o.removeEnd}</button>
            `:s`<button type="button" class="np-button np-text np-small" part="button" @click=${()=>{this._endShown=!0}}>${o.addEnd}</button>`}
        ${e?R(h,x,o.timeZone,u=>this._update({tzid:u},e)):""}
      </div>
      ${G({endTooEarly:T,unknownZone:x?h:void 0},this.error,o)}
    `}};m([l({type:Object})],d.prototype,"value",void 0);m([l({type:Object})],d.prototype,"field",void 0);m([l({type:Array})],d.prototype,"activeKinds",void 0);m([l({type:Object})],d.prototype,"messages",void 0);m([l({type:String})],d.prototype,"error",void 0);m([z()],d.prototype,"_endShown",void 0);d=m([y("np-date-input")],d);var g=function(r,e,t,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(r,e,t,i);else for(var p=r.length-1;p>=0;p--)(a=r[p])&&(o=(n<3?a(o):n>3?a(e,t,o):a(e,t))||o);return n>3&&o&&Object.defineProperty(e,t,o),o},c=class extends w{constructor(){super(...arguments),this.messages={}}static{this.styles=[...b,v`
    :host {
      display: block;
    }

    .date {
      padding: 0.25rem 0;
    }

    .tz,
    .viewer {
      font-size: var(--np-text-sm);
      color: var(--np-color-on-surface-variant);
    }

    .tz {
      margin-left: 0.375rem;
    }

  `]}render(){if(!j(this.value))return s``;let e={...f,...this.messages},t=P(this.value),n=(t.zone&&t.zoneGuessed?`${t.zone}, ${e.zoneGuessed}`:t.zone)??(t.inViewerZone?e.inYourTime:void 0);return s`<div class="date">
      ${t.text}${n?s`<span class="tz">${n}</span>`:_}
      ${t.viewerText?s`<div class="viewer">${e.yourTime(t.viewerText)}</div>`:_}
    </div>`}};g([l({type:Object})],c.prototype,"value",void 0);g([l({type:Object})],c.prototype,"field",void 0);g([l({type:Object})],c.prototype,"messages",void 0);c=g([y("np-date-view")],c);S.register({...E,inputTagName:"np-date-input",viewTagName:"np-date-view"});export{f as DEFAULT_DATE_MESSAGES,d as NpDateInput,c as NpDateView,E as datePlugin};
//# sourceMappingURL=web-RARZQ2D5.js.map
