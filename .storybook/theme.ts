import { create } from 'storybook/theming';

const font = "'Inter Variable', Inter, system-ui, sans-serif";
export const light = create({
  base: 'light', brandTitle: 'Strata Design System', brandTarget: '_self',
  fontBase: font, colorPrimary: '#635bff', colorSecondary: '#5148e5',
  appBg: '#fbfbfd', appContentBg: '#ffffff', appBorderColor: '#eaeaea', appBorderRadius: 8,
  textColor: '#0a0a0a', barTextColor: '#6b6b6b', barSelectedColor: '#5148e5',
});
export const dark = create({
  base: 'dark', brandTitle: 'Strata Design System', fontBase: font,
  colorPrimary: '#857dff', colorSecondary: '#857dff',
  appBg: '#0b0a10', appContentBg: '#171717', appPreviewBg: '#171717', appBorderColor: '#262626', appBorderRadius: 8,
  textColor: '#fafafa', barBg: '#171717',
});
