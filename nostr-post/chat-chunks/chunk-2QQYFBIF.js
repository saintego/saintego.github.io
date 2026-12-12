(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
var c=e=>e.normalize("NFKD").replace(/\p{M}/gu,""),r=(e,t={})=>{let p=e.toLowerCase(),o=t.foldAccents?c(p):p;return(t.punctuation==="separate"?o.replace(/[^\p{L}\p{N}]+/gu,"-"):o.replace(/\s+/g,"-").replace(/[^\p{L}\p{N}-]/gu,"")).replace(/-{2,}/g,"-").replace(/^-+|-+$/g,"")},a=e=>r(e);export{r as a,a as b};
//# sourceMappingURL=chunk-2QQYFBIF.js.map
