import{i as n,I as p}from"./icon-m_v8Gc6U.js";const v={title:"Foundations/Icons",parameters:{layout:"padded",docs:{description:{component:"Generic 24 px, 1.5 px-stroke placeholders for the hp.com icon set. Colour follows `currentColor` (mode/foreground/default by default); buttons, tiles and headers swap them by name."}}},argTypes:{name:{control:"select",options:n},size:{control:{type:"range",min:12,max:64,step:2}},color:{control:"color"}}},e={render:()=>`<div class="doc">
    <div><h2>Icon library</h2><p class="lead">${n.length} icons. Usage: <code>Icon('cart', { size: 20, label: 'Cart' })</code></p></div>
    <div class="doc-icons">${n.map(o=>`<div class="doc-icon">${p(o)}<span>${o}</span></div>`).join("")}</div>
  </div>`},s={args:{name:"cart",size:24,color:""},render:({name:o,size:m,color:a})=>`<span style="${a?`color:${a}`:""}">${p(o,{size:m,label:o})}</span>`};var r,c,d;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => \`<div class="doc">
    <div><h2>Icon library</h2><p class="lead">\${iconNames.length} icons. Usage: <code>Icon('cart', { size: 20, label: 'Cart' })</code></p></div>
    <div class="doc-icons">\${iconNames.map(n => \`<div class="doc-icon">\${Icon(n)}<span>\${n}</span></div>\`).join('')}</div>
  </div>\`
}`,...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var i,l,t;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    name: 'cart',
    size: 24,
    color: ''
  },
  render: ({
    name,
    size,
    color
  }) => \`<span style="\${color ? \`color:\${color}\` : ''}">\${Icon(name, {
    size,
    label: name
  })}</span>\`
}`,...(t=(l=s.parameters)==null?void 0:l.docs)==null?void 0:t.source}}};const $=["Library","Playground"];export{e as Library,s as Playground,$ as __namedExportsOrder,v as default};
