import { Icon, esc } from './icon.js';
import { IconButton } from './actions.js';

/** Brand / Logo slot — placeholder for the approved HP logo asset (40px). */
export const LogoSlot = ({ href = '#', label = 'Home' } = {}) =>
  `<a class="hp-logo-slot" href="${esc(href)}" aria-label="${esc(label)}">Logo</a>`;

/** Nav item — top-level mega-menu trigger. */
export function NavItem({ label = 'Laptops', state = 'default', href = '' } = {}) {
  const cls = ['hp-nav-item', state === 'hover' && 'is-hover', state === 'active' && 'is-active'].filter(Boolean).join(' ');
  const current = state === 'active' ? ' aria-current="page"' : '';
  return href
    ? `<a class="${cls}" href="${esc(href)}"${current}>${esc(label)}</a>`
    : `<button class="${cls}" type="button" aria-expanded="false"${current}>${esc(label)}</button>`;
}

/** Search field — header search (products, drivers, help). */
export function SearchField({ placeholder = 'Search', value = '', state = 'default', width = '' } = {}) {
  const cls = ['hp-search', state === 'hover' && 'is-hover', state === 'focus' && 'is-focus'].filter(Boolean).join(' ');
  return `<form class="${cls}" role="search"${width ? ` style="width:${width}"` : ''} onsubmit="return false">
    ${Icon('search')}
    <input type="search" aria-label="${esc(placeholder)}" placeholder="${esc(placeholder)}" value="${esc(value)}">
  </form>`;
}

export const DEFAULT_MENU = ['Laptops', 'Desktops', 'Printers', 'Accessories', 'Subscriptions', 'Support', 'HP for Business'];

const mobileUtilities = () => `
  ${IconButton({ icon: 'search', label: 'Search', style: 'ghost' })}
  ${IconButton({ icon: 'cart', label: 'Cart', style: 'ghost' })}
  ${IconButton({ icon: 'user', label: 'Account', style: 'ghost' })}
  ${IconButton({ icon: 'menu', label: 'Menu', style: 'ghost', attrs: 'aria-expanded="false"' })}`;

/** Header / Desktop (65px) and Header / Mobile (56px). Desktop collapses to the mobile layout under 1100px. */
export function Header({ size = 'desktop', menu = DEFAULT_MENU, active = '' } = {}) {
  return `<header class="hp-header${size === 'mobile' ? ' hp-header--mobile' : ''}">
    <div class="hp-header__left">
      ${LogoSlot()}
      <nav class="hp-header__nav" aria-label="Main">
        ${menu.map((m) => NavItem({ label: m, state: m === active ? 'active' : 'default' })).join('')}
      </nav>
    </div>
    <div class="hp-header__utilities">
      ${SearchField()}
      ${IconButton({ icon: 'cart', label: 'Cart', style: 'ghost' })}
      ${IconButton({ icon: 'user', label: 'Account', style: 'ghost' })}
    </div>
    <div class="hp-header__mobile">${mobileUtilities()}</div>
  </header>`;
}

/** Store utility bar — HP Store links above the header on shop pages. */
export function StoreUtilityBar({
  links = ['1-866-625-3906', 'Order status', 'Customer service', 'Discount programs', 'HP Rewards', 'HP Financing'],
} = {}) {
  return `<nav class="hp-store-utility" aria-label="Store">${links.map((l) => `<a href="#">${esc(l)}</a>`).join('')}</nav>`;
}

/** Breadcrumb — Home › parent › current. */
export function Breadcrumb({ items = ['Home', 'Laptops', 'HP OmniBook 5'] } = {}) {
  const last = items.length - 1;
  return `<nav aria-label="Breadcrumb"><ol class="hp-breadcrumb">${items
    .map((it, i) =>
      i === last
        ? `<li aria-current="page">${esc(it)}</li>`
        : `<li><a href="#">${esc(it)}</a></li><li aria-hidden="true">${Icon('chevron-right')}</li>`,
    )
    .join('')}</ol></nav>`;
}

/** Tab row — place over a 1px decorative divider. Selected = 2px theme/base indicator. */
export function Tabs({ tabs = ['Overview', 'Specs', 'Reviews', 'Support'], selected = 0, id = 'tabs' } = {}) {
  return `<div class="hp-tabs" role="tablist" data-hp-tabs>${tabs
    .map(
      (t, i) =>
        `<button class="hp-tab" role="tab" type="button" id="${id}-${i}" aria-selected="${i === selected}" tabindex="${i === selected ? 0 : -1}">${esc(t)}</button>`,
    )
    .join('')}</div>`;
}

/** Single tab (documents the Default / Selected variants on their own). */
export const Tab = ({ label = 'Overview', state = 'default' } = {}) =>
  `<div class="hp-tabs" role="tablist" style="border:0"><button class="hp-tab" role="tab" type="button" aria-selected="${state === 'selected'}">${esc(label)}</button></div>`;

/** Steps — drivers flow progress (Identify, Download, Install). */
export function Steps({ steps = ['Identify', 'Download', 'Install'], current = 1 } = {}) {
  return `<ol class="hp-steps" aria-label="Progress">${steps
    .map((s, i) => {
      const n = i + 1;
      const st = n === current ? ' aria-current="step"' : '';
      const done = n < current ? ' is-done' : '';
      const line = i < steps.length - 1 ? '<li class="hp-steps__line" aria-hidden="true"></li>' : '';
      return `<li class="hp-step${done}"${st}><span class="hp-step__num">${n}</span>${esc(s)}${done ? '<span class="visually-hidden"> (completed)</span>' : ''}</li>${line}`;
    })
    .join('')}</ol>`;
}
