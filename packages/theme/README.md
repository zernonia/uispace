# @uispace/theme

uispace's soft, tactile theme for UI SDK and uispace components, with spring motion built in. Plain CSS in cascade layers, so your own styles win.

Part of [uispace](https://uispace.dev): every component, every framework.

## Install

```bash
pnpm add @uispace/theme @ui-sdk/core
```

Import it once, in your app's entry file or global stylesheet:

```css
@import "@uispace/theme";
```

## Beside another component library

shadcn/ui, Nuxt UI and others name their parts with `data-slot` too, and Nuxt UI shares some `--ui-*` variables. In a project that has one of them, import the scoped theme instead. It styles only uispace components (every one has `data-us` on its root) and leaves the rest of the page alone:

```css
@import "@uispace/theme/scoped";

/* Its variables live on [data-us], not :root. Here uispace takes the app's own accent: */
[data-us] { --ui-primary: var(--primary); }
```

The shadcn registry item `theme` adds the scoped import for you. Bare UI SDK parts are styled inside any element with `data-us`; for a popup, put it on the popup itself.

## Docs

Components, live previews and code for React, Vue, Svelte, Solid, Angular and Web Components: https://uispace.dev

## Licence

MIT
