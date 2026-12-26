// Generated from registry/hero-split/hero-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A split hero: copy, a checklist and a call to action on one side; a stack of interface cards on the other that leans toward the pointer.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroSplit } from '@uispace/core/blocks/hero-split'

export interface HeroSplitProps {
  title: string
  subtitle?: string
  points?: string[]
  cta?: string
  image?: string
  alt?: string
  onAction?: (event: { action: 'primary' }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroSplit(props: HeroSplitProps) {
  const controller = createHeroSplit({
    title: props.title,
    subtitle: props.subtitle,
    points: props.points,
    cta: props.cta,
    image: props.image,
    alt: props.alt,
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.points, (value) => controller.setPoints(value))
  createEffect(() => props.cta, (value) => controller.setCta(value))
  createEffect(() => props.image, (value) => controller.setImage(value))
  createEffect(() => props.alt, (value) => controller.setAlt(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-split', controller: controller, agent: {'actions':{'act':'Follow the call to action.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-split" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-split-layout">
        <div data-slot="hero-split-copy">
          <h1 data-slot="hero-split-title">{state().title}</h1>
          <p data-slot="hero-split-subtitle">{state().subtitle}</p>
          <ul data-slot="hero-split-points">
            <For each={state().points} keyed={(p: any) => p.id}>
              {(p$: () => any) => (
                <li style={{ '--i': p$().index }}>{p$().text}</li>
              )}
            </For>
          </ul>
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act()}>{state().cta}</button>
        </div>
        <Show when={state().image} fallback={<div data-slot="hero-split-art" aria-hidden="true">
          <div data-slot="hero-split-stack">
            <div data-slot="hero-split-card" data-layer="back"></div>
            <div data-slot="hero-split-card" data-layer="mid"><i></i><i></i><i></i></div>
            <div data-slot="hero-split-card" data-layer="front">
              <b>Revenue</b>
              <strong>$48,210</strong>
              <span data-slot="hero-split-spark"></span>
            </div>
          </div>
        </div>}>
          <img data-slot="hero-split-image" draggable="false" decoding="async" src={state().image} alt={state().alt} />
        </Show>
      </div>
    </section>
  )
}
