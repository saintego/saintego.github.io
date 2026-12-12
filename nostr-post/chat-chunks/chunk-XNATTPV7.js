(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
function a(t,o,h,s="end"){let i=t.bottom+4,e=t.top-4-o.height,E=i+o.height<=h.height-8||t.top<h.height-t.bottom?i:e,c=s==="start"?t.left:t.right-o.width,n=Math.min(c,h.width-8-o.width);return{top:Math.max(8,E),left:Math.max(8,n)}}export{a};
//# sourceMappingURL=chunk-XNATTPV7.js.map
