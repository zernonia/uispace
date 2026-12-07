# uiverse

Motion-first UI components for **React, Vue, Svelte, Solid, Angular and plain Web Components**.
Every behaviour is written once in a framework-free core; each framework gets a thin adapter.

```
components (copied into your app)
        ↓
adapters: @uiverse/react · vue · svelte · solid · angular · web   (mount, update, unmount)
        ↓
@uiverse/core   motion · layout group · physics · gestures        (all behaviour)
        ↓
UI SDK (reads gestures) · anime.js (runs motion)
```

## Packages

| Package | What it exports |
| --- | --- |
| `@uiverse/core` | `createMotion`, `createLayoutGroup`, `spring`, `bindSwipeDeck`, `bindSheet`, `bindDragDismiss` (subpaths: `/motion`, `/layout`, `/physics`, `/gestures`) |
| `@uiverse/react` | `Motion`, `Presence` |
| `@uiverse/vue` | `Motion`, `Presence` |
| `@uiverse/svelte` | `motion` attachment, `motionExit` transition |
| `@uiverse/solid` | `Motion`, `Presence`, `motion` (Solid 2) |
| `@uiverse/angular` | `MotionDirective` (`[uiMotion]`, exits via `animate.leave`) |
| `@uiverse/web` | `<ui-motion>` (`defineUiMotion()`) |
| `@uiverse/theme` | One stylesheet (soft & tactile, spring motion) that styles UI SDK's 55 components identically in all six frameworks: `import "@uiverse/theme"` |

## Develop

```sh
pnpm install
pnpm build              # all packages
pnpm typecheck
pnpm dev                # playground: motion (index.html), gestures (gestures.html), components (components.html?fw=react|vue|svelte|solid|angular|web)
pnpm examples           # refresh the 55 component examples × 6 frameworks from UI SDK's docs
pnpm test               # build + playground + real-mouse browser tests in all six frameworks
```

Browser tests use headless Chrome; set `CHROME_PATH` if it is not at `/usr/bin/google-chrome`.

## License

MIT for everything in this repository.

Component examples in `apps/playground/src/components` come from [UI SDK](https://github.com/vercel-labs/ui)'s docs (MIT).
