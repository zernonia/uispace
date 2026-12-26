'use client'
// Generated from registry/contact-form/contact-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact details beside a form that checks each field on submit, shows what to fix, and thanks the sender when it is sent.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createContactForm, type ContactDetail } from '@uispace/core/blocks/contact-form'

export interface ContactFormProps {
  title: string
  subtitle?: string
  details?: ContactDetail[]
  onSend?: (event: { name: string; email: string; message: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ContactForm(props: ContactFormProps) {
  const [controller] = useState(() => createContactForm({ title: props.title, subtitle: props.subtitle, details: props.details }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSend: props.onSend })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setDetails(props.details), [controller, props.details])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'contact-form', controller: controller, agent: {'actions':{'reset':'Clear the form to send another message.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="contact-form" data-block="" data-us="" ref={root} className={props.className}>
      <div data-slot="contact-form-layout">
        <div data-slot="contact-form-info">
          <h2>{state.title}</h2>
          <p>{state.subtitle}</p>
          <dl>
            {state.details.map((d) => (
              <div key={d.id}><dt>{d.label}</dt><dd>{d.value}</dd></div>
            ))}
          </dl>
        </div>
        {!state.sent ? (
          <form data-slot="contact-form-form" noValidate>
            <label data-slot="contact-form-field">
              <span>Name</span>
              <input name="name" autoComplete="name" data-slot="input" aria-invalid={state.errors.name ? 'true' : undefined} />
              <small>{state.errors.name}</small>
            </label>
            <label data-slot="contact-form-field">
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" data-slot="input" aria-invalid={state.errors.email ? 'true' : undefined} />
              <small>{state.errors.email}</small>
            </label>
            <label data-slot="contact-form-field">
              <span>Message</span>
              <textarea name="message" data-slot="textarea" aria-invalid={state.errors.message ? 'true' : undefined}></textarea>
              <small>{state.errors.message}</small>
            </label>
            <button type="submit" data-slot="button" data-variant="solid" disabled={state.sending}>{state.sending ? 'Sending…' : 'Send message'}</button>
          </form>
        ) : (
          <div data-slot="contact-form-sent" role="status">
            <span data-slot="cta-email-check" aria-hidden="true"></span>
            <b>Message sent</b>
            <p>Thanks for writing. We reply within one working day.</p>
            <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.reset()}>Send another</button>
          </div>
        )}
      </div>
    </section>
  )
}
