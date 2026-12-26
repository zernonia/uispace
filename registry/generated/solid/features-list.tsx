// Generated from registry/features-list/features-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading beside a numbered list of features; the row under the pointer or focus opens to its detail while the rest close.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFeaturesList, type ListFeature } from '@uispace/core/blocks/features-list'

export interface FeaturesListProps {
  heading: string
  subheading?: string
  eyebrow?: string
  items: ListFeature[]
  button?: string
  onAction?: (event: Record<string, never>) => void

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesList(props: FeaturesListProps) {
  const controller = createFeaturesList({
    heading: props.heading,
    subheading: props.subheading,
    eyebrow: props.eyebrow,
    items: props.items,
    button: props.button,
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.eyebrow, (value) => controller.setEyebrow(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.button, (value) => controller.setButton(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-list', controller: controller, agent: {'actions':{'open':'Open one feature’s detail: pass its id.','action':'Follow the section’s button.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-list" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="features-list-copy">
        <Show when={state().eyebrow}>
          <p data-slot="block-eyebrow">{state().eyebrow}</p>
        </Show>
        <h2>{state().heading}</h2>
        <p>{state().subheading}</p>
        <Show when={state().button}>
          <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.action()}>{state().button}</button>
        </Show>
      </div>
      <ul data-slot="features-list-items">
        <For each={state().items} keyed={(it: any) => it.id}>
          {(it$: () => any) => (
            <li data-slot="features-list-item" data-open={it$().on ? '' : undefined} onPointerEnter={() => controller.open(it$().id)} style={{ '--i': it$().i }}>
              <button type="button" aria-expanded={it$().on ? 'true' : 'false'} onFocus={() => controller.open(it$().id)} onClick={() => controller.open(it$().id)}>
                <span>{it$().n}</span>
                <b>{it$().title}</b>
                <Show when={it$().tag}>
                  <em>{it$().tag}</em>
                </Show>
              </button>
              <div data-slot="features-list-detail"><p>{it$().text}</p></div>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
