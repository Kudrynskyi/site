import{e as o,I as i}from"./icon-m_v8Gc6U.js";import{I as l}from"./actions-DRSfnsF_.js";const u=({href:a="#",label:e="Home"}={})=>`<a class="hp-logo-slot" href="${o(a)}" aria-label="${o(e)}">Logo</a>`;function h({label:a="Laptops",state:e="default",href:t=""}={}){const s=["hp-nav-item",e==="hover"&&"is-hover",e==="active"&&"is-active"].filter(Boolean).join(" "),r=e==="active"?' aria-current="page"':"";return t?`<a class="${s}" href="${o(t)}"${r}>${o(a)}</a>`:`<button class="${s}" type="button" aria-expanded="false"${r}>${o(a)}</button>`}function d({placeholder:a="Search",value:e="",state:t="default",width:s=""}={}){return`<form class="${["hp-search",t==="hover"&&"is-hover",t==="focus"&&"is-focus"].filter(Boolean).join(" ")}" role="search"${s?` style="width:${s}"`:""} onsubmit="return false">
    ${i("search")}
    <input type="search" aria-label="${o(a)}" placeholder="${o(a)}" value="${o(e)}">
  </form>`}const $=["Laptops","Desktops","Printers","Accessories","Subscriptions","Support","HP for Business"],b=()=>`
  ${l({icon:"search",label:"Search",style:"ghost"})}
  ${l({icon:"cart",label:"Cart",style:"ghost"})}
  ${l({icon:"user",label:"Account",style:"ghost"})}
  ${l({icon:"menu",label:"Menu",style:"ghost",attrs:'aria-expanded="false"'})}`;function m({size:a="desktop",menu:e=$,active:t=""}={}){return`<header class="hp-header${a==="mobile"?" hp-header--mobile":""}">
    <div class="hp-header__left">
      ${u()}
      <nav class="hp-header__nav" aria-label="Main">
        ${e.map(s=>h({label:s,state:s===t?"active":"default"})).join("")}
      </nav>
    </div>
    <div class="hp-header__utilities">
      ${d()}
      ${l({icon:"cart",label:"Cart",style:"ghost"})}
      ${l({icon:"user",label:"Account",style:"ghost"})}
    </div>
    <div class="hp-header__mobile">${b()}</div>
  </header>`}function g({links:a=["1-866-625-3906","Order status","Customer service","Discount programs","HP Rewards","HP Financing"]}={}){return`<nav class="hp-store-utility" aria-label="Store">${a.map(e=>`<a href="#">${o(e)}</a>`).join("")}</nav>`}function y({items:a=["Home","Laptops","HP OmniBook 5"]}={}){const e=a.length-1;return`<nav aria-label="Breadcrumb"><ol class="hp-breadcrumb">${a.map((t,s)=>s===e?`<li aria-current="page">${o(t)}</li>`:`<li><a href="#">${o(t)}</a></li><li aria-hidden="true">${i("chevron-right")}</li>`).join("")}</ol></nav>`}function _({tabs:a=["Overview","Specs","Reviews","Support"],selected:e=0,id:t="tabs"}={}){return`<div class="hp-tabs" role="tablist" data-hp-tabs>${a.map((s,r)=>`<button class="hp-tab" role="tab" type="button" id="${t}-${r}" aria-selected="${r===e}" tabindex="${r===e?0:-1}">${o(s)}</button>`).join("")}</div>`}const S=({label:a="Overview",state:e="default"}={})=>`<div class="hp-tabs" role="tablist" style="border:0"><button class="hp-tab" role="tab" type="button" aria-selected="${e==="selected"}">${o(a)}</button></div>`;function B({steps:a=["Identify","Download","Install"],current:e=1}={}){return`<ol class="hp-steps" aria-label="Progress">${a.map((t,s)=>{const r=s+1,c=r===e?' aria-current="step"':"",n=r<e?" is-done":"",p=s<a.length-1?'<li class="hp-steps__line" aria-hidden="true"></li>':"";return`<li class="hp-step${n}"${c}><span class="hp-step__num">${r}</span>${o(t)}${n?'<span class="visually-hidden"> (completed)</span>':""}</li>${p}`}).join("")}</ol>`}export{y as B,$ as D,m as H,u as L,h as N,d as S,_ as T,g as a,B as b,S as c};
