// Generated from registry/cta-email/cta-email.spec.mjs: edit the spec, then run `pnpm generate`.
// A call to action with an email field that checks the address, shakes when it is wrong and turns into a thank-you with a drawn check.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createCtaEmail } from '@uispace/core/blocks/cta-email'

export interface CtaEmailProps {
  title: string
  subtitle?: string
  placeholder?: string
  button?: string
  onSubscribe?: (event: { email: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CtaEmail(props: CtaEmailProps) {
  const controller = createCtaEmail({
    title: props.title,
    subtitle: props.subtitle,
    placeholder: props.placeholder,
    button: props.button,
    onSubscribe: (event) => props.onSubscribe?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  createEffect(() => props.button, (value) => controller.setButton(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-email', controller: controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="cta-email" data-block="" data-us="" ref={root} data-done={state().done ? '' : undefined} class={props.class}>
      <div data-slot="cta-email-panel">
        <h2>{state().title}</h2>
        <p>{state().subtitle}</p>
        <Show when={!state().done} fallback={<p data-slot="cta-email-done" role="status">
          <span data-slot="cta-email-check" aria-hidden="true"></span>
          {'You’re on the list. We sent a confirmation to '}
          <b>{state().email}</b>
          .
        </p>}>
          <form data-slot="cta-email-form" novalidate="">
            <input data-slot="cta-email-input" type="email" name="email" autocomplete="email" aria-label="Email address" placeholder={state().placeholder} aria-invalid={state().error ? 'true' : undefined} />
            <button type="submit" data-slot="button" data-variant="solid">{state().button}</button>
          </form>
        </Show>
        <p data-slot="cta-email-error" aria-live="polite">{state().error}</p>
      </div>
    </section>
  )
}
