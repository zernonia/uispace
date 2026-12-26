// Generated from registry/split-flap/split-flap.spec.mjs: edit the spec, then run `pnpm generate`.
// An old station departures board: every letter falls through the ones before it until it finds its own.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createSplitFlap } from '@uispace/core/split-flap'

export interface SplitFlapProps {
  lines: string[]
  columns?: number
  speed?: number
  label?: string
  onSettle?: (event: object) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SplitFlap(props: SplitFlapProps) {
  const controller = createSplitFlap({
    lines: props.lines,
    columns: props.columns,
    speed: props.speed,
    label: props.label,
    onSettle: (event) => props.onSettle?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.columns, (value) => controller.setColumns(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'split-flap', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="split-flap" role="group" data-us="" ref={root} aria-label={state().label} class={props.class} style={{ '--cols': state().columns }}>
      <p data-slot="sr-only" aria-live="polite">{state().text}</p>
      <For each={state().rows} keyed={(r: any) => r.id}>
        {(r$: () => any) => (
          <div data-slot="split-flap-row" aria-hidden="true">
            <For each={r$().cells} keyed={(c: any) => c.id}>
              {(c$: () => any) => (
                <span data-slot="split-flap-cell" data-cell={c$().id}>
                  <i data-half="top"></i>
                  <i data-half="bottom"></i>
                  <i data-half="top" data-leaf="fall"></i>
                  <i data-half="bottom" data-leaf="land"></i>
                </span>
              )}
            </For>
          </div>
        )}
      </For>
    </div>
  )
}
