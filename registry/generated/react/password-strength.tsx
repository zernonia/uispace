'use client'
// Generated from registry/password-strength/password-strength.spec.mjs: edit the spec, then run `pnpm generate`.
// A new-password field scored as it is typed: a four-part meter fills and changes colour, and each rule ticks off once met.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createPasswordStrength } from '@uispace/core/password-strength'

export interface PasswordStrengthProps {
  label?: string
  minLength?: number
  onScore?: (event: { score: number; strong: boolean; value: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PasswordStrength(props: PasswordStrengthProps) {
  const [controller] = useState(() => createPasswordStrength({ label: props.label, minLength: props.minLength }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onScore: props.onScore })
  })
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setMinLength(props.minLength), [controller, props.minLength])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'password-strength', controller: controller, agent: {'actions':{'reveal':'Show or hide the password.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="password-strength" data-us="" ref={root} data-score={state.score} className={props.className}>
      <label data-slot="password-strength-label">
        {state.label}
        <span data-slot="password-strength-field">
          <input data-slot="password-strength-input" autoComplete="new-password" type={state.type} />
          <button type="button" data-slot="password-strength-reveal" aria-label={state.toggle} aria-pressed={state.shown ? 'true' : 'false'} onClick={() => controller.reveal()}></button>
        </span>
      </label>
      <div data-slot="password-strength-meter" aria-hidden="true">
        {state.segments.map((s) => (
          <i key={s.id} data-on={s.on ? '' : undefined}></i>
        ))}
      </div>
      <p data-slot="password-strength-word" aria-live="polite">{state.word}</p>
      <ul data-slot="password-strength-rules">
        {state.rules.map((r) => (
          <li key={r.id} data-met={r.met ? '' : undefined} style={{ '--i': r.i } as CSSProperties}>{r.text}</li>
        ))}
      </ul>
    </div>
  )
}
