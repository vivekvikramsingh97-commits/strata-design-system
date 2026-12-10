import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  storySorts: [
    {
      order: [
        'Introduction',
        'Foundations', ['Colour', 'Typography', 'Spacing and radius', 'Elevation'],
        'Components', ['Button', 'Input', 'Badge'],
        'Full library',
      ],
    },
  ],
  core: { disableTelemetry: true },
  // The library build settings in vite.config.ts do not apply to the Storybook site.
  viteFinal: (config) => {
    delete config.build?.lib;
    delete config.build?.rollupOptions?.external;
    return config;
  },
};
export default config;
