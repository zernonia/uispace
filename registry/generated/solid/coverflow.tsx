// Generated from registry/coverflow/coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// Covers in 3D: drag or flick to browse and it lands on the cover the throw carries it to; click one or use the arrow keys.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCoverflow, type CoverflowItem } from '@uispace/core/coverflow'

export interface CoverflowProps {
  items: CoverflowItem[]
  onChange?: (event: { item: CoverflowItem; index: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Coverflow(props: CoverflowProps) {
  const controller = createCoverflow({
    items: props.items,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'coverflow', controller: controller, agent: {'actions':{'go':'Bring a cover to the front by its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="coverflow" tabindex="0" role="group" aria-roledescription="carousel" data-us="" ref={root} class={props.class}>
      <div data-slot="coverflow-stage">
        <For each={state().items} keyed={(item: any) => item.id}>
          {(item$: () => any) => (
            <div data-slot="coverflow-item" role="group" aria-roledescription="slide" data-id={item$().id} aria-label={item$().title} style={{ '--coverflow-color': item$().color }}>
              <Show when={item$().image}>
                <img data-slot="coverflow-image" alt="" draggable="false" decoding="async" src={item$().image} />
              </Show>
              <span data-slot="coverflow-title">{item$().title}</span>
            </div>
          )}
        </For>
      </div>
      <p data-slot="coverflow-caption" aria-live="polite">{state().current.title}</p>
    </div>
  )
}
