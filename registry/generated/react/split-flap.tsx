'use client'
// Generated from registry/split-flap/split-flap.spec.mjs: edit the spec, then run `pnpm generate`.
// An old station departures board: every letter falls through the ones before it until it finds its own.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSplitFlap } from '@uispace/core/split-flap'

export interface SplitFlapProps {
  lines: string[]
  columns?: number
  speed?: number
  label?: string
  onSettle?: (event: object) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SplitFlap(props: SplitFlapProps) {
  const [controller] = useState(() => createSplitFlap({ lines: props.lines, columns: props.columns, speed: props.speed, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSettle: props.onSettle })
  })
  useEffect(() => controller.setLines(props.lines), [controller, props.lines])
  useEffect(() => controller.setColumns(props.columns), [controller, props.columns])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'split-flap', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="split-flap" role="group" data-us="" ref={root} aria-label={state.label} className={props.className} style={{ '--cols': state.columns } as CSSProperties}>
      <p data-slot="sr-only" aria-live="polite">{state.text}</p>
      {state.rows.map((r) => (
        <div key={r.id} data-slot="split-flap-row" aria-hidden="true">
          {r.cells.map((c) => (
            <span key={c.id} data-slot="split-flap-cell" data-cell={c.id}>
              <i data-half="top"></i>
              <i data-half="bottom"></i>
              <i data-half="top" data-leaf="fall"></i>
              <i data-half="bottom" data-leaf="land"></i>
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
