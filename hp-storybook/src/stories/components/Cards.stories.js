import { Media, CategoryTile, CardPromo, CardProduct, CardStory, CardNews, SupportTile, iconNames } from '../../components/index.js';

export default {
  title: 'Components/Cards & Tiles',
  parameters: { docs: { description: { component: 'Category tile, Promo card, Product card, Story and News cards, and the Support tile. All media use the Media/Placeholder slot with a 16 px radius.' } } },
};

export const MediaPlaceholder = {
  name: 'Media / Placeholder',
  render: ({ height, src }) => `<div style="width:400px">${Media({ height, src })}</div>`,
  args: { height: '240px', src: '' },
  parameters: { docs: { description: { story: 'Image slot. Pass `src` for product or lifestyle photography (neutral background).' } } },
};

export const CategoryTileStory = {
  name: 'Category tile',
  render: (args) => CategoryTile(args),
  argTypes: { state: { control: 'inline-radio', options: ['default', 'hover'] } },
  args: { title: 'Laptops', state: 'default' },
};

export const CategoryTileRow = {
  name: 'Category tile · 6-up row',
  parameters: { layout: 'padded' },
  render: () => `<div class="doc-cols-6">${['Laptops', 'Desktops', 'Printers', 'Monitors', 'Accessories', 'Ink & Toner'].map((t) => CategoryTile({ title: t })).join('')}</div>`,
};

export const Promo = {
  name: 'Card / Promo',
  render: (args) => `<div style="max-width:676px">${CardPromo(args)}</div>`,
  args: { title: 'HP Z Workstations', body: 'Power through heavy workloads with high-performance workstations.', cta: 'Shop' },
};

export const Product = {
  name: 'Card / Product',
  render: (args) => CardProduct(args),
  args: { name: 'HP OmniBook 5 14"', spec: 'Intel Core 5 · 16 GB · 512 GB SSD', priceLabel: 'Starting at', price: '$549.99', cta: 'Shop now' },
  parameters: { docs: { description: { story: 'New for the redesign: adds price and key spec. Sample price is placeholder content.' } } },
};

export const Story = {
  name: 'Card / Story',
  render: (args) => CardStory(args),
  args: { title: 'Zaha Hadid Architects builds innovation with HP', link: 'Read the story' },
};

export const News = {
  name: 'Card / News',
  render: (args) => CardNews(args),
  args: { date: 'September 2026', title: 'Together, we grow', body: "When you choose HP, you're also supporting forest restoration." },
};

export const Support = {
  name: 'Support tile',
  render: (args) => SupportTile(args),
  argTypes: { state: { control: 'inline-radio', options: ['default', 'hover'] }, icon: { control: 'select', options: iconNames } },
  args: { label: 'Software and Drivers', icon: 'help', state: 'default' },
};

export const SupportStrip = {
  name: 'Support tile · task strip',
  render: () => `<div class="doc-cols-4">${[
    ['Software and Drivers', 'download'], ['Check warranty', 'shield'], ['Contact support', 'chat'], ['Troubleshooting', 'help'],
  ].map(([label, icon]) => SupportTile({ label, icon })).join('')}</div>`,
};
