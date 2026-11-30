import { Icon, esc } from './icon.js';
import { AccordionItem } from './patterns.js';
import { LogoSlot } from './navigation.js';
import socialUrl from '../assets/social-placeholders.svg?url';

export const FOOTER_COLUMNS = [
  { title: 'Company', links: ['About Us', 'Contact HP', 'Careers', 'Investor Relations', 'Sustainability', 'Newsroom'] },
  { title: 'Ways to buy', links: ['Shop online', 'Call an HP rep', 'Find a reseller', 'Enterprise store', 'Public sector purchasing', 'HP Financing'] },
  { title: 'Support', links: ['Download drivers', 'Support & troubleshooting', 'Community', 'Check repair status', 'Fraud alert', 'Security center'] },
  { title: 'HP Partners', links: ['HP Amplify Partner Program', 'HP Partner Portal'] },
  { title: 'Developers', links: ['HP Developers'] },
];
export const LEGAL_LINKS = ['Privacy', 'Cookie Preferences', 'Your Privacy Choices', 'Terms of Use', 'Limited Warranty Statement'];

/** Footer link — 14/18 Regular, mode/foreground/medium, underline on hover. */
export const FooterLink = ({ label = 'About Us', state = 'default', href = '#' } = {}) =>
  `<a class="hp-footer-link${state === 'hover' ? ' is-hover' : ''}" href="${esc(href)}">${esc(label)}</a>`;

/** Footer / Column — 18/24 title + up to 8 links. */
export function FooterColumn({ title = 'Company', links = FOOTER_COLUMNS[0].links } = {}) {
  return `<nav class="hp-footer-column" aria-label="${esc(title)}">
    <h2 class="t-title-tile hp-footer-column__title">${esc(title)}</h2>
    ${links.slice(0, 8).map((l) => FooterLink({ label: l })).join('')}
  </nav>`;
}

/** Footer / Region selector — opens the locale picker. */
export const RegionSelector = ({ country = 'United States' } = {}) =>
  `<button class="hp-region-selector" type="button" aria-haspopup="dialog">${Icon('globe', { className: 'hp-icon--globe' })}<span><span class="visually-hidden">Country/Region: </span>${esc(country)}</span>${Icon('chevron-down', { className: 'hp-icon--chevron' })}</button>`;

/** Footer / Desktop and Footer / Mobile (columns collapse into accordions under 768px). */
export function Footer({ layout = 'desktop', columns = FOOTER_COLUMNS, legal = LEGAL_LINKS, country = 'United States' } = {}) {
  const copy = layout === 'mobile'
    ? '©2026 HP Development Company, L.P.'
    : '©2026 HP Development Company, L.P. The information contained herein is subject to change without notice.';
  return `<footer class="hp-footer${layout === 'mobile' ? ' hp-footer--mobile' : ''}">
    <div class="hp-footer__columns">${columns.map((c) => FooterColumn(c)).join('')}</div>
    <div class="hp-footer__groups">${columns
      .map((c) => AccordionItem({ title: c.title, bodyHtml: c.links.map((l) => FooterLink({ label: l })).join('') }))
      .join('')}</div>
    <hr class="hp-footer__divider">
    <div class="hp-footer__bottom">
      ${RegionSelector({ country })}
      <nav class="hp-footer__legal" aria-label="Legal">${legal.map((l) => `<a href="#">${esc(l)}</a>`).join('')}</nav>
    </div>
    <p class="hp-footer__copy">${copy}</p>
  </footer>`;
}

/* ---------------------------------------------------------
   Replica components — hp.com as it is today (30 Nov 2026)
   --------------------------------------------------------- */

/** Replica / Header — Desktop: 6 menus + outlined HP for Business + search. Tablet/Mobile: icons. */
export function ReplicaHeader({ size = 'desktop' } = {}) {
  const menu = ['Laptops', 'Desktops', 'Printers', 'Accessories', 'Subscriptions', 'Support'];
  const ghost = (icon, label) =>
    `<button class="hp-icon-btn hp-icon-btn--ghost hp-icon-btn--small" type="button" aria-label="${label}">${Icon(icon)}</button>`;
  return `<header class="hp-replica-header${size !== 'desktop' ? ` hp-replica-header--${size}` : ''}">
    <div class="hp-replica-header__left">
      ${LogoSlot()}
      <nav class="hp-replica-header__nav" aria-label="Main">
        ${menu.map((m) => `<a href="#">${m}</a>`).join('')}
        <a class="hp-replica-header__biz" href="#">HP for Business</a>
      </nav>
    </div>
    <div class="hp-replica-header__right">
      <form class="hp-replica-header__search" role="search" onsubmit="return false">
        <input type="search" placeholder="What are you looking for?" aria-label="What are you looking for?">${Icon('search')}
      </form>
      <a class="hp-replica-header__icon" href="#" aria-label="Cart">${Icon('cart')}</a>
      <a class="hp-replica-header__icon" href="#" aria-label="Account">${Icon('user')}</a>
    </div>
    <div class="hp-replica-header__mobile">${ghost('search', 'Search')}${ghost('cart', 'Cart')}${ghost('user', 'Account')}${ghost('menu', 'Menu')}</div>
  </header>`;
}

