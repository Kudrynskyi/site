# HP Design System — Storybook

Storybook for the Figma file **“HP Design System (reconstructed from hp.com)”**. Every foundation and component page in the file is implemented as plain HTML + CSS custom properties (no framework), with stories, controls and Light/Dark modes.

## Run

```bash
cd hp-storybook
npm install
npm run storybook        # dev server on http://localhost:6006
npm run build-storybook  # static build in storybook-static/
npm run build-pages      # rebuild the published copy in ../storybook/ (GitHub Pages)
```

The built Storybook is committed in `/storybook` at the repo root, so GitHub Pages serves it at https://kudrynskyi.github.io/site/storybook/. Run `npm run build-pages` and commit `/storybook` after changing components.

## What's inside

| Storybook section | Figma page(s) | Components |
| --- | --- | --- |
| Foundations | Colors, Typography, Spacing & Layout, Radius & Elevation, Icons | 4 primitive ramps + base, 32 Light/Dark semantic tokens, 12 text styles (Desktop/Tablet/Mobile), spacing scale, grid & breakpoints, radius, surfaces, focus ring, 25 icons |
| Components | Buttons, Links & Icon buttons, Navigation, Cards & Tiles, Hero & Banners, Footer | Button (Style × Color × Size × State + focus ring + icon), Link, Icon button, Logo slot, Nav item, Search field, Header desktop/mobile, Media placeholder, Category tile, Card Promo/Product/Story/News, Support tile, Promo bar, Hero banner Light/Dark + Hero/Mobile, Footer link/column/region selector, Footer desktop/mobile |
| Patterns | Patterns | Breadcrumb, Badge, Rating, Price block, Checkbox, Filter chip, Tab, Accordion item, Text field, Section header, Card/Product listing, Option selector, Quantity stepper, Plan card, Cart line item, Order summary, Steps, Choice tile, Store utility bar |
| Replica | Replica components | Header (desktop/tablet/mobile), dark Footer, Store bar with live countdown |
| Pages | Screens | Home, Category listing, Product detail, Cart, Drivers — assembled from the components |

## Structure

```
hp-storybook/
├── .storybook/            main.js, preview.js (Mode toolbar + viewports), preview-head.html (Inter font)
└── src/
    ├── assets/icons/      25 SVG icons exported from Figma
    ├── components/        one JS module per Figma page; each component is a function returning HTML
    ├── behaviors.js       delegated interactivity: accordion, tabs, chips, stepper, promo dismiss, countdown
    ├── styles/            tokens.css (all --hpi-* variables) + one CSS file per component group
    └── stories/           foundations/, components/, patterns/, replica/, pages/
```

Usage outside Storybook:

```js
import './src/styles/index.css';
import { installBehaviors } from './src/behaviors.js';
import { Button, Header, Hero } from './src/components/index.js';

installBehaviors();
document.body.innerHTML = Header() + Hero({ tone: 'dark' }) + Button({ label: 'Shop', style: 'secondary' });
```

- Token names match hp.com's CSS variables (`--hpi-mode-foreground-default`, `--hpi-theme-base-default`, …). Put `data-hpi-mode="dark"` on any element to switch that subtree to the Dark set.
- Breakpoints: Tablet `≤1279px`, Mobile `≤767px`. Type sizes and page margins step down automatically; headers, heroes and footers switch to their mobile layouts.

## Placeholders (same as the Figma file)

- **Inter** stands in for Forma DJR Micro. Install Forma DJR Micro and it is picked up first via `--font-family`.
- **Logo slot** stands in for the approved HP logo.
- Icons are generic 24 px placeholders for the hp.com icon set; prices and product names are sample content.
