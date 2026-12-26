'use client'
// Generated from registry/footer-newsletter/footer-newsletter.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer led by a newsletter sign-up that shakes on a bad address and thanks you on a good one, then link columns and a back-to-top button.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function FooterNewsletter(props: FooterNewsletterProps) {
  const [controller] = useState(() => createFooterNewsletter({ brand: props.brand, tagline: props.tagline, columns: props.columns, note: props.note, heading: props.heading, text: props.text, placeholder: props.placeholder }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['footer']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSubscribe: props.onSubscribe, onNavigate: props.onNavigate })
  })
  useEffect(() => controller.setBrand(props.brand), [controller, props.brand])
  useEffect(() => controller.setTagline(props.tagline), [controller, props.tagline])
  useEffect(() => controller.setColumns(props.columns), [controller, props.columns])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'footer-newsletter', controller: controller, agent: {'actions':{'navigate':'Follow a footer link: pass its label.','top':'Scroll back to the top of the page.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <footer data-slot="footer-newsletter" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="footer-newsletter-signup">
        <div>
          <h2>{state.heading}</h2>
          {state.text ? (
            <p>{state.text}</p>
          ) : null}
        </div>
        {!state.done ? (
          <form data-slot="footer-newsletter-form" noValidate>
            <input type="email" name="email" autoComplete="email" aria-label="Email address" placeholder={state.placeholder} aria-invalid={state.error ? 'true' : undefined} />
            <button type="submit" data-slot="button" data-variant="solid">Subscribe</button>
            <small aria-live="polite">{state.error}</small>
          </form>
        ) : (
          <p data-slot="footer-newsletter-thanks" role="status">
            <i aria-hidden="true"></i>
            Thanks! Check your inbox to confirm.
          </p>
        )}
      </div>
      <div data-slot="footer-newsletter-links">
        <div data-slot="footer-newsletter-brand">
          <p><i aria-hidden="true">{state.mark}</i><b>{state.brand}</b></p>
          <p>{state.tagline}</p>
        </div>
        {state.columns.map((c) => (
          <nav key={c.id} aria-label={c.title} style={{ '--i': c.i } as CSSProperties}>
            <h3>{c.title}</h3>
            <ul>
              {c.links.map((l) => (
                <li key={l.id}>
                  <button type="button" onClick={() => controller.navigate(l.t)}>{l.t}</button>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div data-slot="footer-newsletter-bottom">
        <small>
          {'© '}
          {state.year}
          {' '}
          {state.brand}
          {state.note ? (
            <span>{' · '}{state.note}</span>
          ) : null}
        </small>
        <button type="button" data-slot="footer-newsletter-top" onClick={() => controller.top()}>Back to top<i aria-hidden="true"></i></button>
      </div>
    </footer>
  )
}
