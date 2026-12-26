// Generated from registry/onboarding-welcome/onboarding-welcome.spec.mjs: edit the spec, then run `pnpm generate`.
// A three-step welcome: what you do, what you are here for, then a ready screen; steps slide sideways under a progress bar and the end bursts into dots.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createOnboardingWelcome, type Choice } from '@uispace/core/blocks/onboarding-welcome'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface OnboardingWelcomeProps {
  product?: string
  question?: string
  hint?: string
  roles: Choice[]
  interestsQuestion?: string
  interests: Choice[]
  onFinish?: (event: { role: string; interests: string[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function OnboardingWelcome(props: OnboardingWelcomeProps) {
  const controller = createOnboardingWelcome({
    product: props.product,
    question: props.question,
    hint: props.hint,
    roles: props.roles,
    interestsQuestion: props.interestsQuestion,
    interests: props.interests,
    onFinish: (event) => props.onFinish?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.product, (value) => controller.setProduct(value))
  createEffect(() => props.question, (value) => controller.setQuestion(value))
  createEffect(() => props.hint, (value) => controller.setHint(value))
  createEffect(() => props.roles, (value) => controller.setRoles(value))
  createEffect(() => props.interestsQuestion, (value) => controller.setInterestsQuestion(value))
  createEffect(() => props.interests, (value) => controller.setInterests(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'onboarding-welcome', controller: controller, agent: {'actions':{'role':'Choose what you do: pass the role id.','interest':'Add or remove an interest: pass its id.','next':'Go to the next step.','back':'Go back a step.','restart':'Start the welcome again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="onboarding-welcome" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="onboarding-welcome-card" data-last={state().last ? '' : undefined}>
        <div data-slot="onboarding-welcome-top">
          <span data-slot="onboarding-welcome-progress" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-label="Progress" aria-valuenow={state().step + 1} style={{ '--pct': state().pct }}></span>
          <small>{state().count}</small>
        </div>
        <div data-slot="onboarding-welcome-viewport">
          <div data-slot="onboarding-welcome-track" style={{ '--shift': state().shift }}>
            <div data-slot="onboarding-welcome-step" aria-hidden={state().step !== 0 ? 'true' : undefined}>
              <h2>
                <Show when={state().product}>
                  <span>{'Welcome to '}{state().product}{'. '}</span>
                </Show>
                {state().question}
              </h2>
              <p>{state().hint}</p>
              <RadioGroup data-part="onboarding-welcome-chips" data-variant="chips" aria-label="Role" value={state().rolePick} onValueChange={($value: any) => controller.role($value)}>
                <For each={state().roles} keyed={(r: any) => r.id}>
                  {(r$: () => any) => (
                    <Radio style={{ '--i': r$().i }} value={r$().id}>
                      <Show when={r$().emoji}>
                        <span aria-hidden="true">{r$().emoji}</span>
                      </Show>
                      {r$().label}
                    </Radio>
                  )}
                </For>
              </RadioGroup>
            </div>
            <div data-slot="onboarding-welcome-step" aria-hidden={state().step !== 1 ? 'true' : undefined}>
              <h2>{state().next2}</h2>
              <p>{'Pick as many as you like. '}<b>{state().picked}</b></p>
              <div data-slot="onboarding-welcome-chips" role="group" aria-label="Interests">
                <For each={state().interests} keyed={(x: any) => x.id}>
                  {(x$: () => any) => (
                    <button type="button" role="checkbox" aria-checked={x$().on ? 'true' : 'false'} onClick={() => controller.interest(x$().id)} style={{ '--i': x$().i }}>
                      <Show when={x$().emoji}>
                        <span aria-hidden="true">{x$().emoji}</span>
                      </Show>
                      {x$().label}
                    </button>
                  )}
                </For>
              </div>
            </div>
            <div data-slot="onboarding-welcome-step" data-done="" aria-hidden={state().step !== 2 ? 'true' : undefined}>
              <span data-slot="onboarding-welcome-burst" aria-hidden="true">
                <For each={state().dots} keyed={(d: any) => d.id}>
                  {(d$: () => any) => (
                    <i style={{ '--i': d$().i, '--hue': d$().hue }}></i>
                  )}
                </For>
              </span>
              <h2>You’re all set</h2>
              <p>{'Starting with '}{state().summary}.</p>
              <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onClick={() => controller.restart()}>Start over</button>
            </div>
          </div>
        </div>
        <Show when={!state().last}>
          <div data-slot="onboarding-welcome-nav">
            <button type="button" data-slot="button" data-variant="ghost" disabled={state().first} onClick={() => controller.back()}>Back</button>
            <button type="button" data-slot="button" data-variant="solid" disabled={!state().canNext} onClick={() => controller.next()}>{state().next}</button>
          </div>
        </Show>
      </div>
    </section>
  )
}
