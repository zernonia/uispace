// Generated from registry/hero-centered/hero-centered.spec.mjs: edit the spec, then run `pnpm generate`.
// A centred hero: an announcement pill, a headline whose words rise in one after another, a line of copy and two buttons over a soft grid.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroCentered, type HeroAction } from '@uispace/core/blocks/hero-centered'

export interface HeroCenteredProps {
  badge?: string
  title: string
  subtitle?: string
  primary?: string
  secondary?: string
  onAction?: (event: HeroAction) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroCentered(props: HeroCenteredProps) {
  const controller = createHeroCentered({
    badge: props.badge,
    title: props.title,
    subtitle: props.subtitle,
    primary: props.primary,
    secondary: props.secondary,
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.badge, (value) => controller.setBadge(value))
  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-centered', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-centered" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-centered-inner">
        <Show when={state().badge}>
          <span data-slot="hero-centered-badge"><i>New</i>{state().badge}</span>
        </Show>
        <h1 data-slot="hero-centered-title" aria-label={state().title}>
          <For each={state().words} keyed={(w: any) => w.id}>
            {(w$: () => any) => (
              <span aria-hidden="true" style={{ '--i': w$().index }}>{w$().word}</span>
            )}
          </For>
        </h1>
        <Show when={state().subtitle}>
          <p data-slot="hero-centered-subtitle">{state().subtitle}</p>
        </Show>
        <div data-slot="hero-centered-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state().primary}</button>
          <Show when={state().secondary}>
            <button type="button" data-slot="button" data-variant="outline" data-size="lg" onClick={() => controller.act('secondary')}>{state().secondary}</button>
          </Show>
        </div>
      </div>
    </section>
  )
}