const REPLICA_COLS = [
  ['About Us', ['Contact HP', 'Careers', 'Investor relations', 'Sustainability Progress', 'Inclusion at HP', 'Newsroom', 'Tech Takes', 'HP Store Newsletter', 'HP Printables Newsletter']],
  ['Ways to buy', ['Shop online', 'Call an HP rep', 'Find a reseller', 'Enterprise store', 'Public sector purchasing', 'HP Financing', 'Discount Programs']],
  ['Support', ['Download drivers', 'Support & troubleshooting', 'Community', 'Authorized service providers', 'Check repair status', 'Fraud alert', 'Security Center']],
  ['HP Partners', ['HP Amplify Partner Program', 'HP Partner Portal', 'Developers']],
];
const REPLICA_LEGAL = ['Recalls', 'Product recycling', 'Accessibility', 'CA Supply Chains Act', 'Privacy', 'Cookie Preferences', 'Your privacy choices', 'Terms of use', 'Limited warranty statement', 'Terms & conditions of sales & service', 'IP Notices', 'EU Data Act'];

/** Replica / Footer — hp.com dark footer. Always renders in Dark mode. */
export function ReplicaFooter() {
  return `<footer class="hp-replica-footer" data-hpi-mode="dark">
    <button class="hp-replica-footer__related" type="button" aria-expanded="false" data-hp-toggle-expanded>Related links${Icon('chevron-down')}</button>
    <p class="hp-replica-footer__country">Country/Region <b>United States</b></p>
    <div class="hp-replica-footer__cols">
      ${REPLICA_COLS.map(([t, links]) => `<nav class="hp-replica-footer__col" aria-label="${esc(t)}"><a class="hp-replica-footer__col-title" href="#">${esc(t)}</a>${links.map((l) => `<a href="#">${esc(l)}</a>`).join('')}</nav>`).join('')}
      <div class="hp-replica-footer__col"><span class="hp-replica-footer__col-title">Stay connected</span><img class="hp-replica-footer__social" src="${socialUrl}" width="180" height="20" alt="Social media links (placeholders)"></div>
    </div>
    <nav class="hp-replica-footer__legal" aria-label="Legal">${REPLICA_LEGAL.map((l) => `<a href="#">${esc(l)}</a>`).join('')}</nav>
    <p class="hp-replica-footer__copy">©2026 HP Development Company, L.P. The information contained herein is subject to change without notice.</p>
  </footer>`;
}

/** Replica / Store bar — Cyber Monday promo with countdown + store utility links. */
export function ReplicaStoreBar({ hours = 18, minutes = 27, seconds = 2, live = true } = {}) {
  const pad = (n) => String(n).padStart(2, '0');
  return `<div class="hp-replica-store-bar">
    <div class="hp-replica-store-bar__promo">
      <b class="hp-replica-store-bar__title">Cyber Monday Deals</b>
      <p class="hp-replica-store-bar__text">Save up to 73% on select products, Holiday Price Match and FREE shipping Storewide. Pay with HP Financing, protect your new PC with up to 40% off select HP Care Packs.</p>
      <div class="hp-replica-store-bar__cta">
        <a class="hp-replica-store-bar__shop" href="#">SHOP</a>
        <div class="hp-replica-store-bar__cta" role="timer" aria-label="Time left"${live ? ` data-hp-countdown="${hours * 3600 + minutes * 60 + seconds}"` : ''}>
          <span class="hp-replica-store-bar__unit"><b data-unit="h">${pad(hours)}</b>HRS</span>
          <span class="hp-replica-store-bar__unit"><b data-unit="m">${pad(minutes)}</b>MIN</span>
          <span class="hp-replica-store-bar__unit"><b data-unit="s">${pad(seconds)}</b>SEC</span>
        </div>
      </div>
    </div>
    <nav class="hp-replica-store-bar__utility" aria-label="Store">
      <a href="#">SALES ADVISORS: 1-866-625-3906</a><a href="#">ORDER STATUS</a><a href="#">CUSTOMER SERVICE</a><a href="#">DISCOUNT PROGRAMS ▾</a><a href="#">HP FINANCING</a>
    </nav>
  </div>`;
}
