'use client'
// Generated from registry/scroll-beam/scroll-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// A line of light that draws itself down the page as you read, lighting each stop as it passes.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createScrollBeam, type BeamStop } from '@uispace/core/scroll-beam'

export interface ScrollBeamProps {
  stops: BeamStop[]
  at?: number
  label?: string
  onReach?: (event: { id: string; index: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ScrollBeam(props: ScrollBeamProps) {
  const [controller] = useState(() => createScrollBeam({ stops: props.stops, at: props.at, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onReach: props.onReach })
  })
  useEffect(() => controller.setStops(props.stops), [controller, props.stops])
  useEffect(() => controller.setAt(props.at), [controller, props.at])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'scroll-beam', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="scroll-beam" data-us="" ref={root} className={props.className}>
      <svg data-slot="scroll-beam-line" aria-hidden="true" width="40" height={state.height}>
        <path data-slot="scroll-beam-track" d={state.d}></path>
        <path data-slot="scroll-beam-light" d={state.d}></path>
        <g data-slot="scroll-beam-head"><circle r="9"></circle><circle r="4"></circle></g>
      </svg>
      <ol data-slot="scroll-beam-stops" aria-label={state.label}>
        {state.stops.map((x) => (
          <li key={x.id} data-slot="scroll-beam-stop" data-on={x.on ? '' : undefined}>
            <span data-slot="scroll-beam-dot" aria-hidden="true"></span>
            <div>
              {x.label ? (
                <small>{x.label}</small>
              ) : null}
              <h3>{x.title}</h3>
              {x.text ? (
                <p>{x.text}</p>
              ) : null}
              {x.image ? (
                <img alt="" decoding="async" src={x.image} />
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
