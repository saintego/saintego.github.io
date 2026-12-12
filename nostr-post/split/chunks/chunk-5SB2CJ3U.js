import{a as y}from"./chunk-PSMCOWU3.js";import{a as h,e as g,f}from"./chunk-CW4CE3CE.js";import{b as o,f as p}from"./chunk-YBRLNX5A.js";var T=(n,e)=>`${e.transports[n]??n}${n==="marmot"?` (${e.experimental})`:""}`,E={high:"np-success",basic:"np-info",public:""},H=n=>{let{conversation:e,level:i,settings:r,pubkey:c,messages:t,on:a}=n,u=n.heading||g(e,c,t.you),s=(l,k,w=!1)=>o`<button
      type="button"
      class="np-menu-item ${w?"np-danger":""}"
      role="menuitem"
      @click=${k}
    >
      ${l}
    </button>`,{muted:m,pinned:d,archived:$}=r,b=e.disappearAfter??r.disappearAfter,v=[b?`\u23F1 ${t.duration(b)}`:"",e.about??(e.members.length>2?t.members(e.members.length):"")].filter(Boolean).join(" \xB7 ");return o`<div class="header" part="header">
    <slot name="back"></slot>
    ${y(u,f(e,c))}
    <div class="names">
      <div class="name" part="title">${u}</div>
      ${v?o`<div class="about">${v}</div>`:p}
    </div>
    <span class="np-badge ${E[i]}" part="badge" title=${t.levelHints[i]}
      >${i==="public"?p:o`<span aria-hidden="true">🔒 </span>`}<span class="level-text"
        >${t.levels[i]}</span
      ></span
    >
    <np-menu-button label=${t.chatMenu}>
      ${s(t.markUnread,()=>a.configure({unread:!0}))}
      ${s(m?t.unmute:t.mute,()=>a.configure({muted:!m}))}
      ${s(d?t.unpin:t.pin,()=>a.configure({pinned:!d}))}
      ${s($?t.unarchive:t.archive,()=>a.configure({archived:!$}))}
      ${n.canInvite?s(t.addPerson,a.invite):p}
      ${n.lower.length>0?s(t.switchDown,()=>a.switchTo(n.lower[0]??"")):p}
      ${n.items.map(l=>s(l.label,()=>a.show(l)))}
      ${s(t.leave,a.leave,!0)}
    </np-menu-button>
  </div>`},L=({choice:n},e,i)=>o`<div class="choice" part="content">
  <h3 class="np-title">${e.missingTitle}</h3>
  <p>${e.missingText(n.missing.map(h).join(", "))}</p>
  <button type="button" class="np-button np-filled" part="button primary" @click=${i.invite}>
    ${e.invite}
  </button>
  ${n.alternatives.map(({id:r})=>o`<button
          type="button"
          class="np-button np-outlined"
          part="button"
          @click=${()=>i.use(r)}
        >
          ${e.continueWith(T(r,e))}
        </button>
        <p class="np-hint">${e.lessWarning}</p>`)}
</div>`;export{T as a,H as b,L as c};
//# sourceMappingURL=chunk-5SB2CJ3U.js.map
