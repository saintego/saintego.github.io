(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{c as e}from"./chunk-AS4TUA32.js";var c=(t,a)=>a?e`<img
        class="np-avatar"
        part="avatar"
        src=${a}
        alt=""
        loading="lazy"
        referrerpolicy="no-referrer"
      />`:e`<span class="np-avatar" part="avatar" aria-hidden="true"
        >${[...t.replace(/^npub1/,"")][0]?.toUpperCase()??""}</span
      >`,l=t=>new Date(t*1e3).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),o=t=>new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime(),s=1440*60*1e3,p=(t,a)=>{let r=new Date(t*1e3),n=Math.round((o(new Date)-o(r))/s);return n===0?a.today:n===1?a.yesterday:r.toLocaleDateString([],{dateStyle:"medium"})};export{c as a,l as b,p as c};
//# sourceMappingURL=chunk-UE63PUEL.js.map
