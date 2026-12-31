'use client'
// Generated from registry/agent-run/agent-run.spec.mjs: edit the spec, then run `pnpm generate`.
// An agent’s plan as it happens: steps tick off, sub-agents nest under the step that started them, and your next messages wait in a queue.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAgentRun, type AgentStep, type AgentQueued } from '@uispace/core/agent-run'

export interface AgentRunProps {
  steps: AgentStep[]
  heading?: string
  queue?: AgentQueued[]
  onStop?: (event: object) => void
  onUnqueue?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function AgentRun(props: AgentRunProps) {
  const [controller] = useState(() => createAgentRun({ steps: props.steps, heading: props.heading, queue: props.queue }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onStop: props.onStop, onUnqueue: props.onUnqueue })
  })
  useEffect(() => controller.setSteps(props.steps), [controller, props.steps])
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setQueue(props.queue), [controller, props.queue])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'agent-run', controller: controller, agent: {'actions':{'toggle':'Show or fold the steps inside a step: pass its id.','stop':'Ask the run to stop.','unqueue':'Take a waiting message out of the queue: pass its id.'},'confirm':{'stop':'Stop this run?'},'live':['rows','part','summary','queue','queued']} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="agent-run" data-us="" ref={root} data-running={state.running ? '' : undefined} className={props.className}>
      <header data-slot="agent-run-head">
        <svg data-slot="agent-run-ring" viewBox="0 0 20 20" aria-hidden="true" style={{ '--part': state.part } as CSSProperties}>
          <circle cx="10" cy="10" r="7.5"></circle>
          <circle cx="10" cy="10" r="7.5" pathLength="1"></circle>
        </svg>
        <h3>{state.heading}</h3>
        <span data-slot="agent-run-count" aria-live="polite">{state.summary}</span>
        {state.running ? (
          <button type="button" data-slot="agent-run-stop" data-agent-confirm="Stop this run?" onClick={() => controller.stop()}>Stop</button>
        ) : null}
      </header>
      <ol data-slot="agent-run-steps">
        {state.rows.map((r) => (
          <li key={r.id} data-slot="agent-run-step" data-status={r.status} data-shut={r.shut ? '' : undefined} inert={r.shut ? true : undefined} style={{ '--depth': r.depth } as CSSProperties}>
            <div>
              <span data-slot="agent-run-mark" aria-hidden="true"></span>
              <span data-slot="agent-run-body">
                <b>{r.title}</b>
                <span data-slot="sr-only">{r.word}</span>
                {r.detail ? (
                  <small>{r.detail}</small>
                ) : null}
              </span>
              {r.parent ? (
                <button type="button" data-slot="agent-run-fold" aria-expanded={r.open ? 'true' : 'false'} onClick={() => controller.toggle(r.id)}>
                  {r.count}
                  <span data-slot="sr-only">{' steps inside'}</span>
                  <i aria-hidden="true"></i>
                </button>
              ) : null}
              {r.time ? (
                <time>{r.time}</time>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      {state.queue.length ? (
        <footer data-slot="agent-run-queue">
          <small>{state.queued}</small>
          <ul>
            {state.queue.map((q) => (
              <li key={q.id} style={{ '--i': q.i } as CSSProperties}>
                <span>{q.text}</span>
                <button type="button" aria-label="Remove from the queue" onClick={() => controller.unqueue(q.id)}></button>
              </li>
            ))}
          </ul>
        </footer>
      ) : null}
    </section>
  )
}
