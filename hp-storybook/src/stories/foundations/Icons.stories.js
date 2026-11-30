import { Icon, iconNames } from '../../components/index.js';

export default {
  title: 'Foundations/Icons',
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Generic 24 px, 1.5 px-stroke placeholders for the hp.com icon set. Colour follows `currentColor` (mode/foreground/default by default); buttons, tiles and headers swap them by name.' } },
  },
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: { type: 'range', min: 12, max: 64, step: 2 } },
    color: { control: 'color' },
  },
};

export const Library = {
  render: () => `<div class="doc">
    <div><h2>Icon library</h2><p class="lead">${iconNames.length} icons. Usage: <code>Icon('cart', { size: 20, label: 'Cart' })</code></p></div>
    <div class="doc-icons">${iconNames.map((n) => `<div class="doc-icon">${Icon(n)}<span>${n}</span></div>`).join('')}</div>
  </div>`,
};

export const Playground = {
  args: { name: 'cart', size: 24, color: '' },
  render: ({ name, size, color }) => `<span style="${color ? `color:${color}` : ''}">${Icon(name, { size, label: name })}</span>`,
};
