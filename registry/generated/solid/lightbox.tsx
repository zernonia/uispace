// Generated from registry/lightbox/lightbox.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of photos; one opens by growing out of its tile, and drags away to shrink back into it.
import { createEffect, createSignal, flush, For, onSettled, Show } from 'solid-js'
import { createLightbox, type LightboxItem } from '@uispace/core/lightbox'

export interface LightboxProps {
  items: LightboxItem[]
  onOpenChange?: (event: { item: LightboxItem; open: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Lightbox(props: LightboxProps) {
  const controller = createLightbox({
    items: props.items,
    onOpenChange: (event) => props.onOpenChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'lightbox', controller: controller, agent: {'actions':{'open':'Open one item large: pass its id.','close':'Close the lightbox.'}} })
    controller.mount(root, () => flush())
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="lightbox" data-us="" ref={root} class={props.class}>
      <div data-slot="lightbox-grid">
        <For each={state().items} keyed={(item: any) => item.id}>
          {(item$: () => any) => (
            <div data-slot="lightbox-cell" data-id={item$().id}>
              <Show when={!state().isOpen || state().current.id !== item$().id}>
                <button type="button" data-slot="lightbox-tile" aria-label={item$().title} onClick={() => controller.open(item$().id)} style={{ '--lightbox-color': item$().color }}>
                  <Show when={item$().src}>
                    <img alt="" draggable="false" src={item$().src} />
                  </Show>
                </button>
              </Show>
            </div>
          )}
        </For>
      </div>
      <Show when={state().isOpen}>
        <div data-slot="lightbox-overlay" role="dialog" aria-modal="true" aria-label={state().current.title}>
          <div data-slot="lightbox-backdrop" aria-hidden="true" onClick={() => controller.close()}></div>
          <figure data-slot="lightbox-photo" style={{ '--lightbox-color': state().current.color }}>
            <Show when={state().current.src}>
              <img draggable="false" src={state().current.src} alt={state().current.title} />
            </Show>
            <figcaption data-slot="lightbox-caption">{state().current.title}</figcaption>
          </figure>
          <button type="button" data-slot="lightbox-close" aria-label="Close" onClick={() => controller.close()}>×</button>
        </div>
      </Show>
    </div>
  )
}
