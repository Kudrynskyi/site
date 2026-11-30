/** @type { import('@storybook/html-vite').StorybookConfig } */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.js'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  framework: { name: '@storybook/html-vite', options: {} },
  docs: { autodocs: 'tag' },
  core: { disableTelemetry: true },
  // Relative base so the static build works from any sub-path (e.g. GitHub Pages).
  viteFinal: async (cfg) => ({ ...cfg, base: './' }),
};
export default config;
