import { Link, IconButton } from '../../components/index.js';

export default {
  title: 'Components/Links & Icon buttons/Link',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Inline/stand-alone text link for secondary actions such as "See all" or "Read the story". Colour theme/base, underline on hover. Use Small (14/18) in nav and footer lists.' } } },
  render: (args) => Link(args),
  argTypes: {
    size: { control: 'inline-radio', options: ['default', 'small'] },
    state: { control: 'inline-radio', options: ['default', 'hover'] },
    showArrow: { control: 'boolean' },
  },
  args: { label: 'See all', size: 'default', state: 'default', showArrow: true, href: '#' },
};

export const Default = {};
export const Small = { args: { size: 'small', label: 'See all' } };
export const Hover = { args: { state: 'hover' } };
export const WithoutArrow = { name: 'Without arrow', args: { showArrow: false, label: 'Remove', size: 'small' } };
export const AllVariants = {
  name: 'All variants',
  parameters: { controls: { disable: true } },
  render: () => `<div class="doc">${['default', 'small'].map((size) => `<div class="doc-row"><span class="doc-row__label">${size}</span>${Link({ size })}${Link({ size, state: 'hover' })}${Link({ size, label: 'Read the story' })}</div>`).join('')}</div>`,
};

export const LinksAndIconButtonsShowcase = {
  name: 'Showcase (Light / Dark)',
  parameters: { controls: { disable: true } },
  render: () => ['light', 'dark'].map((mode) => `
    <div class="doc-panel doc-row" data-hpi-mode="${mode}" style="margin-bottom:24px">
      ${Link({ label: 'Read the story' })}
      ${Link({ label: 'Software and Drivers', size: 'small' })}
      ${IconButton({ icon: 'search', label: 'Search' })}
      ${IconButton({ icon: 'cart', label: 'Cart' })}
      ${IconButton({ icon: 'user', label: 'Account' })}
      ${IconButton({ icon: 'menu', label: 'Menu' })}
      ${IconButton({ icon: 'play', label: 'Play video', size: 'large' })}
    </div>`).join(''),
};

