const d={title:"Foundations/Typography",parameters:{layout:"padded"}},r=[["Heading/Hero","t-heading-hero","Medium · D 56/56 · T 44/44 · M 36/36","Cyber Monday Sale"],["Heading/Feature","t-heading-feature","Medium · D 44/44 · T 36/36 · M 32/32","What it takes to win"],["Heading/Section","t-heading-section","Medium · D 32/32 · T 28/28 · M 24/24","Our Products"],["Heading/Card","t-heading-card","Medium · D 24/28 · T 20/24 · M 18/24","HP Z Workstations"],["Title/Tile","t-title-tile","Medium · D 18/24 · T 18/24 · M 16/20","Laptops"],["Eyebrow","t-eyebrow","Medium · D 16/20 · T 14/20 · M 12/16","Our biggest sale event of the year"],["Body/Large","t-body-large","Regular · D 20/24 · T 18/24 · M 18/24","Power through heavy workloads with high-performance workstations."],["Body/Default","t-body-default","Regular · 16/24","Keep up with everything life throws at you."],["Body/Small","t-body-small","Regular · 14/24","In 2025, we made notable strides in our sustainability goals."],["Label/Button","t-label-button","Regular · 16/20","Shop now"],["Link/Small","t-link-small","Regular · 14/18","Software and Drivers"],["Caption","t-caption","Regular · 12/16","©2026 HP Development Company, L.P."]],e={name:"Type scale",parameters:{docs:{description:{story:"Resize the viewport (toolbar → Tablet 1024 / Mobile 375) to see the responsive steps."}}},render:()=>`<div class="doc">
    <div>
      <h2>Typography</h2>
      <p class="lead">hp.com sets everything in <b>Forma DJR Micro</b> (Adobe Fonts) with Arial as fallback, using only two weights: 500 for headings, 400 for text and buttons. Headings use a tight 1.0 line height. Inter stands in here, as in the Figma file; install Forma DJR Micro and it is picked up automatically via <code>--font-family</code>.</p>
    </div>
    <div class="doc-panel" style="display:flex;gap:48px;align-items:center">
      <span style="font-size:120px;line-height:1;font-weight:500">Aa</span>
      <div><h3>Forma DJR Micro</h3><p class="t-body-default" style="color:var(--hpi-mode-foreground-medium)">Fallback: Arial, sans-serif · Weights: 400 Regular, 500 Medium</p><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 $%&amp;</p></div>
    </div>
    <div>${r.map(([o,a,l,n])=>`<div class="doc-type-row"><div><b class="t-link-small" style="font-weight:500">${o}</b><small>${l}</small><small><code>.${a}</code></small></div><p class="${a}">${n}</p></div>`).join("")}</div>
  </div>`};var i,t,s;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Type scale',
  parameters: {
    docs: {
      description: {
        story: 'Resize the viewport (toolbar → Tablet 1024 / Mobile 375) to see the responsive steps.'
      }
    }
  },
  render: () => \`<div class="doc">
    <div>
      <h2>Typography</h2>
      <p class="lead">hp.com sets everything in <b>Forma DJR Micro</b> (Adobe Fonts) with Arial as fallback, using only two weights: 500 for headings, 400 for text and buttons. Headings use a tight 1.0 line height. Inter stands in here, as in the Figma file; install Forma DJR Micro and it is picked up automatically via <code>--font-family</code>.</p>
    </div>
    <div class="doc-panel" style="display:flex;gap:48px;align-items:center">
      <span style="font-size:120px;line-height:1;font-weight:500">Aa</span>
      <div><h3>Forma DJR Micro</h3><p class="t-body-default" style="color:var(--hpi-mode-foreground-medium)">Fallback: Arial, sans-serif · Weights: 400 Regular, 500 Medium</p><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 $%&amp;</p></div>
    </div>
    <div>\${SCALE.map(([name, cls, spec, sample]) => \`<div class="doc-type-row"><div><b class="t-link-small" style="font-weight:500">\${name}</b><small>\${spec}</small><small><code>.\${cls}</code></small></div><p class="\${cls}">\${sample}</p></div>\`).join('')}</div>
  </div>\`
}`,...(s=(t=e.parameters)==null?void 0:t.docs)==null?void 0:s.source}}};const p=["TypeScale"];export{e as TypeScale,p as __namedExportsOrder,d as default};
