'use client'
// Generated from registry/onboarding-setup/onboarding-setup.spec.mjs: edit the spec, then run `pnpm generate`.
// Onboarding: a ring of how far setup has got and what comes next, beside the checklist.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createOnboardingSetup, type OnboardingTask } from '@uispace/core/blocks/onboarding-setup'
import { ProgressRing } from './progress-ring'
import { OnboardingChecklist } from './onboarding-checklist'

export interface OnboardingSetupProps {
  heading?: string
  subheading?: string
  tasks: OnboardingTask[]
  listHeading?: string
  onComplete?: (event: { id: string; done: number; total: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function OnboardingSetup(props: OnboardingSetupProps) {
  const [controller] = useState(() => createOnboardingSetup({ heading: props.heading, subheading: props.subheading, tasks: props.tasks, listHeading: props.listHeading }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onComplete: props.onComplete })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setTasks(props.tasks), [controller, props.tasks])
  useEffect(() => controller.setListHeading(props.listHeading), [controller, props.listHeading])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'onboarding-setup', controller: controller, agent: {'actions':{'complete':'Mark a setup step done: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="onboarding-setup" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="onboarding-setup-grid" data-complete={state.complete ? '' : undefined}>
        <div data-slot="onboarding-setup-progress">
          <ProgressRing value={state.percent} />
          <b aria-live="polite">{state.progressText}</b>
          <small>{state.nextText}</small>
        </div>
        <OnboardingChecklist tasks={state.tasks} heading={state.listHeading} onComplete={($event) => controller.complete($event.id)} />
      </div>
    </section>
  )
}
