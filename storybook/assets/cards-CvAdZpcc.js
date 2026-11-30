import{e as a,I as n}from"./icon-m_v8Gc6U.js";import{L as d,B as o}from"./actions-DRSfnsF_.js";const $=({label:s="Copilot+ PC",tone:e="brand"}={})=>`<span class="hp-badge hp-badge--${e}">${a(s)}</span>`;function m({value:s=4.4,count:e=701}={}){const t=Array.from({length:5},(l,r)=>{const i=s-r,p=i>=.75?"":i>=.25?"is-half":"is-empty";return n("star",{className:p})}).join("");return`<span class="hp-rating" role="img" aria-label="Rated ${s} out of 5 from ${e} reviews">${t}<span class="hp-rating__score" aria-hidden="true">${s} (${e})</span></span>`}function b({price:s="$499.99",was:e="MSRP $699.99",savings:t="Save $200.00 (28% off)",size:l="default"}={}){const r=l==="large"?"t-heading-section":"t-heading-card";return`<div class="hp-price">
    ${e?`<span class="hp-price__was">${a(e)}</span>`:""}
    <b class="hp-price__now ${r}">${a(s)}</b>
    ${t?$({label:t,tone:"sale"}):""}
  </div>`}function _({label:s="Intel Core Ultra 7",checked:e=!1,disabled:t=!1,name:l=""}={}){return`<label class="hp-checkbox">
    <input type="checkbox"${l?` name="${a(l)}"`:""}${e?" checked":""}${t?" disabled":""}>
    <span class="hp-checkbox__box">${n("check")}</span>
    <span>${a(s)}</span>
  </label>`}const k=({label:s="For work",selected:e=!1}={})=>`<button class="hp-chip" type="button" aria-pressed="${e}" data-hp-chip>${a(s)}${n("close")}<span class="visually-hidden">${e?" (selected)":""}</span></button>`;let f=0;function w({title:s="What is the HP All-In Plan?",body:e="A monthly plan that includes a new HP printer, automatic ink delivery and continuous printer coverage.",expanded:t=!1,bodyHtml:l=""}={}){const r=`hp-acc-${++f}`;return`<div class="hp-accordion">
    <h3 style="margin:0"><button class="hp-accordion__head" type="button" aria-expanded="${t}" aria-controls="${r}" data-hp-accordion>
      <span class="hp-accordion__title">${a(s)}</span>${n("chevron-down")}
    </button></h3>
    <div class="hp-accordion__body" id="${r}"${t?"":" hidden"}>${l||`<p>${a(e)}</p>`}</div>
  </div>`}let y=0;function P({label:s="Serial number or product name",placeholder:e="e.g. HP OmniBook 5",value:t="",state:l="default",type:r="text"}={}){const i=`hp-field-${++y}`;return`<div class="hp-field">
    <label class="hp-field__label" for="${i}">${a(s)}</label>
    <input class="hp-field__input${l==="focus"?" is-focus":""}" id="${i}" type="${r}" placeholder="${a(e)}" value="${a(t)}">
  </div>`}const C=({title:s="Shop by category",showLink:e=!0,link:t="See all"}={})=>`<div class="hp-section-header"><h2 class="t-heading-section">${a(s)}</h2>${e?d({label:t}):""}</div>`;function B({title:s="16 GB memory",detail:e="LPDDR5x",delta:t="+ $0.00",selected:l=!1,name:r="memory"}={}){return`<label class="hp-option">
    <input type="radio" name="${a(r)}" value="${a(s)}"${l?" checked":""}>
    <span class="hp-option__text"><span class="t-title-tile">${a(s)}</span><span class="hp-option__detail">${a(e)}</span></span>
    <span class="hp-option__delta">${a(t)}</span>
  </label>`}function v({quantity:s=1,min:e=1,max:t=10,label:l="Quantity"}={}){return`<div class="hp-stepper" role="group" aria-label="${a(l)}" data-hp-stepper data-min="${e}" data-max="${t}">
    <button type="button" aria-label="Decrease quantity" data-step="-1"${s<=e?" disabled":""}>${n("minus")}</button>
    <output aria-live="polite">${s}</output>
    <button type="button" aria-label="Increase quantity" data-step="1"${s>=t?" disabled":""}>${n("plus")}</button>
  </div>`}function I({name:s="HP OmniBook 5 Laptop AI 14-mh0513nr",specs:e='Intel Core 5 · 8 GB · 256 GB SSD · 14" 2K touch · Starlit blue',price:t="$499.99",was:l="$699.99",quantity:r=1}={}){return`<div class="hp-cart-line">
    ${c()}
    <div class="hp-cart-line__info">
      <h3 class="t-title-tile">${a(s)}</h3>
      <p class="t-body-small hp-cart-line__specs">${a(e)}</p>
      <span class="hp-cart-line__ship">${n("truck")}Free shipping</span>
      ${d({label:"Remove",size:"small",showArrow:!1})}
    </div>
    ${v({quantity:r})}
    <p class="hp-cart-line__price"><span class="hp-cart-line__was"><span class="visually-hidden">Was </span>${a(l)}</span><b class="t-heading-card">${a(t)}</b></p>
  </div>`}function x({rows:s=[["Subtotal (MSRP)","$699.99"],["Savings","−$200.00"],["Shipping","Free"],["Estimated tax","At checkout"]],total:e="$499.99"}={}){return`<aside class="hp-summary" aria-label="Order summary">
    <h2 class="t-heading-card">Order summary</h2>
    <dl class="hp-summary__rows">
      ${s.map(([t,l])=>`<div class="hp-summary__row${t==="Savings"?" hp-summary__row--savings":""}"><dt>${a(t)}</dt><dd>${a(l)}</dd></div>`).join("")}
      <hr class="hp-summary__divider">
      <div class="hp-summary__row hp-summary__row--total"><dt>Total</dt><dd>${a(e)}</dd></div>
    </dl>
    ${o({label:"Checkout",size:"large",block:!0})}
    <span class="hp-summary__secure">${n("lock")}Secure checkout · HP Financing available</span>
  </aside>`}function c({src:s="",alt:e="",height:t=""}={}){const l=t?` style="--media-h:${t}"`:"";return s?`<div class="hp-media"${l}><img src="${a(s)}" alt="${a(e)}" loading="lazy"></div>`:`<div class="hp-media"${l} role="img" aria-label="${a(e||"Image placeholder")}">${n("image")}</div>`}function H({title:s="Laptops",state:e="default",href:t="#"}={}){return`<a class="hp-category-tile${e==="hover"?" is-hover":""}" href="${a(t)}">
    ${c({alt:""})}
    <span class="t-title-tile">${a(s)}</span>
  </a>`}function A({title:s="HP Z Workstations",body:e="Power through heavy workloads with high-performance workstations.",cta:t="Shop"}={}){return`<article class="hp-card-promo">
    ${c()}
    <div class="hp-card-promo__text">
      <h3 class="t-heading-card">${a(s)}</h3>
      <p class="t-body-large">${a(e)}</p>
    </div>
    ${o({label:t,href:"#"})}
  </article>`}function L({name:s='HP OmniBook 5 14"',spec:e="Intel Core 5 · 16 GB · 512 GB SSD",priceLabel:t="Starting at",price:l="$549.99",cta:r="Shop now"}={}){return`<article class="hp-card-product">
    ${c()}
    <div class="hp-card-product__text">
      <h3 class="t-heading-card">${a(s)}</h3>
      <p class="t-body-small hp-card-product__spec">${a(e)}</p>
    </div>
    <p class="hp-card-product__price"><small class="t-caption">${a(t)}</small><b class="t-heading-card">${a(l)}</b></p>
    ${o({label:r,href:"#",block:!0})}
  </article>`}function O({title:s="Zaha Hadid Architects builds innovation with HP",link:e="Read the story"}={}){return`<article class="hp-card-story">
    ${c()}
    <h3 class="t-heading-card">${a(s)}</h3>
    ${d({label:e})}
  </article>`}function T({date:s="September 2026",title:e="Together, we grow",body:t="When you choose HP, you're also supporting forest restoration."}={}){return`<a class="hp-card-news" href="#">
    <span class="t-eyebrow hp-card-news__date">${a(s)}</span>
    <h3 class="t-heading-card hp-card-news__title">${a(e)}</h3>
    <p class="t-body-small hp-card-news__body">${a(t)}</p>
  </a>`}function R({label:s="Software and Drivers",icon:e="help",state:t="default"}={}){return`<a class="hp-support-tile${t==="hover"?" is-hover":""}" href="#">
    ${n(e)}
    <span class="t-title-tile hp-support-tile__label">${a(s)}</span>
    ${n("chevron-right",{className:"hp-icon--chevron"})}
  </a>`}function G({label:s="Laptop",icon:e="laptop",selected:t=!1,name:l="product-type"}={}){return`<label class="hp-choice-tile">
    <input type="radio" name="${a(l)}" value="${a(s)}"${t?" checked":""}>
    ${n(e)}
    <span class="t-title-tile">${a(s)}</span>
  </label>`}function D({tier:s="Everyday",printer:e="HP Smart Tank 6001r",type:t="Tank printer",amount:l="$8.99/month",pages:r="for 100 pages of printing",commitment:i="3-year commitment",highlight:p=!1,showRibbon:h=p}={}){return`<article class="hp-plan-card${p?" hp-plan-card--highlight":""}">
    <div class="hp-plan-card__top">
      <span class="t-eyebrow hp-plan-card__tier">${a(s)}</span>
      ${h?$({label:"BEST VALUE",tone:"dark"}):""}
    </div>
    ${c()}
    <h3 class="t-heading-card">${a(e)}</h3>
    <p class="t-body-small hp-plan-card__type">${a(t)}</p>
    <p class="hp-plan-card__price">
      <small class="t-caption">Plans starting at</small>
      <b class="t-heading-section">${a(l)}</b>
      <span class="t-body-small hp-plan-card__pages">${a(r)}</span>
    </p>
    <p class="t-caption hp-plan-card__commitment">${a(i)}</p>
    ${o({label:"Get started",size:"large",block:!0,href:"#"})}
    ${d({label:"Other plans",size:"small"})}
  </article>`}function F({name:s="HP OmniBook 5 Laptop AI 16-af1037nr",specs:e='Intel Core Ultra 7 · 16 GB memory · 512 GB SSD · 16" 2K display',showBadge:t=!0,badge:l="Copilot+ PC",rating:r=4.4,reviews:i=701,price:p="$499.99",was:h="MSRP $699.99",savings:u="Save $200.00 (28% off)"}={}){return`<article class="hp-card-listing">
    ${c()}
    ${t?$({label:l,tone:"brand"}):""}
    <h3 class="t-title-tile">${a(s)}</h3>
    <p class="t-body-small hp-card-listing__specs">${a(e)}</p>
    ${m({value:r,count:i})}
    ${b({price:p,was:h,savings:u})}
    ${_({label:"Add to compare"})}
    ${o({label:"View details",block:!0,href:"#"})}
  </article>`}export{w as A,$ as B,H as C,k as F,c as M,x as O,b as P,v as Q,m as R,R as S,P as T,T as a,L as b,A as c,O as d,I as e,_ as f,F as g,G as h,C as i,B as j,D as k};
