// Generated from registry/features-steps/features-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// How it works, in numbered steps joined by a line that draws from one to the next as the section comes into view.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createFeaturesSteps, type Step } from '@uispace/core/blocks/features-steps'

export interface FeaturesStepsProps {
  title: string
  subtitle?: string
  items: Step[]

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesSteps(props: FeaturesStepsProps) {
  const controller = createFeaturesSteps({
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-steps', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-steps" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class} style={{ '--count': state().count }}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <ol data-slot="features-steps-list">
        <For each={state().items} keyed={(s: any) => s.id}>
          {(s$: () => any) => (
            <li data-slot="features-steps-item" style={{ '--i': s$().index }}>
              <span data-slot="features-steps-number" aria-hidden="true">{s$().number}</span>
              <h3>{s$().title}</h3>
              <p>{s$().text}</p>
            </li>
          )}
        </For>
      </ol>
    </section>
  )
}
