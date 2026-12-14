# Restyle a uispace component

Restyle with CSS. Never edit a component's behaviour or copy its logic into app code.

## Tokens

Colours, radius, spacing and motion are CSS variables. Set them on `:root`, or on any element
to restyle only what is inside it.

| Token | What it sets |
| --- | --- |
| `--ui-primary`, `--ui-primary-foreground` | The accent and the text on it |
| `--ui-background`, `--ui-foreground`, `--ui-border` | Surfaces, text, hairlines |
| `--ui-radius`, `--ui-spacing` | Corner radius; the spacing unit every size is a multiple of |
| `--ui-font-sans` | The type |
| `--us-spring-snappy`, `--us-spring-bouncy` (and their `-duration`) | Motion; zero under reduced motion |
| `--us-selected-bg` | The tinted fill of selected, pressed and current states |
| `--us-primary-ink`, `--us-ink-ok`, `--us-ink-warn`, `--us-ink-danger` | Coloured text that keeps 4.5:1 |

## Parts

Every part has a `data-slot`: `[data-slot="pricing-slider-thumb"]`. The component's page lists
them under Anatomy. State is on attributes: `[data-open]`, `[data-pending]`, `[data-disabled]`,
`[aria-pressed="true"]`, `[data-variant="…"]`, `[data-size="…"]`.

The theme sits in a cascade layer, so the project's own CSS wins without `!important`.

## Light and dark

The theme follows `color-scheme`. Force one on part of a page with `data-us-scheme="light"` or
`"dark"`.

## House style

- Selected, pressed and current states: a tinted fill (`var(--us-selected-bg)`), with no outline,
  coloured border or left bar.
- Flat colours, no gradients.
- Motion through the spring tokens.
- Text contrast 4.5:1 in both schemes: use the ink tokens for coloured text.
