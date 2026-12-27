# Restyle a uispace component

Restyle with CSS. Never edit a component's behaviour or copy its logic into app code.

## Tokens

Colours, radius, spacing and motion are CSS variables. Set them on `[data-us]`, the mark on
every uispace component, or on an element with `data-us` to restyle only what is inside it.

| Token | What it sets |
| --- | --- |
| `--ui-primary`, `--ui-primary-foreground` | The accent and the text on it |
| `--ui-background`, `--ui-foreground`, `--ui-border` | Surfaces, text, hairlines |
| `--ui-radius`, `--ui-spacing` | Corner radius; the spacing unit every size is a multiple of |
| `--ui-font-sans` | The type |
| `--us-spring-snappy`, `--us-spring-bouncy`, `--us-spring-gentle` (and their `-duration`) | Motion; zero under reduced motion |
| `--us-motion-scale`, `--us-motion-bounce` | The speed of all motion; the overshoot of the JavaScript springs |
| `--us-selected-bg` | The tinted fill of selected, pressed and current states |
| `--us-primary-ink`, `--us-ink-ok`, `--us-ink-warn`, `--us-ink-danger` | Coloured text that keeps 4.5:1 |

## A class on the component

Every component takes `className` (React) or `class` (Vue, Svelte, Solid, Angular, Web
Components) and puts it on its root element. Its look is in the theme's layers, not in class
strings, so there is nothing to merge: no `cn()`, no `tailwind-merge`. With Tailwind v4, declare
`@layer theme, base, uispace-helpers, ui-sdk, uispace, components, utilities;` before the imports
so utilities win.

## With a CSS framework

Name the framework's reset layers, then uispace's, then its utility layers, once, before any import
(https://uispace.dev/css-frameworks/):

- Tailwind CSS v4: `@layer theme, base, uispace-helpers, ui-sdk, uispace, components, utilities;`
- UnoCSS: nothing. With `outputToCssLayers: true`: `@layer properties, theme, base, uispace-helpers, ui-sdk, uispace, shortcuts, default;`
- Panda CSS: `@layer reset, base, uispace-helpers, ui-sdk, uispace, tokens, recipes, utilities;`
- StyleX, vanilla-extract, CSS Modules, Sass, plain CSS: nothing (unlayered CSS beats layers).
- Bootstrap, or any CSS with a page-wide reset: nothing. The theme puts itself back over it.
- Another component library (MUI, Ant Design, Mantine, Chakra UI, HeroUI, Vuetify, PrimeVue, Quasar,
  Angular Material…): nothing. Give uispace its colour with `[data-us] { --ui-primary: … }`:
  https://uispace.dev/css-frameworks/#libraries

## Parts

Every part has a `data-slot`: `[data-slot="pricing-slider-thumb"]`. A part that is a UI SDK
primitive (a popover, radio group, tab list, tree or navigation menu inside a component) is named
by `data-part` instead, since UI SDK owns `data-slot` there. The component's page lists them under
Anatomy. State is on attributes: `[data-open]`, `[data-pending]`, `[data-disabled]`,
`[aria-pressed="true"]`, `[data-variant="…"]`, `[data-size="…"]`.

The theme sits in a cascade layer, so the project's own CSS wins without `!important`.

## Motion

Which spring when:

| Spring | For | Example |
| --- | --- | --- |
| Snappy | Answering a press, and anything used many times a day | a menu opening, a tab pill, a row reordering |
| Bouncy | Small things that should feel alive | a badge popping in, a like, a tick |
| Gentle | Large things that travel | a panel or a hero's picture arriving |

Then tune by eye, on `:root` or on one component:

```css
:root { --us-motion-scale: 0.8; }                 /* everything a fifth quicker */
[data-slot="sheet"] { --us-motion-bounce: 0; }    /* this one never overshoots */
```

- Feels slow: lower the scale to 0.8 before changing anything else.
- Feels loose or toy-like: bounce 0 to 0.15. Playful: 0.3 to 0.5.
- The bigger the thing, the less it should bounce.
- `--us-motion-bounce` works on the springs in `@uispace/core` (drags, throws, sliding pills,
  reordering). CSS transitions follow the scale only; give them another spring token instead.
- Leave reduced motion alone: it already takes everything to 0.

Transitions and entry animations are theme CSS. Retune every component with the spring tokens on
`:root` (inside `@media (prefers-reduced-motion: no-preference)`, so reduced motion still takes
them to 0), or set `transition` / `animation` on one part (`animation: none` turns an entry off).
A gesture spring keeps the speed the hand gave it.

## Light and dark

The theme follows `color-scheme`. Force one on part of a page with `data-us-scheme="light"` or
`"dark"`.

## House style

- Selected, pressed and current states: a tinted fill (`var(--us-selected-bg)`), with no outline,
  coloured border or left bar.
- Flat colours, no gradients.
- Motion through the spring tokens.
- Text contrast 4.5:1 in both schemes: use the ink tokens for coloured text.
