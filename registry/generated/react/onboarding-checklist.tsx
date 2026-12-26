'use client'
// Generated from registry/onboarding-checklist/onboarding-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
// An onboarding checklist: a ring fills as steps are done, the open step shows its detail and action, and finishing everything swaps in a well-done note.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createOnboardingChecklist, type OnboardingTask } from '@uispace/core/onboarding-checklist'

export interface OnboardingChecklistProps {
  tasks: OnboardingTask[]
  heading?: string
  onComplete?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function OnboardingChecklist(props: OnboardingChecklistProps) {
  const [controller] = useState(() => createOnboardingChecklist({ tasks: props.tasks, heading: props.heading }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onComplete: props.onComplete })
  })
  useEffect(() => controller.setTasks(props.tasks), [controller, props.tasks])
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'onboarding-checklist', controller: controller, agent: {'actions':{'choose':'Open a step by its id, to show its detail.','complete':'Mark a step done by its id.','reset':'Mark every step not done.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="onboarding-checklist" data-us="" ref={root} data-finished={state.finished ? '' : undefined} className={props.className}>
      <header data-slot="onboarding-checklist-head">
        <span data-slot="onboarding-checklist-ring" aria-hidden="true" style={{ '--pct': state.pct } as CSSProperties}></span>
        <div>
          <h3>{state.heading}</h3>
          <small>{state.count}{' done'}</small>
        </div>
      </header>
      {state.finished ? (
        <div data-slot="onboarding-checklist-done">
          <b>You’re all set</b>
          <p>Everything is in place. Time to build something.</p>
          <button type="button" data-slot="button" data-variant="ghost" onClick={() => controller.reset()}>Start over</button>
        </div>
      ) : (
        <ol data-slot="onboarding-checklist-tasks">
          {state.tasks.map((t) => (
            <li key={t.id} data-slot="onboarding-checklist-task" data-done={t.done ? '' : undefined} data-open={t.open ? '' : undefined} style={{ '--i': t.i } as CSSProperties}>
              <button type="button" data-slot="onboarding-checklist-title" aria-expanded={t.open ? 'true' : 'false'} disabled={t.done} onClick={() => controller.choose(t.id)}>
                <span data-slot="onboarding-checklist-check" aria-hidden="true"></span>
                {t.title}
              </button>
              {t.open ? (
                <div data-slot="onboarding-checklist-detail">
                  <p>{t.text}</p>
                  <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.complete(t.id)}>{t.action}</button>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
