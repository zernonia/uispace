// Generated from registry/spotlight/spotlight.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of cards a soft light follows across, lighting borders and surfaces as it passes.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSpotlight, type SpotlightItem } from '@uispace/core/spotlight'

export interface SpotlightProps {
  items: SpotlightItem[]

  /** Added to the root element's classes. */
  class?: string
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
    <div data-slot="spotlight" data-us="" ref={root} class={props.class}>
      <For each={state().items} keyed={(item: any) => item.id}>
        {(item$: () => any) => (
          <article data-slot="spotlight-card">
            <Show when={item$().icon}>
              <span data-slot="spotlight-icon" aria-hidden="true" data-hue={item$().hue === undefined ? undefined : ''} style={{ '--hue': item$().hue ?? 0 }}>{item$().icon ?? ''}</span>
            </Show>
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
