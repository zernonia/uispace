// Generated from registry/password-strength/password-strength.spec.mjs: edit the spec, then run `pnpm generate`.
// A new-password field scored as it is typed: a four-part meter fills and changes colour, and each rule ticks off once met.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createPasswordStrength } from '@uispace/core/password-strength'

export interface PasswordStrengthProps {
  label?: string
  minLength?: number
  onScore?: (event: { score: number; strong: boolean; value: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PasswordStrength(props: PasswordStrengthProps) {
  const controller = createPasswordStrength({
    label: props.label,
    minLength: props.minLength,
    onScore: (event) => props.onScore?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.minLength, (value) => controller.setMinLength(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'password-strength', controller: controller, agent: {'actions':{'reveal':'Show or hide the password.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="password-strength" data-us="" ref={root} data-score={state().score} class={props.class}>
      <label data-slot="password-strength-label">
        {state().label}
        <span data-slot="password-strength-field">
          <input data-slot="password-strength-input" autocomplete="new-password" type={state().type} />
          <button type="button" data-slot="password-strength-reveal" aria-label={state().toggle} aria-pressed={state().shown ? 'true' : 'false'} onClick={() => controller.reveal()}></button>
        </span>
      </label>
      <div data-slot="password-strength-meter" aria-hidden="true">
        <For each={state().segments} keyed={(s: any) => s.id}>
          {(s$: () => any) => (
            <i data-on={s$().on ? '' : undefined}></i>
          )}
        </For>
      </div>
      <p data-slot="password-strength-word" aria-live="polite">{state().word}</p>
      <ul data-slot="password-strength-rules">
        <For each={state().rules} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <li data-met={r$().met ? '' : undefined} style={{ '--i': r$().i }}>{r$().text}</li>
          )}
        </For>
      </ul>
    </div>
  )
}
