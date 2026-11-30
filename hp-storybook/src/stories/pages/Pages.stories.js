import {
  Header, PromoBar, Hero, SectionHeader, CategoryTile, CardPromo, CardProduct, CardStory, CardNews, SupportTile,
  Footer, StoreUtilityBar, Breadcrumb, FilterChip, Checkbox, CardProductListing, AccordionItem, Media, Badge,
  Rating, PriceBlock, OptionSelector, Button, Tabs, CartLineItem, OrderSummary, Steps, ChoiceTile, TextField,
} from '../../components/index.js';

export default {
  title: 'Pages/Screens',
  parameters: { layout: 'fullscreen' },
};

const section = (inner, style = '') => `<section style="padding:var(--hpi-bc-paddingTop) var(--page-margin);display:flex;flex-direction:column;gap:var(--space-24);${style}">${inner}</section>`;
const shell = (main) => `<div style="background:var(--hpi-mode-background-default)">${PromoBar()}${Header()}<main>${main}</main>${Footer()}</div>`;

export const Home = {
  render: () => shell(`
    ${Hero()}
    ${section(`${SectionHeader({ title: 'Our Products' })}
      <div class="doc-cols-6">${['Laptops', 'Desktops', 'Printers', 'Monitors', 'Accessories', 'Ink & Toner'].map((t) => CategoryTile({ title: t })).join('')}</div>`)}
    ${section(`${SectionHeader({ title: 'Shop These Must Haves', showLink: false })}
      <div class="doc-cols-2" style="gap:30px 16px">${CardPromo()}${CardPromo({ title: 'HP OmniBook X', body: 'Next-gen AI PC with all-day battery life.' })}</div>`)}
    ${section(`${SectionHeader({ title: 'Deals for you' })}
      <div class="doc-cols-4">${CardProduct()}${CardProduct({ name: 'HP OmniDesk', spec: 'Intel Core 7 · 32 GB · 1 TB SSD', price: '$849.99' })}${CardProduct({ name: 'HP Smart Tank 7301', spec: 'Wireless all-in-one', price: '$279.99' })}${CardProduct({ name: 'HP 527sf Monitor', spec: '27" FHD IPS · 100 Hz', price: '$149.99' })}</div>`)}
    ${section(`${SectionHeader({ title: 'How can we help?', showLink: false })}
      <div class="doc-cols-4">${[['Software and Drivers', 'download'], ['Check warranty', 'shield'], ['Contact support', 'chat'], ['Troubleshooting', 'help']].map(([label, icon]) => SupportTile({ label, icon })).join('')}</div>`)}
    ${section(`${SectionHeader({ title: 'See what our customers say' })}
      <div class="doc-cols-3">${CardStory()}${CardStory({ title: 'Formula 1 team accelerates design with HP Z' })}${CardStory({ title: 'Schools bring hybrid learning to life' })}</div>`)}
    ${section(`${SectionHeader({ title: 'Learn the latest from HP' })}
      <div class="doc-cols-3">${CardNews()}${CardNews({ date: 'August 2026', title: 'HP AI PCs arrive for everyone', body: 'Copilot+ features across the OmniBook range.' })}${CardNews({ date: 'July 2026', title: 'Printing, simplified', body: 'The All-In Plan now covers more printers.' })}</div>`)}
  `),
};

