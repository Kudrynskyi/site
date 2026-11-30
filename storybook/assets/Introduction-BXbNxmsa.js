import{j as e,M as r}from"./index-D52TsYuM.js";import{useMDXComponents as s}from"./react-CV99bmRU.js";import"./iframe-BwiHKgMZ.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-C__6K5js.js";import"./index-Bhqu_tAV.js";function o(t){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Introduction"}),`
`,e.jsx(n.h1,{id:"hp-design-system--storybook",children:"HP Design System — Storybook"}),`
`,e.jsxs(n.p,{children:["Code implementation of the Figma file ",e.jsx(n.strong,{children:"“HP Design System (reconstructed from hp.com)”"}),". Every component page in the file has a matching section here, built with plain HTML + CSS custom properties so it drops into any stack."]}),`
`,e.jsxs(n.p,{children:[`| Section | What's inside |
| --- | --- |
| `,e.jsx(n.strong,{children:"Foundations"}),` | Colour ramps and Light/Dark semantic tokens, type scale (Desktop / Tablet / Mobile), spacing & grid, radius, elevation, focus, icons |
| `,e.jsx(n.strong,{children:"Components"}),` | Button, Link, Icon button, Navigation (Logo slot, Nav item, Search field, Header desktop/mobile), Cards & Tiles, Hero & Banners, Footer |
| `,e.jsx(n.strong,{children:"Patterns"}),` | Breadcrumb, Badge, Rating, Price block, Checkbox, Filter chip, Tab, Accordion, Text field, Section header, Product listing card, Option selector, Quantity stepper, Plan card, Cart line item, Order summary, Steps, Choice tile, Store utility bar |
| `,e.jsx(n.strong,{children:"Replica"}),` | Header, Footer and Store bar as hp.com looked on 30 Nov 2026 |
| `,e.jsx(n.strong,{children:"Pages"})," | Home, Category listing, Product detail, Cart and Drivers assembled from the components |"]}),`
`,e.jsx(n.h2,{id:"using-it",children:"Using it"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Mode"})," toolbar control switches every story between the Light and Dark semantic token sets (",e.jsx(n.code,{children:'[data-hpi-mode="dark"]'})," on any element does the same in your own markup)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Viewport"})," toolbar has the three design breakpoints: Desktop 1440, Tablet 1024, Mobile 375. Type and margins step down automatically."]}),`
`,e.jsxs(n.li,{children:["Components are functions that return HTML strings, e.g. ",e.jsx(n.code,{children:"Button({ label: 'Shop', style: 'secondary' })"}),", exported from ",e.jsx(n.code,{children:"src/components/index.js"}),". Styles live in ",e.jsx(n.code,{children:"src/styles/"})," and token names match hp.com's CSS variables (",e.jsx(n.code,{children:"--hpi-mode-foreground-default"}),", ",e.jsx(n.code,{children:"--hpi-theme-base-default"}),", …)."]}),`
`]}),`
`,e.jsx(n.h2,{id:"placeholders",children:"Placeholders"}),`
`,e.jsxs(n.p,{children:["As in the Figma file: ",e.jsx(n.strong,{children:"Inter"})," stands in for Forma DJR Micro, the ",e.jsx(n.strong,{children:"Logo slot"})," stands in for the approved HP logo, icons are generic 24 px placeholders for the hp.com icon set, and prices are sample content."]})]})}function m(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(o,{...t})}):o(t)}export{m as default};
