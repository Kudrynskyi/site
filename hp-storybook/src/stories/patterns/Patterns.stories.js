import {
  Breadcrumb, Badge, Rating, PriceBlock, Checkbox, FilterChip, Tab, Tabs, AccordionItem, TextField,
  SectionHeader, CardProductListing, OptionSelector, QuantityStepper, PlanCard, CartLineItem, OrderSummary,
  Steps, ChoiceTile, StoreUtilityBar, iconNames,
} from '../../components/index.js';

export default {
  title: 'Patterns/All patterns',
  parameters: { layout: 'padded' },
};

export const BreadcrumbStory = {
  name: 'Breadcrumb',
  render: ({ parent, current }) => Breadcrumb({ items: ['Home', parent, current] }),
  args: { parent: 'Laptops', current: 'HP OmniBook 5' },
};

export const BadgeStory = {
  name: 'Badge',
  render: (args) => Badge(args),
  argTypes: { tone: { control: 'inline-radio', options: ['brand', 'sale', 'neutral', 'dark'] } },
  args: { label: 'Copilot+ PC', tone: 'brand' },
};
export const BadgeTones = {
  name: 'Badge · all tones',
  render: () => `<div class="doc-row">${Badge({ tone: 'brand' })}${Badge({ tone: 'sale', label: 'Save $200.00' })}${Badge({ tone: 'neutral', label: 'ENERGY STAR' })}${Badge({ tone: 'dark', label: 'BEST VALUE' })}</div>`,
};

export const RatingStory = {
  name: 'Rating',
  render: (args) => Rating(args),
  argTypes: { value: { control: { type: 'range', min: 0, max: 5, step: 0.1 } } },
  args: { value: 4.4, count: 701 },
};

export const PriceBlockStory = {
  name: 'Price block',
  render: (args) => PriceBlock(args),
  argTypes: { size: { control: 'inline-radio', options: ['default', 'large'] } },
  args: { price: '$499.99', was: 'MSRP $699.99', savings: 'Save $200.00 (28% off)', size: 'default' },
};
export const PriceBlockSizes = { name: 'Price block · sizes', render: () => `<div class="doc-row" style="gap:64px">${PriceBlock()}${PriceBlock({ size: 'large' })}</div>` };

export const CheckboxStory = {
  name: 'Checkbox',
  render: (args) => Checkbox(args),
  args: { label: 'Intel Core Ultra 7', checked: false, disabled: false },
};
export const CheckboxStates = { name: 'Checkbox · states', render: () => `<div class="doc-row" style="gap:48px">${Checkbox()}${Checkbox({ checked: true })}${Checkbox({ label: 'Disabled', disabled: true })}</div>` };

export const FilterChipStory = {
  name: 'Filter chip',
  render: (args) => FilterChip(args),
  args: { label: 'For work', selected: false },
  parameters: { docs: { description: { story: 'Click to toggle. Selected chips show a remove icon.' } } },
};
export const FilterChipGroup = {
  name: 'Filter chip · group',
  render: () => `<div class="hp-chip-group" role="group" aria-label="Filter by need">${['For work', 'For study', 'For creating', 'For gaming'].map((l, i) => FilterChip({ label: l, selected: i === 0 })).join('')}</div>`,
};

export const TabStory = {
  name: 'Tab',
  render: (args) => Tab(args),
  argTypes: { state: { control: 'inline-radio', options: ['default', 'selected'] } },
  args: { label: 'Overview', state: 'default' },
};
export const TabRow = {
  name: 'Tab · row',
  render: (args) => Tabs(args),
  args: { tabs: ['Overview', 'Specs', 'Reviews', 'Support'], selected: 0 },
  parameters: { docs: { description: { story: 'Click or use the arrow keys to change the selected tab.' } } },
};

export const AccordionStory = {
  name: 'Accordion item',
  render: (args) => `<div style="max-width:720px">${AccordionItem(args)}</div>`,
  args: { title: 'What is the HP All-In Plan?', body: 'A monthly plan that includes a new HP printer, automatic ink delivery and continuous printer coverage.', expanded: false },
};
export const AccordionGroup = {
  name: 'Accordion · FAQ group',
  render: () => `<div style="max-width:720px">${[
    ['What is the HP All-In Plan?', 'A monthly plan that includes a new HP printer, automatic ink delivery and continuous printer coverage.', true],
    ['Can I cancel anytime?', 'You can cancel after the commitment period; early cancellation fees may apply.'],
    ['How is ink delivered?', 'Your printer orders ink automatically before you run out, with free shipping.'],
  ].map(([title, body, expanded]) => AccordionItem({ title, body, expanded })).join('')}</div>`,
};

