const l={title:"Foundations/Spacing & Layout",parameters:{layout:"padded"}},c=[[4,"Icon to label"],[6,"Small button vertical padding"],[8,"Tight stacks, chip gaps"],[10,"Nav item padding"],[12,"Button horizontal padding, list gaps"],[16,"Default gap, grid gutter, mobile margin"],[20,"Card text stack"],[24,"Card padding, group gaps"],[30,"Grid row gap"],[36,"Desktop page margin"],[50,"Banner section padding"],[70,"Hero text top offset"]],t={name:"Spacing scale",render:()=>`<div class="doc">
    <div><h2>Spacing</h2><p class="lead">Not a strict 4- or 8-point system: these are the values hp.com actually uses. 16 is the workhorse gap; 36 is the desktop page margin; 30 is the vertical gap between grid rows; 50 pads banner sections. Content sits in a container capped at 1680 px.</p></div>
    <div style="display:flex;flex-direction:column;gap:12px">${c.map(([a,n])=>`<div class="doc-space-row"><code>--space-${a}</code><span>${a}px</span><span class="doc-space-bar" style="width:${a*4}px"></span><span style="color:var(--hpi-mode-foreground-medium)">${n}</span></div>`).join("")}</div>
  </div>`},d={name:"Grid & breakpoints",render:()=>`<div class="doc">
    <div><h2>Grid and breakpoints</h2><p class="lead">Flexible columns (2, 3, 4 or 6 across) with a 16 px gutter. Type and margins step down at each breakpoint.</p></div>
    <table class="doc-table">
      <thead><tr><th>Breakpoint</th><th>Width (px)</th><th>Margin (px)</th><th>Typical layout</th><th>CSS</th></tr></thead>
      <tbody>
        <tr><td>Desktop</td><td>1440</td><td>36</td><td>6-up category tiles, 2-up cards</td><td><code>default</code></td></tr>
        <tr><td>Tablet</td><td>1024</td><td>36</td><td>6-up tiles, 2-up cards</td><td><code>@media (max-width: 1279px)</code></td></tr>
        <tr><td>Mobile</td><td>375</td><td>16</td><td>2-up tiles, 1-up cards</td><td><code>@media (max-width: 767px)</code></td></tr>
      </tbody>
    </table>
    <div class="doc-panel"><div class="doc-cols-6">${'<div style="height:120px;border-radius:16px;background:var(--hpi-theme-background-default)"></div>'.repeat(6)}</div></div>
  </div>`};var e,s,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  name: 'Spacing scale',
  render: () => \`<div class="doc">
    <div><h2>Spacing</h2><p class="lead">Not a strict 4- or 8-point system: these are the values hp.com actually uses. 16 is the workhorse gap; 36 is the desktop page margin; 30 is the vertical gap between grid rows; 50 pads banner sections. Content sits in a container capped at 1680 px.</p></div>
    <div style="display:flex;flex-direction:column;gap:12px">\${SPACE.map(([n, use]) => \`<div class="doc-space-row"><code>--space-\${n}</code><span>\${n}px</span><span class="doc-space-bar" style="width:\${n * 4}px"></span><span style="color:var(--hpi-mode-foreground-medium)">\${use}</span></div>\`).join('')}</div>
  </div>\`
}`,...(i=(s=t.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};var r,o,p;d.parameters={...d.parameters,docs:{...(r=d.parameters)==null?void 0:r.docs,source:{originalSource:`{
  name: 'Grid & breakpoints',
  render: () => \`<div class="doc">
    <div><h2>Grid and breakpoints</h2><p class="lead">Flexible columns (2, 3, 4 or 6 across) with a 16 px gutter. Type and margins step down at each breakpoint.</p></div>
    <table class="doc-table">
      <thead><tr><th>Breakpoint</th><th>Width (px)</th><th>Margin (px)</th><th>Typical layout</th><th>CSS</th></tr></thead>
      <tbody>
        <tr><td>Desktop</td><td>1440</td><td>36</td><td>6-up category tiles, 2-up cards</td><td><code>default</code></td></tr>
        <tr><td>Tablet</td><td>1024</td><td>36</td><td>6-up tiles, 2-up cards</td><td><code>@media (max-width: 1279px)</code></td></tr>
        <tr><td>Mobile</td><td>375</td><td>16</td><td>2-up tiles, 1-up cards</td><td><code>@media (max-width: 767px)</code></td></tr>
      </tbody>
    </table>
    <div class="doc-panel"><div class="doc-cols-6">\${'<div style="height:120px;border-radius:16px;background:var(--hpi-theme-background-default)"></div>'.repeat(6)}</div></div>
  </div>\`
}`,...(p=(o=d.parameters)==null?void 0:o.docs)==null?void 0:p.source}}};const h=["SpacingScale","GridAndBreakpoints"];export{d as GridAndBreakpoints,t as SpacingScale,h as __namedExportsOrder,l as default};