export const CategoryListing = {
  name: 'Category listing',
  render: () => `<div style="background:var(--hpi-mode-background-default)">${StoreUtilityBar()}${Header({ active: 'Laptops' })}<main>
    ${section(`${Breadcrumb({ items: ['Home', 'Laptops'] })}
      <h1 class="t-heading-hero">Laptops</h1>
      <div class="hp-chip-group">${['For work', 'For study', 'For creating', 'For gaming'].map((l) => FilterChip({ label: l })).join('')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:var(--space-36);align-items:flex-start">
        <aside style="flex:1 1 240px;max-width:320px;display:flex;flex-direction:column" aria-label="Filters">
          ${AccordionItem({ title: 'Processor', expanded: true, bodyHtml: `<div style="display:flex;flex-direction:column;gap:8px">${['Intel Core Ultra 7', 'Intel Core Ultra 5', 'AMD Ryzen 7', 'Snapdragon X'].map((l) => Checkbox({ label: l })).join('')}</div>` })}
          ${AccordionItem({ title: 'Memory', bodyHtml: `<div style="display:flex;flex-direction:column;gap:8px">${['8 GB', '16 GB', '32 GB'].map((l) => Checkbox({ label: l })).join('')}</div>` })}
          ${AccordionItem({ title: 'Screen size', bodyHtml: `<div style="display:flex;flex-direction:column;gap:8px">${['14"', '15.6"', '16"'].map((l) => Checkbox({ label: l })).join('')}</div>` })}
        </aside>
        <div style="flex:999 1 560px;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:30px 16px">
          ${[0, 1, 2, 3, 4, 5].map((i) => CardProductListing({ showBadge: i % 2 === 0, rating: [4.4, 4.7, 4.1, 4.9, 3.8, 4.5][i], reviews: [701, 120, 88, 432, 51, 210][i] })).join('')}
        </div>
      </div>`)}
  </main>${Footer()}</div>`,
};

export const ProductDetail = {
  name: 'Product detail',
  render: () => shell(section(`${Breadcrumb()}
    <div style="display:flex;gap:var(--space-36);flex-wrap:wrap;align-items:flex-start">
      <div style="flex:1 1 480px">${Media({ height: '520px' })}</div>
      <div style="flex:1 1 420px;display:flex;flex-direction:column;gap:var(--space-16)">
        ${Badge({ label: 'Copilot+ PC' })}
        <h1 class="t-heading-section">HP OmniBook 5 Laptop AI 14-mh0513nr</h1>
        ${Rating()}
        ${PriceBlock({ size: 'large' })}
        <fieldset class="hp-option-group"><legend class="t-title-tile" style="margin-bottom:12px">Memory</legend>
          ${OptionSelector({ title: '16 GB memory', detail: 'LPDDR5x', selected: true })}
          ${OptionSelector({ title: '32 GB memory', detail: 'LPDDR5x', delta: '+ $150.00' })}
        </fieldset>
        <div class="doc-row">${Button({ label: 'Add to cart', size: 'large' })}${Button({ label: 'Compare', style: 'secondary', size: 'large' })}</div>
      </div>
    </div>
    ${Tabs({ id: 'pdp' })}
    <div style="max-width:720px">${AccordionItem({ title: 'Processor', body: 'Intel Core 5 120U (up to 5.0 GHz, 12 MB L3 cache, 10 cores, 12 threads)', expanded: true })}${AccordionItem({ title: 'Display', body: '14" diagonal, 2K, touch, IPS, 300 nits' })}${AccordionItem({ title: 'Battery', body: 'Up to 20 hours' })}</div>
  `)),
};

export const Cart = {
  render: () => shell(section(`<h1 class="t-heading-section">Your cart</h1>
    <div style="display:flex;gap:var(--space-36);flex-wrap:wrap;align-items:flex-start">
      <div style="flex:1 1 560px">${CartLineItem()}${CartLineItem({ name: 'HP 527sf 27" Monitor', specs: 'FHD IPS · 100 Hz · Ceramic white', price: '$149.99', was: '$179.99', quantity: 2 })}</div>
      <div style="flex:0 1 400px;position:sticky;top:24px">${OrderSummary()}</div>
    </div>`)),
};

export const Drivers = {
  render: () => shell(section(`${Breadcrumb({ items: ['Support', 'Software and Drivers'] })}
    <h1 class="t-heading-section">Software and Drivers</h1>
    ${Steps({ current: 1 })}
    <h2 class="t-heading-card">Identify your product</h2>
    <div class="doc-row" role="radiogroup" aria-label="Product type">${[['Printer', 'printer'], ['Laptop', 'laptop', true], ['Desktop', 'laptop'], ['Other', 'help']].map(([label, icon, selected]) => ChoiceTile({ label, icon, selected, name: 'drivers-type' })).join('')}</div>
    <div class="doc-row" style="align-items:flex-end">${TextField()}${Button({ label: 'Submit', size: 'large' })}</div>
  `)),
};
