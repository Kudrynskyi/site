import { Footer, FooterColumn, FooterLink, RegionSelector } from '../../components/index.js';

export default {
  title: 'Components/Footer',
  parameters: { docs: { description: { component: 'Footer link, Footer column, Region selector and the assembled Footer. The 70-locale list is replaced by a Region selector that opens a picker.' } } },
};

export const FooterLinkStory = {
  name: 'Footer link',
  render: (args) => FooterLink(args),
  argTypes: { state: { control: 'inline-radio', options: ['default', 'hover'] } },
  args: { label: 'About Us', state: 'default' },
};

export const FooterColumnStory = {
  name: 'Footer / Column',
  render: (args) => FooterColumn(args),
  args: { title: 'Company', links: ['About Us', 'Contact HP', 'Careers', 'Investor Relations', 'Sustainability', 'Newsroom'] },
};

export const RegionSelectorStory = {
  name: 'Footer / Region selector',
  render: (args) => RegionSelector(args),
  args: { country: 'United States' },
};

export const FooterDesktop = {
  name: 'Footer / Desktop',
  parameters: { layout: 'fullscreen', viewport: { defaultViewport: 'desktop' } },
  render: () => Footer(),
};

export const FooterMobile = {
  name: 'Footer / Mobile',
  parameters: { layout: 'fullscreen', viewport: { defaultViewport: 'mobile' } },
  render: () => `<div style="max-width:375px">${Footer({ layout: 'mobile' })}</div>`,
};
