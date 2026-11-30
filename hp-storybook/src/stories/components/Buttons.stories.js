import { Button, iconNames } from '../../components/index.js';

export default {
  title: 'Components/Buttons/Button',
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'hp.com button (`.c-hp-button`). Two styles (filled Primary, outlined Secondary) in two colours (Brand blue, Neutral black) and two sizes. Small: 36 min height, padding 6/12. Large: 48, padding 12/16. Radius 8, Label/Button 16/20, min width 112. Use one Primary per group.' } },
  },
  render: (args) => Button(args),
  argTypes: {
    style: { control: 'inline-radio', options: ['primary', 'secondary'] },
    color: { control: 'inline-radio', options: ['brand', 'neutral'] },
    size: { control: 'inline-radio', options: ['small', 'large'] },
    state: { control: 'inline-radio', options: ['default', 'hover', 'disabled'], description: 'Forces a state for documentation; real :hover / :active / :focus-visible also work.' },
    focusRing: { control: 'boolean' },
    icon: { control: 'select', options: ['', ...iconNames] },
    block: { control: 'boolean' },
    href: { control: 'text', description: 'Renders an <a> when set' },
  },
  args: { label: 'Shop', style: 'primary', color: 'brand', size: 'small', state: 'default', focusRing: false, icon: '', block: false, href: '' },
};

export const Primary = {};
export const Secondary = { args: { style: 'secondary', label: 'Learn more' } };
export const PrimaryNeutral = { name: 'Primary · Neutral', args: { color: 'neutral', size: 'large', label: 'Compare models' } };
export const SecondaryNeutral = { name: 'Secondary · Neutral', args: { style: 'secondary', color: 'neutral', size: 'large', label: 'Shop OmniBook' } };
export const Large = { args: { size: 'large', label: 'Shop now' } };
export const WithIcon = { name: 'With icon', args: { label: 'Shop deals', icon: 'arrow-right' } };
export const Hover = { args: { state: 'hover' } };
export const Disabled = { args: { state: 'disabled' } };
export const Focus = { name: 'Focus ring', args: { focusRing: true } };

const STYLES = [['primary', 'brand'], ['primary', 'neutral'], ['secondary', 'brand'], ['secondary', 'neutral']];

/** Every Style × Color × Size × State variant from the Figma component set. */
export const AllVariants = {
  name: 'All variants',
  parameters: { controls: { disable: true } },
  render: () => `<div class="doc">${STYLES.map(([style, color]) => `
    <div class="doc-row"><span class="doc-row__label">${style} · ${color}</span>
      ${['small', 'large'].map((size) => ['default', 'hover', 'disabled'].map((state) => Button({ style, color, size, state, label: 'Shop' })).join('')).join('')}
    </div>`).join('')}
  </div>`,
};

/** hp.com pairs a primary and a secondary action on hero slides — shown in Light and Dark. */
export const Showcase = {
  parameters: { controls: { disable: true } },
  render: () => ['light', 'dark'].map((mode) => `
    <div class="doc-panel" data-hpi-mode="${mode}" style="margin-bottom:24px;background:var(--hpi-mode-background-container-default)">
      <h3 class="t-heading-card" style="margin-bottom:24px">${mode === 'light' ? 'Light' : 'Dark'} mode</h3>
      ${['brand', 'neutral'].map((color) => `<div class="doc-row" style="margin-bottom:16px"><span class="doc-row__label">${color}</span>
        ${Button({ color, size: 'large', label: 'Learn' })}
        ${Button({ color, size: 'large', style: 'secondary', label: 'Shop these deals' })}
        ${Button({ color, label: 'Shop now', icon: 'arrow-right' })}
        ${Button({ color, style: 'secondary', label: 'Compare' })}
        ${Button({ color, state: 'disabled', label: 'Sold out' })}
      </div>`).join('')}
    </div>`).join(''),
};
