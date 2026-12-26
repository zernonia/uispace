// Generated from registry/footer-newsletter/footer-newsletter.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer led by a newsletter sign-up that shakes on a bad address and thanks you on a good one, then link columns and a back-to-top button.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFooterNewsletter, type FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export interface FooterNewsletterProps {
  brand: string
  tagline?: string
  columns: FooterColumn[]
  note?: string
  heading?: string
  text?: string
  placeholder?: string
  onSubscribe?: (event: { email: string }) => void
  onNavigate?: (event: { label: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function FooterNewsletter(props: FooterNewsletterProps) {
  const controller = createFooterNewsletter({
    brand: props.brand,
    tagline: props.tagline,
    columns: props.columns,
    note: props.note,
    heading: props.heading,
    text: props.text,
    placeholder: props.placeholder,
    onSubscribe: (event) => props.onSubscribe?.(event),
    onNavigate: (event) => props.onNavigate?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['footer']

  createEffect(() => props.brand, (value) => controller.setBrand(value))
  createEffect(() => props.tagline, (value) => controller.setTagline(value))
  createEffect(() => props.columns, (value) => controller.setColumns(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'footer-newsletter', controller: controller, agent: {'actions':{'navigate':'Follow a footer link: pass its label.','top':'Scroll back to the top of the page.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <footer data-slot="footer-newsletter" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="footer-newsletter-signup">
        <div>
          <h2>{state().heading}</h2>
          <Show when={state().text}>
            <p>{state().text}</p>
          </Show>
        </div>
        <Show when={!state().done} fallback={<p data-slot="footer-newsletter-thanks" role="status">
          <i aria-hidden="true"></i>
          Thanks! Check your inbox to confirm.
        </p>}>
          <form data-slot="footer-newsletter-form" novalidate="">
            <input type="email" name="email" autocomplete="email" aria-label="Email address" placeholder={state().placeholder} aria-invalid={state().error ? 'true' : undefined} />
            <button type="submit" data-slot="button" data-variant="solid">Subscribe</button>
            <small aria-live="polite">{state().error}</small>
          </form>
        </Show>
      </div>
      <div data-slot="footer-newsletter-links">
        <div data-slot="footer-newsletter-brand">
          <p>
            <i aria-hidden="true">{state().mark}</i>
            <b>{state().brand}</b>
          </p>
          <p>{state().tagline}</p>
        </div>
        <For each={state().columns} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <nav aria-label={c$().title} style={{ '--i': c$().i }}>
              <h3>{c$().title}</h3>
              <ul>
                <For each={c$().links} keyed={(l: any) => l.id}>
                  {(l$: () => any) => (
                    <li>
                      <button type="button" onClick={() => controller.navigate(l$().t)}>{l$().t}</button>
                    </li>
                  )}
                </For>
              </ul>
            </nav>
          )}
        </For>
      </div>
      <div data-slot="footer-newsletter-bottom">
        <small>
          {'© '}
          {state().year}
          {' '}
          {state().brand}
          <Show when={state().note}>
            <span>{' · '}{state().note}</span>
          </Show>
        </small>
        <button type="button" data-slot="footer-newsletter-top" onClick={() => controller.top()}>Back to top<i aria-hidden="true"></i></button>
      </div>
    </footer>
  )
}
