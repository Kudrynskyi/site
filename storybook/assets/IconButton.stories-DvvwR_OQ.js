import{i as _}from"./icon-m_v8Gc6U.js";import{I as y}from"./actions-DRSfnsF_.js";const z={title:"Components/Links & Icon buttons/Icon button",tags:["autodocs"],parameters:{docs:{description:{component:"Circular icon-only button (header utilities, video play, carousel arrows). Small 36, Large 48, radius full. Always pass an accessible `label`."}}},render:a=>y(a),argTypes:{icon:{control:"select",options:_},style:{control:"inline-radio",options:["outline","ghost"]},size:{control:"inline-radio",options:["small","large"]},state:{control:"inline-radio",options:["default","hover"]}},args:{icon:"search",label:"Search",style:"outline",size:"small",state:"default"}},e={},s={args:{style:"ghost",icon:"cart",label:"Cart"}},o={args:{size:"large",icon:"play",label:"Play video"}},r={name:"All variants",parameters:{controls:{disable:!0}},render:()=>`<div class="doc">${["outline","ghost"].map(a=>`<div class="doc-row"><span class="doc-row__label">${a}</span>${["small","large"].map(h=>["default","hover"].map(f=>y({style:a,size:h,state:f})).join("")).join("")}</div>`).join("")}</div>`};var t,n,l;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:"{}",...(l=(n=e.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var i,c,d;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    style: 'ghost',
    icon: 'cart',
    label: 'Cart'
  }
}`,...(d=(c=s.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var p,m,u;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    size: 'large',
    icon: 'play',
    label: 'Play video'
  }
}`,...(u=(m=o.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var g,v,b;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'All variants',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => \`<div class="doc">\${['outline', 'ghost'].map(style => \`<div class="doc-row"><span class="doc-row__label">\${style}</span>\${['small', 'large'].map(size => ['default', 'hover'].map(state => IconButton({
    style,
    size,
    state
  })).join('')).join('')}</div>\`).join('')}</div>\`
}`,...(b=(v=r.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};const I=["Outline","Ghost","Large","AllVariants"];export{r as AllVariants,s as Ghost,o as Large,e as Outline,I as __namedExportsOrder,z as default};
