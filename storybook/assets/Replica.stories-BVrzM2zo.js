import"./icon-m_v8Gc6U.js";import{c as u,d as g,e as R}from"./footer-BedGhpdu.js";import"./cards-CvAdZpcc.js";import"./actions-DRSfnsF_.js";import"./navigation-BTAMjN0G.js";const H={title:"Replica/hp.com today",parameters:{layout:"fullscreen",docs:{description:{component:"hp.com as it was on 30 Nov 2026, kept for before/after comparison with the redesign components."}}}},e={name:"Replica / Header",render:a=>g(a),argTypes:{size:{control:"inline-radio",options:["desktop","tablet","mobile"]}},args:{size:"desktop"}},r={name:"Replica / Footer",render:()=>u()},o={name:"Replica / Store bar",render:a=>R(a),args:{hours:18,minutes:27,seconds:2,live:!0}};var s,t,n;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Replica / Header',
  render: args => ReplicaHeader(args),
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['desktop', 'tablet', 'mobile']
    }
  },
  args: {
    size: 'desktop'
  }
}`,...(n=(t=e.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};var i,c,p;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Replica / Footer',
  render: () => ReplicaFooter()
}`,...(p=(c=r.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var d,m,l;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Replica / Store bar',
  render: args => ReplicaStoreBar(args),
  args: {
    hours: 18,
    minutes: 27,
    seconds: 2,
    live: true
  }
}`,...(l=(m=o.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};const k=["Header","Footer","StoreBar"];export{r as Footer,e as Header,o as StoreBar,k as __namedExportsOrder,H as default};
