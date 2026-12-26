'use client'
// Generated from registry/onboarding-welcome/onboarding-welcome.spec.mjs: edit the spec, then run `pnpm generate`.
// A three-step welcome: what you do, what you are here for, then a ready screen; steps slide sideways under a progress bar and the end bursts into dots.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createOnboardingWelcome, type Choice } from '@uispace/core/blocks/onboarding-welcome'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

export interface OnboardingWelcomeProps {
  product?: string
  question?: string
  hint?: string
  roles: Choice[]
  interestsQuestion?: string
  interests: Choice[]
  onFinish?: (event: { role: string; interests: string[] }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function OnboardingWelcome(props: OnboardingWelcomeProps) {
  const [controller] = useState(() => createOnboardingWelcome({ product: props.product, question: props.question, hint: props.hint, roles: props.roles, interestsQuestion: props.interestsQuestion, interests: props.interests }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFinish: props.onFinish })
  })
  useEffect(() => controller.setProduct(props.product), [controller, props.product])
  useEffect(() => controller.setQuestion(props.question), [controller, props.question])
  useEffect(() => controller.setHint(props.hint), [controller, props.hint])
  useEffect(() => controller.setRoles(props.roles), [controller, props.roles])
  useEffect(() => controller.setInterestsQuestion(props.interestsQuestion), [controller, props.interestsQuestion])
  useEffect(() => controller.setInterests(props.interests), [controller, props.interests])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'onboarding-welcome', controller: controller, agent: {'actions':{'role':'Choose what you do: pass the role id.','interest':'Add or remove an interest: pass its id.','next':'Go to the next step.','back':'Go back a step.','restart':'Start the welcome again.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="onboarding-welcome" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="onboarding-welcome-card" data-last={state.last ? '' : undefined}>
        <div data-slot="onboarding-welcome-top">
          <span data-slot="onboarding-welcome-progress" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-label="Progress" aria-valuenow={state.step + 1} style={{ '--pct': state.pct } as CSSProperties}></span>
          <small>{state.count}</small>
        </div>
        <div data-slot="onboarding-welcome-viewport">
          <div data-slot="onboarding-welcome-track" style={{ '--shift': state.shift } as CSSProperties}>
            <div data-slot="onboarding-welcome-step" aria-hidden={state.step !== 0 ? 'true' : undefined}>
              <h2>
                {state.product ? (
                  <span>{'Welcome to '}{state.product}{'. '}</span>
                ) : null}
                {state.question}
              </h2>
              <p>{state.hint}</p>
              <RadioGroup data-part="onboarding-welcome-chips" data-variant="chips" aria-label="Role" value={state.rolePick} onValueChange={($value: any) => controller.role($value)}>
                {state.roles.map((r) => (
                  <Radio key={r.id} style={{ '--i': r.i } as CSSProperties} value={r.id}>
                    {r.emoji ? (
                      <span aria-hidden="true">{r.emoji}</span>
                    ) : null}
                    {r.label}
                  </Radio>
                ))}
              </RadioGroup>
            </div>
            <div data-slot="onboarding-welcome-step" aria-hidden={state.step !== 1 ? 'true' : undefined}>
              <h2>{state.next2}</h2>
              <p>{'Pick as many as you like. '}<b>{state.picked}</b></p>
              <div data-slot="onboarding-welcome-chips" role="group" aria-label="Interests">
                {state.interests.map((x) => (
                  <button key={x.id} type="button" role="checkbox" aria-checked={x.on ? 'true' : 'false'} onClick={() => controller.interest(x.id)} style={{ '--i': x.i } as CSSProperties}>
                    {x.emoji ? (
                      <span aria-hidden="true">{x.emoji}</span>
                    ) : null}
                    {x.label}
                  </button>
                ))}
              </div>
            </div>
            <div data-slot="onboarding-welcome-step" data-done="" aria-hidden={state.step !== 2 ? 'true' : undefined}>
              <span data-slot="onboarding-welcome-burst" aria-hidden="true">
                {state.dots.map((d) => (
                  <i key={d.id} style={{ '--i': d.i, '--hue': d.hue } as CSSProperties}></i>
                ))}
              </span>
              <h2>You’re all set</h2>
              <p>{'Starting with '}{state.summary}.</p>
              <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onClick={() => controller.restart()}>Start over</button>
            </div>
          </div>
        </div>
        {!state.last ? (
          <div data-slot="onboarding-welcome-nav">
            <button type="button" data-slot="button" data-variant="ghost" disabled={state.first} onClick={() => controller.back()}>Back</button>
            <button type="button" data-slot="button" data-variant="solid" disabled={!state.canNext} onClick={() => controller.next()}>{state.next}</button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
