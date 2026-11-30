import { Icon, esc } from './icon.js';
import { Button } from './actions.js';
import { Media } from './cards.js';

/** Banner / Promo bar — one message, one link, dismissible. */
export function PromoBar({ message = 'Cyber Monday: save up to 73% on select Doorbusters', link = 'Shop deals', dismissible = true } = {}) {
  return `<div class="hp-promo-bar" role="region" aria-label="Promotion" data-hp-promo>
    <span>${esc(message)}</span>
    <a class="hp-promo-bar__link" href="#">${esc(link)}</a>
    ${dismissible ? `<button class="hp-promo-bar__close" type="button" aria-label="Dismiss promotion" data-hp-dismiss>${Icon('close')}</button>` : ''}
  </div>`;
}

/**
 * Hero banner — single static hero. Tone=Dark switches the colour collection to Dark
 * (hp.com black banners). Layout=Mobile renders the stacked Hero/Mobile variant.
 */
export function Hero({
  eyebrow = "Built for what's next",
  showEyebrow = true,
  title = 'HP OmniBook 5 14"',
  subtitle = 'Keep up with everything life throws at you, with all-day battery and Intel Core 5 performance.',
  primary = 'Compare models',
  secondary = 'Shop OmniBook',
  tone = 'light',
  layout = 'desktop',
  headingLevel = 1,
} = {}) {
  const h = `h${headingLevel}`;
  return `<section class="hp-hero${layout === 'mobile' ? ' hp-hero--mobile' : ''}" data-hpi-mode="${tone}" aria-label="${esc(title)}">
    <div class="hp-hero__content">
      ${showEyebrow ? `<p class="t-eyebrow">${esc(eyebrow)}</p>` : ''}
      <${h} class="t-heading-hero">${esc(title)}</${h}>
      <p class="t-heading-card">${esc(subtitle)}</p>
      <div class="hp-hero__actions">
        ${Button({ label: primary, style: 'primary', color: 'neutral', size: 'large', href: '#' })}
        ${Button({ label: secondary, style: 'secondary', color: 'neutral', size: 'large', href: '#' })}
      </div>
    </div>
    <div class="hp-hero__media">${Media()}</div>
  </section>`;
}
