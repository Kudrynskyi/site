import"./icon-m_v8Gc6U.js";import{D as V,H as A,L as D,N as I,S as d}from"./navigation-BTAMjN0G.js";import"./actions-DRSfnsF_.js";const E={title:"Components/Navigation",parameters:{docs:{description:{component:"Header for desktop (65 px, white, 36 px margins) and mobile, built from Nav item, Search field, Icon button and the Logo slot."}}}},r={name:"Brand / Logo slot",render:()=>D(),parameters:{docs:{description:{story:"Placeholder for the official HP logo (40 px). Replace with the approved asset from HP brand guidelines."}}}},a={name:"Nav item",render:e=>I(e),argTypes:{state:{control:"inline-radio",options:["default","hover","active"]}},args:{label:"Laptops",state:"default"},parameters:{docs:{description:{story:"Top-level mega-menu trigger. 16/20 Regular, padding 10/12, hover surface mode/background/container-hover."}}}},o={name:"Nav item · all states",render:()=>`<div class="doc-row">${["default","hover","active"].map(e=>I({state:e})).join("")}</div>`},t={name:"Search field",render:e=>d(e),argTypes:{state:{control:"inline-radio",options:["default","hover","focus"]}},args:{placeholder:"Search",value:"",state:"default"},parameters:{docs:{description:{story:"Header search. 40 px high, radius 8, decorative stroke; 2 px #A3A3A3 border on focus."}}}},s={name:"Search field · all states",render:()=>`<div style="display:flex;flex-direction:column;gap:24px">${d()}${d({state:"hover"})}${d({state:"focus",value:"OmniBook"})}</div>`},n={name:"Header / Desktop",parameters:{layout:"fullscreen",viewport:{defaultViewport:"desktop"}},render:e=>A(e),argTypes:{active:{control:"select",options:["",...V]}},args:{size:"desktop",active:""}},i={name:"Header / Mobile",parameters:{layout:"fullscreen",viewport:{defaultViewport:"mobile"}},render:()=>`<div style="max-width:375px">${A({size:"mobile"})}</div>`};var c,l,p;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Brand / Logo slot',
  render: () => LogoSlot(),
  parameters: {
    docs: {
      description: {
        story: 'Placeholder for the official HP logo (40 px). Replace with the approved asset from HP brand guidelines.'
      }
    }
  }
}`,...(p=(l=r.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};var m,u,v;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Nav item',
  render: args => NavItem(args),
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'hover', 'active']
    }
  },
  args: {
    label: 'Laptops',
    state: 'default'
  },
  parameters: {
    docs: {
      description: {
        story: 'Top-level mega-menu trigger. 16/20 Regular, padding 10/12, hover surface mode/background/container-hover.'
      }
    }
  }
}`,...(v=(u=a.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var g,h,f;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Nav item · all states',
  render: () => \`<div class="doc-row">\${['default', 'hover', 'active'].map(state => NavItem({
    state
  })).join('')}</div>\`
}`,...(f=(h=o.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var S,y,x;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Search field',
  render: args => SearchField(args),
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'hover', 'focus']
    }
  },
  args: {
    placeholder: 'Search',
    value: '',
    state: 'default'
  },
  parameters: {
    docs: {
      description: {
        story: 'Header search. 40 px high, radius 8, decorative stroke; 2 px #A3A3A3 border on focus.'
      }
    }
  }
}`,...(x=(y=t.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var b,H,N;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Search field · all states',
  render: () => \`<div style="display:flex;flex-direction:column;gap:24px">\${SearchField()}\${SearchField({
    state: 'hover'
  })}\${SearchField({
    state: 'focus',
    value: 'OmniBook'
  })}</div>\`
}`,...(N=(H=s.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};var k,w,L;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Header / Desktop',
  parameters: {
    layout: 'fullscreen',
    viewport: {
      defaultViewport: 'desktop'
    }
  },
  render: args => Header(args),
  argTypes: {
    active: {
      control: 'select',
      options: ['', ...DEFAULT_MENU]
    }
  },
  args: {
    size: 'desktop',
    active: ''
  }
}`,...(L=(w=n.parameters)==null?void 0:w.docs)==null?void 0:L.source}}};var F,T,$;i.parameters={...i.parameters,docs:{...(F=i.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Header / Mobile',
  parameters: {
    layout: 'fullscreen',
    viewport: {
      defaultViewport: 'mobile'
    }
  },
  render: () => \`<div style="max-width:375px">\${Header({
    size: 'mobile'
  })}</div>\`
}`,...($=(T=i.parameters)==null?void 0:T.docs)==null?void 0:$.source}}};const _=["LogoSlotStory","NavItemStory","NavItemVariants","SearchFieldStory","SearchFieldVariants","HeaderDesktop","HeaderMobile"];export{n as HeaderDesktop,i as HeaderMobile,r as LogoSlotStory,a as NavItemStory,o as NavItemVariants,t as SearchFieldStory,s as SearchFieldVariants,_ as __namedExportsOrder,E as default};
