import"./icon-m_v8Gc6U.js";import{B as v}from"./actions-DRSfnsF_.js";import{a as j,H as M,B as u,b as G,T as U}from"./navigation-BTAMjN0G.js";import{e as g,O as R,F as N,A as i,f as m,g as X,h as _,T as q,i as a,C as J,c as x,b as n,S as K,d as $,a as y,M as W,B as Y,R as Z,P as E,j as h}from"./cards-CvAdZpcc.js";import{H as Q,P as V}from"./banners-dy6agO9m.js";import{a as O}from"./footer-BedGhpdu.js";const oe={title:"Pages/Screens",parameters:{layout:"fullscreen"}},t=(e,r="")=>`<section style="padding:var(--hpi-bc-paddingTop) var(--page-margin);display:flex;flex-direction:column;gap:var(--space-24);${r}">${e}</section>`,p=e=>`<div style="background:var(--hpi-mode-background-default)">${V()}${M()}<main>${e}</main>${O()}</div>`,o={render:()=>p(`
    ${Q()}
    ${t(`${a({title:"Our Products"})}
      <div class="doc-cols-6">${["Laptops","Desktops","Printers","Monitors","Accessories","Ink & Toner"].map(e=>J({title:e})).join("")}</div>`)}
    ${t(`${a({title:"Shop These Must Haves",showLink:!1})}
      <div class="doc-cols-2" style="gap:30px 16px">${x()}${x({title:"HP OmniBook X",body:"Next-gen AI PC with all-day battery life."})}</div>`)}
    ${t(`${a({title:"Deals for you"})}
      <div class="doc-cols-4">${n()}${n({name:"HP OmniDesk",spec:"Intel Core 7 · 32 GB · 1 TB SSD",price:"$849.99"})}${n({name:"HP Smart Tank 7301",spec:"Wireless all-in-one",price:"$279.99"})}${n({name:"HP 527sf Monitor",spec:'27" FHD IPS · 100 Hz',price:"$149.99"})}</div>`)}
    ${t(`${a({title:"How can we help?",showLink:!1})}
      <div class="doc-cols-4">${[["Software and Drivers","download"],["Check warranty","shield"],["Contact support","chat"],["Troubleshooting","help"]].map(([e,r])=>K({label:e,icon:r})).join("")}</div>`)}
    ${t(`${a({title:"See what our customers say"})}
      <div class="doc-cols-3">${$()}${$({title:"Formula 1 team accelerates design with HP Z"})}${$({title:"Schools bring hybrid learning to life"})}</div>`)}
    ${t(`${a({title:"Learn the latest from HP"})}
      <div class="doc-cols-3">${y()}${y({date:"August 2026",title:"HP AI PCs arrive for everyone",body:"Copilot+ features across the OmniBook range."})}${y({date:"July 2026",title:"Printing, simplified",body:"The All-In Plan now covers more printers."})}</div>`)}
  `)},s={name:"Category listing",render:()=>`<div style="background:var(--hpi-mode-background-default)">${j()}${M({active:"Laptops"})}<main>
    ${t(`${u({items:["Home","Laptops"]})}
      <h1 class="t-heading-hero">Laptops</h1>
      <div class="hp-chip-group">${["For work","For study","For creating","For gaming"].map(e=>N({label:e})).join("")}</div>
      <div style="display:flex;flex-wrap:wrap;gap:var(--space-36);align-items:flex-start">
        <aside style="flex:1 1 240px;max-width:320px;display:flex;flex-direction:column" aria-label="Filters">
          ${i({title:"Processor",expanded:!0,bodyHtml:`<div style="display:flex;flex-direction:column;gap:8px">${["Intel Core Ultra 7","Intel Core Ultra 5","AMD Ryzen 7","Snapdragon X"].map(e=>m({label:e})).join("")}</div>`})}
          ${i({title:"Memory",bodyHtml:`<div style="display:flex;flex-direction:column;gap:8px">${["8 GB","16 GB","32 GB"].map(e=>m({label:e})).join("")}</div>`})}
          ${i({title:"Screen size",bodyHtml:`<div style="display:flex;flex-direction:column;gap:8px">${['14"','15.6"','16"'].map(e=>m({label:e})).join("")}</div>`})}
        </aside>
        <div style="flex:999 1 560px;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:30px 16px">
          ${[0,1,2,3,4,5].map(e=>X({showBadge:e%2===0,rating:[4.4,4.7,4.1,4.9,3.8,4.5][e],reviews:[701,120,88,432,51,210][e]})).join("")}
        </div>
      </div>`)}
  </main>${O()}</div>`},l={name:"Product detail",render:()=>p(t(`${u()}
    <div style="display:flex;gap:var(--space-36);flex-wrap:wrap;align-items:flex-start">
      <div style="flex:1 1 480px">${W({height:"520px"})}</div>
      <div style="flex:1 1 420px;display:flex;flex-direction:column;gap:var(--space-16)">
        ${Y({label:"Copilot+ PC"})}
        <h1 class="t-heading-section">HP OmniBook 5 Laptop AI 14-mh0513nr</h1>
        ${Z()}
        ${E({size:"large"})}
        <fieldset class="hp-option-group"><legend class="t-title-tile" style="margin-bottom:12px">Memory</legend>
          ${h({title:"16 GB memory",detail:"LPDDR5x",selected:!0})}
          ${h({title:"32 GB memory",detail:"LPDDR5x",delta:"+ $150.00"})}
        </fieldset>
        <div class="doc-row">${v({label:"Add to cart",size:"large"})}${v({label:"Compare",style:"secondary",size:"large"})}</div>
      </div>
    </div>
    ${U({id:"pdp"})}
    <div style="max-width:720px">${i({title:"Processor",body:"Intel Core 5 120U (up to 5.0 GHz, 12 MB L3 cache, 10 cores, 12 threads)",expanded:!0})}${i({title:"Display",body:'14" diagonal, 2K, touch, IPS, 300 nits'})}${i({title:"Battery",body:"Up to 20 hours"})}</div>
  `))},d={render:()=>p(t(`<h1 class="t-heading-section">Your cart</h1>
    <div style="display:flex;gap:var(--space-36);flex-wrap:wrap;align-items:flex-start">
      <div style="flex:1 1 560px">${g()}${g({name:'HP 527sf 27" Monitor',specs:"FHD IPS · 100 Hz · Ceramic white",price:"$149.99",was:"$179.99",quantity:2})}</div>
      <div style="flex:0 1 400px;position:sticky;top:24px">${R()}</div>
    </div>`))},c={render:()=>p(t(`${u({items:["Support","Software and Drivers"]})}
    <h1 class="t-heading-section">Software and Drivers</h1>
    ${G({current:1})}
    <h2 class="t-heading-card">Identify your product</h2>
    <div class="doc-row" role="radiogroup" aria-label="Product type">${[["Printer","printer"],["Laptop","laptop",!0],["Desktop","laptop"],["Other","help"]].map(([e,r,z])=>_({label:e,icon:r,selected:z,name:"drivers-type"})).join("")}</div>
    <div class="doc-row" style="align-items:flex-end">${q()}${v({label:"Submit",size:"large"})}</div>
  `))};var f,b,P;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => shell(\`
    \${Hero()}
    \${section(\`\${SectionHeader({
    title: 'Our Products'
  })}
      <div class="doc-cols-6">\${['Laptops', 'Desktops', 'Printers', 'Monitors', 'Accessories', 'Ink & Toner'].map(t => CategoryTile({
    title: t
  })).join('')}</div>\`)}
    \${section(\`\${SectionHeader({
    title: 'Shop These Must Haves',
    showLink: false
  })}
      <div class="doc-cols-2" style="gap:30px 16px">\${CardPromo()}\${CardPromo({
    title: 'HP OmniBook X',
    body: 'Next-gen AI PC with all-day battery life.'
  })}</div>\`)}
    \${section(\`\${SectionHeader({
    title: 'Deals for you'
  })}
      <div class="doc-cols-4">\${CardProduct()}\${CardProduct({
    name: 'HP OmniDesk',
    spec: 'Intel Core 7 · 32 GB · 1 TB SSD',
    price: '$849.99'
  })}\${CardProduct({
    name: 'HP Smart Tank 7301',
    spec: 'Wireless all-in-one',
    price: '$279.99'
  })}\${CardProduct({
    name: 'HP 527sf Monitor',
    spec: '27" FHD IPS · 100 Hz',
    price: '$149.99'
  })}</div>\`)}
    \${section(\`\${SectionHeader({
    title: 'How can we help?',
    showLink: false
  })}
      <div class="doc-cols-4">\${[['Software and Drivers', 'download'], ['Check warranty', 'shield'], ['Contact support', 'chat'], ['Troubleshooting', 'help']].map(([label, icon]) => SupportTile({
    label,
    icon
  })).join('')}</div>\`)}
    \${section(\`\${SectionHeader({
    title: 'See what our customers say'
  })}
      <div class="doc-cols-3">\${CardStory()}\${CardStory({
    title: 'Formula 1 team accelerates design with HP Z'
  })}\${CardStory({
    title: 'Schools bring hybrid learning to life'
  })}</div>\`)}
    \${section(\`\${SectionHeader({
    title: 'Learn the latest from HP'
  })}
      <div class="doc-cols-3">\${CardNews()}\${CardNews({
    date: 'August 2026',
    title: 'HP AI PCs arrive for everyone',
    body: 'Copilot+ features across the OmniBook range.'
  })}\${CardNews({
    date: 'July 2026',
    title: 'Printing, simplified',
    body: 'The All-In Plan now covers more printers.'
  })}</div>\`)}
  \`)
}`,...(P=(b=o.parameters)==null?void 0:b.docs)==null?void 0:P.source}}};var C,w,S;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Category listing',
  render: () => \`<div style="background:var(--hpi-mode-background-default)">\${StoreUtilityBar()}\${Header({
    active: 'Laptops'
  })}<main>
    \${section(\`\${Breadcrumb({
    items: ['Home', 'Laptops']
  })}
      <h1 class="t-heading-hero">Laptops</h1>
      <div class="hp-chip-group">\${['For work', 'For study', 'For creating', 'For gaming'].map(l => FilterChip({
    label: l
  })).join('')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:var(--space-36);align-items:flex-start">
        <aside style="flex:1 1 240px;max-width:320px;display:flex;flex-direction:column" aria-label="Filters">
          \${AccordionItem({
    title: 'Processor',
    expanded: true,
    bodyHtml: \`<div style="display:flex;flex-direction:column;gap:8px">\${['Intel Core Ultra 7', 'Intel Core Ultra 5', 'AMD Ryzen 7', 'Snapdragon X'].map(l => Checkbox({
      label: l
    })).join('')}</div>\`
  })}
          \${AccordionItem({
    title: 'Memory',
    bodyHtml: \`<div style="display:flex;flex-direction:column;gap:8px">\${['8 GB', '16 GB', '32 GB'].map(l => Checkbox({
      label: l
    })).join('')}</div>\`
  })}
          \${AccordionItem({
    title: 'Screen size',
    bodyHtml: \`<div style="display:flex;flex-direction:column;gap:8px">\${['14"', '15.6"', '16"'].map(l => Checkbox({
      label: l
    })).join('')}</div>\`
  })}
        </aside>
        <div style="flex:999 1 560px;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:30px 16px">
          \${[0, 1, 2, 3, 4, 5].map(i => CardProductListing({
    showBadge: i % 2 === 0,
    rating: [4.4, 4.7, 4.1, 4.9, 3.8, 4.5][i],
    reviews: [701, 120, 88, 432, 51, 210][i]
  })).join('')}
        </div>
      </div>\`)}
  </main>\${Footer()}</div>\`
}`,...(S=(w=s.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};var H,B,k;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Product detail',
  render: () => shell(section(\`\${Breadcrumb()}
    <div style="display:flex;gap:var(--space-36);flex-wrap:wrap;align-items:flex-start">
      <div style="flex:1 1 480px">\${Media({
    height: '520px'
  })}</div>
      <div style="flex:1 1 420px;display:flex;flex-direction:column;gap:var(--space-16)">
        \${Badge({
    label: 'Copilot+ PC'
  })}
        <h1 class="t-heading-section">HP OmniBook 5 Laptop AI 14-mh0513nr</h1>
        \${Rating()}
        \${PriceBlock({
    size: 'large'
  })}
        <fieldset class="hp-option-group"><legend class="t-title-tile" style="margin-bottom:12px">Memory</legend>
          \${OptionSelector({
    title: '16 GB memory',
    detail: 'LPDDR5x',
    selected: true
  })}
          \${OptionSelector({
    title: '32 GB memory',
    detail: 'LPDDR5x',
    delta: '+ $150.00'
  })}
        </fieldset>
        <div class="doc-row">\${Button({
    label: 'Add to cart',
    size: 'large'
  })}\${Button({
    label: 'Compare',
    style: 'secondary',
    size: 'large'
  })}</div>
      </div>
    </div>
    \${Tabs({
    id: 'pdp'
  })}
    <div style="max-width:720px">\${AccordionItem({
    title: 'Processor',
    body: 'Intel Core 5 120U (up to 5.0 GHz, 12 MB L3 cache, 10 cores, 12 threads)',
    expanded: true
  })}\${AccordionItem({
    title: 'Display',
    body: '14" diagonal, 2K, touch, IPS, 300 nits'
  })}\${AccordionItem({
    title: 'Battery',
    body: 'Up to 20 hours'
  })}</div>
  \`))
}`,...(k=(B=l.parameters)==null?void 0:B.docs)==null?void 0:k.source}}};var D,I,L;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => shell(section(\`<h1 class="t-heading-section">Your cart</h1>
    <div style="display:flex;gap:var(--space-36);flex-wrap:wrap;align-items:flex-start">
      <div style="flex:1 1 560px">\${CartLineItem()}\${CartLineItem({
    name: 'HP 527sf 27" Monitor',
    specs: 'FHD IPS · 100 Hz · Ceramic white',
    price: '$149.99',
    was: '$179.99',
    quantity: 2
  })}</div>
      <div style="flex:0 1 400px;position:sticky;top:24px">\${OrderSummary()}</div>
    </div>\`))
}`,...(L=(I=d.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};var T,A,F;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => shell(section(\`\${Breadcrumb({
    items: ['Support', 'Software and Drivers']
  })}
    <h1 class="t-heading-section">Software and Drivers</h1>
    \${Steps({
    current: 1
  })}
    <h2 class="t-heading-card">Identify your product</h2>
    <div class="doc-row" role="radiogroup" aria-label="Product type">\${[['Printer', 'printer'], ['Laptop', 'laptop', true], ['Desktop', 'laptop'], ['Other', 'help']].map(([label, icon, selected]) => ChoiceTile({
    label,
    icon,
    selected,
    name: 'drivers-type'
  })).join('')}</div>
    <div class="doc-row" style="align-items:flex-end">\${TextField()}\${Button({
    label: 'Submit',
    size: 'large'
  })}</div>
  \`))
}`,...(F=(A=c.parameters)==null?void 0:A.docs)==null?void 0:F.source}}};const se=["Home","CategoryListing","ProductDetail","Cart","Drivers"];export{d as Cart,s as CategoryListing,c as Drivers,o as Home,l as ProductDetail,se as __namedExportsOrder,oe as default};
