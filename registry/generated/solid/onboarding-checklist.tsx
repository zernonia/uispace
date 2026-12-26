// Generated from registry/onboarding-checklist/onboarding-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// An onboarding checklist: a ring fills as steps are done, the open step shows its detail and action, and finishing everything swaps in a well-done note.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createOnboardingChecklist, type OnboardingTask } from '@uispace/core/onboarding-checklist'

export interface OnboardingChecklistProps {
  tasks: OnboardingTask[]
  heading?: string
  onComplete?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function OnboardingChecklist(props: OnboardingChecklistProps) {
  const controller = createOnboardingChecklist({
    tasks: props.tasks,
    heading: props.heading,
    onComplete: (event) => props.onComplete?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.tasks, (value) => controller.setTasks(value))
  createEffect(() => props.heading, (value) => controller.setHeading(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'onboarding-checklist', controller: controller, agent: {'actions':{'choose':'Open a step by its id, to show its detail.','complete':'Mark a step done by its id.','reset':'Mark every step not done.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="onboarding-checklist" data-us="" ref={root} data-finished={state().finished ? '' : undefined} class={props.class}>
      <header data-slot="onboarding-checklist-head">
        <span data-slot="onboarding-checklist-ring" aria-hidden="true" style={{ '--pct': state().pct }}></span>
        <div>
          <h3>{state().heading}</h3>
          <small>{state().count}{' done'}</small>
        </div>
      </header>
      <Show when={state().finished} fallback={<ol data-slot="onboarding-checklist-tasks">
        <For each={state().tasks} keyed={(t: any) => t.id}>
          {(t$: () => any) => (
            <li data-slot="onboarding-checklist-task" data-done={t$().done ? '' : undefined} data-open={t$().open ? '' : undefined} style={{ '--i': t$().i }}>
              <button type="button" data-slot="onboarding-checklist-title" aria-expanded={t$().open ? 'true' : 'false'} disabled={t$().done} onClick={() => controller.choose(t$().id)}>
                <span data-slot="onboarding-checklist-check" aria-hidden="true"></span>
                {t$().title}
              </button>
              <Show when={t$().open}>
                <div data-slot="onboarding-checklist-detail">
                  <p>{t$().text}</p>
                  <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.complete(t$().id)}>{t$().action}</button>
                </div>
              </Show>
            </li>
          )}
        </For>
      </ol>}>
        <div data-slot="onboarding-checklist-done">
          <b>You’re all set</b>
          <p>Everything is in place. Time to build something.</p>
          <button type="button" data-slot="button" data-variant="ghost" onClick={() => controller.reset()}>Start over</button>
        </div>
      </Show>
    </section>
  )
}
