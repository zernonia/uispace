// Generated from registry/hero-rotating/hero-rotating.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero whose headline ends in a word that keeps changing, each word rolling up and out as the next rolls in.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroRotating } from '@uispace/core/blocks/hero-rotating'

export interface HeroRotatingProps {
  title: string
  words: string[]
  subtitle?: string
  primary?: string
  secondary?: string
  interval?: number
  onAction?: (event: { action: 'primary' | 'secondary' }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroRotating(props: HeroRotatingProps) {
  const controller = createHeroRotating({
    title: props.title,
    words: props.words,
    subtitle: props.subtitle,
    primary: props.primary,
    secondary: props.secondary,
    interval: props.interval,
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.words, (value) => controller.setWords(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  createEffect(() => props.interval, (value) => controller.setInterval(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-rotating', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-rotating" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-rotating-layout">
        <h1>
          <span aria-hidden="true">
            {state().title}
            {' '}
            <span data-slot="hero-rotating-words">
              <For each={state().words} keyed={(w: any) => w.id}>
                {(w$: () => any) => (
                  <span data-slot="hero-rotating-word" data-active={w$().active ? '' : undefined} data-leaving={w$().leaving ? '' : undefined}>{w$().text}</span>
                )}
              </For>
            </span>
          </span>
          <span data-slot="sr-only">{state().title + ' ' + state().current}</span>
        </h1>
        <p>{state().subtitle}</p>
        <div data-slot="hero-rotating-actions">
          <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.act('primary')}>{state().primary}</button>
          <Show when={state().secondary}>
            <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.act('secondary')}>{state().secondary}</button>
          </Show>
        </div>
      </div>
    </section>
  )
}
