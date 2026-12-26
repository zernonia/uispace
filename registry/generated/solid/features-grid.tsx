// Generated from registry/features-grid/features-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of feature cards with icons; a soft light follows the pointer across them, lighting each border as it passes.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createFeaturesGrid, type Feature } from '@uispace/core/blocks/features-grid'

export interface FeaturesGridProps {
  title: string
  subtitle?: string
  items: Feature[]

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesGrid(props: FeaturesGridProps) {
  const controller = createFeaturesGrid({
    title: props.title,
    subtitle: props.subtitle,
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-grid', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-grid" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <ul data-slot="features-grid-list">
        <For each={state().items} keyed={(f: any) => f.id}>
          {(f$: () => any) => (
            <li data-slot="features-grid-card" style={{ '--i': f$().index }}>
              <span data-slot="features-grid-icon" aria-hidden="true">{f$().icon}</span>
              <h3>{f$().title}</h3>
              <p>{f$().text}</p>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
