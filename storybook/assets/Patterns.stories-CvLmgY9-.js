import{i as vr}from"./icon-m_v8Gc6U.js";import{B as Br,b as Sr,a as Pr,T as fr,c as Cr}from"./navigation-BTAMjN0G.js";import{A as hr,B as a,e as kr,f as R,h as br,F as xr,j as L,O as $r,k as G,P as I,g as wr,Q as Tr,R as Or,i as Ar,T as Fr}from"./cards-CvAdZpcc.js";import"./actions-DRSfnsF_.js";const Ir={title:"Patterns/All patterns",parameters:{layout:"padded"}},n={name:"Breadcrumb",render:({parent:e,current:r})=>Br({items:["Home",e,r]}),args:{parent:"Laptops",current:"HP OmniBook 5"}},t={name:"Badge",render:e=>a(e),argTypes:{tone:{control:"inline-radio",options:["brand","sale","neutral","dark"]}},args:{label:"Copilot+ PC",tone:"brand"}},o={name:"Badge · all tones",render:()=>`<div class="doc-row">${a({tone:"brand"})}${a({tone:"sale",label:"Save $200.00"})}${a({tone:"neutral",label:"ENERGY STAR"})}${a({tone:"dark",label:"BEST VALUE"})}</div>`},s={name:"Rating",render:e=>Or(e),argTypes:{value:{control:{type:"range",min:0,max:5,step:.1}}},args:{value:4.4,count:701}},i={name:"Price block",render:e=>I(e),argTypes:{size:{control:"inline-radio",options:["default","large"]}},args:{price:"$499.99",was:"MSRP $699.99",savings:"Save $200.00 (28% off)",size:"default"}},c={name:"Price block · sizes",render:()=>`<div class="doc-row" style="gap:64px">${I()}${I({size:"large"})}</div>`},l={name:"Checkbox",render:e=>R(e),args:{label:"Intel Core Ultra 7",checked:!1,disabled:!1}},d={name:"Checkbox · states",render:()=>`<div class="doc-row" style="gap:48px">${R()}${R({checked:!0})}${R({label:"Disabled",disabled:!0})}</div>`},p={name:"Filter chip",render:e=>xr(e),args:{label:"For work",selected:!1},parameters:{docs:{description:{story:"Click to toggle. Selected chips show a remove icon."}}}},m={name:"Filter chip · group",render:()=>`<div class="hp-chip-group" role="group" aria-label="Filter by need">${["For work","For study","For creating","For gaming"].map((e,r)=>xr({label:e,selected:r===0})).join("")}</div>`},u={name:"Tab",render:e=>Cr(e),argTypes:{state:{control:"inline-radio",options:["default","selected"]}},args:{label:"Overview",state:"default"}},g={name:"Tab · row",render:e=>fr(e),args:{tabs:["Overview","Specs","Reviews","Support"],selected:0},parameters:{docs:{description:{story:"Click or use the arrow keys to change the selected tab."}}}},y={name:"Accordion item",render:e=>`<div style="max-width:720px">${hr(e)}</div>`,args:{title:"What is the HP All-In Plan?",body:"A monthly plan that includes a new HP printer, automatic ink delivery and continuous printer coverage.",expanded:!1}},S={name:"Accordion · FAQ group",render:()=>`<div style="max-width:720px">${[["What is the HP All-In Plan?","A monthly plan that includes a new HP printer, automatic ink delivery and continuous printer coverage.",!0],["Can I cancel anytime?","You can cancel after the commitment period; early cancellation fees may apply."],["How is ink delivered?","Your printer orders ink automatically before you run out, with free shipping."]].map(([e,r,H])=>hr({title:e,body:r,expanded:H})).join("")}</div>`},h={name:"Text field",render:e=>Fr(e),argTypes:{state:{control:"inline-radio",options:["default","focus"]}},args:{label:"Serial number or product name",placeholder:"e.g. HP OmniBook 5",value:"",state:"default"}},b={name:"Section header",render:e=>Ar(e),args:{title:"Shop by category",showLink:!0,link:"See all"}},x={name:"Card / Product listing",render:e=>wr(e),argTypes:{rating:{control:{type:"range",min:0,max:5,step:.1}}},args:{name:"HP OmniBook 5 Laptop AI 16-af1037nr",specs:'Intel Core Ultra 7 · 16 GB memory · 512 GB SSD · 16" 2K display',showBadge:!0,badge:"Copilot+ PC",rating:4.4,reviews:701,price:"$499.99",was:"MSRP $699.99",savings:"Save $200.00 (28% off)"}},v={name:"Option selector",render:e=>L(e),args:{title:"16 GB memory",detail:"LPDDR5x",delta:"+ $0.00",selected:!1}},B={name:"Option selector · group",render:()=>`<fieldset class="hp-option-group" style="max-width:420px"><legend class="t-title-tile" style="margin-bottom:12px">Memory</legend>
    ${L({title:"16 GB memory",detail:"LPDDR5x",delta:"+ $0.00",selected:!0})}
    ${L({title:"32 GB memory",detail:"LPDDR5x",delta:"+ $150.00"})}
  </fieldset>`},P={name:"Quantity stepper",render:e=>Tr(e),args:{quantity:1,min:1,max:10}},f={name:"Plan card",render:e=>G(e),args:{tier:"Everyday",printer:"HP Smart Tank 6001r",type:"Tank printer",amount:"$8.99/month",pages:"for 100 pages of printing",commitment:"3-year commitment",highlight:!1,showRibbon:!1}},C={name:"Plan card · highlight",render:()=>`<div class="doc-row" style="align-items:flex-start">${G()}${G({highlight:!0,showRibbon:!0})}</div>`},k={name:"Cart line item",render:e=>`<div style="max-width:880px">${kr(e)}</div>`,args:{name:"HP OmniBook 5 Laptop AI 14-mh0513nr",specs:'Intel Core 5 · 8 GB · 256 GB SSD · 14" 2K touch · Starlit blue',price:"$499.99",was:"$699.99",quantity:1}},$={name:"Order summary",render:e=>$r(e),args:{total:"$499.99"}},w={name:"Steps",render:e=>Sr(e),argTypes:{current:{control:"inline-radio",options:[1,2,3]}},args:{current:1}},T={name:"Steps · all",render:()=>`<div style="display:flex;flex-direction:column;gap:28px">${[1,2,3].map(e=>Sr({current:e})).join("")}</div>`},O={name:"Choice tile",render:e=>br(e),argTypes:{icon:{control:"select",options:vr}},args:{label:"Laptop",icon:"laptop",selected:!1}},A={name:"Choice tile · group",render:()=>`<div class="doc-row" role="radiogroup" aria-label="Product type">${[["Printer","printer"],["Laptop","laptop",!0],["Desktop","laptop"],["Other","help"]].map(([e,r,H])=>br({label:e,icon:r,selected:H,name:"type-group"})).join("")}</div>`},F={name:"Store utility bar",parameters:{layout:"fullscreen"},render:()=>Pr()};var D,E,z;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Breadcrumb',
  render: ({
    parent,
    current
  }) => Breadcrumb({
    items: ['Home', parent, current]
  }),
  args: {
    parent: 'Laptops',
    current: 'HP OmniBook 5'
  }
}`,...(z=(E=n.parameters)==null?void 0:E.docs)==null?void 0:z.source}}};var U,j,Q;t.parameters={...t.parameters,docs:{...(U=t.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Badge',
  render: args => Badge(args),
  argTypes: {
    tone: {
      control: 'inline-radio',
      options: ['brand', 'sale', 'neutral', 'dark']
    }
  },
  args: {
    label: 'Copilot+ PC',
    tone: 'brand'
  }
}`,...(Q=(j=t.parameters)==null?void 0:j.docs)==null?void 0:Q.source}}};var M,Y,q;o.parameters={...o.parameters,docs:{...(M=o.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Badge · all tones',
  render: () => \`<div class="doc-row">\${Badge({
    tone: 'brand'
  })}\${Badge({
    tone: 'sale',
    label: 'Save $200.00'
  })}\${Badge({
    tone: 'neutral',
    label: 'ENERGY STAR'
  })}\${Badge({
    tone: 'dark',
    label: 'BEST VALUE'
  })}</div>\`
}`,...(q=(Y=o.parameters)==null?void 0:Y.docs)==null?void 0:q.source}}};var K,N,W;s.parameters={...s.parameters,docs:{...(K=s.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Rating',
  render: args => Rating(args),
  argTypes: {
    value: {
      control: {
        type: 'range',
        min: 0,
        max: 5,
        step: 0.1
      }
    }
  },
  args: {
    value: 4.4,
    count: 701
  }
}`,...(W=(N=s.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};var _,V,J;i.parameters={...i.parameters,docs:{...(_=i.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Price block',
  render: args => PriceBlock(args),
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['default', 'large']
    }
  },
  args: {
    price: '$499.99',
    was: 'MSRP $699.99',
    savings: 'Save $200.00 (28% off)',
    size: 'default'
  }
}`,...(J=(V=i.parameters)==null?void 0:V.docs)==null?void 0:J.source}}};var X,Z,ee;c.parameters={...c.parameters,docs:{...(X=c.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Price block · sizes',
  render: () => \`<div class="doc-row" style="gap:64px">\${PriceBlock()}\${PriceBlock({
    size: 'large'
  })}</div>\`
}`,...(ee=(Z=c.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var re,ae,ne;l.parameters={...l.parameters,docs:{...(re=l.parameters)==null?void 0:re.docs,source:{originalSource:`{
  name: 'Checkbox',
  render: args => Checkbox(args),
  args: {
    label: 'Intel Core Ultra 7',
    checked: false,
    disabled: false
  }
}`,...(ne=(ae=l.parameters)==null?void 0:ae.docs)==null?void 0:ne.source}}};var te,oe,se;d.parameters={...d.parameters,docs:{...(te=d.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: 'Checkbox · states',
  render: () => \`<div class="doc-row" style="gap:48px">\${Checkbox()}\${Checkbox({
    checked: true
  })}\${Checkbox({
    label: 'Disabled',
    disabled: true
  })}</div>\`
}`,...(se=(oe=d.parameters)==null?void 0:oe.docs)==null?void 0:se.source}}};var ie,ce,le;p.parameters={...p.parameters,docs:{...(ie=p.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  name: 'Filter chip',
  render: args => FilterChip(args),
  args: {
    label: 'For work',
    selected: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Click to toggle. Selected chips show a remove icon.'
      }
    }
  }
}`,...(le=(ce=p.parameters)==null?void 0:ce.docs)==null?void 0:le.source}}};var de,pe,me;m.parameters={...m.parameters,docs:{...(de=m.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: 'Filter chip · group',
  render: () => \`<div class="hp-chip-group" role="group" aria-label="Filter by need">\${['For work', 'For study', 'For creating', 'For gaming'].map((l, i) => FilterChip({
    label: l,
    selected: i === 0
  })).join('')}</div>\`
}`,...(me=(pe=m.parameters)==null?void 0:pe.docs)==null?void 0:me.source}}};var ue,ge,ye;u.parameters={...u.parameters,docs:{...(ue=u.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: 'Tab',
  render: args => Tab(args),
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'selected']
    }
  },
  args: {
    label: 'Overview',
    state: 'default'
  }
}`,...(ye=(ge=u.parameters)==null?void 0:ge.docs)==null?void 0:ye.source}}};var Se,he,be;g.parameters={...g.parameters,docs:{...(Se=g.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  name: 'Tab · row',
  render: args => Tabs(args),
  args: {
    tabs: ['Overview', 'Specs', 'Reviews', 'Support'],
    selected: 0
  },
  parameters: {
    docs: {
      description: {
        story: 'Click or use the arrow keys to change the selected tab.'
      }
    }
  }
}`,...(be=(he=g.parameters)==null?void 0:he.docs)==null?void 0:be.source}}};var xe,ve,Be;y.parameters={...y.parameters,docs:{...(xe=y.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  name: 'Accordion item',
  render: args => \`<div style="max-width:720px">\${AccordionItem(args)}</div>\`,
  args: {
    title: 'What is the HP All-In Plan?',
    body: 'A monthly plan that includes a new HP printer, automatic ink delivery and continuous printer coverage.',
    expanded: false
  }
}`,...(Be=(ve=y.parameters)==null?void 0:ve.docs)==null?void 0:Be.source}}};var Pe,fe,Ce;S.parameters={...S.parameters,docs:{...(Pe=S.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  name: 'Accordion · FAQ group',
  render: () => \`<div style="max-width:720px">\${[['What is the HP All-In Plan?', 'A monthly plan that includes a new HP printer, automatic ink delivery and continuous printer coverage.', true], ['Can I cancel anytime?', 'You can cancel after the commitment period; early cancellation fees may apply.'], ['How is ink delivered?', 'Your printer orders ink automatically before you run out, with free shipping.']].map(([title, body, expanded]) => AccordionItem({
    title,
    body,
    expanded
  })).join('')}</div>\`
}`,...(Ce=(fe=S.parameters)==null?void 0:fe.docs)==null?void 0:Ce.source}}};var ke,$e,we;h.parameters={...h.parameters,docs:{...(ke=h.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  name: 'Text field',
  render: args => TextField(args),
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'focus']
    }
  },
  args: {
    label: 'Serial number or product name',
    placeholder: 'e.g. HP OmniBook 5',
    value: '',
    state: 'default'
  }
}`,...(we=($e=h.parameters)==null?void 0:$e.docs)==null?void 0:we.source}}};var Te,Oe,Ae;b.parameters={...b.parameters,docs:{...(Te=b.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  name: 'Section header',
  render: args => SectionHeader(args),
  args: {
    title: 'Shop by category',
    showLink: true,
    link: 'See all'
  }
}`,...(Ae=(Oe=b.parameters)==null?void 0:Oe.docs)==null?void 0:Ae.source}}};var Fe,Re,He;x.parameters={...x.parameters,docs:{...(Fe=x.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  name: 'Card / Product listing',
  render: args => CardProductListing(args),
  argTypes: {
    rating: {
      control: {
        type: 'range',
        min: 0,
        max: 5,
        step: 0.1
      }
    }
  },
  args: {
    name: 'HP OmniBook 5 Laptop AI 16-af1037nr',
    specs: 'Intel Core Ultra 7 · 16 GB memory · 512 GB SSD · 16" 2K display',
    showBadge: true,
    badge: 'Copilot+ PC',
    rating: 4.4,
    reviews: 701,
    price: '$499.99',
    was: 'MSRP $699.99',
    savings: 'Save $200.00 (28% off)'
  }
}`,...(He=(Re=x.parameters)==null?void 0:Re.docs)==null?void 0:He.source}}};var Le,Ge,Ie;v.parameters={...v.parameters,docs:{...(Le=v.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  name: 'Option selector',
  render: args => OptionSelector(args),
  args: {
    title: '16 GB memory',
    detail: 'LPDDR5x',
    delta: '+ $0.00',
    selected: false
  }
}`,...(Ie=(Ge=v.parameters)==null?void 0:Ge.docs)==null?void 0:Ie.source}}};var De,Ee,ze;B.parameters={...B.parameters,docs:{...(De=B.parameters)==null?void 0:De.docs,source:{originalSource:`{
  name: 'Option selector · group',
  render: () => \`<fieldset class="hp-option-group" style="max-width:420px"><legend class="t-title-tile" style="margin-bottom:12px">Memory</legend>
    \${OptionSelector({
    title: '16 GB memory',
    detail: 'LPDDR5x',
    delta: '+ $0.00',
    selected: true
  })}
    \${OptionSelector({
    title: '32 GB memory',
    detail: 'LPDDR5x',
    delta: '+ $150.00'
  })}
  </fieldset>\`
}`,...(ze=(Ee=B.parameters)==null?void 0:Ee.docs)==null?void 0:ze.source}}};var Ue,je,Qe;P.parameters={...P.parameters,docs:{...(Ue=P.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  name: 'Quantity stepper',
  render: args => QuantityStepper(args),
  args: {
    quantity: 1,
    min: 1,
    max: 10
  }
}`,...(Qe=(je=P.parameters)==null?void 0:je.docs)==null?void 0:Qe.source}}};var Me,Ye,qe;f.parameters={...f.parameters,docs:{...(Me=f.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  name: 'Plan card',
  render: args => PlanCard(args),
  args: {
    tier: 'Everyday',
    printer: 'HP Smart Tank 6001r',
    type: 'Tank printer',
    amount: '$8.99/month',
    pages: 'for 100 pages of printing',
    commitment: '3-year commitment',
    highlight: false,
    showRibbon: false
  }
}`,...(qe=(Ye=f.parameters)==null?void 0:Ye.docs)==null?void 0:qe.source}}};var Ke,Ne,We;C.parameters={...C.parameters,docs:{...(Ke=C.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  name: 'Plan card · highlight',
  render: () => \`<div class="doc-row" style="align-items:flex-start">\${PlanCard()}\${PlanCard({
    highlight: true,
    showRibbon: true
  })}</div>\`
}`,...(We=(Ne=C.parameters)==null?void 0:Ne.docs)==null?void 0:We.source}}};var _e,Ve,Je;k.parameters={...k.parameters,docs:{...(_e=k.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  name: 'Cart line item',
  render: args => \`<div style="max-width:880px">\${CartLineItem(args)}</div>\`,
  args: {
    name: 'HP OmniBook 5 Laptop AI 14-mh0513nr',
    specs: 'Intel Core 5 · 8 GB · 256 GB SSD · 14" 2K touch · Starlit blue',
    price: '$499.99',
    was: '$699.99',
    quantity: 1
  }
}`,...(Je=(Ve=k.parameters)==null?void 0:Ve.docs)==null?void 0:Je.source}}};var Xe,Ze,er;$.parameters={...$.parameters,docs:{...(Xe=$.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  name: 'Order summary',
  render: args => OrderSummary(args),
  args: {
    total: '$499.99'
  }
}`,...(er=(Ze=$.parameters)==null?void 0:Ze.docs)==null?void 0:er.source}}};var rr,ar,nr;w.parameters={...w.parameters,docs:{...(rr=w.parameters)==null?void 0:rr.docs,source:{originalSource:`{
  name: 'Steps',
  render: args => Steps(args),
  argTypes: {
    current: {
      control: 'inline-radio',
      options: [1, 2, 3]
    }
  },
  args: {
    current: 1
  }
}`,...(nr=(ar=w.parameters)==null?void 0:ar.docs)==null?void 0:nr.source}}};var tr,or,sr;T.parameters={...T.parameters,docs:{...(tr=T.parameters)==null?void 0:tr.docs,source:{originalSource:`{
  name: 'Steps · all',
  render: () => \`<div style="display:flex;flex-direction:column;gap:28px">\${[1, 2, 3].map(c => Steps({
    current: c
  })).join('')}</div>\`
}`,...(sr=(or=T.parameters)==null?void 0:or.docs)==null?void 0:sr.source}}};var ir,cr,lr;O.parameters={...O.parameters,docs:{...(ir=O.parameters)==null?void 0:ir.docs,source:{originalSource:`{
  name: 'Choice tile',
  render: args => ChoiceTile(args),
  argTypes: {
    icon: {
      control: 'select',
      options: iconNames
    }
  },
  args: {
    label: 'Laptop',
    icon: 'laptop',
    selected: false
  }
}`,...(lr=(cr=O.parameters)==null?void 0:cr.docs)==null?void 0:lr.source}}};var dr,pr,mr;A.parameters={...A.parameters,docs:{...(dr=A.parameters)==null?void 0:dr.docs,source:{originalSource:`{
  name: 'Choice tile · group',
  render: () => \`<div class="doc-row" role="radiogroup" aria-label="Product type">\${[['Printer', 'printer'], ['Laptop', 'laptop', true], ['Desktop', 'laptop'], ['Other', 'help']].map(([label, icon, selected]) => ChoiceTile({
    label,
    icon,
    selected,
    name: 'type-group'
  })).join('')}</div>\`
}`,...(mr=(pr=A.parameters)==null?void 0:pr.docs)==null?void 0:mr.source}}};var ur,gr,yr;F.parameters={...F.parameters,docs:{...(ur=F.parameters)==null?void 0:ur.docs,source:{originalSource:`{
  name: 'Store utility bar',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => StoreUtilityBar()
}`,...(yr=(gr=F.parameters)==null?void 0:gr.docs)==null?void 0:yr.source}}};const Dr=["BreadcrumbStory","BadgeStory","BadgeTones","RatingStory","PriceBlockStory","PriceBlockSizes","CheckboxStory","CheckboxStates","FilterChipStory","FilterChipGroup","TabStory","TabRow","AccordionStory","AccordionGroup","TextFieldStory","SectionHeaderStory","ProductListingCard","OptionSelectorStory","OptionSelectorGroup","QuantityStepperStory","PlanCardStory","PlanCardHighlight","CartLine","OrderSummaryStory","StepsStory","StepsAll","ChoiceTileStory","ChoiceTileGroup","StoreUtility"];export{S as AccordionGroup,y as AccordionStory,t as BadgeStory,o as BadgeTones,n as BreadcrumbStory,k as CartLine,d as CheckboxStates,l as CheckboxStory,A as ChoiceTileGroup,O as ChoiceTileStory,m as FilterChipGroup,p as FilterChipStory,B as OptionSelectorGroup,v as OptionSelectorStory,$ as OrderSummaryStory,C as PlanCardHighlight,f as PlanCardStory,c as PriceBlockSizes,i as PriceBlockStory,x as ProductListingCard,P as QuantityStepperStory,s as RatingStory,b as SectionHeaderStory,T as StepsAll,w as StepsStory,F as StoreUtility,g as TabRow,u as TabStory,h as TextFieldStory,Dr as __namedExportsOrder,Ir as default};
