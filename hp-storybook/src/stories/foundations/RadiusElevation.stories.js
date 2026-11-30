import { Button } from '../../components/index.js';

export default {
  title: 'Foundations/Radius, Elevation & Focus',
  parameters: { layout: 'padded' },
};

export const Radius = {
  render: () => `<div class="doc">
    <div><h2>Corner radius</h2><p class="lead">The site is flat. Two radii do almost all the work — 8 px for controls, 16 px for cards and media.</p></div>
    <div class="doc-grid">${[
      ['none', '0px · Full-bleed banners'], ['xs', '3px · Tags, small chips'], ['sm', '8px · Buttons, inputs, swatches'],
      ['md', '16px · Cards, media, tiles'], ['full', '50% · Icon buttons, pills'],
    ].map(([n, d]) => `<div class="doc-swatch"><span class="doc-radius" style="border-radius:${n === 'full' ? '50%' : `var(--radius-${n})`}"></span><b>radius/${n}</b><code>${d}</code></div>`).join('')}</div>
  </div>`,
};

export const Surfaces = {
  name: 'Surfaces & elevation',
  render: () => `<div class="doc">
    <div><h2>Surfaces and elevation</h2><p class="lead">Depth comes from surface colour (grey page, white containers, dark banners), not shadows. Shadows appear only on overlays.</p></div>
    <div class="doc-grid" style="padding:32px;border-radius:16px;background:var(--hpi-mode-background-default)">
      <div class="doc-surface" style="background:var(--hpi-mode-background-default)"><b class="t-heading-card">Page</b><span class="t-caption" style="color:var(--hpi-mode-foreground-light)">mode/background/default</span></div>
      <div class="doc-surface" style="background:var(--hpi-mode-background-container-default)"><b class="t-heading-card">Container</b><span class="t-caption" style="color:var(--hpi-mode-foreground-light)">mode/background/container-default</span></div>
      <div class="doc-surface" style="background:var(--hpi-mode-background-container-default);box-shadow:var(--shadow-overlay)"><b class="t-heading-card">Overlay</b><span class="t-caption" style="color:var(--hpi-mode-foreground-light)">Elevation/Overlay · 0 4 16 drop-shadow</span></div>
    </div>
  </div>`,
};

export const FocusRing = {
  name: 'Focus ring',
  render: () => `<div class="doc">
    <div><h2>Focus ring</h2><p class="lead">Keyboard focus draws a 3 px outline. Buttons use #CCDEF5 (<code>--hp-button-focus-outline</code>); other controls use mode/focus/default (Electric Blue 9 in Light, Electric Blue 2 in Dark). Press Tab to try it.</p></div>
    <div class="doc-row">
      ${Button({ label: 'Focused button', focusRing: true })}
      ${Button({ label: 'Tab to me', style: 'secondary' })}
      <a href="#" class="hp-link" style="outline:3px solid var(--hpi-mode-focus-default);outline-offset:2px"><span class="hp-link__label">Focused link</span></a>
    </div>
  </div>`,
};
