'use client'
// Generated from registry/cta-email/cta-email.spec.mjs: edit the spec, then run `pnpm generate`.
// A call to action with an email field that checks the address, shakes when it is wrong and turns into a thank-you with a drawn check.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCtaEmail } from '@uispace/core/blocks/cta-email'

export interface CtaEmailProps {
  title: string
  subtitle?: string
  placeholder?: string
  button?: string
  onSubscribe?: (event: { email: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CtaEmail(props: CtaEmailProps) {
  const [controller] = useState(() => createCtaEmail({ title: props.title, subtitle: props.subtitle, placeholder: props.placeholder, button: props.button }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSubscribe: props.onSubscribe })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => controller.setButton(props.button), [controller, props.button])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'cta-email', controller: controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="cta-email" data-block="" data-us="" ref={root} data-done={state.done ? '' : undefined} className={props.className}>
      <div data-slot="cta-email-panel">
        <h2>{state.title}</h2>
        <p>{state.subtitle}</p>
        {!state.done ? (
          <form data-slot="cta-email-form" noValidate>
            <input data-slot="cta-email-input" type="email" name="email" autoComplete="email" aria-label="Email address" placeholder={state.placeholder} aria-invalid={state.error ? 'true' : undefined} />
            <button type="submit" data-slot="button" data-variant="solid">{state.button}</button>
          </form>
        ) : (
          <p data-slot="cta-email-done" role="status">
            <span data-slot="cta-email-check" aria-hidden="true"></span>
            {'You’re on the list. We sent a confirmation to '}
            <b>{state.email}</b>
            .
          </p>
        )}
        <p data-slot="cta-email-error" aria-live="polite">{state.error}</p>
      </div>
    </section>
  )
}
