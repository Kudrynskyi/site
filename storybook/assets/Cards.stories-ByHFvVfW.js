import{i as Z}from"./icon-m_v8Gc6U.js";import{C as R,M as O,a as _,b as E,c as q,d as z,S as W}from"./cards-CvAdZpcc.js";import"./actions-DRSfnsF_.js";const Q={title:"Components/Cards & Tiles",parameters:{docs:{description:{component:"Category tile, Promo card, Product card, Story and News cards, and the Support tile. All media use the Media/Placeholder slot with a 16 px radius."}}}},r={name:"Media / Placeholder",render:({height:e,src:p})=>`<div style="width:400px">${O({height:e,src:p})}</div>`,args:{height:"240px",src:""},parameters:{docs:{description:{story:"Image slot. Pass `src` for product or lifestyle photography (neutral background)."}}}},o={name:"Category tile",render:e=>R(e),argTypes:{state:{control:"inline-radio",options:["default","hover"]}},args:{title:"Laptops",state:"default"}},a={name:"Category tile · 6-up row",parameters:{layout:"padded"},render:()=>`<div class="doc-cols-6">${["Laptops","Desktops","Printers","Monitors","Accessories","Ink & Toner"].map(e=>R({title:e})).join("")}</div>`},t={name:"Card / Promo",render:e=>`<div style="max-width:676px">${q(e)}</div>`,args:{title:"HP Z Workstations",body:"Power through heavy workloads with high-performance workstations.",cta:"Shop"}},s={name:"Card / Product",render:e=>E(e),args:{name:'HP OmniBook 5 14"',spec:"Intel Core 5 · 16 GB · 512 GB SSD",priceLabel:"Starting at",price:"$549.99",cta:"Shop now"},parameters:{docs:{description:{story:"New for the redesign: adds price and key spec. Sample price is placeholder content."}}}},n={name:"Card / Story",render:e=>z(e),args:{title:"Zaha Hadid Architects builds innovation with HP",link:"Read the story"}},i={name:"Card / News",render:e=>_(e),args:{date:"September 2026",title:"Together, we grow",body:"When you choose HP, you're also supporting forest restoration."}},d={name:"Support tile",render:e=>W(e),argTypes:{state:{control:"inline-radio",options:["default","hover"]},icon:{control:"select",options:Z}},args:{label:"Software and Drivers",icon:"help",state:"default"}},c={name:"Support tile · task strip",render:()=>`<div class="doc-cols-4">${[["Software and Drivers","download"],["Check warranty","shield"],["Contact support","chat"],["Troubleshooting","help"]].map(([e,p])=>W({label:e,icon:p})).join("")}</div>`};var l,m,u;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Media / Placeholder',
  render: ({
    height,
    src
  }) => \`<div style="width:400px">\${Media({
    height,
    src
  })}</div>\`,
  args: {
    height: '240px',
    src: ''
  },
  parameters: {
    docs: {
      description: {
        story: 'Image slot. Pass \`src\` for product or lifestyle photography (neutral background).'
      }
    }
  }
}`,...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var g,h,y;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Category tile',
  render: args => CategoryTile(args),
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'hover']
    }
  },
  args: {
    title: 'Laptops',
    state: 'default'
  }
}`,...(y=(h=o.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var S,w,C;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Category tile · 6-up row',
  parameters: {
    layout: 'padded'
  },
  render: () => \`<div class="doc-cols-6">\${['Laptops', 'Desktops', 'Printers', 'Monitors', 'Accessories', 'Ink & Toner'].map(t => CategoryTile({
    title: t
  })).join('')}</div>\`
}`,...(C=(w=a.parameters)==null?void 0:w.docs)==null?void 0:C.source}}};var P,v,f;t.parameters={...t.parameters,docs:{...(P=t.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Card / Promo',
  render: args => \`<div style="max-width:676px">\${CardPromo(args)}</div>\`,
  args: {
    title: 'HP Z Workstations',
    body: 'Power through heavy workloads with high-performance workstations.',
    cta: 'Shop'
  }
}`,...(f=(v=t.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var k,T,b;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Card / Product',
  render: args => CardProduct(args),
  args: {
    name: 'HP OmniBook 5 14"',
    spec: 'Intel Core 5 · 16 GB · 512 GB SSD',
    priceLabel: 'Starting at',
    price: '$549.99',
    cta: 'Shop now'
  },
  parameters: {
    docs: {
      description: {
        story: 'New for the redesign: adds price and key spec. Sample price is placeholder content.'
      }
    }
  }
}`,...(b=(T=s.parameters)==null?void 0:T.docs)==null?void 0:b.source}}};var x,N,B;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Card / Story',
  render: args => CardStory(args),
  args: {
    title: 'Zaha Hadid Architects builds innovation with HP',
    link: 'Read the story'
  }
}`,...(B=(N=n.parameters)==null?void 0:N.docs)==null?void 0:B.source}}};var H,M,$;i.parameters={...i.parameters,docs:{...(H=i.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Card / News',
  render: args => CardNews(args),
  args: {
    date: 'September 2026',
    title: 'Together, we grow',
    body: "When you choose HP, you're also supporting forest restoration."
  }
}`,...($=(M=i.parameters)==null?void 0:M.docs)==null?void 0:$.source}}};var D,I,L;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Support tile',
  render: args => SupportTile(args),
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'hover']
    },
    icon: {
      control: 'select',
      options: iconNames
    }
  },
  args: {
    label: 'Software and Drivers',
    icon: 'help',
    state: 'default'
  }
}`,...(L=(I=d.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};var A,j,G;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Support tile · task strip',
  render: () => \`<div class="doc-cols-4">\${[['Software and Drivers', 'download'], ['Check warranty', 'shield'], ['Contact support', 'chat'], ['Troubleshooting', 'help']].map(([label, icon]) => SupportTile({
    label,
    icon
  })).join('')}</div>\`
}`,...(G=(j=c.parameters)==null?void 0:j.docs)==null?void 0:G.source}}};const U=["MediaPlaceholder","CategoryTileStory","CategoryTileRow","Promo","Product","Story","News","Support","SupportStrip"];export{a as CategoryTileRow,o as CategoryTileStory,r as MediaPlaceholder,i as News,s as Product,t as Promo,n as Story,d as Support,c as SupportStrip,U as __namedExportsOrder,Q as default};
