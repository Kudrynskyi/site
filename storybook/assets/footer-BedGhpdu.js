import{I as l,e as o}from"./icon-m_v8Gc6U.js";import{A as h}from"./cards-CvAdZpcc.js";import{L as d}from"./navigation-BTAMjN0G.js";const u="data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='180'%20height='20'%20viewBox='0%200%20180%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%20clip-path='url(%23clip0_0_9)'%3e%3ccircle%20id='Social%20icon'%20cx='10'%20cy='10'%20r='10'%20fill='%23E8E8E8'/%3e%3ccircle%20id='Social%20icon_2'%20cx='42'%20cy='10'%20r='10'%20fill='%23E8E8E8'/%3e%3ccircle%20id='Social%20icon_3'%20cx='74'%20cy='10'%20r='10'%20fill='%23E8E8E8'/%3e%3ccircle%20id='Social%20icon_4'%20cx='106'%20cy='10'%20r='10'%20fill='%23E8E8E8'/%3e%3ccircle%20id='Social%20icon_5'%20cx='138'%20cy='10'%20r='10'%20fill='%23E8E8E8'/%3e%3ccircle%20id='Social%20icon_6'%20cx='170'%20cy='10'%20r='10'%20fill='%23E8E8E8'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_9'%3e%3crect%20width='180'%20height='20'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e",c=[{title:"Company",links:["About Us","Contact HP","Careers","Investor Relations","Sustainability","Newsroom"]},{title:"Ways to buy",links:["Shop online","Call an HP rep","Find a reseller","Enterprise store","Public sector purchasing","HP Financing"]},{title:"Support",links:["Download drivers","Support & troubleshooting","Community","Check repair status","Fraud alert","Security center"]},{title:"HP Partners",links:["HP Amplify Partner Program","HP Partner Portal"]},{title:"Developers",links:["HP Developers"]}],_=["Privacy","Cookie Preferences","Your Privacy Choices","Terms of Use","Limited Warranty Statement"],n=({label:e="About Us",state:r="default",href:a="#"}={})=>`<a class="hp-footer-link${r==="hover"?" is-hover":""}" href="${o(a)}">${o(e)}</a>`;function f({title:e="Company",links:r=c[0].links}={}){return`<nav class="hp-footer-column" aria-label="${o(e)}">
    <h2 class="t-title-tile hp-footer-column__title">${o(e)}</h2>
    ${r.slice(0,8).map(a=>n({label:a})).join("")}
  </nav>`}const b=({country:e="United States"}={})=>`<button class="hp-region-selector" type="button" aria-haspopup="dialog">${l("globe",{className:"hp-icon--globe"})}<span><span class="visually-hidden">Country/Region: </span>${o(e)}</span>${l("chevron-down",{className:"hp-icon--chevron"})}</button>`;function g({layout:e="desktop",columns:r=c,legal:a=_,country:i="United States"}={}){const s=e==="mobile"?"©2026 HP Development Company, L.P.":"©2026 HP Development Company, L.P. The information contained herein is subject to change without notice.";return`<footer class="hp-footer${e==="mobile"?" hp-footer--mobile":""}">
    <div class="hp-footer__columns">${r.map(t=>f(t)).join("")}</div>
    <div class="hp-footer__groups">${r.map(t=>h({title:t.title,bodyHtml:t.links.map(p=>n({label:p})).join("")})).join("")}</div>
    <hr class="hp-footer__divider">
    <div class="hp-footer__bottom">
      ${b({country:i})}
      <nav class="hp-footer__legal" aria-label="Legal">${a.map(t=>`<a href="#">${o(t)}</a>`).join("")}</nav>
    </div>
    <p class="hp-footer__copy">${s}</p>
  </footer>`}function $({size:e="desktop"}={}){const r=["Laptops","Desktops","Printers","Accessories","Subscriptions","Support"],a=(i,s)=>`<button class="hp-icon-btn hp-icon-btn--ghost hp-icon-btn--small" type="button" aria-label="${s}">${l(i)}</button>`;return`<header class="hp-replica-header${e!=="desktop"?` hp-replica-header--${e}`:""}">
    <div class="hp-replica-header__left">
      ${d()}
      <nav class="hp-replica-header__nav" aria-label="Main">
        ${r.map(i=>`<a href="#">${i}</a>`).join("")}
        <a class="hp-replica-header__biz" href="#">HP for Business</a>
      </nav>
    </div>
    <div class="hp-replica-header__right">
      <form class="hp-replica-header__search" role="search" onsubmit="return false">
        <input type="search" placeholder="What are you looking for?" aria-label="What are you looking for?">${l("search")}
      </form>
      <a class="hp-replica-header__icon" href="#" aria-label="Cart">${l("cart")}</a>
      <a class="hp-replica-header__icon" href="#" aria-label="Account">${l("user")}</a>
    </div>
    <div class="hp-replica-header__mobile">${a("search","Search")}${a("cart","Cart")}${a("user","Account")}${a("menu","Menu")}</div>
  </header>`}const m=[["About Us",["Contact HP","Careers","Investor relations","Sustainability Progress","Inclusion at HP","Newsroom","Tech Takes","HP Store Newsletter","HP Printables Newsletter"]],["Ways to buy",["Shop online","Call an HP rep","Find a reseller","Enterprise store","Public sector purchasing","HP Financing","Discount Programs"]],["Support",["Download drivers","Support & troubleshooting","Community","Authorized service providers","Check repair status","Fraud alert","Security Center"]],["HP Partners",["HP Amplify Partner Program","HP Partner Portal","Developers"]]],v=["Recalls","Product recycling","Accessibility","CA Supply Chains Act","Privacy","Cookie Preferences","Your privacy choices","Terms of use","Limited warranty statement","Terms & conditions of sales & service","IP Notices","EU Data Act"];function C(){return`<footer class="hp-replica-footer" data-hpi-mode="dark">
    <button class="hp-replica-footer__related" type="button" aria-expanded="false" data-hp-toggle-expanded>Related links${l("chevron-down")}</button>
    <p class="hp-replica-footer__country">Country/Region <b>United States</b></p>
    <div class="hp-replica-footer__cols">
      ${m.map(([e,r])=>`<nav class="hp-replica-footer__col" aria-label="${o(e)}"><a class="hp-replica-footer__col-title" href="#">${o(e)}</a>${r.map(a=>`<a href="#">${o(a)}</a>`).join("")}</nav>`).join("")}
      <div class="hp-replica-footer__col"><span class="hp-replica-footer__col-title">Stay connected</span><img class="hp-replica-footer__social" src="${u}" width="180" height="20" alt="Social media links (placeholders)"></div>
    </div>
    <nav class="hp-replica-footer__legal" aria-label="Legal">${v.map(e=>`<a href="#">${o(e)}</a>`).join("")}</nav>
    <p class="hp-replica-footer__copy">©2026 HP Development Company, L.P. The information contained herein is subject to change without notice.</p>
  </footer>`}function E({hours:e=18,minutes:r=27,seconds:a=2,live:i=!0}={}){const s=t=>String(t).padStart(2,"0");return`<div class="hp-replica-store-bar">
    <div class="hp-replica-store-bar__promo">
      <b class="hp-replica-store-bar__title">Cyber Monday Deals</b>
      <p class="hp-replica-store-bar__text">Save up to 73% on select products, Holiday Price Match and FREE shipping Storewide. Pay with HP Financing, protect your new PC with up to 40% off select HP Care Packs.</p>
      <div class="hp-replica-store-bar__cta">
        <a class="hp-replica-store-bar__shop" href="#">SHOP</a>
        <div class="hp-replica-store-bar__cta" role="timer" aria-label="Time left"${i?` data-hp-countdown="${e*3600+r*60+a}"`:""}>
          <span class="hp-replica-store-bar__unit"><b data-unit="h">${s(e)}</b>HRS</span>
          <span class="hp-replica-store-bar__unit"><b data-unit="m">${s(r)}</b>MIN</span>
          <span class="hp-replica-store-bar__unit"><b data-unit="s">${s(a)}</b>SEC</span>
        </div>
      </div>
    </div>
    <nav class="hp-replica-store-bar__utility" aria-label="Store">
      <a href="#">SALES ADVISORS: 1-866-625-3906</a><a href="#">ORDER STATUS</a><a href="#">CUSTOMER SERVICE</a><a href="#">DISCOUNT PROGRAMS ▾</a><a href="#">HP FINANCING</a>
    </nav>
  </div>`}export{f as F,b as R,g as a,n as b,C as c,$ as d,E as e};
