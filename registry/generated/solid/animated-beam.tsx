// Generated from registry/animated-beam/animated-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// Sources, a hub and targets joined by curved paths that pulses of light run along, for “how it connects” diagrams.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createAnimatedBeam, type BeamNode } from '@uispace/core/animated-beam'

export interface AnimatedBeamProps {
  from: BeamNode[]
  to: BeamNode[]
  hub?: string

  /** Added to the root element's classes. */
  class?: string
}

export function AnimatedBeam(props: AnimatedBeamProps) {
  const controller = createAnimatedBeam({
    from: props.from,
    to: props.to,
    hub: props.hub,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.from, (value) => controller.setFrom(value))
  createEffect(() => props.to, (value) => controller.setTo(value))
  createEffect(() => props.hub, (value) => controller.setHub(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'animated-beam', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="animated-beam" data-us="" ref={root} class={props.class}>
      <svg data-slot="animated-beam-paths" aria-hidden="true" viewBox={'0 0 ' + state().width + ' ' + state().height}>
        <For each={state().paths} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <g>
              <path data-slot="animated-beam-path" d={p$().d}></path>
              <path data-slot="animated-beam-pulse" pathLength="100" d={p$().d} style={{ '--delay': p$().delay }}></path>
            </g>
          )}
        </For>
      </svg>
      <ul data-slot="animated-beam-column" data-side="from">
        <For each={state().from} keyed={(n: any) => n.id}>
          {(n$: () => any) => (
            <li data-slot="animated-beam-node" data-side="from" data-id={n$().id}>
              <span data-slot="animated-beam-icon" aria-hidden="true">{n$().icon ?? n$().label[0]}</span>
              <span>{n$().label}</span>
            </li>
          )}
        </For>
      </ul>
      <div data-slot="animated-beam-hub">{state().hub}</div>
      <ul data-slot="animated-beam-column" data-side="to">
        <For each={state().to} keyed={(n: any) => n.id}>
          {(n$: () => any) => (
            <li data-slot="animated-beam-node" data-side="to" data-id={n$().id}>
              <span data-slot="animated-beam-icon" aria-hidden="true">{n$().icon ?? n$().label[0]}</span>
              <span>{n$().label}</span>
            </li>
          )}
        </For>
      </ul>
    </div>
  )
}
