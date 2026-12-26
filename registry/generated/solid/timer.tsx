// Generated from registry/timer/timer.spec.mjs: edit the spec, then run `pnpm generate`.
// A countdown with a draining ring, start, pause and reset, and a pulse when time is up.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createTimer } from '@uispace/core/timer'

export interface TimerProps {
  duration: number
  onComplete?: (event: { duration: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Timer(props: TimerProps) {
  const controller = createTimer({
    duration: props.duration,
    onComplete: (event) => props.onComplete?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.duration, (value) => controller.setDuration(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'timer', controller: controller, agent: {'actions':{'toggle':'Start the countdown, or pause it.','reset':'Put the countdown back to the start.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="timer" data-us="" ref={root} data-running={state().running ? '' : undefined} data-done={state().done ? '' : undefined} class={props.class} style={{ '--timer-progress': state().progress }}>
      <div data-slot="timer-face" role="timer" aria-label={state().label}>
        <span data-slot="timer-ring" aria-hidden="true"></span>
        <span data-slot="timer-text">{state().text}</span>
      </div>
      <div data-slot="timer-actions">
        <button type="button" data-slot="timer-toggle" onClick={() => controller.toggle()}>{state().running ? 'Pause' : 'Start'}</button>
        <button type="button" data-slot="timer-reset" onClick={() => controller.reset()}>Reset</button>
      </div>
    </div>
  )
}
