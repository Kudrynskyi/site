import { IconButton, iconNames } from '../../components/index.js';

export default {
  title: 'Components/Links & Icon buttons/Icon button',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Circular icon-only button (header utilities, video play, carousel arrows). Small 36, Large 48, radius full. Always pass an accessible `label`.' } } },
  render: (args) => IconButton(args),
  argTypes: {
    icon: { control: 'select', options: iconNames },
    style: { control: 'inline-radio', options: ['outline', 'ghost'] },
    size: { control: 'inline-radio', options: ['small', 'large'] },
    state: { control: 'inline-radio', options: ['default', 'hover'] },
  },
  args: { icon: 'search', label: 'Search', style: 'outline', size: 'small', state: 'default' },
};

export const Outline = {};
export const Ghost = { args: { style: 'ghost', icon: 'cart', label: 'Cart' } };
export const Large = { args: { size: 'large', icon: 'play', label: 'Play video' } };
export const AllVariants = {
  name: 'All variants',
  parameters: { controls: { disable: true } },
  render: () => `<div class="doc">${['outline', 'ghost'].map((style) => `<div class="doc-row"><span class="doc-row__label">${style}</span>${['small', 'large'].map((size) => ['default', 'hover'].map((state) => IconButton({ style, size, state })).join('')).join('')}</div>`).join('')}</div>`,
};
