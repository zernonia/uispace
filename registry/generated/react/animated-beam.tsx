'use client'
// Generated from registry/animated-beam/animated-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// Sources, a hub and targets joined by curved paths that pulses of light run along, for “how it connects” diagrams.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAnimatedBeam, type BeamNode } from '@uispace/core/animated-beam'

export interface AnimatedBeamProps {
  from: BeamNode[]
  to: BeamNode[]
  hub?: string

  /** Added to the root element's classes. */
  className?: string
}

export function AnimatedBeam(props: AnimatedBeamProps) {
  const [controller] = useState(() => createAnimatedBeam({ from: props.from, to: props.to, hub: props.hub }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setFrom(props.from), [controller, props.from])
  useEffect(() => controller.setTo(props.to), [controller, props.to])
  useEffect(() => controller.setHub(props.hub), [controller, props.hub])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'animated-beam', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="animated-beam" data-us="" ref={root} className={props.className}>
      <svg data-slot="animated-beam-paths" aria-hidden="true" viewBox={'0 0 ' + state.width + ' ' + state.height}>
        {state.paths.map((p) => (
          <g key={p.id}>
            <path data-slot="animated-beam-path" d={p.d}></path>
            <path data-slot="animated-beam-pulse" pathLength="100" d={p.d} style={{ '--delay': p.delay } as CSSProperties}></path>
          </g>
        ))}
      </svg>
      <ul data-slot="animated-beam-column" data-side="from">
        {state.from.map((n) => (
          <li key={n.id} data-slot="animated-beam-node" data-side="from" data-id={n.id}>
            <span data-slot="animated-beam-icon" aria-hidden="true">{n.icon ?? n.label[0]}</span>
            <span>{n.label}</span>
          </li>
        ))}
      </ul>
      <div data-slot="animated-beam-hub">{state.hub}</div>
      <ul data-slot="animated-beam-column" data-side="to">
        {state.to.map((n) => (
          <li key={n.id} data-slot="animated-beam-node" data-side="to" data-id={n.id}>
            <span data-slot="animated-beam-icon" aria-hidden="true">{n.icon ?? n.label[0]}</span>
            <span>{n.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
