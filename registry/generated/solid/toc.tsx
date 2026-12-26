// Generated from registry/toc/toc.spec.mjs: edit the spec, then run `pnpm generate`.
// A table of contents that follows your scroll: the current section lights up and a pill slides behind it.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createToc, type TocEntry } from '@uispace/core/toc'

export interface TocProps {
  items: TocEntry[]
  onNavigate?: (event: { id: string }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Toc(props: TocProps) {
  const controller = createToc({
    items: props.items,
    onNavigate: (event) => props.onNavigate?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'toc', controller: controller, agent: {'actions':{'go':'Scroll to a section: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="toc" data-us="" ref={root} class={props.class}>
      <div data-slot="toc-content" tabindex="0">{props.children}</div>
      <nav aria-label="On this page" data-slot="toc-nav">
        <p data-slot="toc-heading">On this page</p>
        <div data-slot="toc-rail">
          <span data-slot="toc-marker" aria-hidden="true"></span>
          <For each={state().rows} keyed={(row: any) => row.id}>
            {(row$: () => any) => (
              <button type="button" data-slot="toc-link" data-id={row$().id} aria-current={row$().active ? 'location' : undefined} onClick={() => controller.go(row$().id)} style={{ '--depth': row$().depth }}>{row$().label}</button>
            )}
          </For>
        </div>
      </nav>
    </div>
  )
}
