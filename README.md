# Strata Design System (free components)

React components and design tokens, documented in Storybook.

Status: first version with Button, Input and Badge. No licence has been granted yet, so all rights are reserved.

## Run the Storybook

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run storybook
```

It opens at http://localhost:6006.

## Use the components in an app

Build the package and pack it into one file:

```bash
npm install
npm run build
npm pack
```

Install that file in your app with `npm install ./strata-ui-0.1.0.tgz`, then:

```tsx
import { Button, Input, Badge } from 'strata-ui';
import 'strata-ui/styles.css';
import 'strata-ui/fonts.css'; // optional: loads Inter and Source Sans 3

<Button variant="secondary" size="md">Export</Button>
```

For dark mode, add `data-theme="dark"` to the `<html>` tag.

## Where things are

| To change | Open |
| --- | --- |
| Name, company, email, portfolio link | `src/docs/profile.ts` |
| Colours, spacing, type | `tokens/strata.tokens.json`, then run `npm run tokens` |
| Components | `src/components` |
| Introduction and other pages | `src/docs` |

## Publish on GitHub Pages

1. Make the repository public.
2. In Settings > Pages, set Source to "GitHub Actions".
3. In Actions > Storybook, choose "Run workflow".

After that, every push to `main` updates the site.

## Keep paid work out of this project

Everything published from here can be downloaded by visitors. Paid components live in a separate private repository. Only images of them belong here.
