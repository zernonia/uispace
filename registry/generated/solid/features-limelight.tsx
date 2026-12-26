// Generated from registry/features-limelight/features-limelight.spec.mjs: edit the spec, then run `pnpm generate`.
// Features under a limelight nav: pick one and its card swaps in, its line revealed word by word.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFeaturesLimelight, type LimelightFeature } from '@uispace/core/blocks/features-limelight'
import { LimelightNav } from './limelight-nav'
import { TextReveal } from './text-reveal'

export interface FeaturesLimelightProps {
  heading?: string
  subheading?: string
  features: LimelightFeature[]
  value?: string
  onChange?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesLimelight(props: FeaturesLimelightProps) {
  const controller = createFeaturesLimelight({
    heading: props.heading,
    subheading: props.subheading,
    features: props.features,
    value: props.value,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.features, (value) => controller.setFeatures(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-limelight', controller: controller, agent: {'actions':{'pick':'Show one feature: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-limelight" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <LimelightNav items={state().items} value={state().value} onValueChange={($event) => controller.pick($event.value)} />
      <article data-slot="features-limelight-card" aria-live="polite">
        <div>
          <h3>{state().title}</h3>
          <TextReveal by="word" text={state().text} />
          <ul>
            <For each={state().points} keyed={(x: any) => x.id}>
              {(x$: () => any) => (
                <li>{x$().t}</li>
              )}
            </For>
          </ul>
        </div>
        <Show when={state().image}>
          <img alt="" decoding="async" src={state().image} />
        </Show>
      </article>
    </section>
  )
}
