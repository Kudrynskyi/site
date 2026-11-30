import { Icon, esc } from './icon.js';
import { Button, Link } from './actions.js';
import { Media } from './cards.js';

/** Badge — Brand (feature), Sale (savings), Neutral (certification), Dark (plan ribbon). */
export const Badge = ({ label = 'Copilot+ PC', tone = 'brand' } = {}) =>
  `<span class="hp-badge hp-badge--${tone}">${esc(label)}</span>`;

/** Rating — 5 stars with score and review count. Supports half stars. */
export function Rating({ value = 4.4, count = 701 } = {}) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const fill = value - i;
    const cls = fill >= 0.75 ? '' : fill >= 0.25 ? 'is-half' : 'is-empty';
    return Icon('star', { className: cls });
  }).join('');
  return `<span class="hp-rating" role="img" aria-label="Rated ${value} out of 5 from ${count} reviews">${stars}<span class="hp-rating__score" aria-hidden="true">${value} (${count})</span></span>`;
}

/** Price block — MSRP, current price, savings badge. */
export function PriceBlock({ price = '$499.99', was = 'MSRP $699.99', savings = 'Save $200.00 (28% off)', size = 'default' } = {}) {
  const priceCls = size === 'large' ? 't-heading-section' : 't-heading-card';
  return `<div class="hp-price">
    ${was ? `<span class="hp-price__was">${esc(was)}</span>` : ''}
    <b class="hp-price__now ${priceCls}">${esc(price)}</b>
    ${savings ? Badge({ label: savings, tone: 'sale' }) : ''}
  </div>`;
}

/** Checkbox — 20px box, radius 3, checked fill theme/base. */
export function Checkbox({ label = 'Intel Core Ultra 7', checked = false, disabled = false, name = '' } = {}) {
  return `<label class="hp-checkbox">
    <input type="checkbox"${name ? ` name="${esc(name)}"` : ''}${checked ? ' checked' : ''}${disabled ? ' disabled' : ''}>
    <span class="hp-checkbox__box">${Icon('check')}</span>
    <span>${esc(label)}</span>
  </label>`;
}

/** Filter chip — toggle; selected chips show a remove icon. */
export const FilterChip = ({ label = 'For work', selected = false } = {}) =>
  `<button class="hp-chip" type="button" aria-pressed="${selected}" data-hp-chip>${esc(label)}${Icon('close')}<span class="visually-hidden">${selected ? ' (selected)' : ''}</span></button>`;

let accordionId = 0;
/** Accordion item — FAQ, spec groups, mobile footer sections. */
export function AccordionItem({
  title = 'What is the HP All-In Plan?',
  body = 'A monthly plan that includes a new HP printer, automatic ink delivery and continuous printer coverage.',
  expanded = false,
  bodyHtml = '',
} = {}) {
  const id = `hp-acc-${++accordionId}`;
  return `<div class="hp-accordion">
    <h3 style="margin:0"><button class="hp-accordion__head" type="button" aria-expanded="${expanded}" aria-controls="${id}" data-hp-accordion>
      <span class="hp-accordion__title">${esc(title)}</span>${Icon('chevron-down')}
    </button></h3>
    <div class="hp-accordion__body" id="${id}"${expanded ? '' : ' hidden'}>${bodyHtml || `<p>${esc(body)}</p>`}</div>
  </div>`;
}

let fieldId = 0;
/** Text field — labelled 48px input. Focus: 2px mode/focus/default. */
export function TextField({ label = 'Serial number or product name', placeholder = 'e.g. HP OmniBook 5', value = '', state = 'default', type = 'text' } = {}) {
  const id = `hp-field-${++fieldId}`;
  return `<div class="hp-field">
    <label class="hp-field__label" for="${id}">${esc(label)}</label>
    <input class="hp-field__input${state === 'focus' ? ' is-focus' : ''}" id="${id}" type="${type}" placeholder="${esc(placeholder)}" value="${esc(value)}">
  </div>`;
}

/** Section header — 32/32 title with optional "See all" link. */
export const SectionHeader = ({ title = 'Shop by category', showLink = true, link = 'See all' } = {}) =>
  `<div class="hp-section-header"><h2 class="t-heading-section">${esc(title)}</h2>${showLink ? Link({ label: link }) : ''}</div>`;

/** Option selector — configuration choice (radio). */
export function OptionSelector({ title = '16 GB memory', detail = 'LPDDR5x', delta = '+ $0.00', selected = false, name = 'memory' } = {}) {
  return `<label class="hp-option">
    <input type="radio" name="${esc(name)}" value="${esc(title)}"${selected ? ' checked' : ''}>
    <span class="hp-option__text"><span class="t-title-tile">${esc(title)}</span><span class="hp-option__detail">${esc(detail)}</span></span>
    <span class="hp-option__delta">${esc(delta)}</span>
  </label>`;
}

/** Quantity stepper — 40px cells. */
export function QuantityStepper({ quantity = 1, min = 1, max = 10, label = 'Quantity' } = {}) {
  return `<div class="hp-stepper" role="group" aria-label="${esc(label)}" data-hp-stepper data-min="${min}" data-max="${max}">
    <button type="button" aria-label="Decrease quantity" data-step="-1"${quantity <= min ? ' disabled' : ''}>${Icon('minus')}</button>
    <output aria-live="polite">${quantity}</output>
    <button type="button" aria-label="Increase quantity" data-step="1"${quantity >= max ? ' disabled' : ''}>${Icon('plus')}</button>
  </div>`;
}

/** Cart line item — image, name, specs, shipping, remove, quantity, price. */
export function CartLineItem({
  name = 'HP OmniBook 5 Laptop AI 14-mh0513nr',
  specs = 'Intel Core 5 · 8 GB · 256 GB SSD · 14" 2K touch · Starlit blue',
  price = '$499.99',
  was = '$699.99',
  quantity = 1,
} = {}) {
  return `<div class="hp-cart-line">
    ${Media()}
    <div class="hp-cart-line__info">
      <h3 class="t-title-tile">${esc(name)}</h3>
      <p class="t-body-small hp-cart-line__specs">${esc(specs)}</p>
      <span class="hp-cart-line__ship">${Icon('truck')}Free shipping</span>
      ${Link({ label: 'Remove', size: 'small', showArrow: false })}
    </div>
    ${QuantityStepper({ quantity })}
    <p class="hp-cart-line__price"><span class="hp-cart-line__was"><span class="visually-hidden">Was </span>${esc(was)}</span><b class="t-heading-card">${esc(price)}</b></p>
  </div>`;
}

/** Order summary — cart totals with checkout action. */
export function OrderSummary({
  rows = [['Subtotal (MSRP)', '$699.99'], ['Savings', '−$200.00'], ['Shipping', 'Free'], ['Estimated tax', 'At checkout']],
  total = '$499.99',
} = {}) {
  return `<aside class="hp-summary" aria-label="Order summary">
    <h2 class="t-heading-card">Order summary</h2>
    <dl class="hp-summary__rows">
      ${rows.map(([k, v]) => `<div class="hp-summary__row${k === 'Savings' ? ' hp-summary__row--savings' : ''}"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
      <hr class="hp-summary__divider">
      <div class="hp-summary__row hp-summary__row--total"><dt>Total</dt><dd>${esc(total)}</dd></div>
    </dl>
    ${Button({ label: 'Checkout', size: 'large', block: true })}
    <span class="hp-summary__secure">${Icon('lock')}Secure checkout · HP Financing available</span>
  </aside>`;
}
