'use client'
// Generated from registry/flip-clock/flip-clock.spec.mjs: edit the spec, then run `pnpm generate`.
// Split-flap digits for the time (or a countdown); each digit flips down when it changes.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createFlipClock } from '@uispace/core/flip-clock'

export interface FlipClockProps {
  to?: number

  /** Added to the root element's classes. */
  className?: string
}

export function FlipClock(props: FlipClockProps) {
  const [controller] = useState(() => createFlipClock({ to: props.to }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setTo(props.to), [controller, props.to])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'flip-clock', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="flip-clock" role="timer" data-us="" ref={root} aria-label={state.label} className={props.className}>
      {state.groups.map((group) => (
        <span key={group.key} data-slot="flip-clock-group" aria-hidden="true">
          {group.digits.map((d) => (
            <span key={d.key} data-slot="flip-clock-digit">
              <span data-slot="flip-clock-top">{d.digit}</span>
              <span data-slot="flip-clock-bottom">{d.previous}</span>
              <span data-slot="flip-clock-flap-top">{d.previous}</span>
              <span data-slot="flip-clock-flap-bottom">{d.digit}</span>
            </span>
          ))}
        </span>
      ))}
    </div>
  )
}
