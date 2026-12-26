// Generated from registry/signup-steps/signup-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign-up in three steps (account, profile, plan): each checks its fields, the panels slide the way you are going and the bar fills to match.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSignupSteps, type SignupPlan, type SignupDone } from '@uispace/core/blocks/signup-steps'

export interface SignupStepsProps {
  title: string
  roles: string[]
  plans: SignupPlan[]
  onComplete?: (event: SignupDone) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SignupSteps(props: SignupStepsProps) {
  const controller = createSignupSteps({
    title: props.title,
    roles: props.roles,
    plans: props.plans,
    onComplete: (event) => props.onComplete?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.roles, (value) => controller.setRoles(value))
  createEffect(() => props.plans, (value) => controller.setPlans(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'signup-steps', controller: controller, agent: {'actions':{'back':'Go back a step.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="signup-steps" data-block="" data-us="" ref={root} data-direction={state().direction} class={props.class}>
      <div data-slot="signup-steps-card">
        <h2>{state().title}</h2>
        <ol data-slot="signup-steps-progress">
          <For each={state().steps} keyed={(st: any) => st.id}>
            {(st$: () => any) => (
              <li data-current={st$().current ? '' : undefined} data-done={st$().done ? '' : undefined} aria-current={st$().current ? 'step' : undefined}><span aria-hidden="true">{st$().n}</span>{st$().label}</li>
            )}
          </For>
        </ol>
        <div data-slot="signup-steps-bar" aria-hidden="true" style={{ '--fill': state().fill }}></div>
        <p data-slot="sr-only" role="status">{state().stepText}</p>
        <Show when={!state().done} fallback={<div data-slot="signup-steps-done" role="status">
          <span data-slot="signup-steps-check" aria-hidden="true"></span>
          <h3>{'Welcome, '}{state().name}</h3>
          <p>
            Your account is ready. We sent a link to confirm your email.
          </p>
        </div>}>
          <form data-slot="signup-steps-form" novalidate="">
            <fieldset data-slot="signup-steps-panel" data-current={state().step === 0 ? '' : undefined}>
              <legend data-slot="sr-only">Account</legend>
              <label data-slot="signup-steps-field">
                <span>Email</span>
                <input type="email" name="email" autocomplete="email" placeholder="you@company.com" />
              </label>
              <label data-slot="signup-steps-field">
                <span>Password</span>
                <input type="password" name="password" autocomplete="new-password" />
                <small>At least 8 characters.</small>
              </label>
            </fieldset>
            <fieldset data-slot="signup-steps-panel" data-current={state().step === 1 ? '' : undefined}>
              <legend data-slot="sr-only">Profile</legend>
              <label data-slot="signup-steps-field">
                <span>Full name</span>
                <input type="text" name="name" autocomplete="name" />
              </label>
              <fieldset data-slot="signup-steps-choices">
                <legend>What do you do?</legend>
                <For each={state().roles} keyed={(r: any) => r.id}>
                  {(r$: () => any) => (
                    <label data-slot="signup-steps-chip">
                      <input type="radio" name="role" value={r$().id} />
                      <span>{r$().label}</span>
                    </label>
                  )}
                </For>
              </fieldset>
            </fieldset>
            <fieldset data-slot="signup-steps-panel" data-current={state().step === 2 ? '' : undefined}>
              <legend data-slot="sr-only">Plan</legend>
              <div data-slot="signup-steps-plans">
                <For each={state().plans} keyed={(p: any) => p.id}>
                  {(p$: () => any) => (
                    <label data-slot="signup-steps-plan">
                      <input type="radio" name="plan" value={p$().id} />
                      <span><strong>{p$().name}</strong><span>{p$().text}</span></span>
                      <b>{p$().price}</b>
                    </label>
                  )}
                </For>
              </div>
            </fieldset>
            <p data-slot="signup-steps-error" aria-live="polite">{state().error}</p>
            <div data-slot="signup-steps-actions">
              <Show when={state().step > 0}>
                <button type="button" data-slot="button" data-variant="ghost" onClick={() => controller.back()}>Back</button>
              </Show>
              <button type="submit" data-slot="button" data-variant="solid">{state().last ? 'Create account' : 'Continue'}</button>
            </div>
          </form>
        </Show>
      </div>
    </section>
  )
}
