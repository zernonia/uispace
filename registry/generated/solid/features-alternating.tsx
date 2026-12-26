// Generated from registry/features-alternating/features-alternating.spec.mjs: edit the spec, then run `pnpm generate`.
// Features in rows that swap sides, words on one side and a picture or a chart on the other, each row sliding in from its own side.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFeaturesAlternating, type FeatureRow } from '@uispace/core/blocks/features-alternating'

export interface FeaturesAlternatingProps {
  heading?: string
  items: FeatureRow[]

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesAlternating(props: FeaturesAlternatingProps) {
  const controller = createFeaturesAlternating({
    heading: props.heading,
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-alternating', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-alternating" data-block="" data-us="" ref={root} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2></header>
      </Show>
      <div data-slot="features-alternating-list">
        <For each={state().rows} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <article data-slot="features-alternating-row" data-id={r$().id} data-flip={r$().flip ? '' : undefined} data-visible={r$().visible ? '' : undefined}>
              <div data-slot="features-alternating-copy">
                <Show when={r$().eyebrow}>
                  <p data-slot="features-alternating-eyebrow">{r$().eyebrow}</p>
                </Show>
                <h3>{r$().title}</h3>
                <p>{r$().text}</p>
                <ul>
                  <For each={r$().points} keyed={(p: any) => p.id}>
                    {(p$: () => any) => (
                      <li>{p$().text}</li>
                    )}
                  </For>
                </ul>
              </div>
              <Show when={r$().image} fallback={<div data-slot="features-alternating-art" aria-hidden="true">
                <div data-slot="features-alternating-bars">
                  <For each={r$().bars} keyed={(b: any) => b.id}>
                    {(b$: () => any) => (
                      <span style={{ '--h': b$().h, '--i': b$().i }}></span>
                    )}
                  </For>
                </div>
              </div>}>
                <img data-slot="features-alternating-image" draggable="false" decoding="async" src={r$().image} alt={r$().alt} />
              </Show>
            </article>
          )}
        </For>
      </div>
    </section>
  )
}
