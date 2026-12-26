// Generated from registry/hover-preview/hover-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A list whose rows show a preview card that trails the pointer and leans with its speed.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHoverPreview, type PreviewItem } from '@uispace/core/hover-preview'

export interface HoverPreviewProps {
  items: PreviewItem[]

  /** Added to the root element's classes. */
  class?: string
}

export function HoverPreview(props: HoverPreviewProps) {
  const controller = createHoverPreview({
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hover-preview', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="hover-preview" data-us="" ref={root} class={props.class}>
      <ul data-slot="hover-preview-list">
        <For each={state().items} keyed={(item: any) => item.id}>
          {(item$: () => any) => (
            <li data-slot="hover-preview-item" data-id={item$().id} data-active={state().active?.id === item$().id ? '' : undefined}>
              <span data-slot="hover-preview-title">{item$().title}</span>
              <Show when={item$().meta}>
                <span data-slot="hover-preview-meta">{item$().meta}</span>
              </Show>
            </li>
          )}
        </For>
      </ul>
      <div data-slot="hover-preview-card" aria-hidden="true" data-open={state().open ? '' : undefined} style={{ '--preview-color': state().current.color }}>
        <Show when={state().current.image}>
          <img data-slot="hover-preview-image" alt="" draggable="false" decoding="async" src={state().current.image} />
        </Show>
        <span data-slot="hover-preview-label">{state().current.title}</span>
      </div>
    </div>
  )
}
