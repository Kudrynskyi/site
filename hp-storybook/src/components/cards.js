import { Icon, esc } from './icon.js';
import { Button, Link } from './actions.js';
import { Badge, Rating, PriceBlock, Checkbox } from './patterns.js';

/** Media / Placeholder — image slot (16px radius). Pass `src` to show real photography. */
export function Media({ src = '', alt = '', height = '' } = {}) {
  const style = height ? ` style="--media-h:${height}"` : '';
  return src
    ? `<div class="hp-media"${style}><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></div>`
    : `<div class="hp-media"${style} role="img" aria-label="${esc(alt || 'Image placeholder')}">${Icon('image')}</div>`;
}

/** Category tile — "Our Products". */
export function CategoryTile({ title = 'Laptops', state = 'default', href = '#' } = {}) {
  return `<a class="hp-category-tile${state === 'hover' ? ' is-hover' : ''}" href="${esc(href)}">
    ${Media({ alt: '' })}
    <span class="t-title-tile">${esc(title)}</span>
  </a>`;
}

/** Card / Promo — "Shop These Must Haves". */
export function CardPromo({
  title = 'HP Z Workstations',
  body = 'Power through heavy workloads with high-performance workstations.',
  cta = 'Shop',
} = {}) {
  return `<article class="hp-card-promo">
    ${Media()}
    <div class="hp-card-promo__text">
      <h3 class="t-heading-card">${esc(title)}</h3>
      <p class="t-body-large">${esc(body)}</p>
    </div>
    ${Button({ label: cta, href: '#' })}
  </article>`;
}

/** Card / Product — redesign proposal: price + key spec. */
export function CardProduct({
  name = 'HP OmniBook 5 14"',
  spec = 'Intel Core 5 · 16 GB · 512 GB SSD',
  priceLabel = 'Starting at',
  price = '$549.99',
  cta = 'Shop now',
} = {}) {
  return `<article class="hp-card-product">
    ${Media()}
    <div class="hp-card-product__text">
      <h3 class="t-heading-card">${esc(name)}</h3>
      <p class="t-body-small hp-card-product__spec">${esc(spec)}</p>
    </div>
    <p class="hp-card-product__price"><small class="t-caption">${esc(priceLabel)}</small><b class="t-heading-card">${esc(price)}</b></p>
    ${Button({ label: cta, href: '#', block: true })}
  </article>`;
}

/** Card / Story — customer story. */
export function CardStory({ title = 'Zaha Hadid Architects builds innovation with HP', link = 'Read the story' } = {}) {
  return `<article class="hp-card-story">
    ${Media()}
    <h3 class="t-heading-card">${esc(title)}</h3>
    ${Link({ label: link })}
  </article>`;
}

/** Card / News — date eyebrow, title, teaser. */
export function CardNews({
  date = 'September 2026',
  title = 'Together, we grow',
  body = "When you choose HP, you're also supporting forest restoration.",
} = {}) {
  return `<a class="hp-card-news" href="#">
    <span class="t-eyebrow hp-card-news__date">${esc(date)}</span>
    <h3 class="t-heading-card hp-card-news__title">${esc(title)}</h3>
    <p class="t-body-small hp-card-news__body">${esc(body)}</p>
  </a>`;
}

/** Support tile — "How can we help?" task tile. */
export function SupportTile({ label = 'Software and Drivers', icon = 'help', state = 'default' } = {}) {
  return `<a class="hp-support-tile${state === 'hover' ? ' is-hover' : ''}" href="#">
    ${Icon(icon)}
    <span class="t-title-tile hp-support-tile__label">${esc(label)}</span>
    ${Icon('chevron-right', { className: 'hp-icon--chevron' })}
  </a>`;
}

/** Choice tile — product type picker (radio). */
export function ChoiceTile({ label = 'Laptop', icon = 'laptop', selected = false, name = 'product-type' } = {}) {
  return `<label class="hp-choice-tile">
    <input type="radio" name="${esc(name)}" value="${esc(label)}"${selected ? ' checked' : ''}>
    ${Icon(icon)}
    <span class="t-title-tile">${esc(label)}</span>
  </label>`;
}

/** Plan card — HP All-In Plan tier. */
export function PlanCard({
  tier = 'Everyday',
  printer = 'HP Smart Tank 6001r',
  type = 'Tank printer',
  amount = '$8.99/month',
  pages = 'for 100 pages of printing',
  commitment = '3-year commitment',
  highlight = false,
  showRibbon = highlight,
} = {}) {
  return `<article class="hp-plan-card${highlight ? ' hp-plan-card--highlight' : ''}">
    <div class="hp-plan-card__top">
      <span class="t-eyebrow hp-plan-card__tier">${esc(tier)}</span>
      ${showRibbon ? Badge({ label: 'BEST VALUE', tone: 'dark' }) : ''}
    </div>
    ${Media()}
    <h3 class="t-heading-card">${esc(printer)}</h3>
    <p class="t-body-small hp-plan-card__type">${esc(type)}</p>
    <p class="hp-plan-card__price">
      <small class="t-caption">Plans starting at</small>
      <b class="t-heading-section">${esc(amount)}</b>
      <span class="t-body-small hp-plan-card__pages">${esc(pages)}</span>
    </p>
    <p class="t-caption hp-plan-card__commitment">${esc(commitment)}</p>
    ${Button({ label: 'Get started', size: 'large', block: true, href: '#' })}
    ${Link({ label: 'Other plans', size: 'small' })}
  </article>`;
}

/** Card / Product listing — category listing tile. */
export function CardProductListing({
  name = 'HP OmniBook 5 Laptop AI 16-af1037nr',
  specs = 'Intel Core Ultra 7 · 16 GB memory · 512 GB SSD · 16" 2K display',
  showBadge = true,
  badge = 'Copilot+ PC',
  rating = 4.4,
  reviews = 701,
  price = '$499.99',
  was = 'MSRP $699.99',
  savings = 'Save $200.00 (28% off)',
} = {}) {
  return `<article class="hp-card-listing">
    ${Media()}
    ${showBadge ? Badge({ label: badge, tone: 'brand' }) : ''}
    <h3 class="t-title-tile">${esc(name)}</h3>
    <p class="t-body-small hp-card-listing__specs">${esc(specs)}</p>
    ${Rating({ value: rating, count: reviews })}
    ${PriceBlock({ price, was, savings })}
    ${Checkbox({ label: 'Add to compare' })}
    ${Button({ label: 'View details', block: true, href: '#' })}
  </article>`;
}
