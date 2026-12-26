// Generated from registry/onboarding-setup/onboarding-setup.spec.mjs: edit the spec, then run `pnpm generate`.
// Onboarding: a ring of how far setup has got and what comes next, beside the checklist.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function OnboardingSetup(props: OnboardingSetupProps) {
  const controller = createOnboardingSetup({
    heading: props.heading,
    subheading: props.subheading,
    tasks: props.tasks,
    listHeading: props.listHeading,
    onComplete: (event) => props.onComplete?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.tasks, (value) => controller.setTasks(value))
  createEffect(() => props.listHeading, (value) => controller.setListHeading(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'onboarding-setup', controller: controller, agent: {'actions':{'complete':'Mark a setup step done: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="onboarding-setup" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="onboarding-setup-grid" data-complete={state().complete ? '' : undefined}>
        <div data-slot="onboarding-setup-progress">
          <ProgressRing value={state().percent} />
          <b aria-live="polite">{state().progressText}</b>
          <small>{state().nextText}</small>
        </div>
        <OnboardingChecklist tasks={state().tasks} heading={state().listHeading} onComplete={($event) => controller.complete($event.id)} />
      </div>
    </section>
  )
}
