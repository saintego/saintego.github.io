(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
function a(e,n){if(!(n.length>0&&n.every(t=>t.kind===void 0))||e?.kind!==void 0)return[...n,...e?[e]:[]];let o=e??{content:""};return[{...o,content:[o.content,...n.map(t=>t.content)].filter(Boolean).join(`
`),tags:[...o.tags??[],...n.flatMap(t=>t.tags??[])]}]}export{a};
//# sourceMappingURL=chunk-U62336CV.js.map
