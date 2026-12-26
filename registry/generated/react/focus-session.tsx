'use client'
// Generated from registry/focus-session/focus-session.spec.mjs: edit the spec, then run `pnpm generate`.
// A focus session: a timer beside today’s tasks; finished sessions are counted and ticked tasks fill the ring.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createFocusSession, type Todo } from '@uispace/core/blocks/focus-session'
import { Timer } from './timer'
import { ProgressRing } from './progress-ring'
import { TodoCheck } from './todo-check'

export interface FocusSessionProps {
  heading?: string
  subheading?: string
  tasks: Todo[]
  minutes?: number
  onSession?: (event: { sessions: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FocusSession(props: FocusSessionProps) {
  const [controller] = useState(() => createFocusSession({ heading: props.heading, subheading: props.subheading, tasks: props.tasks, minutes: props.minutes }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSession: props.onSession })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setTasks(props.tasks), [controller, props.tasks])
  useEffect(() => controller.setMinutes(props.minutes), [controller, props.minutes])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'focus-session', controller: controller, agent: {'actions':{'complete':'Count one finished focus session.','toggle':'Tick or untick a task: pass its id and true or false.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="focus-session" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="focus-session-grid">
        <article data-slot="block-panel" data-panel="timer">
          <header data-slot="block-panel-head"><h3>Focus</h3></header>
          <Timer duration={state.duration} onComplete={() => controller.complete()} />
          <div data-slot="focus-session-dots" aria-hidden="true">
            {state.dots.map((d) => (
              <i key={d.id} data-on={d.on ? '' : undefined}></i>
            ))}
          </div>
          <p data-slot="block-note" aria-live="polite">{state.sessionText}</p>
        </article>
        <article data-slot="block-panel" data-panel="tasks">
          <header data-slot="block-panel-head"><h3>Today</h3></header>
          <div data-slot="focus-session-progress">
            <ProgressRing value={state.percent} />
            <b>{state.doneText}</b>
          </div>
          <TodoCheck items={state.tasks} onToggle={($event) => controller.toggle($event.item.id, $event.done)} />
        </article>
      </div>
    </section>
  )
}
