'use client'
// Generated from registry/timer/timer.spec.mjs: edit the spec, then run `pnpm generate`.
// A countdown with a draining ring, start, pause and reset, and a pulse when time is up.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createTimer } from '@uispace/core/timer'

export interface TimerProps {
  duration: number
  onComplete?: (event: { duration: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function Timer(props: TimerProps) {
  const [controller] = useState(() => createTimer({ duration: props.duration }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onComplete: props.onComplete })
  })
  useEffect(() => controller.setDuration(props.duration), [controller, props.duration])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'timer', controller: controller, agent: {'actions':{'toggle':'Start the countdown, or pause it.','reset':'Put the countdown back to the start.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="timer" data-us="" ref={root} data-running={state.running ? '' : undefined} data-done={state.done ? '' : undefined} className={props.className} style={{ '--timer-progress': state.progress } as CSSProperties}>
      <div data-slot="timer-face" role="timer" aria-label={state.label}>
        <span data-slot="timer-ring" aria-hidden="true"></span>
        <span data-slot="timer-text">{state.text}</span>
      </div>
      <div data-slot="timer-actions">
        <button type="button" data-slot="timer-toggle" onClick={() => controller.toggle()}>{state.running ? 'Pause' : 'Start'}</button>
        <button type="button" data-slot="timer-reset" onClick={() => controller.reset()}>Reset</button>
      </div>
    </div>
  )
}
