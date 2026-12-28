// Generated from registry/falling-tags/falling-tags.spec.mjs: edit the spec, then run `pnpm generate`.
// Tags that drop in, knock about and settle in a heap. Pick one up and throw it, or press it to choose. For interests, skills and anything too dull as a list.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFallingTags, type FallingTag } from '@uispace/core/falling-tags'

export interface FallingTagsProps {
  items: FallingTag[]
  gravity?: number
  bounce?: number
  label?: string
  onSelect?: (event: { item: FallingTag }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function FallingTags(props: FallingTagsProps) {
  const controller = createFallingTags({
    items: props.items,
    gravity: props.gravity,
    bounce: props.bounce,
    label: props.label,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.gravity, (value) => controller.setGravity(value))
  createEffect(() => props.bounce, (value) => controller.setBounce(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'falling-tags', controller: controller, agent: {'actions':{'pick':'Choose a tag: pass its id.','shake':'Throw them all in the air.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="falling-tags" role="group" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <For each={state().items} keyed={(x: any) => x.id}>
        {(x$: () => any) => (
          <button type="button" data-slot="falling-tags-tag" data-id={x$().id} data-tinted={x$().color ? '' : undefined} onClick={() => controller.pick(x$().id)} style={{ '--tint': x$().color ?? '' }}>
            <Show when={x$().image}>
              <img alt="" draggable="false" decoding="async" src={x$().image ?? ''} />
            </Show>
            <Show when={x$().icon}>
              <i aria-hidden="true">{x$().icon ?? ''}</i>
            </Show>
            <span>{x$().label}</span>
          </button>
        )}
      </For>
    </div>
  )
}
