// Generated from registry/cta-countdown/cta-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown whose digits roll as they change, with a button; when the time comes it turns into a "we’re live" line.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCtaCountdown } from '@uispace/core/blocks/cta-countdown'

export interface CtaCountdownProps {
  title: string
  subtitle?: string
  until: number | string
  button?: string
  live?: string
  onAction?: (event: { live: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CtaCountdown(props: CtaCountdownProps) {
  const controller = createCtaCountdown({
    title: props.title,
    subtitle: props.subtitle,
    until: props.until,
    button: props.button,
    live: props.live,
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.until, (value) => controller.setUntil(value))
  createEffect(() => props.button, (value) => controller.setButton(value))
  createEffect(() => props.live, (value) => controller.setLive(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-countdown', controller: controller, agent: {'actions':{'act':'Follow the button.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="cta-countdown" data-block="" data-us="" ref={root} data-done={state().done ? '' : undefined} class={props.class}>
      <div data-slot="cta-countdown-panel">
        <h2>{state().title}</h2>
        <p>{state().subtitle}</p>
        <Show when={!state().done} fallback={<p data-slot="cta-countdown-live" role="status">{state().live}</p>}>
          <div data-slot="cta-countdown-clock">
            <p data-slot="sr-only">{'Starts in ' + state().spoken}</p>
            <For each={state().units} keyed={(u: any) => u.id}>
              {(u$: () => any) => (
                <div data-slot="cta-countdown-unit" aria-hidden="true">
                  <span data-slot="cta-countdown-digits">
                    <For each={u$().digits} keyed={(d: any) => d.id}>
                      {(d$: () => any) => (
                        <span data-slot="cta-countdown-digit">{d$().d}</span>
                      )}
                    </For>
                  </span>
                  <span data-slot="cta-countdown-label">{u$().label}</span>
                </div>
              )}
            </For>
          </div>
        </Show>
        <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.act()}>{state().button}</button>
      </div>
    </section>
  )
}
