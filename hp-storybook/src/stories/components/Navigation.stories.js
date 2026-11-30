import { Header, NavItem, SearchField, LogoSlot, DEFAULT_MENU } from '../../components/index.js';

export default {
  title: 'Components/Navigation',
  parameters: { docs: { description: { component: "Header for desktop (65 px, white, 36 px margins) and mobile, built from Nav item, Search field, Icon button and the Logo slot." } } },
};

export const LogoSlotStory = {
  name: 'Brand / Logo slot',
  render: () => LogoSlot(),
  parameters: { docs: { description: { story: 'Placeholder for the official HP logo (40 px). Replace with the approved asset from HP brand guidelines.' } } },
};

export const NavItemStory = {
  name: 'Nav item',
  render: (args) => NavItem(args),
  argTypes: { state: { control: 'inline-radio', options: ['default', 'hover', 'active'] } },
  args: { label: 'Laptops', state: 'default' },
  parameters: { docs: { description: { story: 'Top-level mega-menu trigger. 16/20 Regular, padding 10/12, hover surface mode/background/container-hover.' } } },
};

export const NavItemVariants = {
  name: 'Nav item · all states',
  render: () => `<div class="doc-row">${['default', 'hover', 'active'].map((state) => NavItem({ state })).join('')}</div>`,
};

export const SearchFieldStory = {
  name: 'Search field',
  render: (args) => SearchField(args),
  argTypes: { state: { control: 'inline-radio', options: ['default', 'hover', 'focus'] } },
  args: { placeholder: 'Search', value: '', state: 'default' },
  parameters: { docs: { description: { story: 'Header search. 40 px high, radius 8, decorative stroke; 2 px #A3A3A3 border on focus.' } } },
};

export const SearchFieldVariants = {
  name: 'Search field · all states',
  render: () => `<div style="display:flex;flex-direction:column;gap:24px">${SearchField()}${SearchField({ state: 'hover' })}${SearchField({ state: 'focus', value: 'OmniBook' })}</div>`,
};

export const HeaderDesktop = {
  name: 'Header / Desktop',
  parameters: { layout: 'fullscreen', viewport: { defaultViewport: 'desktop' } },
  render: (args) => Header(args),
  argTypes: { active: { control: 'select', options: ['', ...DEFAULT_MENU] } },
  args: { size: 'desktop', active: '' },
};

export const HeaderMobile = {
  name: 'Header / Mobile',
  parameters: { layout: 'fullscreen', viewport: { defaultViewport: 'mobile' } },
  render: () => `<div style="max-width:375px">${Header({ size: 'mobile' })}</div>`,
};
