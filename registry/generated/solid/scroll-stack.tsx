// Generated from registry/scroll-stack/scroll-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that pin and pile up as you scroll, each sinking back as the next lands on it. For features, chapters or case studies.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createScrollStack, type ScrollStackItem } from '@uispace/core/scroll-stack'

export interface ScrollStackProps {
  items: ScrollStackItem[]
  depth?: number
  label?: string

  /** Added to the root element's classes. */
  class?: string
}

export function ScrollStack(props: ScrollStackProps) {
  const controller = createScrollStack({
    items: props.items,
    depth: props.depth,
    label: props.label,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.depth, (value) => controller.setDepth(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scroll-stack', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="scroll-stack" role="list" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <For each={state().items} keyed={(x: any) => x.id}>
        {(x$: () => any) => (
          <div data-slot="scroll-stack-item" role="listitem" style={{ '--i': x$().i }}>
            <article data-slot="scroll-stack-card" style={{ '--tint': x$().color }}>
              <div data-slot="scroll-stack-words">
                <Show when={x$().eyebrow}>
                  <small>{x$().eyebrow}</small>
                </Show>
                <h3>{x$().title}</h3>
                <Show when={x$().text}>
                  <p>{x$().text}</p>
                </Show>
              </div>
              <Show when={x$().image}>
                <img alt="" draggable="false" decoding="async" src={x$().image} />
              </Show>
            </article>
          </div>
        )}
      </For>
    </div>
  )
}
