// Generated from registry/scroll-beam/scroll-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// A line of light that draws itself down the page as you read, lighting each stop as it passes.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createScrollBeam, type BeamStop } from '@uispace/core/scroll-beam'

export interface ScrollBeamProps {
  stops: BeamStop[]
  at?: number
  label?: string
  onReach?: (event: { id: string; index: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ScrollBeam(props: ScrollBeamProps) {
  const controller = createScrollBeam({
    stops: props.stops,
    at: props.at,
    label: props.label,
    onReach: (event) => props.onReach?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.stops, (value) => controller.setStops(value))
  createEffect(() => props.at, (value) => controller.setAt(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scroll-beam', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="scroll-beam" data-us="" ref={root} class={props.class}>
      <svg data-slot="scroll-beam-line" aria-hidden="true" width="40" height={state().height}>
        <path data-slot="scroll-beam-track" d={state().d}></path>
        <path data-slot="scroll-beam-light" d={state().d}></path>
        <g data-slot="scroll-beam-head"><circle r="9"></circle><circle r="4"></circle></g>
      </svg>
      <ol data-slot="scroll-beam-stops" aria-label={state().label}>
        <For each={state().stops} keyed={(x: any) => x.id}>
          {(x$: () => any) => (
            <li data-slot="scroll-beam-stop" data-on={x$().on ? '' : undefined}>
              <span data-slot="scroll-beam-dot" aria-hidden="true"></span>
              <div>
                <Show when={x$().label}>
                  <small>{x$().label}</small>
                </Show>
                <h3>{x$().title}</h3>
                <Show when={x$().text}>
                  <p>{x$().text}</p>
                </Show>
                <Show when={x$().image}>
                  <img alt="" decoding="async" src={x$().image} />
                </Show>
              </div>
            </li>
          )}
        </For>
      </ol>
    </div>
  )
}
