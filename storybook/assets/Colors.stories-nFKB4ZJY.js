const f={title:"Foundations/Colors",parameters:{layout:"padded"}},g={Gray:"gray","Electric Blue":"electric-blue","Power Storm":"power-storm","Orange Bloom":"orange-bloom"},l=o=>getComputedStyle(document.documentElement).getPropertyValue(o).trim().toUpperCase(),s={name:"Primitive ramps",render:()=>{const o=Object.entries(g).map(([e,t])=>{const a=Array.from({length:13},(c,d)=>{const i=`--hpi-color-${t}-${d}`;return`<div class="doc-swatch"><span class="doc-swatch__chip" style="background:var(${i})"></span><b>${d}</b><code>${l(i)}</code></div>`}).join("");return`<section><h3>${e}</h3><div class="doc-ramp" style="margin-top:12px">${a}</div></section>`}).join(""),n=["white","black"].map(e=>`<div class="doc-swatch"><span class="doc-swatch__chip" style="background:var(--hpi-color-${e})"></span><b>${e}</b><code>${l(`--hpi-color-${e}`)}</code></div>`).join("");return`<div class="doc">
      <div><h2>Primitive ramps</h2><p class="lead">Four 13-step ramps (Gray, Electric Blue, Power Storm, Orange Bloom) plus base white/black. Electric Blue 7 (#024AD8) is the brand action colour. Use semantic tokens in components, never primitives.</p></div>
      ${o}
      <section><h3>Base</h3><div class="doc-ramp" style="margin-top:12px;max-width:200px">${n}</div></section>
    </div>`}},k=["mode/background/default","mode/background/medium","mode/background/disabled","mode/background/container-default","mode/background/container-hover","mode/background/container-active","mode/foreground/default","mode/foreground/medium","mode/foreground/light","mode/foreground/disabled","mode/stroke/decorative-default","mode/stroke/decorative-hover","mode/stroke/decorative-active","mode/stroke/informative-default","mode/stroke/informative-hover","mode/stroke/informative-active","mode/focus/default","mode/focus/inverse","theme/base/default","theme/base/hover","theme/base/active","theme/background/default","theme/background/hover","theme/background/active","theme/foreground/default","theme/foreground/hover","theme/foreground/active","mode/effects/drop-shadow","mode/effects/glasswall","mode/effects/highlight-default","mode/effects/highlight-hover","mode/effects/highlight-active"],$=o=>`--hpi-${o.replaceAll("/","-")}`,r={name:"Semantic tokens (Light / Dark)",render:()=>{const o=(e,t)=>{const a=document.createElement("div");a.dataset.hpiMode=e,document.body.append(a);const c=getComputedStyle(a).getPropertyValue(t).trim();return a.remove(),c};return`<div class="doc">
      <div><h2>Semantic tokens</h2><p class="lead">"mode" tokens cover surfaces, text and strokes; "theme" tokens cover brand actions. Both switch between Light and Dark — use the <b>Mode</b> toolbar control to flip every story.</p></div>
      <table class="doc-table"><thead><tr><th>Token</th><th>Light</th><th>Dark</th><th>CSS variable</th></tr></thead><tbody>${k.map(e=>{const t=$(e);return`<tr>
        <td>${e}</td>
        <td><span data-hpi-mode="light"><span class="doc-chip" style="background:var(${t})"></span></span><span class="doc-chip-label">${o("light",t)}</span></td>
        <td><span data-hpi-mode="dark"><span class="doc-chip" style="background:var(${t})"></span></span><span class="doc-chip-label">${o("dark",t)}</span></td>
        <td><code>var(${t})</code></td>
      </tr>`}).join("")}</tbody></table>
    </div>`}};var p,m,h;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Primitive ramps',
  render: () => {
    const ramps = Object.entries(RAMPS).map(([label, key]) => {
      const sw = Array.from({
        length: 13
      }, (_, i) => {
        const v = \`--hpi-color-\${key}-\${i}\`;
        return \`<div class="doc-swatch"><span class="doc-swatch__chip" style="background:var(\${v})"></span><b>\${i}</b><code>\${hex(v)}</code></div>\`;
      }).join('');
      return \`<section><h3>\${label}</h3><div class="doc-ramp" style="margin-top:12px">\${sw}</div></section>\`;
    }).join('');
    const base = ['white', 'black'].map(n => \`<div class="doc-swatch"><span class="doc-swatch__chip" style="background:var(--hpi-color-\${n})"></span><b>\${n}</b><code>\${hex(\`--hpi-color-\${n}\`)}</code></div>\`).join('');
    return \`<div class="doc">
      <div><h2>Primitive ramps</h2><p class="lead">Four 13-step ramps (Gray, Electric Blue, Power Storm, Orange Bloom) plus base white/black. Electric Blue 7 (#024AD8) is the brand action colour. Use semantic tokens in components, never primitives.</p></div>
      \${ramps}
      <section><h3>Base</h3><div class="doc-ramp" style="margin-top:12px;max-width:200px">\${base}</div></section>
    </div>\`;
  }
}`,...(h=(m=s.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var v,u,b;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Semantic tokens (Light / Dark)',
  render: () => {
    const valueIn = (mode, v) => {
      const probe = document.createElement('div');
      probe.dataset.hpiMode = mode;
      document.body.append(probe);
      const val = getComputedStyle(probe).getPropertyValue(v).trim();
      probe.remove();
      return val;
    };
    const rows = SEMANTIC.map(t => {
      const v = cssVar(t);
      return \`<tr>
        <td>\${t}</td>
        <td><span data-hpi-mode="light"><span class="doc-chip" style="background:var(\${v})"></span></span><span class="doc-chip-label">\${valueIn('light', v)}</span></td>
        <td><span data-hpi-mode="dark"><span class="doc-chip" style="background:var(\${v})"></span></span><span class="doc-chip-label">\${valueIn('dark', v)}</span></td>
        <td><code>var(\${v})</code></td>
      </tr>\`;
    }).join('');
    return \`<div class="doc">
      <div><h2>Semantic tokens</h2><p class="lead">"mode" tokens cover surfaces, text and strokes; "theme" tokens cover brand actions. Both switch between Light and Dark — use the <b>Mode</b> toolbar control to flip every story.</p></div>
      <table class="doc-table"><thead><tr><th>Token</th><th>Light</th><th>Dark</th><th>CSS variable</th></tr></thead><tbody>\${rows}</tbody></table>
    </div>\`;
  }
}`,...(b=(u=r.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};const y=["PrimitiveRamps","SemanticTokens"];export{s as PrimitiveRamps,r as SemanticTokens,y as __namedExportsOrder,f as default};
