(()=>{const r=globalThis.customElements;if(!r||r.npOnce)return;const d=r.define;r.define=function(n,c,o){if(!this.get(n))d.call(this,n,c,o)};r.npOnce=true})();
import{a as M,b as I,c as P}from"./chunk-DC2IP3V2.js";import{a as D,b as q,c as nt,d as re,e as rt,f as si,g as ge,h as ot,i as at,j as lt,k as dt,l as ut,m as oe,n as ct,o as V,p as pt,q as ve,r as ht,s as mt,u as ft}from"./chunk-DNXSLXH2.js";import{A as Ye,B as E,C as H,D as Je,E as Xe,F as Ze,G as Y,H as et,K as j,M as tt,N as it,O as st,b as U,c as G,d as Ce,e as Fe,h as Me,i as Ue,m as Ge,n as je,o as qe,p as We,q as Q,t as Ke,u as ze,w as fe,x as Be,y as Qe,z as He}from"./chunk-UWWUG3QT.js";import{b as ne}from"./chunk-2QQYFBIF.js";import"./chunk-NU3UGIVH.js";import{N as Re}from"./chunk-BFKZ7TKW.js";import{d as Oe}from"./chunk-PX6XSOV5.js";import"./chunk-KL2DULMH.js";import"./chunk-GH4R72NQ.js";import{g as se}from"./chunk-UFSYTJUK.js";import"./chunk-6MK4HZBB.js";import"./chunk-6MB4YYUX.js";import"./chunk-HX42NYLF.js";import{b as ie,e as Ve}from"./chunk-UGYCQWNO.js";import"./chunk-DXRK5S27.js";import"./chunk-C7CLT3FV.js";import"./chunk-277L2BOK.js";import"./chunk-FGJBIK3J.js";import"./chunk-T2NDYMVM.js";import"./chunk-SLAA3OMC.js";import{d as z,e as B}from"./chunk-D3WNQLMN.js";import{b as $,c as a,g as d,m as w,n as b,o as k,p,q as h}from"./chunk-AS4TUA32.js";import"./chunk-EZWMLDZ5.js";import"./chunk-WUJQ3G2Y.js";import"./chunk-H6IM7W6A.js";import"./chunk-5TDOFC73.js";import"./chunk-I5QENR7G.js";import"./chunk-SJXM6AWM.js";import"./chunk-GKO6YHAL.js";import{$ as Ne,V as he,W as Ie,Z,_ as Pe,aa as Le,ka as ee,la as te,q as Te,qa as Ae,va as me}from"./chunk-ZHUS66SM.js";import{a as F,c as De}from"./chunk-PIYJS5AJ.js";import"./chunk-YU6FPAGW.js";import"./chunk-D4SA55RI.js";import"./chunk-AWPY6VAO.js";var ni=(i,e)=>/(^|\.)google\.[a-z.]+$/.test(i)&&(i.startsWith("maps.")||e.startsWith("/maps")),gt=i=>{try{return decodeURIComponent(i.replace(/\+/g," ")).trim()}catch{return i.trim()}},ri=i=>{let e=i.match(/!1s0x[0-9a-f]+:0x([0-9a-f]+)/i)?.[1];return e?BigInt(`0x${e}`).toString():void 0},oi=i=>{let e=i.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/),t=i.match(/\/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/),s=e??t;return s?{lat:Number(s[1]),lon:Number(s[2])}:{}},ai=(i,e)=>{let[t,s]=i.split(/\r?\n/).map(n=>n.replace(e,"").trim()).filter(n=>n&&!/^https?:\/\//i.test(n));return{...t?{name:t}:{},...s?{address:s}:{}}};function X(i){let e=i.match(/https?:\/\/\S+/)?.[0]??i.trim(),t;try{t=new URL(e)}catch{return}let s=t.hostname.toLowerCase();if(s==="maps.app.goo.gl"||s==="goo.gl"&&t.pathname.startsWith("/maps"))return{short:!0,...ai(i,e)};if(!ni(s,t.pathname))return;let n=gt(t.pathname),r=t.pathname.match(/\/maps\/(?:place|search)\/([^/@]+)/)?.[1],o=t.searchParams.get("cid")??ri(n);return{name:r?gt(r):t.searchParams.get("q")??void 0,...oi(n),cid:o&&/^\d+$/.test(o)?o:void 0}}var vt=i=>`gcid:${i}`,_t=i=>`https://maps.google.com/?cid=${i}`;var li="https://overpass-api.de/api/interpreter",di=200,_e=(i,e)=>{let t=V(i),s=V(e);return t.length>=3&&s.length>=3&&(t.includes(s)||s.includes(t))},ui=(i={})=>["name","name:en","alt_name","official_name","short_name","old_name","brand"].flatMap(e=>(i[e]??"").split(";")).map(e=>e.trim()).filter(Boolean),yt=(i,e,t)=>{let s=i.center??(i.lat!==void 0&&i.lon!==void 0?i:void 0);return s?.lat!==void 0&&s.lon!==void 0?(s.lat-e)**2+(s.lon-t)**2:Number.POSITIVE_INFINITY};async function ci(i,e,{metres:t=di,fetchFn:s=fetch}={}){let n=`[out:json][timeout:10];nwr(around:${t},${i},${e})[name];out center tags 100;`;try{let r=await s(li,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:`data=${encodeURIComponent(n)}`});if(!r.ok)return[];let{elements:o=[]}=await r.json();return o.sort((l,c)=>yt(l,i,e)-yt(c,i,e))}catch{return[]}}async function ae(i,e,{fetchFn:t}={}){let s=i.split(",")[0]?.trim()??"";if(!s)return;let r=(await ci(e.lat,e.lon,{fetchFn:t})).find(o=>ui(o.tags).some(l=>_e(l,s)));if(r)return await le(r.type,r.id).catch(()=>null)??void 0}var pi={place:`The venue's name and city, e.g. "JAM, Bangkok" (looked up on OpenStreetMap)`,city:'A city and country, e.g. "Bangkok, Thailand"',country:"A country"},hi="Its street address, as the post gives it; null when it does not",kt=i=>{let e=D(i.metadata?.levels),t=e.includes("place")?"place":e[0]??"place",s={type:"string",description:pi[t]};return i.metadata?.multiple===!0?{type:"array",items:s}:t!=="place"?s:{type:"object",properties:{name:s,address:{type:["string","null"],description:hi}},required:["name"]}},$t=new Set(["country","state","region","province","county","municipality","city","town","village","city_district","district","borough","suburb","quarter","neighbourhood","postcode"]),mi=(i,e)=>{let t=V(e.split(",")[0]??""),s=i.split(",").map(c=>c.replace(/\([^)]*\)/g," ").replace(/\s+/g," ").trim()).filter(c=>c&&V(c)!==t),n=s[0],r=s.length>1?s.at(-1):void 0,o=n?.replace(/^\d[\w/-]*\s+/,""),l=[s.join(", ")];return n&&r&&l.push(`${n}, ${r}`),o&&r&&o!==n&&l.push(`${o}, ${r}`),[...new Set(l.filter(Boolean))]},fi=async(i,e,t)=>{for(let s of mi(e,i)){let r=(await S(s,["place"]).catch(()=>[])).find(u=>!$t.has(u.addresstype??"")&&q(u)==="place");if(!r)continue;let o=T(r,t.precision),l=[o.address?.street,o.address?.houseNumber].filter(Boolean).join(" "),c=[i.split(",")[0]?.trim(),l,o.address?.city].filter(Boolean);return{...o,name:c.join(", "),osmId:void 0,osmType:void 0,wikidata:void 0}}},gi=.005,vi=i=>{let e=(i.split(",")[0]??"").trim().split(/\s+/).filter(Boolean),t=[e.join(" ")];return e.length>2&&t.push(e.slice(0,-1).join(" ")),t.filter(Boolean)},_i=async(i,e,t)=>{let s=await ae(i,e);if(s)return T(s,t.precision);for(let n of vi(i)){let o=(await S(n,["place"],e,gi).catch(()=>[])).find(l=>!$t.has(l.addresstype??"")&&_e(l.name||l.display_name.split(",")[0]||"",n));if(o)return T(o,t.precision)}},yi=i=>{if(typeof i=="string")return{name:i.trim(),address:""};let e=i&&typeof i=="object"?i:{},t=s=>typeof s=="string"?s.trim():"";return{name:t(e.name),address:t(e.address)}},wt=.05,wi=(i,e)=>Math.abs(Number(i.lat)-e.lat)<=wt&&Math.abs(Number(i.lon)-e.lon)<=wt,bi=(i,e)=>{let t=V(i.display_name);return e.split(",").slice(1).map(s=>V(s.replace(/\d+/g," "))).some(s=>s.length>2&&t.includes(s))},ki=async(i,e,t)=>{let s=await fi(i,e,t),n=s?await _i(i,s,t):void 0;if(n)return n;let o=(await S(i,D(t.levels)).catch(()=>[])).find(l=>s?wi(l,s):bi(l,e));return o?T(o,t.precision):s},bt=async(i,e)=>{let{name:t,address:s}=yi(i);if(!t)return;let n=e.metadata??{};if(s)return ki(t,s,n);let o=(await S(t,D(n.levels)).catch(()=>[]))[0];return o?T(o,n.precision):void 0},Et=async(i,e)=>{if(!Array.isArray(i))return{value:await bt(i,e)};let t=[];for(let s of i){let n=await bt(s,e);n&&t.push(n)}return{value:t.length?t:void 0}};var ye=i=>i?.metadata?.linkOnly===!0,we=i=>i.wikiEntity?`30818:${i.wikiEntity.pubkey}:${i.wikiEntity.dTag}`:"",$i=(i,e)=>`osm:${i}:${e}`,Ei=i=>`gplace:${i}`,de=(i,e)=>`https://www.openstreetmap.org/${i}/${e}`,xt=i=>`https://www.google.com/maps/place/?q=place_id:${i}`;var S=async(i,e=["place"],t,s=.003)=>{let n=new URL("https://nominatim.openstreetmap.org/search");n.searchParams.set("q",i),n.searchParams.set("format","json"),n.searchParams.set("addressdetails","1"),n.searchParams.set("extratags","1"),n.searchParams.set("limit","8");let r=nt(e);if(r&&n.searchParams.set("featureType",r),t){let c=s;n.searchParams.set("viewbox",`${t.lon-c},${t.lat+c},${t.lon+c},${t.lat-c}`),n.searchParams.set("bounded","1")}let o=await fetch(n.toString(),{headers:{"User-Agent":"nostr-post/0.1"}});if(!o.ok)throw new Error(`Nominatim search failed: ${o.status}`);return(await o.json()).filter(c=>e.includes(q(c)))},le=async(i,e)=>{let t=i.charAt(0).toUpperCase(),s=new URL("https://nominatim.openstreetmap.org/lookup");s.searchParams.set("osm_ids",`${t}${e}`),s.searchParams.set("format","json"),s.searchParams.set("addressdetails","1"),s.searchParams.set("extratags","1");let n=await fetch(s.toString(),{headers:{"User-Agent":"nostr-post/0.1"}});if(!n.ok)throw new Error(`Nominatim lookup failed: ${n.status}`);return(await n.json())[0]??null},T=(i,e=6)=>{let t=Number.parseFloat(i.lat),s=Number.parseFloat(i.lon),n=q(i),r=Math.max(re(n,e),2);return{geohash:z(t,s,r),lat:t,lon:s,name:i.display_name,osmId:String(i.osm_id),osmType:i.osm_type,address:i.address?be(i.address):void 0,level:n,countryCode:i.address?.country_code?.toUpperCase(),wikidata:i.extratags?.wikidata}},Tt=async(i,e)=>{let t=new URL("https://nominatim.openstreetmap.org/reverse");t.searchParams.set("lat",String(i)),t.searchParams.set("lon",String(e)),t.searchParams.set("format","json"),t.searchParams.set("addressdetails","1"),t.searchParams.set("zoom","18");let s=await fetch(t.toString(),{headers:{"User-Agent":"nostr-post/0.1"}});return s.ok?await s.json():null},be=i=>({street:i.road??i.pedestrian,houseNumber:i.house_number,district:i.suburb??i.quarter??i.neighbourhood??i.city_district,city:i.city??i.town??i.village??i.municipality??i.hamlet,postcode:i.postcode,country:i.country}),Si="0123456789bcdefghjkmnpqrstuvwxyz",St=i=>{if(typeof i!="string"||i.length===0)return!1;for(let e of i)if(!Si.includes(e))return!1;return!0},xi=(i,e)=>{if(!i.geohash)return"country";let t=e?.metadata??{},s=D(t.levels);if(!s.includes("city"))return"place";if(!s.includes("place"))return"city";let n=re("place",t.precision??6),r=re("city",n);return i.geohash.length<=r&&i.geohash.length<n?"city":"place"},W={id:"venue",type:"geo",validate:(i,e)=>(i==null||Array.isArray(i)&&i.length===0)&&!e.required?{success:!0,data:void 0}:Array.isArray(i)?i.map(r=>W.validate?.(r,e)).find(r=>r&&!r.success)??{success:!0,data:void 0}:ye(e)&&i?.wikiEntity?{success:!0,data:void 0}:!i||typeof i!="object"?{success:!1,error:{field:e.id,message:"Venue must be a valid venue object with at least a geohash",code:"INVALID_VENUE"}}:St(i.geohash)?{success:!0,data:void 0}:{success:!1,error:{field:e.id,message:"Venue must have a valid geohash location",code:"INVALID_VENUE_GEOHASH"}},jsonSchema:kt,parseJson:Et,formatValue:i=>{if(Array.isArray(i))return i.map(t=>W.formatValue?.(t)).join(", ");if(!i||typeof i!="object")return"Unknown venue";let e=i;return e.name?`\u{1F4CD} ${e.name}`:e.wikiEntity?`\u{1F4CD} ${e.wikiEntity.dTag}`:typeof e.lat!="number"?"Unknown venue":`\u{1F4CD} ${e.lat.toFixed(5)}, ${e.lon.toFixed(5)}`},serializeValue:(i,e)=>{if(!i||typeof i!="object")return"";let t=i;return ye(e)?we(t):t.level==="country"?"":t.geohash},deserializeValue:i=>{if(!St(i))return i;let{lat:e,lon:t}=B(i);return{geohash:i,lat:e,lon:t}},extraTags:(i,e)=>{if(!i||typeof i!="object"||ye(e))return[];let t=i,s=[];return t.osmType&&t.osmId&&s.push(["i",$i(t.osmType,t.osmId)]),t.googlePlaceId&&s.push(["i",Ei(t.googlePlaceId)]),t.googleCid&&s.push(["i",vt(t.googleCid)]),t.countryCode&&s.push(["i",`iso3166:${t.countryCode}`]),t.wikidata&&s.push(["i",`wikidata:${t.wikidata}`]),t.level!=="country"&&s.push(...rt(t.geohash).slice(1)),t.name&&s.push(["location",t.name]),s},beforePublish:async(i,e)=>{if(!e.metadata?.wikiEntity||!i||typeof i!="object")return[];if(i.level&&i.level!=="place")return[];let{syncVenueEntity:t}=await import("./wikiSync-WC4TYR2K.js");return t(i,e)},resolveFromTags:(i,e)=>{let t="";for(let u of i)u[0]==="g"&&u[1]&&u[1].length>t.length&&(t=u[1]);let s=i.some(u=>u[0]==="i"&&/^(osm|iso3166):/.test(u[1]??""));if(!t&&!s)return null;let{lat:n,lon:r}=t?B(t):{lat:0,lon:0},o={geohash:t,lat:n,lon:r};for(let u of i)if(!(u[0]!=="i"||!u[1]))if(u[1].startsWith("osm:")){let C=u[1].split(":");C.length>=3&&(o.osmType=C[1],o.osmId=C.slice(2).join(":"))}else u[1].startsWith("gplace:")?o.googlePlaceId=u[1].slice(7):u[1].startsWith("gcid:")?o.googleCid=u[1].slice(5):u[1].startsWith("iso3166:")?o.countryCode=u[1].slice(8):u[1].startsWith("wikidata:")&&(o.wikidata=u[1].slice(9));let l=[...i].reverse().find(u=>u[0]==="location"&&u[1]);l&&(o.name=l[1]);let c=mt(i,e);return c&&(o.wikiEntity=c),o.level=xi(o,e),o}};var Ti="https://places.googleapis.com/v1/places:searchText",Ii="places.id,places.displayName,places.formattedAddress,places.location",Pi=2e3,Ni=6371e3;async function It(i,e,{near:t,fetchFn:s=fetch}={}){let n={textQuery:i,pageSize:5,...t?{locationBias:{circle:{center:{latitude:t.lat,longitude:t.lon},radius:Pi}}}:{}};try{let r=await s(Ti,{method:"POST",headers:{"Content-Type":"application/json","X-Goog-Api-Key":e,"X-Goog-FieldMask":Ii},body:JSON.stringify(n)}),o=await r.json();return r.ok?{success:!0,data:(o.places??[]).flatMap(c=>c.id?[{id:c.id,name:c.displayName?.text,address:c.formattedAddress,lat:c.location?.latitude,lon:c.location?.longitude}]:[])}:{success:!1,error:new Error(o.error?.message??`HTTP ${r.status}`)}}catch(r){return{success:!1,error:r instanceof Error?r:new Error(String(r))}}}var Li=(i,e,t,s)=>{let n=Math.PI/180,r=Math.sin((t-i)*n/2)**2+Math.cos(i*n)*Math.cos(t*n)*Math.sin((s-e)*n/2)**2;return 2*Ni*Math.asin(Math.min(1,Math.sqrt(r)))},Ai=(i,e,t,s=300)=>{let n;for(let r of i){if(r.lat===void 0||r.lon===void 0)continue;let o=Li(e,t,r.lat,r.lon);o<=s&&(!n||o<n.distance)&&(n={place:r,distance:o})}return n?.place};async function Pt(i,{getKey:e=ge,near:t,fetchFn:s}={}){let n=i.name?.trim();if(!n)return{status:"needs-name"};let r=await e();if(!r)return{status:"no-key"};let o=[n,i.address].filter(Boolean).join(", "),l=await It(o,r,{near:t,fetchFn:s});return l.success?l.data.length?{status:"found",places:l.data}:{status:"not-found"}:{status:"not-found",error:l.error}}var Nt=(i,e)=>({name:i.name,lat:e.lat,lon:e.lon,placeId:e.id});async function Lt(i,{getKey:e=ge,fetchFn:t}={}){let s=i.name?.split(",")[0]?.trim();if(!s||i.lat===void 0||i.lon===void 0)return;let n=await e();if(!n)return;let r=[i.address?.street,i.address?.houseNumber].filter(Boolean).join(" "),o=[s,r,i.address?.city].filter(Boolean).join(", "),l={lat:i.lat,lon:i.lon},c=await It(o,n,{near:l,fetchFn:t});return c.success?Ai(c.data,i.lat,i.lon)?.id:void 0}var Di=.045,At=(i,e,t)=>(Number(i.lat)-e)**2+(Number(i.lon)-t)**2;async function Dt(i,e){let{name:t,lat:s,lon:n}=i;if(!t||s===void 0||n===void 0)return{results:[],spot:!1};let r=await ae(t,{lat:s,lon:n});if(r)return{results:[r],spot:!0};let o=await S(t,e,{lat:s,lon:n});return o.length>0?{results:o,spot:!0}:{results:[...await S(t,e,{lat:s,lon:n},Di)].sort((c,u)=>At(c,s,n)-At(u,s,n)),spot:!1}}var Vt=i=>i?.lat!==void 0&&i.lon!==void 0?z(i.lat,i.lon,9):null;async function Ot(i,e,t=6){let{lat:s,lon:n}=B(e),r=await Tt(s,n).catch(()=>null),o=r?.address?be(r.address):void 0,l=[o?.street,o?.houseNumber].filter(Boolean).join(" ");return{geohash:z(s,n,t),lat:s,lon:n,name:[i.name,l,o?.city].filter(Boolean).join(", ")||void 0,address:o,level:"place",countryCode:r?.address?.country_code?.toUpperCase(),googleCid:i.cid,...i.placeId?{googlePlaceId:i.placeId}:{}}}var ue=i=>!!i&&typeof i=="object"&&!Array.isArray(i)&&!!i.wikiEntity&&!i.geohash;function Vi(i,e){let t=W.resolveFromTags?.(i.tags,e);if(!t)return;let s=i.tags.find(r=>r[0]==="title")?.[1],n=i.tags.find(r=>r[0]==="d")?.[1]??"";return{...t,name:s??t.name,wikiEntity:{pubkey:i.pubkey,dTag:n}}}async function ce(i,e,t=H){let s=i.wikiEntity;if(!s)return i;let n=await j(s.dTag,t).catch(()=>[]),r=n.find(l=>l.pubkey===s.pubkey)??Q(n),o=r?Vi(r,e):void 0;return o?{...i,...o,wikiEntity:s}:i}var Rt=(i,e)=>{let t=s=>{let n=new FormData(s).get("name");typeof n=="string"&&n.trim()&&e(n.trim())};return a`<form
    class="search-row short-name"
    @submit=${s=>{s.preventDefault(),t(s.target)}}
  >
    <input
      class="search-input np-input"
      part="input"
      name="name"
      placeholder=${i.googleShortNamePlaceholder}
      aria-label=${i.googleShortNamePlaceholder}
    />
    <button class="np-button" part="button" type="submit">${i.googleShortFind}</button>
  </form>`},Ct=(i,e,t)=>i.length?a`<div class="results" role="listbox" aria-label=${e.googleShortPick}>
        ${i.map(s=>a`<div
            class="result-item"
            role="option"
            tabindex="0"
            @click=${()=>t(s)}
            @keydown=${n=>{n.key==="Enter"&&t(s)}}
          >
            ${s.name??s.id}
            ${s.address?a`<div class="result-type">${s.address}</div>`:d}
          </div>`)}
      </div>`:d;var Ft=(i,e,t,s)=>a`<div class="results">
    ${i.map(n=>a`
        <div class="result-item" @click=${()=>s(n)}>
          ${n.display_name}
          <div class="result-type">
            ${e.length>1?`${t.levelLabel[q(n)]} \xB7 `:""}${n.class}/${n.type} ·
            ${n.osm_type}:${n.osm_id}
          </div>
        </div>
      `)}
  </div>`,Mt=(i,e,t)=>a`
  <div class="venue-card">
    ${i.name?a`<div class="venue-name">📍 ${i.name}</div>`:d}
    <div class="venue-meta">
      ${i.osmType&&i.osmId?a`<a href="${de(i.osmType,i.osmId)}" target="_blank" rel="noopener">
              OSM ${i.osmType}:${i.osmId} ↗
            </a>`:d}
    </div>
    <button class="np-button np-text np-small np-danger" part="button" @click=${t}>
      ${e.clearVenue}
    </button>
  </div>
`;var J=$`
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

`;var Ut={syncLabel:"Also create/update the venue's wiki page",checking:"Checking the wiki page\u2026",willCreate:"No wiki page yet: it will be created from OpenStreetMap.",upToDate:i=>`Wiki page "${i}" is up to date and will be linked.`,willUpdate:i=>`OpenStreetMap changed: wiki page "${i}" will be updated.`,checkFailed:"Couldn't check the wiki page; it will be checked again when publishing.",osmAttribution:"\xA9 OpenStreetMap contributors",slugLabel:"Wiki page slug (permanent):",slugChecking:"checking\u2026",slugFree:"\u2713 free",slugTaken:"\u2717 used by another venue: change it, e.g. add a detail",slugUnknown:"? couldn't verify (a relay didn't answer)",googleLinkLabel:"Google Maps link (optional):",googleLinkPlaceholder:"https://www.google.com/maps/place/\u2026",googleLinkInvalid:"Not a Google Maps link to a place: open the place on Google Maps and copy the address bar's link.",googleShortLink:"Short links can only be opened by Google: open it, then paste the full link from the address bar (or add a Google key in the app to look them up).",googleShortLooking:"Looking it up on Google\u2026"},Gt={viewOnOsm:"View on OSM \u2197",googleMaps:"Google Maps \u2197",wikiPage:"Venue wiki page",wikiPageLooking:"Looking for its page\u2026",wikiPageNone:"No wiki page for this place yet",googleCard:"On Google Maps"},ke={searchPlaceholder:i=>i.length===1&&i[0]==="place"?"Search for a venue (OSM)\u2026":`Search for a ${i.map(e=>ke.levelLabel[e]).join(", ")} (OSM)\u2026`,search:"\u{1F50D} Search",searching:"Searching\u2026",levelLabel:{country:"country",city:"city",place:"place"},googleShortLink:"Short links can only be opened by Google: open it, then paste the full link from the address bar (or add a Google key in the app to look them up).",googleShortName:"This link has no name with it: type the place's name to find it on Google.",googleShortNamePlaceholder:"Name of the place",googleShortFind:"Find",googleShortSearching:"Looking it up on Google\u2026",googleShortPick:"Which place is it?",googleShortNotFound:i=>`"${i}" wasn't found on Google: search for it by name, or click its spot on the map.`,googleNotOnOsm:i=>`${i?`"${i}" wasn't`:"This place wasn't"} found on OpenStreetMap around the link's spot: search for it by name (the Google link is kept), or click its spot on the map.`,googleNearby:i=>`Not found at the link's spot, but ${i?`"${i}"`:"places with its name"} nearby on OpenStreetMap: pick it if it's the same place, search by name, or click its spot on the map.`,googleLinkKept:"The Google Maps link goes with the place you pick (clear the search to drop it).",clearVenue:"Clear venue info"},jt={intro:"Find the place on OpenStreetMap: its wiki page is created from it, or linked if it exists.",searchPlaceholder:"Search for a place (OSM)\u2026",search:"\u{1F50D} Search",searching:"Searching\u2026",noResults:"No places found",create:"Create / link the wiki page",creating:"Publishing\u2026",nothingLinked:'Nothing was linked: keep "Also create/update the wiki page" ticked'};var y=function(i,e,t,s){var n=arguments.length,r=n<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,s);else for(var l=i.length-1;l>=0;l--)(o=i[l])&&(r=(n<3?o(r):n>3?o(e,t,r):o(e,t))||r);return n>3&&r&&Object.defineProperty(e,t,r),r},_=class extends b{constructor(){super(...arguments),this.value=null,this.field=null,this.searchOnly=!1,this.searchQuery="",this.searchResults=[],this.isSearching=!1,this.showResults=!1,this.isResolving=!1,this.resolutionError=null,this._googlePlaces=[],this.searchTimeout=null,this.resolvedOsmId=null}static{this.styles=[...w,J]}get m(){return{...ke,...this.messages}}get levels(){return D(this.config.levels)}get config(){return this.field?.metadata??{}}get precision(){return this.config.precision??6}async resolveVenueFromOsm(e,t){this.isResolving=!0,this.resolutionError=null;try{let s=await le(e,t);if(!s)throw new Error(`OSM ${e}:${t} not found`);return T(s,this.precision)}catch(s){let n=s instanceof Error?s.message:"Unknown error";return this.resolutionError=`Failed to resolve OSM data: ${n}`,console.error("OSM resolution failed:",s),null}finally{this.isResolving=!1}}async updated(e){if(super.updated(e),e.has("value")&&ue(this.value)&&this.field){let t=this.value,s=await ce(t,this.field);this.value===t&&s.geohash&&this.emitValue(s);return}if(e.has("value")&&this.value&&!this.config.multiple){let{osmType:t,osmId:s,geohash:n}=this.value,r=s?`${t}:${s}`:null;if(t&&s&&!n&&r!==this.resolvedOsmId){this.resolvedOsmId=r;let o=await this.resolveVenueFromOsm(t,s);if(o){let l={...this.value,...o};this.value=l,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:l},bubbles:!0,composed:!0})),this.requestUpdate()}}}}onSearchInput(e){if(this.searchQuery=e.target.value,this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchQuery.trim()||(this._googleLink=void 0,this._googleNote=void 0,this._shortLink=void 0,this._googlePlaces=[]),this.searchQuery.length<3){this.searchResults=[],this.showResults=!1;return}this.searchTimeout=setTimeout(()=>this.doSearch(),400)}async doSearch(){if(this.searchQuery.length<3)return;let e=X(this.searchQuery);if(e)return this._searchGoogleLink(e);this._googleLink&&(this._googleNote=this.m.googleLinkKept),this.isSearching=!0,this.showResults=!0;try{this.searchResults=await S(this.searchQuery,this.levels)}catch(t){console.error("Nominatim search failed:",t),this.searchResults=[]}finally{this.isSearching=!1}}async _searchGoogleLink(e){if(e.short)return this._lookUpShortLink(e);this._googleLink=e,this.showResults=!0,this.isSearching=!0;let{results:t,spot:s}=await Dt(e,this.levels).catch(()=>({results:[],spot:!1}));this.searchResults=t,this.isSearching=!1,t.length===0?this._googleNote=this.m.googleNotOnOsm(e.name):this._googleNote=s?void 0:this.m.googleNearby(e.name)}async _lookUpShortLink(e){this._googleLink=void 0,this._shortLink=e,this._googlePlaces=[],this.searchResults=[],this._googleNote=e.name?this.m.googleShortSearching:this.m.googleShortName;let t=await Pt(e);if(this._shortLink===e&&t.status!=="needs-name"){if(t.status==="found"&&t.places.length>1){this._googlePlaces=t.places,this._googleNote=this.m.googleShortPick;return}if(this._shortLink=void 0,t.status==="found"&&t.places[0])return this._pickGooglePlace(e,t.places[0]);this._googleNote=t.status==="no-key"?this.m.googleShortLink:this.m.googleShortNotFound(e.name??"")}}_pickGooglePlace(e,t){this._shortLink=void 0,this._googlePlaces=[],this._searchGoogleLink(Nt(e,t))}_onPaste(e){let t=e.clipboardData?.getData("text")??"",s=t.includes(`
`)?X(t):void 0;s?.short&&(e.preventDefault(),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchQuery=t.replace(/\s*\n\s*/g," \xB7 ").trim(),this._searchGoogleLink(s))}onSearchKeydown(e){e.key==="Enter"&&(e.preventDefault(),this.searchTimeout&&clearTimeout(this.searchTimeout),this.doSearch()),e.key==="Escape"&&(this.showResults=!1)}selectResult(e){this.resolvedOsmId=null;let t=T(e,this.precision),s=this.value&&!this.value.osmId?this.value.googleCid:void 0,n=this._googleLink?.placeId;this.emitValue({...t,googleCid:this._googleLink?.cid??s,...n?{googlePlaceId:n}:{}}),this._googleLink=void 0,this._googleNote=void 0,this.searchQuery="",this.showResults=!1,this.searchResults=[]}onGeoValueChanged(e){e.stopPropagation();let t=e.detail.value;if(!t){this.resolvedOsmId=null,this.value=null,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:null},bubbles:!0,composed:!0}));return}if(this.value&&this.value.geohash===t)return;this.resolvedOsmId=null;let s=this._googleLink;if(s){this._googleLink=void 0,this._googleNote=void 0,Ot(s,t,this.precision).then(n=>this.emitValue(n));return}this.emitValue({geohash:t,lat:0,lon:0})}async ensureComplete(){if(!this.value)return!0;if(this.resolutionError)throw new Error(this.resolutionError);if(this.isResolving)throw new Error("Venue resolution in progress, please wait");let{osmType:e,osmId:t,geohash:s}=this.value;if(e&&t&&!s){let n=await this.resolveVenueFromOsm(e,t);if(!n)throw new Error(this.resolutionError||`Cannot resolve OSM ${e}:${t}`);return this.value={...this.value,...n},!0}return!0}emitValue(e){this.value=e,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}clearVenue(){this.resolvedOsmId=null,this.value&&this.emitValue({geohash:this.value.geohash,lat:this.value.lat,lon:this.value.lon})}render(){if(this.config.multiple)return a`<np-venue-list .value=${this.value??[]} .field=${this.field}></np-venue-list>`;if(this.searchOnly){let t=this._googleLink&&this._googleNote?this._renderMap():d;return a`<div class="container">${this.renderVenueSearch()} ${t}</div>`}let e=this.value?.name||this.value?.osmId;return a`
      <div class="container">
        ${this.renderVenueSearch()}
        
        ${this.isResolving?a`<div class="np-message np-info">🔄 Resolving OSM venue data…</div>`:d}
        
        ${this.resolutionError?a`<div class="np-message np-error" part="error">❌ ${this.resolutionError}</div>`:d}
        
        ${e?this.renderVenueCard():d}

        ${this._renderMap()}
      </div>
    `}_renderMap(){return a`<np-geo-input
      .value=${this.value?.geohash??null}
      .focusPoint=${Vt(this._googleLink)}
      .field=${this.field}
      .hideSearch=${!0}
      @np-value-changed=${this.onGeoValueChanged}
    ></np-geo-input>`}renderVenueSearch(){return a`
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

      ${this.isSearching?a`<div class="loading">${this.m.searching}</div>`:d}
      ${this._googleNote?a`<div class="loading">${this._googleNote}</div>`:d}
      ${this._renderShortLink()}
      ${this.showResults&&this.searchResults.length>0?Ft(this.searchResults,this.levels,this.m,e=>this.selectResult(e)):d}
    `}_renderShortLink(){let e=this._shortLink;return e?e.name?Ct(this._googlePlaces,this.m,t=>this._pickGooglePlace(e,t)):Rt(this.m,t=>{this._lookUpShortLink({...e,name:t})}):d}renderVenueCard(){return this.value?Mt(this.value,this.m,()=>this.clearVenue()):d}};y([p({type:Object})],_.prototype,"value",void 0);y([p({type:Object})],_.prototype,"field",void 0);y([p({attribute:!1})],_.prototype,"searchOnly",void 0);y([p({attribute:!1})],_.prototype,"messages",void 0);y([h()],_.prototype,"searchQuery",void 0);y([h()],_.prototype,"searchResults",void 0);y([h()],_.prototype,"isSearching",void 0);y([h()],_.prototype,"showResults",void 0);y([h()],_.prototype,"isResolving",void 0);y([h()],_.prototype,"resolutionError",void 0);y([h()],_.prototype,"_googleLink",void 0);y([h()],_.prototype,"_googleNote",void 0);y([h()],_.prototype,"_shortLink",void 0);y([h()],_.prototype,"_googlePlaces",void 0);_=y([k("np-venue-input")],_);var Oi=(i,e)=>(Array.isArray(e)?e:[e]).map(s=>i.type==="enum"&&typeof s=="string"?Z(i,s):Ue(s)).join(", "),$e=(i,e)=>{let t=F.get(i.uiPlugin);if(t?.renderView)return t.renderView(e,i);if(t?.viewTagName){let s=I(t.viewTagName);return P`<${s} .value=${e} .field=${i}></${s}>`}return t?.formatValue?.(e)||Oi(i,e)};var Ee={loading:"Loading\u2026",error:i=>`Error: ${i}`,notFound:"No entity found.",contributors:i=>`${i} contributor(s)`,allVersions:i=>`All versions (${i})`,allData:"All data",otherFields:"Fields not in this manifest",tags:"Tags",source:"Source",links:"Links",externalLink:i=>`${i} \u2197`,sourceAttribution:i=>i==="OpenStreetMap"?"\xA9 OpenStreetMap contributors":`Data from ${i}`,shownWithManifest:(i,e)=>`Shown with "${i}" by ${e}`};var Ri=i=>(e,t)=>!t.role||e.kind===E&&et(e.content,t.role).includes(i),qt=({sections:i,page:e,versions:t,relays:s})=>{let n=e?.tags.find(r=>r[0]==="d")?.[1];return!i?.length||!e||!n?d:a`<nostr-post-sections
    .sections=${i}
    .target=${Re(t.length>0?t:[e])}
    .self=${[e]}
    .linkValue=${Ce(e)}
    .itemFilter=${Ri(n)}
    .relays=${s}
  ></nostr-post-sections>`};var Wt=$`
  :host {
    display: block;
    font-family: var(--np-font-family);
    font-size: var(--np-text-md);
    line-height: 1.5;
  }

  * { box-sizing: border-box; }

  .wiki-view {
    border: 1px solid var(--np-color-outline-variant);
    border-radius: var(--np-radius-md);
    background: var(--np-color-surface);
  }

  /* ── Header ── */
  .wiki-header {
    /* Round like the card, which can't clip: the menu opens over its edge */
    border-radius: var(--np-radius-md) var(--np-radius-md) 0 0;
    padding: 0.875rem 1.25rem;
    border-bottom: 1px solid var(--np-color-outline-variant);
    background: var(--np-color-surface-container-low);
    display: flex;
    align-items: baseline;
    gap: 0.625rem;
    flex-wrap: wrap;
  }
  .wiki-header h2 {
    font-size: var(--np-text-xl);
    font-weight: 500;
    margin: 0;
    color: var(--np-color-on-surface);
    flex: 1;
    flex: 1 1 10rem;
  }

  /* ── Infobox table ── */
  dl.wiki-infobox {
    display: grid;
    /* minmax(0, …): a wide value (a player, a map) can't widen the page */
    grid-template-columns: minmax(80px, auto) minmax(0, 1fr);
    margin: 0;
    padding: 0;
    border-bottom: 1px solid var(--np-color-outline-variant);
  }
  .wiki-field { display: contents; }

  .wiki-field dt,
  .wiki-field dd {
    padding: 0.45rem 1rem;
    border-bottom: 1px solid var(--np-color-outline-variant);
    margin: 0;
  }
  .wiki-field:last-child dt,
  .wiki-field:last-child dd { border-bottom: none; }

  .wiki-field dt[title] { cursor: help; text-decoration: underline dotted; }

  .wiki-field dt {
    font-size: var(--np-text-xs);
    font-weight: 600;
    color: var(--np-color-on-surface-variant);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    background: var(--np-color-surface-container-low);
    display: flex;
    align-items: center;
  }
  .wiki-field dd {
    color: var(--np-color-on-surface);
    font-size: var(--np-text-md);
    display: flex;
    align-items: center;
    min-width: 0;
  }
  /* A plugin's view (players, a map, a list) takes the row's width */
  .wiki-field dd > * { flex: 1; min-width: 0; }

  /* ── Prose ── */
  .wiki-prose {
    padding: 0.875rem 1.25rem;
    color: var(--np-color-on-surface);
    line-height: 1.7;
    font-size: var(--np-text-md);
    white-space: pre-wrap;
    word-break: break-word;
  }
  /* A plugin's view (e.g. formatted Markdown) lays out its own text */
  .wiki-prose > * { white-space: normal; }

  /* ── Sections (reviews, photos…): the same side padding as the text ── */
  nostr-post-sections { padding: 0 1.25rem 0.75rem; }

  /* ── Contributors ── */
  details.wiki-contributors { border-top: 1px solid var(--np-color-outline-variant); }
  details.wiki-contributors summary {
    padding: 0.5rem 1.25rem;
    cursor: pointer;
    font-size: var(--np-text-sm);
    color: var(--np-color-primary);
    font-weight: 500;
    user-select: none;
  }
  .wiki-contributor {
    display: flex;
    justify-content: space-between;
    padding: 0.2rem 1.25rem;
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
    font-family: var(--np-font-family-mono);
  }

  /* ── State messages ── */
  p {
    padding: 1.5rem;
    text-align: center;
    color: var(--np-color-on-surface-variant);
    margin: 0;
  }

  .wiki-sources {
    padding: 0.4rem 1.25rem;
    border-top: 1px solid var(--np-color-outline-variant);
    font-size: var(--np-text-xs);
    color: var(--np-color-on-surface-variant);
  }
  .wiki-sources a { color: inherit; }
  .wiki-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    padding: 0.5rem 1.25rem;
    border-top: 1px solid var(--np-color-outline-variant);
    font-size: var(--np-text-sm);
  }
  .wiki-links-label {
    font-weight: 600;
    color: var(--np-color-on-surface-variant);
  }
  .wiki-links a { color: var(--np-color-primary); }
  details.wiki-all-data {
    border-top: 1px solid var(--np-color-outline-variant);
    padding: 0.5rem 1.25rem;
    font-size: var(--np-text-sm);
  }
  details.wiki-all-data summary {
    cursor: pointer;
    color: var(--np-color-on-surface-variant);
    font-weight: 500;
  }
  details.wiki-all-data h4 { margin: 0.6rem 0 0.25rem; font-size: var(--np-text-sm); }
  details.wiki-all-data dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.15rem 0.75rem;
    margin: 0;
  }
  details.wiki-all-data dd { margin: 0; }
  details.wiki-all-data ul { margin: 0; padding-left: 1rem; word-break: break-all; }
  details.wiki-all-data pre {
    margin: 0;
    padding: 0.5rem;
    max-height: 16rem;
    overflow: auto;
    white-space: pre-wrap;
    background: var(--np-color-surface-container-low);
    border-radius: var(--np-radius-sm);
  }
`;var v=function(i,e,t,s){var n=arguments.length,r=n<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,s);else for(var l=i.length-1;l>=0;l--)(o=i[l])&&(r=(n<3?o(r):n>3?o(e,t,r):o(e,t))||r);return n>3&&r&&Object.defineProperty(e,t,r),r},Ci={waitForAll:!0,relayTimeoutMs:5e3},f=class extends b{constructor(){super(...arguments),this.resolver=Q,this.relays=H,this.hideSections=!1,this.hideMenu=!1,this._loading=!1,this._allEvents=[],this._fetchId=0}static{this.styles=[...w,Wt]}willUpdate(e){e.has("address")&&this.address&&(this.entityId=this.address.split(":").slice(2).join(":")||this.entityId)}updated(e){e.has("manifest")&&this._resolveGiven(),["_winningEvent","manifest","_found","_givenResolved"].some(t=>e.has(t))&&this._loadPlugins(),(e.has("_winningEvent")||e.has("manifest"))&&this._findManifest(),this.event&&(e.has("event")||e.has("manifest"))?this._showEvent(this.event):(e.has("entityId")||e.has("entityIId")||e.has("manifest")||e.has("event"))&&this._fetch()}_showEvent(e){this._fetchId++,this._loading=!1,this._error=void 0,this._allEvents=[e],this._winningEvent=e,this._formData=Y(e,this._manifest)}async _fetch(){let e=++this._fetchId;if(!this.entityId&&!this.entityIId){this._loading=!1,this._error=void 0,this._formData=void 0,this._winningEvent=void 0,this._allEvents=[];return}this._loading=!0,this._error=void 0;try{let t=await this._loadEvents(e);if(t===null)return;let s=this.resolver(t);this._allEvents=t,this._winningEvent=s??void 0,this._formData=s?Y(s,this._manifest):void 0}catch(t){if(e!==this._fetchId)return;this._error=t instanceof Error?t.message:String(t)}finally{e===this._fetchId&&(this._loading=!1)}}async _loadEvents(e){if(this.entityId){let s=await j(this.entityId,this.relays);return e===this._fetchId?s:null}let t=await Te({kinds:[E],"#i":[this.entityIId],limit:50},this.relays,Ci);return e!==this._fetchId?null:t.length===0?t:this._loadEntityVersions(t,e)}async _loadEntityVersions(e,t){let s=ze(e,this.resolver);if(!s)return[];let n=await j(s,this.relays);if(t!==this._fetchId)return null;let r=new Map;for(let o of[...e,...n])o.tags.find(l=>l[0]==="d")?.[1]===s&&r.set(o.id,o);return[...r.values()]}get _manifest(){return this._givenResolved??this.manifest??this._found?.manifest??Je}_resolveGiven(){let e=this.manifest;this._givenResolved=void 0,e?.extends&&G(e).then(t=>{this.manifest!==e||!t||(this._givenResolved=t,this._refreshData())})}async _findManifest(){let e=this._winningEvent;if(this.manifest||!e||this._manifestLookup===e.id)return;this._manifestLookup=e.id;let t=await Ae(e,{relays:this.relays,registered:s=>U(s)}).catch(()=>{});this._winningEvent!==e||this.manifest||!t||(this._found=t,this._refreshData())}_loadPlugins(){let e=this._manifest;this._pluginsFor!==e&&(this._pluginsFor=e,De(e).then(()=>{this._manifest===e&&this._refreshData()}))}_refreshData(){this._winningEvent&&(this._formData=Y(this._winningEvent,this._manifest))}get _m(){return{...Ee,...this.messages}}_renderLinks(e){let t=qe(this._formData),s=[...Me(e.tags),...Ge(this._manifest,e.tags,this._formData??{})].filter(n=>!t.has(je(n.url)));return s.length===0?d:a`<div class="wiki-links">
      <span class="wiki-links-label">${this._m.links}</span>
      ${s.map(n=>a`<a href=${n.url} target="_blank" rel="noopener">${this._m.externalLink(n.provider)}</a>`)}
    </div>`}_renderAllData(e){let t=this._m,s=Ze(e,this._manifest);return a`<details class="wiki-all-data">
      <summary>${t.allData}</summary>
      ${s.length>0?a`<h4>${t.otherFields}</h4>
            <dl>${s.map(([n,r])=>a`<dt>${n}</dt><dd>${r}</dd>`)}</dl>`:d}
      <h4>${t.tags}</h4>
      <ul>${e.tags.map(n=>a`<li><code>${n[0]}</code> ${n.slice(1).join(", ")}</li>`)}</ul>
      <h4>${t.source}</h4>
      <pre>${e.content}</pre>
    </details>`}_renderSources(e){let t=e.tags.filter(s=>s[0]==="source"&&s[1]);return t.length===0?d:a`<div class="wiki-sources">
      ${t.map(s=>s[2]?.startsWith("https://")?a`<a href=${s[2]} target="_blank" rel="noopener">${this._m.sourceAttribution(s[1])}</a>`:a`<span>${this._m.sourceAttribution(s[1])}</span>`)}
    </div>`}_renderMenu(e){return this.hideMenu||!e.sig?d:a`<nostr-post-menu .event=${e}></nostr-post-menu>`}_renderActions(e){let t=this._winningEvent,s=t?.tags.find(r=>r[0]==="d")?.[1];if(!t||!s)return d;let n=`${E}:${t.pubkey}:${s}`;return ie(e).map(r=>{let o=I(r.tagName);return P`<${o} .target=${n} .manifest=${e}></${o}>`})}render(){let e=this._m;if(this._loading)return a`<slot name="loading"><p>${e.loading}</p></slot>`;if(this._error)return a`<slot name="error"><p>${e.error(this._error)}</p></slot>`;if(!this._winningEvent||!this._formData)return a`<slot name="empty"><p>${e.notFound}</p></slot>`;let{_manifest:t,_formData:s,_allEvents:n}=this,r=t.fields.filter(u=>u.visibility?.view!=="hidden"&&!u.attachTo).filter(u=>(Array.isArray(u.mapTo)?u.mapTo:[u.mapTo]).some(x=>x.kind!==E?!1:x.target==="table"?!0:x.target==="tag"?x.tagName!=="d"&&x.tagName!=="title":!1)).filter(u=>s[u.id]!==void 0),o=t.fields.find(u=>(Array.isArray(u.mapTo)?u.mapTo:[u.mapTo]).some(x=>x.kind===E&&x.target==="tag"&&x.tagName==="title")),l=this._winningEvent.tags.find(u=>u[0]==="title")?.[1],c=String(o?s[o.id]??l??s.__dTag??"":l??s.__dTag??"");return a`
      <div class="wiki-view" part="container">
        <header class="wiki-header" part="header">
          <h2>${c}</h2>
          <span class="wiki-badge np-badge" part="badge">${this.event?`${this.event.pubkey.slice(0,8)}\u2026 \xB7 ${new Date(this.event.created_at*1e3).toLocaleString()}`:e.contributors(Ke(n))}</span>
          ${this._renderActions(t)}
          ${this._renderMenu(this._winningEvent)}
        </header>

        ${r.length>0?a`
          <dl class="wiki-infobox">
            ${r.map(u=>{let C=s[u.id],x=ee(u),ii=$e(u,C);return a`
                <div class="wiki-field">
                  <dt title=${M(te(u))}>${x}</dt>
                  <dd>${ii}</dd>
                </div>
              `})}
          </dl>
        `:d}

        ${this._renderProseField()}

        ${this._renderLinks(this._winningEvent)}
        ${this._renderSources(this._winningEvent)}
        ${this._found?.source==="other"&&!this.manifest?a`<p class="wiki-sources">
                ${e.shownWithManifest(this._found.manifest.id,`${this._found.pubkey?.slice(0,8)??""}\u2026`)}
              </p>`:d}
        ${this.hideSections?d:qt({sections:this._manifest.sections,page:this._winningEvent,versions:this._allEvents,relays:this.relays})}
        ${this._renderAllData(this._winningEvent)}
        ${this.event?d:this._renderVersionList()}
      </div>
    `}_renderVersionList(){let{_allEvents:e}=this;return a`
        <details class="wiki-contributors">
          <summary>${this._m.allVersions(e.length)}</summary>
          ${e.map(t=>a`
            <div class="wiki-contributor">
              <span>${t.pubkey.slice(0,8)}…</span>
              <span>${new Date(t.created_at*1e3).toLocaleDateString()}</span>
            </div>
          `)}
        </details>
    `}_renderProseField(){if(!this._formData)return d;let e=this._manifest.fields.find(s=>(Array.isArray(s.mapTo)?s.mapTo:[s.mapTo]).some(r=>r.kind===E&&r.target==="content"));if(!e)return d;let t=this._formData[e.id];return t?a`<div class="wiki-prose">${$e(e,t)}</div>`:d}};v([p({type:String,attribute:"entity-id"})],f.prototype,"entityId",void 0);v([p({type:String,attribute:"entity-i-id"})],f.prototype,"entityIId",void 0);v([p({type:String})],f.prototype,"address",void 0);v([p({type:Object})],f.prototype,"manifest",void 0);v([p({attribute:!1})],f.prototype,"resolver",void 0);v([p({type:Array})],f.prototype,"relays",void 0);v([p({attribute:!1})],f.prototype,"event",void 0);v([p({attribute:!1})],f.prototype,"messages",void 0);v([p({type:Boolean,attribute:"hide-sections"})],f.prototype,"hideSections",void 0);v([p({type:Boolean,attribute:"hide-menu"})],f.prototype,"hideMenu",void 0);v([h()],f.prototype,"_loading",void 0);v([h()],f.prototype,"_error",void 0);v([h()],f.prototype,"_formData",void 0);v([h()],f.prototype,"_winningEvent",void 0);v([h()],f.prototype,"_allEvents",void 0);v([h()],f.prototype,"_givenResolved",void 0);v([h()],f.prototype,"_found",void 0);f=v([k("nostr-wiki-view")],f);var Kt=(i,e,t)=>Oe(i,e).map(({field:s,value:n,tagName:r})=>{let o=I(r);return P`<${o}
      .value=${n}
      .field=${s}
      @np-value-changed=${l=>t(s.id,l.detail.value)}
    ></${o}>`});function zt(i,e,t,s){let n=typeof e=="string"?e:"";if(Ne(i)){let r=`field-${i.id}-options`;return a`
      <input
        class="np-input"
        part="input"
        id="field-${i.id}"
        type="search"
        list=${r}
        autocomplete="off"
        placeholder=${i.metadata?.placeholder??s.searchPlaceholder}
        ?required=${i.required}
        .value=${se(n?Z(i,n):"")}
        @change=${o=>t(Le(i,o.target.value))}
      />
      <datalist id=${r}>
        ${Ie(i).map(o=>a`<option value=${he(o)} label=${M(o.group)}></option>`)}
      </datalist>
    `}return a`
    <select
      class="np-input"
      part="input"
      id="field-${i.id}"
      ?required=${i.required}
      @change=${r=>t(r.target.value)}
    >
      <option value="" ?selected=${!n}>${s.selectPlaceholder}</option>
      ${Pe(i).map(({group:r,options:o})=>{let l=o.map(c=>a`<option value=${c.value} title=${M(c.description)} ?selected=${c.value===n}>${he(c)}</option>`);return r?a`<optgroup label=${r}>${l}</optgroup>`:l})}
    </select>
  `}var Fi=i=>i===""?void 0:Number(i);function Bt(i,e,t,s){let n=i.metadata?.placeholder??"";if(i.uiPlugin==="textarea")return a`
      <textarea
        class="np-input"
        part="input"
        id="field-${i.id}"
        .value=${String(e??"")}
        placeholder=${n}
        ?required=${i.required}
        @input=${o=>t(o.target.value)}
      ></textarea>
    `;if((i.uiPlugin==="select"||i.type==="enum")&&i.options?.length)return zt(i,e,t,s);let r=i.type==="number";return a`
    <input
      class="np-input"
      part="input"
      id="field-${i.id}"
      type=${r?"number":"text"}
      .value=${String(e??"")}
      placeholder=${n}
      ?required=${i.required}
      @input=${o=>{let l=o.target.value;t(r?Fi(l):l)}}
    />
  `}var Se={noManifest:"No manifest provided.",loading:"Loading entity\u2026",published:"Published successfully.",newEntity:"New entity",editEntity:i=>`Edit: ${i}`,forkingFrom:i=>`Forking from ${i}\u2026`,titleLabel:"Title:",dTagLabel:"d-tag:",selectPlaceholder:"\u2014 select \u2014",searchPlaceholder:"Type to search\u2026",publish:"Publish",publishing:"Publishing\u2026",waitingForSigner:"Waiting for your signer to approve\u2026",publishFailed:"No relay accepted the entity. Check your connection and try again.",afterPublishFailed:i=>`Published, but: ${i.join("; ")}`,checkingSlug:"Checking whether the slug is free\u2026",slugFree:i=>`\u2713 "${i}" is free`,slugTaken:i=>`"${i}" is already used by another entity. Add a detail that tells them apart:`,slugUnknown:i=>`Couldn't check whether "${i}" is free (a relay didn't answer). If it's taken, publishing adds a version to that entity.`,checkAgain:"Check again",distinguishBy:"Distinguish by",distinguishPlaceholder:i=>i.length>0?`e.g. ${i.join(", ")}`:"A detail that tells them apart"};function Qt({status:i,dTag:e,messages:t,onCheckAgain:s}){switch(i){case"taken":return a`<p>${t.slugTaken(e)}</p>`;case"unknown":return a`<p>
        ${t.slugUnknown(e)}
        <button type="button" class="np-button np-small" part="button" @click=${s}>${t.checkAgain}</button>
      </p>`;case"free":return a`<p class="wiki-dtag-status np-hint">${t.slugFree(e)}</p>`;default:return a`<p class="wiki-dtag-status np-hint">${t.checkingSlug}</p>`}}function Ht(i){let{status:e,qualifier:t,suggestions:s,placeholder:n,messages:r,onQualifier:o}=i;return e==="idle"?d:e==="taken"||e==="unknown"||!!t?a`
    <div class="wiki-disambiguation np-message np-warning" role=${e==="taken"?"alert":"status"}>
      ${Qt(i)}
      ${s.length>0?a`<div class="wiki-suggestions">
            ${s.map(c=>a`<button type="button" class="np-chip" part="chip" @click=${()=>o(c)}>
                  ${c}
                </button>`)}
          </div>`:d}
      <label>
        ${r.distinguishBy}
        <input
          class="np-input"
          part="input"
          type="text"
          .value=${t}
          placeholder=${n}
          @input=${c=>o(c.target.value)}
        />
      </label>
    </div>
  `:Qt(i)}var Yt=$`
  :host {
    display: block;
  }

  form.nostr-wiki-composer {
    gap: 0;
    padding: 0;
    overflow: hidden;
  }

  /* ── Header ── */
  .wiki-composer-header {
    padding: 0.875rem 1.25rem;
    border-bottom: 1px solid var(--np-color-outline-variant);
    background: var(--np-color-surface-container-low);
  }
  .wiki-composer-header h3 {
    font-size: var(--np-text-lg);
    font-weight: 500;
    margin: 0 0 0.125rem 0;
  }
  .wiki-composer-header small {
    font-size: var(--np-text-sm);
    color: var(--np-color-on-surface-variant);
  }

  /* ── Fields ── */
  .wiki-fields {
    padding: 1rem 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
  }

  /* ── Plugin web components ── */
  .wiki-field > [id^="field-"] { width: 100%; }

  .wiki-error {
    margin: 0 1.25rem 0.75rem;
  }

  /* ── Actions ── */
  .wiki-composer-actions {
    padding: 0.875rem 1.25rem;
    border-top: 1px solid var(--np-color-outline-variant);
    background: var(--np-color-surface-container-low);
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 0.75rem;
  }

  .wiki-signing {
    order: -1;
  }

  /* ── State messages ── */
  :host > p {
    padding: 1.5rem;
    text-align: center;
    color: var(--np-color-on-surface-variant);
    margin: 0;
  }

  /* ── Identity preview ── */
  .wiki-identity-preview {
    margin-top: var(--np-space-2);
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    font-size: var(--np-text-sm);
  }
  .preview-label { color: var(--np-color-on-surface-variant); margin-right: 0.3rem; }
  .preview-value { font-weight: 500; }
  .preview-dtag  { font-family: var(--np-font-family-mono); color: var(--np-color-primary); }

  .wiki-disambiguation {
    margin: 0 0 var(--np-space-4);
  }
  .wiki-disambiguation p {
    margin: 0 0 var(--np-space-2);
    padding: 0;
    text-align: start;
    color: inherit;
  }
  .wiki-disambiguation label {
    display: flex;
    flex-direction: column;
    gap: var(--np-space-1);
    font-weight: 500;
  }
  .wiki-suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--np-space-2);
    margin-bottom: var(--np-space-2);
  }
  .wiki-dtag-status {
    margin: 0 0 var(--np-space-3);
    padding: 0;
    text-align: start;
  }
`;var g=function(i,e,t,s){var n=arguments.length,r=n<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,s);else for(var l=i.length-1;l>=0;l--)(o=i[l])&&(r=(n<3?o(r):n>3?o(e,t,r):o(e,t))||r);return n>3&&r&&Object.defineProperty(e,t,r),r},m=class extends b{constructor(){super(...arguments),this.resolver=Q,this.relays=H,this.autoPublish=!1,this._loading=!1,this._publishing=!1,this._signing=!1,this._formData={},this._published=!1,this._qualifier="",this._qualifierChosen=!1,this._dTagStatus="idle",this._checkId=0,this._fetchId=0,this._onSigning=e=>{this._signing=e.detail.pending>0}}static{this.styles=[...w,Yt]}get _wikiConfig(){return this.manifest?.wikiConfig}get _activeQualifier(){return this._isNew?this._qualifier.trim():""}get _previewTitle(){if(this.manifest)return Be(this.manifest,this._formData,this._activeQualifier)}get _m(){return{...Se,...this.messages}}get _isNew(){return!this._baseEvent&&!this.entityId}get _previewDTag(){if(this.entityId?.trim())return this.entityId.trim();if(this.manifest)return fe(this.manifest,this._formData,this._activeQualifier)}connectedCallback(){super.connectedCallback(),window.addEventListener(me,this._onSigning)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(me,this._onSigning),clearTimeout(this._checkTimer)}_scheduleDTagCheck(){clearTimeout(this._checkTimer);let e=++this._checkId,t=this.manifest&&fe(this.manifest,this._formData);if(!this._isNew||!t){this._dTagStatus="idle";return}this._dTagStatus="checking",this._checkTimer=setTimeout(async()=>{let s=this.manifest,n=this._qualifierChosen,{status:r,qualifier:o}=await tt(s,this._formData,{qualifier:n?this._activeQualifier:"",candidates:n?[]:this._suggestions(),relays:this.relays}).catch(()=>({status:"unknown",qualifier:this._qualifier}));e===this._checkId&&(this._qualifier=o,this._dTagStatus=r)},400)}_setQualifier(e){this._qualifier=e,this._qualifierChosen=!0,this._scheduleDTagCheck()}_suggestions(){return this.manifest?Qe(this.manifest,this._formData,(e,t)=>F.get(e.uiPlugin)?.qualifiers?.(t,e)):[]}updated(e){if(!e.has("entityId")&&!e.has("manifest")&&!e.has("baseEvent"))return;let t=this.manifest?`${this.manifest.id}@${this.manifest.version}|${this.entityId??""}|${this.baseEvent?.id??""}`:void 0;t!==this._loadedKey&&(this._loadedKey=t,this._fetch())}_titleFieldId(){return this.manifest?.fields.find(e=>(Array.isArray(e.mapTo)?e.mapTo:[e.mapTo]).some(s=>s.kind===E&&s.target==="tag"&&s.tagName==="title"))?.id}async _fetch(){let e=++this._fetchId;if(!this.manifest||!this.entityId){this._formData={...this.prefill},this._baseEvent=void 0,this._loading=!1,this._error=void 0,this._published=!1,this._qualifier="",this._qualifierChosen=!1,this._scheduleDTagCheck();return}this._loading=!0,this._error=void 0,this._published=!1;try{let t=this.baseEvent??this.resolver(await j(this.entityId,this.relays));if(e!==this._fetchId)return;t?(this._baseEvent=t,this._formData=it(Y(t,this.manifest),this.additions)):(this._baseEvent=void 0,this._formData={...this.prefill})}catch(t){if(e!==this._fetchId)return;this._error=t instanceof Error?t.message:String(t)}finally{e===this._fetchId&&(this._loading=!1)}}_onFieldChange(e,t){this._formData={...this._formData,[e]:t},this._scheduleDTagCheck(),this.dispatchEvent(new CustomEvent("nostr-wiki-field-change",{detail:{fieldId:e,value:t,formData:this._formData},bubbles:!0,composed:!0}))}_buildEvent(e,t=this._formData){let s=this._titleFieldId(),n=s?t[s]:void 0,r=!!this._activeQualifier,o=this.entityId?.trim()||(r?this._previewDTag:void 0),l=Xe(e,t,{dTag:o,title:r?this._previewTitle:void 0,manifestRef:this.manifestRef}),c=o||l.tags.find(u=>u[0]==="d")?.[1]||ne(n||e.id);return{unsignedEvent:l,dTag:c}}async _onSave(){if(!this.manifest)return;let e=We(this.manifest,this._formData)??this._dTagError();if(e){this._error=e;return}this._publishing=!0,this._error=void 0;let t=this.manifest;try{let{unsignedEvent:s,dTag:n}=this._buildEvent(t);if(this.autoPublish){let r=await st({manifest:t,formData:this._formData,build:u=>this._buildEvent(t,u),relays:this.relays,publishFailed:this._m.publishFailed}),{signedEvent:o,publishResults:l,afterPublishErrors:c}=r;c.length>0&&(this._error=this._m.afterPublishFailed(c.map(u=>u.message))),this.dispatchEvent(new CustomEvent("nostr-wiki-published",{detail:{event:r.unsignedEvent,results:{signedEvent:o,publishResults:l},dTag:r.dTag},bubbles:!0,composed:!0})),this._published=!0}else this.dispatchEvent(new CustomEvent("nostr-wiki-submit",{detail:{event:s,dTag:n,formData:{...this._formData},manifest:this.manifest},bubbles:!0,composed:!0}))}catch(s){this._error=s instanceof Error?s.message:String(s),this.dispatchEvent(new CustomEvent("nostr-wiki-error",{detail:{error:s},bubbles:!0,composed:!0}))}finally{this._publishing=!1}}_dTagError(){if(this._isNew){if(this._dTagStatus==="taken")return this._m.slugTaken(this._previewDTag??"");if(this._dTagStatus==="checking")return this._m.checkingSlug}}_renderDisambiguation(){return!this._isNew||!this.manifest?d:Ht({status:this._dTagStatus,dTag:this._previewDTag??"",qualifier:this._qualifier,suggestions:this._suggestions(),placeholder:this._m.distinguishPlaceholder(He(this.manifest)),messages:this._m,onQualifier:e=>this._setQualifier(e),onCheckAgain:()=>this._scheduleDTagCheck()})}render(){let e=this._m;if(!this.manifest)return a`<p>${e.noManifest}</p>`;if(this._loading)return a`<slot name="loading"><p>${e.loading}</p></slot>`;if(this._published){let t=this._error?a`<p class="wiki-composer-error">${this._error}</p>`:d;return a`<slot name="success"><p>${e.published}</p></slot>${t}`}return a`
      <form novalidate class="nostr-wiki-composer np-card np-outlined" part="container" @submit=${t=>{t.preventDefault(),this._onSave()}}>
        <header class="wiki-composer-header" part="header">
          <h3>${this._baseEvent?e.editEntity(this._headerTitle()):e.newEntity}</h3>
          ${this._baseEvent?a`<small>${e.forkingFrom(this._baseEvent.pubkey.slice(0,8))}</small>`:d}
          ${this._wikiConfig?a`
            <div class="wiki-identity-preview np-message np-info">
              <span class="preview-item">
                <span class="preview-label">${e.titleLabel}</span>
                <span class="preview-value">${this._previewTitle??a`<em>—</em>`}</span>
              </span>
              <span class="preview-item">
                <span class="preview-label">${e.dTagLabel}</span>
                <code class="preview-dtag">${this._previewDTag??a`<em>—</em>`}</code>
              </span>
            </div>
          `:d}
        </header>

        ${this._renderDisambiguation()}

        <div class="wiki-fields">
          ${this.manifest.fields.filter(t=>t.visibility?.edit!=="hidden"&&!t.attachTo).map(t=>this._renderField(t))}
        </div>

        ${this._error?a`<p class="wiki-error np-message np-error" part="error" role="alert">${this._error}</p>`:d}

        ${Kt(this.manifest,this._formData,(t,s)=>this._onFieldChange(t,s))}

        <div class="wiki-composer-actions" part="actions">
          <button
            type="submit"
            class="np-button np-filled"
            part="button primary"
            ?disabled=${this._publishing||!!this._dTagError()}>
            ${this._publishing?e.publishing:e.publish}
          </button>
          ${this._publishing&&this._signing?a`<span class="wiki-signing np-hint">${e.waitingForSigner}</span>`:d}
        </div>
      </form>
    `}_headerTitle(){let e=this._titleFieldId(),t=e?this._formData[e]:void 0;return String(this._previewTitle??t??this.entityId??"")}_renderField(e){let t=this._formData[e.id],s=ee(e),n=te(e),r=n?a`<div class="np-hint">${n}</div>`:d;if(e.visibility?.edit==="readonly")return a`
        <div class="wiki-field np-field">
          <label class="np-label">${s}</label>
          <span>${String(t??"")}</span>
        </div>
      `;let o=F.get(e.uiPlugin),l=o?.inputTagName?this._renderPluginControl(e,t,o.inputTagName):Bt(e,t,c=>this._onFieldChange(e.id,c),this._m);return a`
      <div class="wiki-field np-field">
        <label
          class="np-label ${e.required?"np-required":""}"
          for=${M(o?.inputTagName?void 0:`field-${e.id}`)}>
          ${s}
        </label>
        ${r} ${l}
      </div>
    `}_renderPluginControl(e,t,s){let n=I(s);return P`<${n}
      id=${`field-${e.id}`}
      .value=${t}
      .field=${e}
      .manifest=${this.manifest}
      @np-value-changed=${r=>this._onFieldChange(e.id,r.detail.value)}
    ></${n}>`}};g([p({type:String,attribute:"entity-id"})],m.prototype,"entityId",void 0);g([p({type:Object})],m.prototype,"manifest",void 0);g([p({attribute:!1})],m.prototype,"resolver",void 0);g([p({type:Array})],m.prototype,"relays",void 0);g([p({type:Boolean,attribute:"auto-publish"})],m.prototype,"autoPublish",void 0);g([p({attribute:!1})],m.prototype,"baseEvent",void 0);g([p({attribute:!1})],m.prototype,"messages",void 0);g([p({type:String,attribute:"manifest-ref"})],m.prototype,"manifestRef",void 0);g([p({attribute:!1})],m.prototype,"prefill",void 0);g([p({attribute:!1})],m.prototype,"additions",void 0);g([h()],m.prototype,"_loading",void 0);g([h()],m.prototype,"_publishing",void 0);g([h()],m.prototype,"_signing",void 0);g([h()],m.prototype,"_error",void 0);g([h()],m.prototype,"_formData",void 0);g([h()],m.prototype,"_baseEvent",void 0);g([h()],m.prototype,"_published",void 0);g([h()],m.prototype,"_qualifier",void 0);g([h()],m.prototype,"_dTagStatus",void 0);m=g([k("nostr-wiki-composer")],m);Ve({kinds:[E],tagName:"nostr-wiki-view"});var O=function(i,e,t,s){var n=arguments.length,r=n<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,s);else for(var l=i.length-1;l>=0;l--)(o=i[l])&&(r=(n<3?o(r):n>3?o(e,t,r):o(e,t))||r);return n>3&&r&&Object.defineProperty(e,t,r),r},N=class extends b{constructor(){super(...arguments),this.value=null,this.field=null,this.wikiOpen=!1,this._googleOpen=!1}static{this.styles=[...w,$`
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

  `]}get m(){return{...Gt,...this.messages}}willUpdate(e){if(!e.has("value"))return;this._fromPage=void 0,this._foundPage=void 0;let t=this.value;!ue(t)||!this.field||t===this._loadingFor||(this._loadingFor=t,ce(t,this.field).then(s=>{this.value===t&&s.geohash&&(this._fromPage=s)}))}render(){if(!this.value)return a`<span>No location</span>`;if(typeof this.value=="string")return a`<np-geo-view .value=${this.value} .field=${this.field}></np-geo-view>`;let e=this._fromPage??this.value;return a`
      ${e.name?a`<div class="venue-name">
              📍 ${e.name}
              ${this._renderActions(e)}
            </div>`:d}
      ${e.osmType&&e.osmId?a`<span class="osm-badge">OSM ${e.osmType}:${e.osmId}</span>`:d}

      ${e.geohash?a`<np-geo-view .value=${e.geohash} .field=${this.field}></np-geo-view>`:d}

      ${this.renderVenueLinks(e)}
      ${this.renderWikiPage(e)}
      ${this._renderGoogleCard(e)}
    `}_renderGoogleCard(e){let t=ot(e);return t?a`
      <details class="venue-wiki" @toggle=${s=>{this._googleOpen=s.target.open}}>
        <summary>${this.m.googleCard}</summary>
        ${this._googleOpen?a`<iframe class="google-card" src=${t} title=${this.m.googleCard} loading="lazy"
                referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`:d}
      </details>
    `:d}_renderActions(e){if(!e.wikiEntity)return d;let t=this.field?.metadata?.wikiEntity,s=U(t);return!s&&t&&G(t).then(n=>n&&this.requestUpdate()),s?ie(s).map(n=>{let r=I(n.tagName);return P`<${r}
        class="venue-action"
        .target=${we(e)}
        .manifest=${s}
      ></${r}>`}):d}_mayHavePage(e){return e.wikiEntity?!0:!!this.field?.metadata?.wikiEntity&&oe(e)}_onWikiToggle(e,t){this.wikiOpen=e,!(!e||t.wikiEntity||this._foundPage!==void 0)&&(this._foundPage="looking",ft(t).then(s=>{(this.value===t||this._fromPage===t)&&(this._foundPage=s??null)}))}renderWikiPage(e){if(!this._mayHavePage(e))return d;let t=this.field?.metadata?.wikiEntity,s=U(t);!s&&t&&this.wikiOpen&&G(t).then(l=>l&&this.requestUpdate());let n=this._foundPage,r=e.wikiEntity??(n&&n!=="looking"?n:void 0),o=r?a`<nostr-wiki-view .manifest=${s} .entityId=${r.dTag}></nostr-wiki-view>`:a`<p class="np-hint">${n==="looking"?this.m.wikiPageLooking:this.m.wikiPageNone}</p>`;return a`
      <details
        class="venue-wiki"
        @toggle=${l=>this._onWikiToggle(l.target.open,e)}
      >
        <summary>${this.m.wikiPage}</summary>
        ${this.wikiOpen?o:d}
      </details>
    `}renderVenueLinks(e){let t=e.osmType,s=e.osmId,n=e.googlePlaceId?xt(e.googlePlaceId):e.googleCid&&_t(e.googleCid),r=!!(t&&s);return!r&&!n?d:a`
      <div class="venue-links">
        ${r?a`<a
              class="venue-link"
              href="${de(t,s)}"
              target="_blank"
              rel="noopener"
              >${this.m.viewOnOsm}</a
            >`:d}
        ${n?a`<a
              class="venue-link"
              href="${n}"
              target="_blank"
              rel="noopener"
              >${this.m.googleMaps}</a
            >`:d}
      </div>
    `}};O([p({type:Object})],N.prototype,"value",void 0);O([p({type:Object})],N.prototype,"field",void 0);O([p({attribute:!1})],N.prototype,"messages",void 0);O([h()],N.prototype,"wikiOpen",void 0);O([h()],N.prototype,"_foundPage",void 0);O([h()],N.prototype,"_fromPage",void 0);O([h()],N.prototype,"_googleOpen",void 0);N=O([k("np-venue-view")],N);var Jt=i=>!!(i.osmId||i.geohash)&&!i.googleCid&&!i.googlePlaceId;function Xt(i){if(!i.trim())return{change:{googleCid:void 0}};let e=X(i);return e?.short?{problem:"short"}:e?.cid?{change:{googleCid:e.cid}}:{problem:"invalid"}}var Zt=$`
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
`;var K=function(i,e,t,s){var n=arguments.length,r=n<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,s);else for(var l=i.length-1;l>=0;l--)(o=i[l])&&(r=(n<3?o(r):n>3?o(e,t,r):o(e,t))||r);return n>3&&r&&Object.defineProperty(e,t,r),r},R=class extends b{constructor(){super(...arguments),this.value=null,this.field=null,this._plan={kind:"checking"},this._slug="checking",this._link={text:""},this._plannedKey="",this._checkedDTag="",this._planId=0,this._slugId=0}static{this.styles=[...w,Zt]}get _m(){return{...Ut,...this.messages}}get _venue(){return Array.isArray(this.value)?null:this.value}get _manifest(){return U(this.field?.metadata?.wikiEntity)}_resolveManifest(){let e=this.field?.metadata?.wikiEntity;!e||e===this._resolvedRef||this._manifest||(this._resolvedRef=e,G(e).then(t=>{t&&this.requestUpdate()}))}get _enabled(){let e=!this._venue?.level||this._venue.level==="place";return!!this._manifest&&!!this._venue&&e&&oe(this._venue)}get _dTag(){let e=this._manifest;if(!(this._plan.kind!=="create"||!e||!this._venue))return ht(e,this._plan.data,this._venue.wikiSlug)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._slugTimer)}updated(){if(Array.isArray(this.value))return;this._resolveManifest();let e=this._enabled&&this._venue?ct(this._venue):"";e&&e!==this._plannedKey&&(this._plannedKey=e,this._loadPlan());let t=this._dTag;t&&t!==this._checkedDTag&&(this._checkedDTag=t,this._checkSlug(t))}async _loadPlan(){let e=++this._planId,t=this._venue,s=this._manifest;if(!(!t||!s)){this._plan={kind:"checking"};try{let{planVenueEntity:n}=await import("./wikiSync-WC4TYR2K.js"),{action:r,osm:o}=await n(t);if(e!==this._planId)return;this._plan=r.kind==="create"?{kind:"create",data:lt(t,o,s)}:{kind:r.kind,title:r.base.tags.find(l=>l[0]==="title")?.[1]??""}}catch{e===this._planId&&(this._plan={kind:"error"})}}}_checkSlug(e){clearTimeout(this._slugTimer);let t=++this._slugId;this._slug="checking",this._slugTimer=setTimeout(async()=>{let{slugAvailability:s}=await import("./wikiSync-WC4TYR2K.js"),{DEFAULT_WIKI_RELAYS:n}=await import("./dist-HC3FHF2W.js"),r=await s(e,n).catch(()=>"unknown");t===this._slugId&&(this._slug=r)},400)}_emit(e){this._venue&&this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:{...this._venue,...e}},bubbles:!0,composed:!0}))}_planText(){let e=this._m,t=this._plan;return t.kind==="create"?e.willCreate:t.kind==="update"?e.willUpdate(t.title):t.kind==="none"?e.upToDate(t.title):t.kind==="error"?e.checkFailed:e.checking}_renderSlug(){let e=this._dTag,t=this._manifest;if(!e||!t||!this._venue)return d;let s=this._m,n=Ye(t),r={checking:s.slugChecking,free:s.slugFree,taken:s.slugTaken,unknown:s.slugUnknown}[this._slug];return a`
      <label class="slug ${this._slug}">
        ${s.slugLabel}
        <span class="slug-input">
          ${n.prefix?a`<code>${n.prefix}</code>`:d}
          <input
            type="text"
            .value=${this._venue.wikiSlug??ve(e,n)}
            @input=${o=>this._emit({wikiSlug:o.target.value})}
          />
          ${n.suffix?a`<code>${n.suffix}</code>`:d}
        </span>
        <span class="slug-status">${r}</span>
      </label>
      ${this._slug==="taken"?this._renderSuggestions(ve(e,n)):d}
    `}_renderGoogleLink(){if(!this._venue)return d;let{text:e,problem:t}=this._link;if(!e&&(this._plan.kind!=="create"||!Jt(this._venue)))return d;let s=this._m,n=t==="short"?s.googleShortLink:t==="looking"?s.googleShortLooking:t&&s.googleLinkInvalid;return a`
      <label class="extra-link">
        ${s.googleLinkLabel}
        <input
          class="np-input"
          part="input"
          type="url"
          .value=${e}
          placeholder=${s.googleLinkPlaceholder}
          @input=${r=>this._setLink(r.target.value)}
        />
      </label>
      ${n?a`<div class="link-note">${n}</div>`:d}
    `}_setLink(e){let t=Xt(e);this._link={text:e,problem:"problem"in t?t.problem:void 0},"change"in t?this._emit({...t.change,googlePlaceId:void 0}):t.problem==="short"&&this._lookUpShortLink(e)}async _lookUpShortLink(e){let t=this._venue;if(!t)return;this._link={text:e,problem:"looking"};let s=await Lt(t);this._link.text===e&&(this._link={text:e,problem:s?void 0:"short"},s&&this._emit({googleCid:void 0,googlePlaceId:s}))}_renderSuggestions(e){return this._venue?a`
      <div class="qualifier">
        ${pt(this._venue).map(t=>a`<button type="button" class="np-chip" part="chip" @click=${()=>this._emit({wikiSlug:`${e}-${ne(t)}`})}>
              + ${t}
            </button>`)}
      </div>
    `:d}_renderList(e){return e.map((t,s)=>a`<np-venue-wiki-publish
        .value=${t}
        .field=${this.field}
        .messages=${this.messages}
        @np-value-changed=${n=>{n.stopPropagation();let r=e.map((o,l)=>l===s?n.detail.value:o);this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:r},bubbles:!0,composed:!0}))}}
      ></np-venue-wiki-publish>`)}render(){if(Array.isArray(this.value))return this._renderList(this.value);if(!this._enabled||!this._venue)return d;let e=this._m,t=!!this.field&&dt(this.field),s=!!this.field&&ut(this._venue,this.field);return a`
      <div class="wiki-publish np-card" part="card">
        ${t?d:a`<label class="sync np-checkbox">
                <input
                  type="checkbox"
                  .checked=${s}
                  @change=${n=>this._emit({syncWiki:n.target.checked})}
                />
                ${e.syncLabel}
              </label>`}
        ${s?a`<p class="plan">${this._planText()}</p>
                ${this._renderSlug()}${this._renderGoogleLink()}`:d}
        <div class="attribution">
          <a href=${at} target="_blank" rel="noopener">${e.osmAttribution}</a>
        </div>
      </div>
    `}};K([p({attribute:!1})],R.prototype,"value",void 0);K([p({attribute:!1})],R.prototype,"field",void 0);K([p({attribute:!1})],R.prototype,"messages",void 0);K([h()],R.prototype,"_plan",void 0);K([h()],R.prototype,"_slug",void 0);K([h()],R.prototype,"_link",void 0);R=K([k("np-venue-wiki-publish")],R);var A=function(i,e,t,s){var n=arguments.length,r=n<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,s);else for(var l=i.length-1;l>=0;l--)(o=i[l])&&(r=(n<3?o(r):n>3?o(e,t,r):o(e,t))||r);return n>3&&r&&Object.defineProperty(e,t,r),r},ei=i=>({id:"venue",type:"geo",uiPlugin:"venue",mapTo:{kind:30818,target:"tag",tagName:"g"},metadata:{wikiEntity:i}}),Mi=(i,e)=>{let t=i.find(s=>s[0]==="a")?.[1]?.match(/^30818:([^:]+):(.+)$/);return t?{pubkey:t[1],dTag:t[2],displayName:e.name?.split(",")[0]?.trim()||void 0}:void 0},L=class extends b{constructor(){super(...arguments),this.query="",this._busy=!1}static{this.styles=[...w,J]}get _m(){return{...jt,...this.messages}}async _search(){this._busy=!0,this._error=void 0;try{this._results=await S(this.query,["place"])}catch(e){this._error=e instanceof Error?e.message:String(e)}finally{this._busy=!1}}async _create(){if(!(!this._venue||!this.manifest)){this._busy=!0,this._error=void 0;try{let{syncVenueEntity:e}=await import("./wikiSync-WC4TYR2K.js"),t=Mi(await e(this._venue,ei(this.manifest)),this._venue);if(!t)throw new Error(this._m.nothingLinked);this.dispatchEvent(new CustomEvent("wiki-entity-created",{detail:t,bubbles:!0,composed:!0}))}catch(e){this._error=e instanceof Error?e.message:String(e)}finally{this._busy=!1}}}render(){let e=this._m;return this._venue&&this.manifest?a`
        <div class="venue-name">📍 ${this._venue.name}</div>
        <np-venue-wiki-publish
          .value=${this._venue}
          .field=${ei(this.manifest)}
          @np-value-changed=${t=>{this._venue=t.detail.value}}
        ></np-venue-wiki-publish>
        ${this._error?a`<div class="np-message np-error" part="error">${this._error}</div>`:d}
        <button class="np-button" part="button" type="button" ?disabled=${this._busy} @click=${()=>this._create()}>
          ${this._busy?e.creating:e.create}
        </button>
      `:a`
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
      ${this._error?a`<div class="np-message np-error" part="error">${this._error}</div>`:d}
      ${this._results?.length===0?a`<div class="loading">${e.noResults}</div>`:d}
      ${this._results?.length?a`<div class="results">
              ${this._results.map(t=>a`
                  <div class="result-item" @click=${()=>{this._venue=T(t)}}>
                    ${t.display_name}
                    <div class="result-type">${t.class}/${t.type} · ${t.osm_type}:${t.osm_id}</div>
                  </div>
                `)}
            </div>`:d}
    `}firstUpdated(){this.query.trim().length>=3&&this._search()}};A([p({attribute:!1})],L.prototype,"manifest",void 0);A([p({attribute:!1})],L.prototype,"query",void 0);A([p({attribute:!1})],L.prototype,"relays",void 0);A([p({attribute:!1})],L.prototype,"messages",void 0);A([h()],L.prototype,"_results",void 0);A([h()],L.prototype,"_venue",void 0);A([h()],L.prototype,"_busy",void 0);A([h()],L.prototype,"_error",void 0);L=A([k("np-venue-entity-create")],L);var xe=function(i,e,t,s){var n=arguments.length,r=n<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,s);else for(var l=i.length-1;l>=0;l--)(o=i[l])&&(r=(n<3?o(r):n>3?o(e,t,r):o(e,t))||r);return n>3&&r&&Object.defineProperty(e,t,r),r},ti=i=>i.osmId?`${i.osmType}:${i.osmId}`:i.googleCid?`gcid:${i.googleCid}`:i.wikiEntity?.dTag??i.geohash,Ui=i=>i.name?.split(",")[0]?.trim()||i.wikiEntity?.dTag||i.geohash,pe=class extends b{constructor(){super(...arguments),this.value=[],this.field=null}static{this.styles=[...w,J,$`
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
    `]}_emit(e){this.value=e,this.dispatchEvent(new CustomEvent("np-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}_onPicked(e){e.stopPropagation();let t=e.detail.value;if(!t?.osmId&&!t?.googleCid)return;let s=this.value.filter(n=>ti(n)!==ti(t));this._emit([...s,t])}render(){let e=this.field&&{...this.field,metadata:{...this.field.metadata,multiple:!1}};return a`
      ${this.value.map((t,s)=>a`
          <div class="venue-card venue-entry">
            <span class="venue-name">📍 ${Ui(t)}</span>
            <button
              type="button"
              class="clear-btn np-icon-button" part="button"
              aria-label="Remove"
              @click=${()=>this._emit(this.value.filter((n,r)=>r!==s))}
            >
              ×
            </button>
          </div>
        `)}
      <np-venue-input
        .value=${se(null)}
        .field=${e}
        .searchOnly=${!0}
        @np-value-changed=${t=>this._onPicked(t)}
      ></np-venue-input>
    `}};xe([p({attribute:!1})],pe.prototype,"value",void 0);xe([p({attribute:!1})],pe.prototype,"field",void 0);pe=xe([k("np-venue-list")],pe);F.register({...W,inputTagName:"np-venue-input",viewTagName:"np-venue-view",publishSummaryTagName:"np-venue-wiki-publish"});Fe({tagName:"np-venue-entity-create",matches:i=>i.fields.some(e=>e.metadata?.sources?.osm!==void 0)});export{_ as NpVenueInput,N as NpVenueView,si as configureVenuePlugin,W as venuePlugin};
//# sourceMappingURL=web-4WUJ3O4O.js.map
