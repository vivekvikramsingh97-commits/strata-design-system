import type { Preview } from '@storybook/react-vite';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import type { DocsContainerProps } from '@storybook/addon-docs/blocks';
import { useEffect, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import '../src/tokens/fonts.css';
import '../src/tokens/tokens.css';
import './preview.css';
import { dark, light } from './theme';

const initial = new URLSearchParams(location.search).get('globals')?.includes('theme:dark') ? 'dark' : 'light';
const apply = (theme: string) => { document.documentElement.dataset.theme = theme; };
apply(initial);

// Keeps the documentation pages in step with the theme switch in the toolbar.
function ThemedDocs(props: PropsWithChildren<DocsContainerProps>) {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? initial);
  useEffect(() => {
    const channel = addons.getChannel();
    const update = ({ globals }: { globals: { theme?: string } }) => {
      const next = globals.theme ?? 'light';
      apply(next);
      setTheme(next);
    };
    channel.on(GLOBALS_UPDATED, update);
    return () => channel.off(GLOBALS_UPDATED, update);
  }, []);
  return <DocsContainer {...props} theme={theme === 'dark' ? dark : light} />;
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Light or dark',
      toolbar: { title: 'Theme', icon: 'mirror', items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals }) => {
      apply(globals.theme ?? 'light');
      return <Story />;
    },
  ],
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    controls: { expanded: true },
    docs: { container: ThemedDocs },
  },
};
export default preview;
