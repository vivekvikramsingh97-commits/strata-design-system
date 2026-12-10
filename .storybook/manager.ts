import { addons } from 'storybook/manager-api';
import '@fontsource-variable/inter/index.css';
import { light } from './theme';

addons.setConfig({ theme: light });
