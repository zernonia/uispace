// Generated from registry/features-bento/features-bento.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento grid of feature tiles in different sizes that rise in one after another as the section comes into view.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFeaturesBento, type BentoTile } from '@uispace/core/blocks/features-bento'

export interface FeaturesBentoProps {
  title: string
  subtitle?: string
  items: BentoTile[]

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesBento(props: FeaturesBentoProps) {
  const controller = createFeaturesBento({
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-bento', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-bento" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <div data-slot="features-bento-grid">
        <For each={state().items} keyed={(t: any) => t.id}>
          {(t$: () => any) => (
            <article data-slot="features-bento-tile" data-size={t$().size} style={{ '--i': t$().index }}>
              <Show when={t$().stat}>
                <strong data-slot="features-bento-stat">{t$().stat}</strong>
              </Show>
              <h3>{t$().title}</h3>
              <p>{t$().text}</p>
            </article>
          )}
        </For>
      </div>
    </section>
  )
}
