import"./icon-m_v8Gc6U.js";import{H as t,P as B}from"./banners-dy6agO9m.js";import"./actions-DRSfnsF_.js";import"./cards-CvAdZpcc.js";const A={title:"Components/Hero & Banners",parameters:{layout:"fullscreen"}},r={name:"Banner / Promo bar",render:e=>B(e),args:{message:"Cyber Monday: save up to 73% on select Doorbusters",link:"Shop deals",dismissible:!0},parameters:{docs:{description:{story:"Slim promo bar replacing the sale slide in the hero carousel. One message, one link, dismissible."}}}},i={tone:{control:"inline-radio",options:["light","dark"],description:"Dark switches the colour collection to Dark (hp.com black banners)"},layout:{control:"inline-radio",options:["desktop","mobile"]},showEyebrow:{control:"boolean"}},l={eyebrow:"Built for what's next",showEyebrow:!0,title:'HP OmniBook 5 14"',subtitle:"Keep up with everything life throws at you, with all-day battery and Intel Core 5 performance.",primary:"Compare models",secondary:"Shop OmniBook",tone:"light",layout:"desktop"},o={name:"Hero banner · Light",render:e=>t(e),argTypes:i,args:l,parameters:{docs:{description:{story:"Single static hero (replaces the 6-slide carousel). Min height 600, section padding 50, 36 page margin; Eyebrow + 56/56 title + 24/28 subtitle + one primary and one secondary action. Stacks below 768 px."}}}},a={name:"Hero banner · Dark",render:e=>t(e),argTypes:i,args:{...l,tone:"dark"}},s={name:"Hero / Mobile · Light",render:e=>`<div style="max-width:375px">${t(e)}</div>`,argTypes:i,args:{...l,layout:"mobile"},parameters:{viewport:{defaultViewport:"mobile"}}},n={name:"Hero / Mobile · Dark",render:e=>`<div style="max-width:375px">${t(e)}</div>`,argTypes:i,args:{...l,layout:"mobile",tone:"dark"},parameters:{viewport:{defaultViewport:"mobile"}}};var p,m,d;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Banner / Promo bar',
  render: args => PromoBar(args),
  args: {
    message: 'Cyber Monday: save up to 73% on select Doorbusters',
    link: 'Shop deals',
    dismissible: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Slim promo bar replacing the sale slide in the hero carousel. One message, one link, dismissible.'
      }
    }
  }
}`,...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var c,g,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Hero banner · Light',
  render: args => Hero(args),
  argTypes: heroArgTypes,
  args: heroArgs,
  parameters: {
    docs: {
      description: {
        story: 'Single static hero (replaces the 6-slide carousel). Min height 600, section padding 50, 36 page margin; Eyebrow + 56/56 title + 24/28 subtitle + one primary and one secondary action. Stacks below 768 px.'
      }
    }
  }
}`,...(h=(g=o.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var y,b,u;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Hero banner · Dark',
  render: args => Hero(args),
  argTypes: heroArgTypes,
  args: {
    ...heroArgs,
    tone: 'dark'
  }
}`,...(u=(b=a.parameters)==null?void 0:b.docs)==null?void 0:u.source}}};var k,w,H;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Hero / Mobile · Light',
  render: args => \`<div style="max-width:375px">\${Hero(args)}</div>\`,
  argTypes: heroArgTypes,
  args: {
    ...heroArgs,
    layout: 'mobile'
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile'
    }
  }
}`,...(H=(w=s.parameters)==null?void 0:w.docs)==null?void 0:H.source}}};var x,S,v;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Hero / Mobile · Dark',
  render: args => \`<div style="max-width:375px">\${Hero(args)}</div>\`,
  argTypes: heroArgTypes,
  args: {
    ...heroArgs,
    layout: 'mobile',
    tone: 'dark'
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile'
    }
  }
}`,...(v=(S=n.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};const L=["PromoBarStory","HeroLight","HeroDark","HeroMobileLight","HeroMobileDark"];export{a as HeroDark,o as HeroLight,n as HeroMobileDark,s as HeroMobileLight,r as PromoBarStory,L as __namedExportsOrder,A as default};
