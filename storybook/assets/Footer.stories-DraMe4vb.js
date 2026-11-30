import"./icon-m_v8Gc6U.js";import{F as v,a as C,b as w,R}from"./footer-BedGhpdu.js";import"./cards-CvAdZpcc.js";import"./actions-DRSfnsF_.js";import"./navigation-BTAMjN0G.js";const L={title:"Components/Footer",parameters:{docs:{description:{component:"Footer link, Footer column, Region selector and the assembled Footer. The 70-locale list is replaced by a Region selector that opens a picker."}}}},o={name:"Footer link",render:e=>w(e),argTypes:{state:{control:"inline-radio",options:["default","hover"]}},args:{label:"About Us",state:"default"}},r={name:"Footer / Column",render:e=>v(e),args:{title:"Company",links:["About Us","Contact HP","Careers","Investor Relations","Sustainability","Newsroom"]}},t={name:"Footer / Region selector",render:e=>R(e),args:{country:"United States"}},n={name:"Footer / Desktop",parameters:{layout:"fullscreen",viewport:{defaultViewport:"desktop"}},render:()=>C()},a={name:"Footer / Mobile",parameters:{layout:"fullscreen",viewport:{defaultViewport:"mobile"}},render:()=>`<div style="max-width:375px">${C({layout:"mobile"})}</div>`};var s,i,l;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Footer link',
  render: args => FooterLink(args),
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'hover']
    }
  },
  args: {
    label: 'About Us',
    state: 'default'
  }
}`,...(l=(i=o.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var c,m,p;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Footer / Column',
  render: args => FooterColumn(args),
  args: {
    title: 'Company',
    links: ['About Us', 'Contact HP', 'Careers', 'Investor Relations', 'Sustainability', 'Newsroom']
  }
}`,...(p=(m=r.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var d,u,F;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Footer / Region selector',
  render: args => RegionSelector(args),
  args: {
    country: 'United States'
  }
}`,...(F=(u=t.parameters)==null?void 0:u.docs)==null?void 0:F.source}}};var g,y,b;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Footer / Desktop',
  parameters: {
    layout: 'fullscreen',
    viewport: {
      defaultViewport: 'desktop'
    }
  },
  render: () => Footer()
}`,...(b=(y=n.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var S,k,f;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Footer / Mobile',
  parameters: {
    layout: 'fullscreen',
    viewport: {
      defaultViewport: 'mobile'
    }
  },
  render: () => \`<div style="max-width:375px">\${Footer({
    layout: 'mobile'
  })}</div>\`
}`,...(f=(k=a.parameters)==null?void 0:k.docs)==null?void 0:f.source}}};const M=["FooterLinkStory","FooterColumnStory","RegionSelectorStory","FooterDesktop","FooterMobile"];export{r as FooterColumnStory,n as FooterDesktop,o as FooterLinkStory,a as FooterMobile,t as RegionSelectorStory,M as __namedExportsOrder,L as default};
