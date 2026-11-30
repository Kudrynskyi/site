import { PromoBar, Hero } from '../../components/index.js';

export default {
  title: 'Components/Hero & Banners',
  parameters: { layout: 'fullscreen' },
};

export const PromoBarStory = {
  name: 'Banner / Promo bar',
  render: (args) => PromoBar(args),
  args: { message: 'Cyber Monday: save up to 73% on select Doorbusters', link: 'Shop deals', dismissible: true },
  parameters: { docs: { description: { story: 'Slim promo bar replacing the sale slide in the hero carousel. One message, one link, dismissible.' } } },
};

const heroArgTypes = {
  tone: { control: 'inline-radio', options: ['light', 'dark'], description: 'Dark switches the colour collection to Dark (hp.com black banners)' },
  layout: { control: 'inline-radio', options: ['desktop', 'mobile'] },
  showEyebrow: { control: 'boolean' },
};
const heroArgs = {
  eyebrow: "Built for what's next",
  showEyebrow: true,
  title: 'HP OmniBook 5 14"',
  subtitle: 'Keep up with everything life throws at you, with all-day battery and Intel Core 5 performance.',
  primary: 'Compare models',
  secondary: 'Shop OmniBook',
  tone: 'light',
  layout: 'desktop',
};

export const HeroLight = {
  name: 'Hero banner · Light',
  render: (args) => Hero(args),
  argTypes: heroArgTypes,
  args: heroArgs,
  parameters: { docs: { description: { story: 'Single static hero (replaces the 6-slide carousel). Min height 600, section padding 50, 36 page margin; Eyebrow + 56/56 title + 24/28 subtitle + one primary and one secondary action. Stacks below 768 px.' } } },
};

export const HeroDark = {
  name: 'Hero banner · Dark',
  render: (args) => Hero(args),
  argTypes: heroArgTypes,
  args: { ...heroArgs, tone: 'dark' },
};

export const HeroMobileLight = {
  name: 'Hero / Mobile · Light',
  render: (args) => `<div style="max-width:375px">${Hero(args)}</div>`,
  argTypes: heroArgTypes,
  args: { ...heroArgs, layout: 'mobile' },
  parameters: { viewport: { defaultViewport: 'mobile' } },
};

export const HeroMobileDark = {
  name: 'Hero / Mobile · Dark',
  render: (args) => `<div style="max-width:375px">${Hero(args)}</div>`,
  argTypes: heroArgTypes,
  args: { ...heroArgs, layout: 'mobile', tone: 'dark' },
  parameters: { viewport: { defaultViewport: 'mobile' } },
};
