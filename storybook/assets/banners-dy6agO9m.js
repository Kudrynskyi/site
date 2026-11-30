import{e as o,I as d}from"./icon-m_v8Gc6U.js";import{B as t}from"./actions-DRSfnsF_.js";import{M as m}from"./cards-CvAdZpcc.js";function y({message:a="Cyber Monday: save up to 73% on select Doorbusters",link:r="Shop deals",dismissible:e=!0}={}){return`<div class="hp-promo-bar" role="region" aria-label="Promotion" data-hp-promo>
    <span>${o(a)}</span>
    <a class="hp-promo-bar__link" href="#">${o(r)}</a>
    ${e?`<button class="hp-promo-bar__close" type="button" aria-label="Dismiss promotion" data-hp-dismiss>${d("close")}</button>`:""}
  </div>`}function f({eyebrow:a="Built for what's next",showEyebrow:r=!0,title:e='HP OmniBook 5 14"',subtitle:i="Keep up with everything life throws at you, with all-day battery and Intel Core 5 performance.",primary:l="Compare models",secondary:n="Shop OmniBook",tone:p="light",layout:h="desktop",headingLevel:c=1}={}){const s=`h${c}`;return`<section class="hp-hero${h==="mobile"?" hp-hero--mobile":""}" data-hpi-mode="${p}" aria-label="${o(e)}">
    <div class="hp-hero__content">
      ${r?`<p class="t-eyebrow">${o(a)}</p>`:""}
      <${s} class="t-heading-hero">${o(e)}</${s}>
      <p class="t-heading-card">${o(i)}</p>
      <div class="hp-hero__actions">
        ${t({label:l,style:"primary",color:"neutral",size:"large",href:"#"})}
        ${t({label:n,style:"secondary",color:"neutral",size:"large",href:"#"})}
      </div>
    </div>
    <div class="hp-hero__media">${m()}</div>
  </section>`}export{f as H,y as P};
