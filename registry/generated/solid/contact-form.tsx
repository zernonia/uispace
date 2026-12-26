// Generated from registry/contact-form/contact-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact details beside a form that checks each field on submit, shows what to fix, and thanks the sender when it is sent.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createContactForm, type ContactDetail } from '@uispace/core/blocks/contact-form'

export interface ContactFormProps {
  title: string
  subtitle?: string
  details?: ContactDetail[]
  onSend?: (event: { name: string; email: string; message: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ContactForm(props: ContactFormProps) {
  const controller = createContactForm({
    title: props.title,
    subtitle: props.subtitle,
    details: props.details,
    onSend: (event) => props.onSend?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.details, (value) => controller.setDetails(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'contact-form', controller: controller, agent: {'actions':{'reset':'Clear the form to send another message.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="contact-form" data-block="" data-us="" ref={root} class={props.class}>
      <div data-slot="contact-form-layout">
        <div data-slot="contact-form-info">
          <h2>{state().title}</h2>
          <p>{state().subtitle}</p>
          <dl>
            <For each={state().details} keyed={(d: any) => d.id}>
              {(d$: () => any) => (
                <div><dt>{d$().label}</dt><dd>{d$().value}</dd></div>
              )}
            </For>
          </dl>
        </div>
        <Show when={!state().sent} fallback={<div data-slot="contact-form-sent" role="status">
          <span data-slot="cta-email-check" aria-hidden="true"></span>
          <b>Message sent</b>
          <p>Thanks for writing. We reply within one working day.</p>
          <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.reset()}>Send another</button>
        </div>}>
          <form data-slot="contact-form-form" novalidate="">
            <label data-slot="contact-form-field">
              <span>Name</span>
              <input name="name" autocomplete="name" data-slot="input" aria-invalid={state().errors.name ? 'true' : undefined} />
              <small>{state().errors.name}</small>
            </label>
            <label data-slot="contact-form-field">
              <span>Email</span>
              <input name="email" type="email" autocomplete="email" data-slot="input" aria-invalid={state().errors.email ? 'true' : undefined} />
              <small>{state().errors.email}</small>
            </label>
            <label data-slot="contact-form-field">
              <span>Message</span>
              <textarea name="message" data-slot="textarea" aria-invalid={state().errors.message ? 'true' : undefined}></textarea>
              <small>{state().errors.message}</small>
            </label>
            <button type="submit" data-slot="button" data-variant="solid" disabled={state().sending}>{state().sending ? 'Sending…' : 'Send message'}</button>
          </form>
        </Show>
      </div>
    </section>
  )
}
