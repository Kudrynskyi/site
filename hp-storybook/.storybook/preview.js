import '../src/styles/index.css';
import { installBehaviors } from '../src/behaviors.js';

installBehaviors();

/** Wraps every story in a mode scope so the semantic tokens switch Light ↔ Dark. */
const withMode = (storyFn, context) => {
  const mode = context.globals.mode || 'light';
  const story = storyFn();
  const wrap = document.createElement('div');
  wrap.className = 'sb-mode-scope';
  wrap.dataset.hpiMode = mode;
  if (typeof story === 'string') wrap.innerHTML = story;
  else wrap.append(story);
  document.body.dataset.hpiMode = mode;
  return wrap;
};

/** @type { import('@storybook/html').Preview } */
const preview = {
  decorators: [withMode],
  globalTypes: {
    mode: {
      description: 'Colour mode (semantic token set)',
      toolbar: {
        title: 'Mode',
        icon: 'contrast',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { mode: 'light' },
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    viewport: {
      viewports: {
        desktop: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
        tablet: { name: 'Tablet 1024', styles: { width: '1024px', height: '768px' }, type: 'tablet' },
        mobile: { name: 'Mobile 375', styles: { width: '375px', height: '812px' }, type: 'mobile' },
      },
    },
    options: {
      storySort: {
        order: ['Introduction', 'Foundations', 'Components', 'Patterns', 'Replica (hp.com today)', 'Pages'],
      },
    },
  },
};

export default preview;
