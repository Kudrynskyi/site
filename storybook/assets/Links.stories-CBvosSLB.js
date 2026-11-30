import"./icon-m_v8Gc6U.js";import{L as a,I as n}from"./actions-DRSfnsF_.js";const R={title:"Components/Links & Icon buttons/Link",tags:["autodocs"],parameters:{docs:{description:{component:'Inline/stand-alone text link for secondary actions such as "See all" or "Read the story". Colour theme/base, underline on hover. Use Small (14/18) in nav and footer lists.'}}},render:e=>a(e),argTypes:{size:{control:"inline-radio",options:["default","small"]},state:{control:"inline-radio",options:["default","hover"]},showArrow:{control:"boolean"}},args:{label:"See all",size:"default",state:"default",showArrow:!0,href:"#"}},o={},r={args:{size:"small",label:"See all"}},s={args:{state:"hover"}},t={name:"Without arrow",args:{showArrow:!1,label:"Remove",size:"small"}},l={name:"All variants",parameters:{controls:{disable:!0}},render:()=>`<div class="doc">${["default","small"].map(e=>`<div class="doc-row"><span class="doc-row__label">${e}</span>${a({size:e})}${a({size:e,state:"hover"})}${a({size:e,label:"Read the story"})}</div>`).join("")}</div>`},c={name:"Showcase (Light / Dark)",parameters:{controls:{disable:!0}},render:()=>["light","dark"].map(e=>`
    <div class="doc-panel doc-row" data-hpi-mode="${e}" style="margin-bottom:24px">
      ${a({label:"Read the story"})}
      ${a({label:"Software and Drivers",size:"small"})}
      ${n({icon:"search",label:"Search"})}
      ${n({icon:"cart",label:"Cart"})}
      ${n({icon:"user",label:"Account"})}
      ${n({icon:"menu",label:"Menu"})}
      ${n({icon:"play",label:"Play video",size:"large"})}
    </div>`).join("")};var i,d,m;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(m=(d=o.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var u,p,h;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    size: 'small',
    label: 'See all'
  }
}`,...(h=(p=r.parameters)==null?void 0:p.docs)==null?void 0:h.source}}};var b,v,$;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    state: 'hover'
  }
}`,...($=(v=s.parameters)==null?void 0:v.docs)==null?void 0:$.source}}};var w,g,S;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Without arrow',
  args: {
    showArrow: false,
    label: 'Remove',
    size: 'small'
  }
}`,...(S=(g=t.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var f,k,A;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'All variants',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => \`<div class="doc">\${['default', 'small'].map(size => \`<div class="doc-row"><span class="doc-row__label">\${size}</span>\${Link({
    size
  })}\${Link({
    size,
    state: 'hover'
  })}\${Link({
    size,
    label: 'Read the story'
  })}</div>\`).join('')}</div>\`
}`,...(A=(k=l.parameters)==null?void 0:k.docs)==null?void 0:A.source}}};var L,y,z;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Showcase (Light / Dark)',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ['light', 'dark'].map(mode => \`
    <div class="doc-panel doc-row" data-hpi-mode="\${mode}" style="margin-bottom:24px">
      \${Link({
    label: 'Read the story'
  })}
      \${Link({
    label: 'Software and Drivers',
    size: 'small'
  })}
      \${IconButton({
    icon: 'search',
    label: 'Search'
  })}
      \${IconButton({
    icon: 'cart',
    label: 'Cart'
  })}
      \${IconButton({
    icon: 'user',
    label: 'Account'
  })}
      \${IconButton({
    icon: 'menu',
    label: 'Menu'
  })}
      \${IconButton({
    icon: 'play',
    label: 'Play video',
    size: 'large'
  })}
    </div>\`).join('')
}`,...(z=(y=c.parameters)==null?void 0:y.docs)==null?void 0:z.source}}};const _=["Default","Small","Hover","WithoutArrow","AllVariants","LinksAndIconButtonsShowcase"];export{l as AllVariants,o as Default,s as Hover,c as LinksAndIconButtonsShowcase,r as Small,t as WithoutArrow,_ as __namedExportsOrder,R as default};
