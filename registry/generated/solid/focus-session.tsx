// Generated from registry/focus-session/focus-session.spec.mjs: edit the spec, then run `pnpm generate`.
// A focus session: a timer beside today’s tasks; finished sessions are counted and ticked tasks fill the ring.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function FocusSession(props: FocusSessionProps) {
  const controller = createFocusSession({
    heading: props.heading,
    subheading: props.subheading,
    tasks: props.tasks,
    minutes: props.minutes,
    onSession: (event) => props.onSession?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.tasks, (value) => controller.setTasks(value))
  createEffect(() => props.minutes, (value) => controller.setMinutes(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'focus-session', controller: controller, agent: {'actions':{'complete':'Count one finished focus session.','toggle':'Tick or untick a task: pass its id and true or false.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="focus-session" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="focus-session-grid">
        <article data-slot="block-panel" data-panel="timer">
          <header data-slot="block-panel-head"><h3>Focus</h3></header>
          <Timer duration={state().duration} onComplete={() => controller.complete()} />
          <div data-slot="focus-session-dots" aria-hidden="true">
            <For each={state().dots} keyed={(d: any) => d.id}>
              {(d$: () => any) => (
                <i data-on={d$().on ? '' : undefined}></i>
              )}
            </For>
          </div>
          <p data-slot="block-note" aria-live="polite">{state().sessionText}</p>
        </article>
        <article data-slot="block-panel" data-panel="tasks">
          <header data-slot="block-panel-head"><h3>Today</h3></header>
          <div data-slot="focus-session-progress">
            <ProgressRing value={state().percent} />
            <b>{state().doneText}</b>
          </div>
          <TodoCheck items={state().tasks} onToggle={($event) => controller.toggle($event.item.id, $event.done)} />
        </article>
      </div>
    </section>
  )
}
