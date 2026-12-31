// Generated from registry/agent-run/agent-run.spec.mjs: edit the spec, then run `pnpm generate`.
// An agent’s plan as it happens: steps tick off, sub-agents nest under the step that started them, and your next messages wait in a queue.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createAgentRun, type AgentStep, type AgentQueued } from '@uispace/core/agent-run'

export interface AgentRunProps {
  steps: AgentStep[]
  heading?: string
  queue?: AgentQueued[]
  onStop?: (event: object) => void
  onUnqueue?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function AgentRun(props: AgentRunProps) {
  const controller = createAgentRun({
    steps: props.steps,
    heading: props.heading,
    queue: props.queue,
    onStop: (event) => props.onStop?.(event),
    onUnqueue: (event) => props.onUnqueue?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.steps, (value) => controller.setSteps(value))
  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.queue, (value) => controller.setQueue(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'agent-run', controller: controller, agent: {'actions':{'toggle':'Show or fold the steps inside a step: pass its id.','stop':'Ask the run to stop.','unqueue':'Take a waiting message out of the queue: pass its id.'},'confirm':{'stop':'Stop this run?'},'live':['rows','part','summary','queue','queued']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="agent-run" data-us="" ref={root} data-running={state().running ? '' : undefined} class={props.class}>
      <header data-slot="agent-run-head">
        <svg data-slot="agent-run-ring" viewBox="0 0 20 20" aria-hidden="true" style={{ '--part': state().part }}>
          <circle cx="10" cy="10" r="7.5"></circle>
          <circle cx="10" cy="10" r="7.5" pathLength="1"></circle>
        </svg>
        <h3>{state().heading}</h3>
        <span data-slot="agent-run-count" aria-live="polite">{state().summary}</span>
        <Show when={state().running}>
          <button type="button" data-slot="agent-run-stop" data-agent-confirm="Stop this run?" onClick={() => controller.stop()}>Stop</button>
        </Show>
      </header>
      <ol data-slot="agent-run-steps">
        <For each={state().rows} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <li data-slot="agent-run-step" data-status={r$().status} data-shut={r$().shut ? '' : undefined} inert={r$().shut ? true : undefined} style={{ '--depth': r$().depth }}>
              <div>
                <span data-slot="agent-run-mark" aria-hidden="true"></span>
                <span data-slot="agent-run-body">
                  <b>{r$().title}</b>
                  <span data-slot="sr-only">{r$().word}</span>
                  <Show when={r$().detail}>
                    <small>{r$().detail}</small>
                  </Show>
                </span>
                <Show when={r$().parent}>
                  <button type="button" data-slot="agent-run-fold" aria-expanded={r$().open ? 'true' : 'false'} onClick={() => controller.toggle(r$().id)}>
                    {r$().count}
                    <span data-slot="sr-only">{' steps inside'}</span>
                    <i aria-hidden="true"></i>
                  </button>
                </Show>
                <Show when={r$().time}>
                  <time>{r$().time}</time>
                </Show>
              </div>
            </li>
          )}
        </For>
      </ol>
      <Show when={state().queue.length}>
        <footer data-slot="agent-run-queue">
          <small>{state().queued}</small>
          <ul>
            <For each={state().queue} keyed={(q: any) => q.id}>
              {(q$: () => any) => (
                <li style={{ '--i': q$().i }}>
                  <span>{q$().text}</span>
                  <button type="button" aria-label="Remove from the queue" onClick={() => controller.unqueue(q$().id)}></button>
                </li>
              )}
            </For>
          </ul>
        </footer>
      </Show>
    </section>
  )
}
