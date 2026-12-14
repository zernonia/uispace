// Generated from registry/spotlight/spotlight.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of cards a soft light follows across, lighting borders and surfaces as it passes.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSpotlight, type SpotlightItem } from '@uispace/core/spotlight'

export interface SpotlightProps {
  items: SpotlightItem[]
}

export function Spotlight(props: SpotlightProps) {
  const controller = createSpotlight({
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'spotlight', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="spotlight" ref={root}>
      <For each={state().items} keyed={(item: any) => item.id}>
        {(item$: () => any) => (
          <article data-slot="spotlight-card">
            <h3 data-slot="spotlight-title">{item$().title}</h3>
            <Show when={item$().body}>
              <p data-slot="spotlight-body">{item$().body}</p>
            </Show>
          </article>
        )}
      </For>
    </div>
  )
}
