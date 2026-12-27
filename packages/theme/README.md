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

It styles uispace components and nothing else (every one has `data-us` on its root), so it is safe beside shadcn/ui, Nuxt UI, MUI, Vuetify and others. To dress the whole page, UI SDK primitives written by hand included, put `data-us` on `<html>`:

```html
<html lang="en" data-us>
```

Its variables live on `[data-us]`:

```css
[data-us] { --ui-primary: var(--primary); }
```

## Docs

Components, live previews and code for React, Vue, Svelte, Solid, Angular and Web Components: https://uispace.dev

## Licence

MIT
