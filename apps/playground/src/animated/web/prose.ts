// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProse, type ProseElement } from '@registry/web/prose'

export function mount(root: HTMLElement) {
  defineProse()

  const el = document.createElement('uv-prose') as ProseElement
  el.innerHTML = "<article><h3>Write once, ship six</h3><p>Every uiverse component is <strong>one spec</strong> and a core controller. The rest is <a href=\"https://uiverse.zernonia.workers.dev/registry/\">generated</a>.</p><ul><li>React, Vue, Svelte</li><li>Solid, Angular, Web</li></ul><blockquote>Motion is not decoration.</blockquote><p>Install with <code>pnpm add @uiverse/react</code>.</p></article>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}
