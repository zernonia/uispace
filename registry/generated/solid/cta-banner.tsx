// Generated from registry/cta-banner/cta-banner.spec.mjs: edit the spec, then run `pnpm generate`.
// A bold call-to-action panel with a glow that follows the pointer, a line of copy and two buttons.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createCtaBanner } from '@uispace/core/blocks/cta-banner'

export interface CtaBannerProps {
  title: string
  subtitle?: string
  primary?: string
  secondary?: string
  onAction?: (event: { action: 'primary' | 'secondary' }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CtaBanner(props: CtaBannerProps) {
  const controller = createCtaBanner({
    title: props.title,
    subtitle: props.subtitle,
    primary: props.primary,
    secondary: props.secondary,
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-banner', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="cta-banner" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="cta-banner-panel">
        <h2>{state().title}</h2>
        <p>{state().subtitle}</p>
        <div data-slot="cta-banner-actions">
          <button type="button" data-slot="cta-banner-primary" onClick={() => controller.act('primary')}>{state().primary}</button>
          <Show when={state().secondary}>
            <button type="button" data-slot="cta-banner-secondary" onClick={() => controller.act('secondary')}>{state().secondary}</button>
          </Show>
        </div>
      </div>
    </section>
  )
}
