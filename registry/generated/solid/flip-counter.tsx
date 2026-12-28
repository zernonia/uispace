// Generated from registry/flip-counter/flip-counter.spec.mjs: edit the spec, then run `pnpm generate`.
// A number on split-flap cards. Change it and every digit falls through the ones in between, several cards in the air at once. Or give it a date, and it counts down the days.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFlipCounter, type FlipUnits } from '@uispace/core/flip-counter'

export interface FlipCounterProps {
  value?: number
  from?: number
  to?: number
  since?: number
  offset?: number
  digits?: number
  decimals?: number
  leading?: string
  trailing?: string
  separator?: string
  duration?: number
  units?: FlipUnits
  label?: string
  onDone?: (event: { value: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function FlipCounter(props: FlipCounterProps) {
  const controller = createFlipCounter({
    value: props.value,
    from: props.from,
    to: props.to,
    since: props.since,
    offset: props.offset,
    digits: props.digits,
    decimals: props.decimals,
    leading: props.leading,
    trailing: props.trailing,
    separator: props.separator,
    duration: props.duration,
    units: props.units,
    label: props.label,
    onDone: (event) => props.onDone?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.from, (value) => controller.setFrom(value))
  createEffect(() => props.to, (value) => controller.setTo(value))
  createEffect(() => props.since, (value) => controller.setSince(value))
  createEffect(() => props.offset, (value) => controller.setOffset(value))
  createEffect(() => props.digits, (value) => controller.setDigits(value))
  createEffect(() => props.decimals, (value) => controller.setDecimals(value))
  createEffect(() => props.leading, (value) => controller.setLeading(value))
  createEffect(() => props.trailing, (value) => controller.setTrailing(value))
  createEffect(() => props.separator, (value) => controller.setSeparator(value))
  createEffect(() => props.duration, (value) => controller.setDuration(value))
  createEffect(() => props.units, (value) => controller.setUnits(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flip-counter', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="flip-counter" data-us="" ref={root} role={state().timer ? 'timer' : undefined} data-timer={state().timer ? '' : undefined} class={props.class}>
      <span data-slot="sr-only">{state().said}</span>
      <Show when={state().leading}>
        <span data-slot="flip-counter-affix" aria-hidden="true">{state().leading}</span>
      </Show>
      <For each={state().groups} keyed={(g: any) => g.key}>
        {(g$: () => any) => (
          <span data-slot="flip-counter-group" aria-hidden="true">
            <span data-slot="flip-counter-cells">
              <For each={g$().cells} keyed={(c: any) => c.key}>
                {(c$: () => any) => (
                  <span data-slot="flip-counter-place" data-idle={c$().idle ? '' : undefined} data-digit={c$().digit ? '' : undefined}>
                    <Show when={c$().digit}>
                      <span data-slot="flip-counter-cell" data-cell={c$().id}>
                        <span data-slot="flip-counter-top" data-char={c$().first}></span>
                        <span data-slot="flip-counter-bottom" data-char={c$().first}></span>
                        <span data-slot="flip-counter-leaf">
                          <span data-slot="flip-counter-front"></span>
                          <span data-slot="flip-counter-back"></span>
                        </span>
                        <span data-slot="flip-counter-leaf">
                          <span data-slot="flip-counter-front"></span>
                          <span data-slot="flip-counter-back"></span>
                        </span>
                        <span data-slot="flip-counter-leaf">
                          <span data-slot="flip-counter-front"></span>
                          <span data-slot="flip-counter-back"></span>
                        </span>
                      </span>
                    </Show>
                    <Show when={!c$().digit}>
                      <span data-slot="flip-counter-sign">{c$().char}</span>
                    </Show>
                  </span>
                )}
              </For>
            </span>
            <Show when={g$().label}>
              <small data-slot="flip-counter-label">{g$().label}</small>
            </Show>
          </span>
        )}
      </For>
      <Show when={state().trailing}>
        <span data-slot="flip-counter-affix" aria-hidden="true">{state().trailing}</span>
      </Show>
    </div>
  )
}
