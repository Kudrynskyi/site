import"./icon-m_v8Gc6U.js";import{B as d}from"./actions-DRSfnsF_.js";const g={title:"Foundations/Radius, Elevation & Focus",parameters:{layout:"padded"}},a={render:()=>`<div class="doc">
    <div><h2>Corner radius</h2><p class="lead">The site is flat. Two radii do almost all the work — 8 px for controls, 16 px for cards and media.</p></div>
    <div class="doc-grid">${[["none","0px · Full-bleed banners"],["xs","3px · Tags, small chips"],["sm","8px · Buttons, inputs, swatches"],["md","16px · Cards, media, tiles"],["full","50% · Icon buttons, pills"]].map(([e,h])=>`<div class="doc-swatch"><span class="doc-radius" style="border-radius:${e==="full"?"50%":`var(--radius-${e})`}"></span><b>radius/${e}</b><code>${h}</code></div>`).join("")}</div>
  </div>`},s={name:"Surfaces & elevation",render:()=>`<div class="doc">
    <div><h2>Surfaces and elevation</h2><p class="lead">Depth comes from surface colour (grey page, white containers, dark banners), not shadows. Shadows appear only on overlays.</p></div>
    <div class="doc-grid" style="padding:32px;border-radius:16px;background:var(--hpi-mode-background-default)">
      <div class="doc-surface" style="background:var(--hpi-mode-background-default)"><b class="t-heading-card">Page</b><span class="t-caption" style="color:var(--hpi-mode-foreground-light)">mode/background/default</span></div>
      <div class="doc-surface" style="background:var(--hpi-mode-background-container-default)"><b class="t-heading-card">Container</b><span class="t-caption" style="color:var(--hpi-mode-foreground-light)">mode/background/container-default</span></div>
      <div class="doc-surface" style="background:var(--hpi-mode-background-container-default);box-shadow:var(--shadow-overlay)"><b class="t-heading-card">Overlay</b><span class="t-caption" style="color:var(--hpi-mode-foreground-light)">Elevation/Overlay · 0 4 16 drop-shadow</span></div>
    </div>
  </div>`},o={name:"Focus ring",render:()=>`<div class="doc">
    <div><h2>Focus ring</h2><p class="lead">Keyboard focus draws a 3 px outline. Buttons use #CCDEF5 (<code>--hp-button-focus-outline</code>); other controls use mode/focus/default (Electric Blue 9 in Light, Electric Blue 2 in Dark). Press Tab to try it.</p></div>
    <div class="doc-row">
      ${d({label:"Focused button",focusRing:!0})}
      ${d({label:"Tab to me",style:"secondary"})}
      <a href="#" class="hp-link" style="outline:3px solid var(--hpi-mode-focus-default);outline-offset:2px"><span class="hp-link__label">Focused link</span></a>
    </div>
  </div>`};var r,n,c;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => \`<div class="doc">
    <div><h2>Corner radius</h2><p class="lead">The site is flat. Two radii do almost all the work — 8 px for controls, 16 px for cards and media.</p></div>
    <div class="doc-grid">\${[['none', '0px · Full-bleed banners'], ['xs', '3px · Tags, small chips'], ['sm', '8px · Buttons, inputs, swatches'], ['md', '16px · Cards, media, tiles'], ['full', '50% · Icon buttons, pills']].map(([n, d]) => \`<div class="doc-swatch"><span class="doc-radius" style="border-radius:\${n === 'full' ? '50%' : \`var(--radius-\${n})\`}"></span><b>radius/\${n}</b><code>\${d}</code></div>\`).join('')}</div>
  </div>\`
}`,...(c=(n=a.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var i,l,t;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Surfaces & elevation',
  render: () => \`<div class="doc">
    <div><h2>Surfaces and elevation</h2><p class="lead">Depth comes from surface colour (grey page, white containers, dark banners), not shadows. Shadows appear only on overlays.</p></div>
    <div class="doc-grid" style="padding:32px;border-radius:16px;background:var(--hpi-mode-background-default)">
      <div class="doc-surface" style="background:var(--hpi-mode-background-default)"><b class="t-heading-card">Page</b><span class="t-caption" style="color:var(--hpi-mode-foreground-light)">mode/background/default</span></div>
      <div class="doc-surface" style="background:var(--hpi-mode-background-container-default)"><b class="t-heading-card">Container</b><span class="t-caption" style="color:var(--hpi-mode-foreground-light)">mode/background/container-default</span></div>
      <div class="doc-surface" style="background:var(--hpi-mode-background-container-default);box-shadow:var(--shadow-overlay)"><b class="t-heading-card">Overlay</b><span class="t-caption" style="color:var(--hpi-mode-foreground-light)">Elevation/Overlay · 0 4 16 drop-shadow</span></div>
    </div>
  </div>\`
}`,...(t=(l=s.parameters)==null?void 0:l.docs)==null?void 0:t.source}}};var u,p,v;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Focus ring',
  render: () => \`<div class="doc">
    <div><h2>Focus ring</h2><p class="lead">Keyboard focus draws a 3 px outline. Buttons use #CCDEF5 (<code>--hp-button-focus-outline</code>); other controls use mode/focus/default (Electric Blue 9 in Light, Electric Blue 2 in Dark). Press Tab to try it.</p></div>
    <div class="doc-row">
      \${Button({
    label: 'Focused button',
    focusRing: true
  })}
      \${Button({
    label: 'Tab to me',
    style: 'secondary'
  })}
      <a href="#" class="hp-link" style="outline:3px solid var(--hpi-mode-focus-default);outline-offset:2px"><span class="hp-link__label">Focused link</span></a>
    </div>
  </div>\`
}`,...(v=(p=o.parameters)==null?void 0:p.docs)==null?void 0:v.source}}};const m=["Radius","Surfaces","FocusRing"];export{o as FocusRing,a as Radius,s as Surfaces,m as __namedExportsOrder,g as default};
