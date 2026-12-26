'use client'
// Generated from registry/signup-steps/signup-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign-up in three steps (account, profile, plan): each checks its fields, the panels slide the way you are going and the bar fills to match.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSignupSteps, type SignupPlan, type SignupDone } from '@uispace/core/blocks/signup-steps'

export interface SignupStepsProps {
  title: string
  roles: string[]
  plans: SignupPlan[]
  onComplete?: (event: SignupDone) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SignupSteps(props: SignupStepsProps) {
  const [controller] = useState(() => createSignupSteps({ title: props.title, roles: props.roles, plans: props.plans }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onComplete: props.onComplete })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setRoles(props.roles), [controller, props.roles])
  useEffect(() => controller.setPlans(props.plans), [controller, props.plans])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'signup-steps', controller: controller, agent: {'actions':{'back':'Go back a step.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="signup-steps" data-block="" data-us="" ref={root} data-direction={state.direction} className={props.className}>
      <div data-slot="signup-steps-card">
        <h2>{state.title}</h2>
        <ol data-slot="signup-steps-progress">
          {state.steps.map((st) => (
            <li key={st.id} data-current={st.current ? '' : undefined} data-done={st.done ? '' : undefined} aria-current={st.current ? 'step' : undefined}><span aria-hidden="true">{st.n}</span>{st.label}</li>
          ))}
        </ol>
        <div data-slot="signup-steps-bar" aria-hidden="true" style={{ '--fill': state.fill } as CSSProperties}></div>
        <p data-slot="sr-only" role="status">{state.stepText}</p>
        {!state.done ? (
          <form data-slot="signup-steps-form" noValidate>
            <fieldset data-slot="signup-steps-panel" data-current={state.step === 0 ? '' : undefined}>
              <legend data-slot="sr-only">Account</legend>
              <label data-slot="signup-steps-field">
                <span>Email</span>
                <input type="email" name="email" autoComplete="email" placeholder="you@company.com" />
              </label>
              <label data-slot="signup-steps-field">
                <span>Password</span>
                <input type="password" name="password" autoComplete="new-password" />
                <small>At least 8 characters.</small>
              </label>
            </fieldset>
            <fieldset data-slot="signup-steps-panel" data-current={state.step === 1 ? '' : undefined}>
              <legend data-slot="sr-only">Profile</legend>
              <label data-slot="signup-steps-field">
                <span>Full name</span>
                <input type="text" name="name" autoComplete="name" />
              </label>
              <fieldset data-slot="signup-steps-choices">
                <legend>What do you do?</legend>
                {state.roles.map((r) => (
                  <label key={r.id} data-slot="signup-steps-chip">
                    <input type="radio" name="role" value={r.id} />
                    <span>{r.label}</span>
                  </label>
                ))}
              </fieldset>
            </fieldset>
            <fieldset data-slot="signup-steps-panel" data-current={state.step === 2 ? '' : undefined}>
              <legend data-slot="sr-only">Plan</legend>
              <div data-slot="signup-steps-plans">
                {state.plans.map((p) => (
                  <label key={p.id} data-slot="signup-steps-plan">
                    <input type="radio" name="plan" value={p.id} />
                    <span><strong>{p.name}</strong><span>{p.text}</span></span>
                    <b>{p.price}</b>
                  </label>
                ))}
              </div>
            </fieldset>
            <p data-slot="signup-steps-error" aria-live="polite">{state.error}</p>
            <div data-slot="signup-steps-actions">
              {state.step > 0 ? (
                <button type="button" data-slot="button" data-variant="ghost" onClick={() => controller.back()}>Back</button>
              ) : null}
              <button type="submit" data-slot="button" data-variant="solid">{state.last ? 'Create account' : 'Continue'}</button>
            </div>
          </form>
        ) : (
          <div data-slot="signup-steps-done" role="status">
            <span data-slot="signup-steps-check" aria-hidden="true"></span>
            <h3>{'Welcome, '}{state.name}</h3>
            <p>
              Your account is ready. We sent a link to confirm your email.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
