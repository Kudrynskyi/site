import { Icon, esc } from './icon.js';

/**
 * Button (.c-hp-button). Figma: Style × Color × Size × State (+ Focus ring, Show icon).
 * Renders an <a> when `href` is given, otherwise a <button>.
 */
export function Button({
  label = 'Shop',
  style = 'primary',      // primary | secondary
  color = 'brand',        // brand | neutral
  size = 'small',         // small | large
  state = 'default',      // default | hover | disabled (hover/focus are for documentation; real CSS states also apply)
  focusRing = false,
  icon = '',              // icon name; '' = no icon
  block = false,
  href = '',
  type = 'button',
  attrs = '',
} = {}) {
  const cls = [
    'hp-btn', `hp-btn--${style}`, `hp-btn--${color}`, `hp-btn--${size}`,
    state === 'hover' && 'is-hover', focusRing && 'is-focus', block && 'hp-btn--block',
  ].filter(Boolean).join(' ');
  const inner = `<span>${esc(label)}</span>${icon ? Icon(icon) : ''}`;
  const disabled = state === 'disabled';
  if (href) {
    return `<a class="${cls}${disabled ? ' is-disabled' : ''}" href="${esc(href)}"${disabled ? ' aria-disabled="true" tabindex="-1"' : ''} ${attrs}>${inner}</a>`;
  }
  return `<button class="${cls}" type="${type}"${disabled ? ' disabled' : ''} ${attrs}>${inner}</button>`;
}

/** Link — inline/stand-alone text link with optional chevron. */
export function Link({ label = 'See all', size = 'default', state = 'default', showArrow = true, href = '#', attrs = '' } = {}) {
  const cls = ['hp-link', size === 'small' && 'hp-link--small', state === 'hover' && 'is-hover'].filter(Boolean).join(' ');
  return `<a class="${cls}" href="${esc(href)}" ${attrs}><span class="hp-link__label">${esc(label)}</span>${showArrow ? Icon('chevron-right') : ''}</a>`;
}

/** Icon button — circular, icon-only. Always pass an accessible `label`. */
export function IconButton({ icon = 'search', label = 'Search', style = 'outline', size = 'small', state = 'default', attrs = '' } = {}) {
  const cls = ['hp-icon-btn', `hp-icon-btn--${style}`, `hp-icon-btn--${size}`, state === 'hover' && 'is-hover'].filter(Boolean).join(' ');
  return `<button class="${cls}" type="button" aria-label="${esc(label)}" ${attrs}>${Icon(icon)}</button>`;
}