export const TextFieldStory = {
  name: 'Text field',
  render: (args) => TextField(args),
  argTypes: { state: { control: 'inline-radio', options: ['default', 'focus'] } },
  args: { label: 'Serial number or product name', placeholder: 'e.g. HP OmniBook 5', value: '', state: 'default' },
};

export const SectionHeaderStory = {
  name: 'Section header',
  render: (args) => SectionHeader(args),
  args: { title: 'Shop by category', showLink: true, link: 'See all' },
};

export const ProductListingCard = {
  name: 'Card / Product listing',
  render: (args) => CardProductListing(args),
  argTypes: { rating: { control: { type: 'range', min: 0, max: 5, step: 0.1 } } },
  args: {
    name: 'HP OmniBook 5 Laptop AI 16-af1037nr', specs: 'Intel Core Ultra 7 · 16 GB memory · 512 GB SSD · 16" 2K display',
    showBadge: true, badge: 'Copilot+ PC', rating: 4.4, reviews: 701, price: '$499.99', was: 'MSRP $699.99', savings: 'Save $200.00 (28% off)',
  },
};

export const OptionSelectorStory = {
  name: 'Option selector',
  render: (args) => OptionSelector(args),
  args: { title: '16 GB memory', detail: 'LPDDR5x', delta: '+ $0.00', selected: false },
};
export const OptionSelectorGroup = {
  name: 'Option selector · group',
  render: () => `<fieldset class="hp-option-group" style="max-width:420px"><legend class="t-title-tile" style="margin-bottom:12px">Memory</legend>
    ${OptionSelector({ title: '16 GB memory', detail: 'LPDDR5x', delta: '+ $0.00', selected: true })}
    ${OptionSelector({ title: '32 GB memory', detail: 'LPDDR5x', delta: '+ $150.00' })}
  </fieldset>`,
};

export const QuantityStepperStory = {
  name: 'Quantity stepper',
  render: (args) => QuantityStepper(args),
  args: { quantity: 1, min: 1, max: 10 },
};

export const PlanCardStory = {
  name: 'Plan card',
  render: (args) => PlanCard(args),
  args: { tier: 'Everyday', printer: 'HP Smart Tank 6001r', type: 'Tank printer', amount: '$8.99/month', pages: 'for 100 pages of printing', commitment: '3-year commitment', highlight: false, showRibbon: false },
};
export const PlanCardHighlight = {
  name: 'Plan card · highlight',
  render: () => `<div class="doc-row" style="align-items:flex-start">${PlanCard()}${PlanCard({ highlight: true, showRibbon: true })}</div>`,
};

export const CartLine = {
  name: 'Cart line item',
  render: (args) => `<div style="max-width:880px">${CartLineItem(args)}</div>`,
  args: { name: 'HP OmniBook 5 Laptop AI 14-mh0513nr', specs: 'Intel Core 5 · 8 GB · 256 GB SSD · 14" 2K touch · Starlit blue', price: '$499.99', was: '$699.99', quantity: 1 },
};

export const OrderSummaryStory = { name: 'Order summary', render: (args) => OrderSummary(args), args: { total: '$499.99' } };

export const StepsStory = {
  name: 'Steps',
  render: (args) => Steps(args),
  argTypes: { current: { control: 'inline-radio', options: [1, 2, 3] } },
  args: { current: 1 },
};
export const StepsAll = { name: 'Steps · all', render: () => `<div style="display:flex;flex-direction:column;gap:28px">${[1, 2, 3].map((c) => Steps({ current: c })).join('')}</div>` };

export const ChoiceTileStory = {
  name: 'Choice tile',
  render: (args) => ChoiceTile(args),
  argTypes: { icon: { control: 'select', options: iconNames } },
  args: { label: 'Laptop', icon: 'laptop', selected: false },
};
export const ChoiceTileGroup = {
  name: 'Choice tile · group',
  render: () => `<div class="doc-row" role="radiogroup" aria-label="Product type">${[
    ['Printer', 'printer'], ['Laptop', 'laptop', true], ['Desktop', 'laptop'], ['Other', 'help'],
  ].map(([label, icon, selected]) => ChoiceTile({ label, icon, selected, name: 'type-group' })).join('')}</div>`,
};

export const StoreUtility = {
  name: 'Store utility bar',
  parameters: { layout: 'fullscreen' },
  render: () => StoreUtilityBar(),
};
