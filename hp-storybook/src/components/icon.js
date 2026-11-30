// Icon library (Figma page "Icons"): 24px, 1.5px-stroke placeholders for the hp.com icon set.
// Rendered as a CSS mask so the colour follows `currentColor` (mode/foreground/default by default).
const files = import.meta.glob('../assets/icons/*.svg', { eager: true, query: '?url', import: 'default' });

export const icons = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.svg', ''), url]),
);

export const iconNames = Object.keys(icons).sort();

export const esc = (v = '') =>
  String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * @param {string} name   icon name, e.g. "cart"
 * @param {object} [opts]
 * @param {number} [opts.size]   px; defaults to the size set by the parent component (24)
 * @param {string} [opts.label]  accessible name; omit for decorative icons
 * @param {string} [opts.className]
 */
export function Icon(name, { size, label, className = '' } = {}) {
  const url = icons[name];
  if (!url) return '';
  // Vite may inline small SVGs as data: URIs that contain quotes — encode them so url() stays valid.
  const safe = url.replace(/'/g, '%27').replace(/"/g, '%22');
  const style = `--icon:url('${safe}')${size ? `;--icon-size:${size}px` : ''}`;
  const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"';
  return `<span class="hp-icon hp-icon--${name} ${className}" style="${style}" ${a11y}></span>`;
}
