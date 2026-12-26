// Generated from registry/flip-clock/flip-clock.spec.mjs: edit the spec, then run `pnpm generate`.
// Split-flap digits for the time (or a countdown); each digit flips down when it changes.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createFlipClock } from '@uispace/core/flip-clock'

export interface FlipClockProps {
  to?: number

  /** Added to the root element's classes. */
  class?: string
}

export function FlipClock(props: FlipClockProps) {
  const controller = createFlipClock({
    to: props.to,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.to, (value) => controller.setTo(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flip-clock', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="flip-clock" role="timer" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <For each={state().groups} keyed={(group: any) => group.key}>
        {(group$: () => any) => (
          <span data-slot="flip-clock-group" aria-hidden="true">
            <For each={group$().digits} keyed={(d: any) => d.key}>
              {(d$: () => any) => (
                <span data-slot="flip-clock-digit">
                  <span data-slot="flip-clock-top">{d$().digit}</span>
                  <span data-slot="flip-clock-bottom">{d$().previous}</span>
                  <span data-slot="flip-clock-flap-top">{d$().previous}</span>
                  <span data-slot="flip-clock-flap-bottom">{d$().digit}</span>
                </span>
              )}
            </For>
          </span>
        )}
      </For>
    </div>
  )
}
