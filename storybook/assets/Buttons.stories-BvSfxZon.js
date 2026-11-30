import{i as Z}from"./icon-m_v8Gc6U.js";import{B as r}from"./actions-DRSfnsF_.js";const oe={title:"Components/Buttons/Button",tags:["autodocs"],parameters:{docs:{description:{component:"hp.com button (`.c-hp-button`). Two styles (filled Primary, outlined Secondary) in two colours (Brand blue, Neutral black) and two sizes. Small: 36 min height, padding 6/12. Large: 48, padding 12/16. Radius 8, Label/Button 16/20, min width 112. Use one Primary per group."}}},render:a=>r(a),argTypes:{style:{control:"inline-radio",options:["primary","secondary"]},color:{control:"inline-radio",options:["brand","neutral"]},size:{control:"inline-radio",options:["small","large"]},state:{control:"inline-radio",options:["default","hover","disabled"],description:"Forces a state for documentation; real :hover / :active / :focus-visible also work."},focusRing:{control:"boolean"},icon:{control:"select",options:["",...Z]},block:{control:"boolean"},href:{control:"text",description:"Renders an <a> when set"}},args:{label:"Shop",style:"primary",color:"brand",size:"small",state:"default",focusRing:!1,icon:"",block:!1,href:""}},n={},t={args:{style:"secondary",label:"Learn more"}},l={name:"Primary · Neutral",args:{color:"neutral",size:"large",label:"Compare models"}},c={name:"Secondary · Neutral",args:{style:"secondary",color:"neutral",size:"large",label:"Shop OmniBook"}},i={args:{size:"large",label:"Shop now"}},d={name:"With icon",args:{label:"Shop deals",icon:"arrow-right"}},m={args:{state:"hover"}},p={args:{state:"disabled"}},u={name:"Focus ring",args:{focusRing:!0}},ee=[["primary","brand"],["primary","neutral"],["secondary","brand"],["secondary","neutral"]],o={name:"All variants",parameters:{controls:{disable:!0}},render:()=>`<div class="doc">${ee.map(([a,e])=>`
    <div class="doc-row"><span class="doc-row__label">${a} · ${e}</span>
      ${["small","large"].map(Q=>["default","hover","disabled"].map(X=>r({style:a,color:e,size:Q,state:X,label:"Shop"})).join("")).join("")}
    </div>`).join("")}
  </div>`},s={parameters:{controls:{disable:!0}},render:()=>["light","dark"].map(a=>`
    <div class="doc-panel" data-hpi-mode="${a}" style="margin-bottom:24px;background:var(--hpi-mode-background-container-default)">
      <h3 class="t-heading-card" style="margin-bottom:24px">${a==="light"?"Light":"Dark"} mode</h3>
      ${["brand","neutral"].map(e=>`<div class="doc-row" style="margin-bottom:16px"><span class="doc-row__label">${e}</span>
        ${r({color:e,size:"large",label:"Learn"})}
        ${r({color:e,size:"large",style:"secondary",label:"Shop these deals"})}
        ${r({color:e,label:"Shop now",icon:"arrow-right"})}
        ${r({color:e,style:"secondary",label:"Compare"})}
        ${r({color:e,state:"disabled",label:"Sold out"})}
      </div>`).join("")}
    </div>`).join("")};var g,b,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(h=(b=n.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var y,S,v;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    style: 'secondary',
    label: 'Learn more'
  }
}`,...(v=(S=t.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};var $,w,f;l.parameters={...l.parameters,docs:{...($=l.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Primary · Neutral',
  args: {
    color: 'neutral',
    size: 'large',
    label: 'Compare models'
  }
}`,...(f=(w=l.parameters)==null?void 0:w.docs)==null?void 0:f.source}}};var B,z,k;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Secondary · Neutral',
  args: {
    style: 'secondary',
    color: 'neutral',
    size: 'large',
    label: 'Shop OmniBook'
  }
}`,...(k=(z=c.parameters)==null?void 0:z.docs)==null?void 0:k.source}}};var x,L,_;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    size: 'large',
    label: 'Shop now'
  }
}`,...(_=(L=i.parameters)==null?void 0:L.docs)==null?void 0:_.source}}};var j,N,D;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'With icon',
  args: {
    label: 'Shop deals',
    icon: 'arrow-right'
  }
}`,...(D=(N=d.parameters)==null?void 0:N.docs)==null?void 0:D.source}}};var P,C,F;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    state: 'hover'
  }
}`,...(F=(C=m.parameters)==null?void 0:C.docs)==null?void 0:F.source}}};var R,A,E;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    state: 'disabled'
  }
}`,...(E=(A=p.parameters)==null?void 0:A.docs)==null?void 0:E.source}}};var T,W,O;u.parameters={...u.parameters,docs:{...(T=u.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Focus ring',
  args: {
    focusRing: true
  }
}`,...(O=(W=u.parameters)==null?void 0:W.docs)==null?void 0:O.source}}};var H,I,V,Y,U;o.parameters={...o.parameters,docs:{...(H=o.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'All variants',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => \`<div class="doc">\${STYLES.map(([style, color]) => \`
    <div class="doc-row"><span class="doc-row__label">\${style} · \${color}</span>
      \${['small', 'large'].map(size => ['default', 'hover', 'disabled'].map(state => Button({
    style,
    color,
    size,
    state,
    label: 'Shop'
  })).join('')).join('')}
    </div>\`).join('')}
  </div>\`
}`,...(V=(I=o.parameters)==null?void 0:I.docs)==null?void 0:V.source},description:{story:"Every Style × Color × Size × State variant from the Figma component set.",...(U=(Y=o.parameters)==null?void 0:Y.docs)==null?void 0:U.description}}};var q,G,J,K,M;s.parameters={...s.parameters,docs:{...(q=s.parameters)==null?void 0:q.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ['light', 'dark'].map(mode => \`
    <div class="doc-panel" data-hpi-mode="\${mode}" style="margin-bottom:24px;background:var(--hpi-mode-background-container-default)">
      <h3 class="t-heading-card" style="margin-bottom:24px">\${mode === 'light' ? 'Light' : 'Dark'} mode</h3>
      \${['brand', 'neutral'].map(color => \`<div class="doc-row" style="margin-bottom:16px"><span class="doc-row__label">\${color}</span>
        \${Button({
    color,
    size: 'large',
    label: 'Learn'
  })}
        \${Button({
    color,
    size: 'large',
    style: 'secondary',
    label: 'Shop these deals'
  })}
        \${Button({
    color,
    label: 'Shop now',
    icon: 'arrow-right'
  })}
        \${Button({
    color,
    style: 'secondary',
    label: 'Compare'
  })}
        \${Button({
    color,
    state: 'disabled',
    label: 'Sold out'
  })}
      </div>\`).join('')}
    </div>\`).join('')
}`,...(J=(G=s.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:"hp.com pairs a primary and a secondary action on hero slides — shown in Light and Dark.",...(M=(K=s.parameters)==null?void 0:K.docs)==null?void 0:M.description}}};const se=["Primary","Secondary","PrimaryNeutral","SecondaryNeutral","Large","WithIcon","Hover","Disabled","Focus","AllVariants","Showcase"];export{o as AllVariants,p as Disabled,u as Focus,m as Hover,i as Large,n as Primary,l as PrimaryNeutral,t as Secondary,c as SecondaryNeutral,s as Showcase,d as WithIcon,se as __namedExportsOrder,oe as default};
