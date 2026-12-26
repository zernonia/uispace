'use client'
// Generated from registry/contact-split/contact-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact in two halves: ways to reach the team over a map with a bouncing pin, and a form with topic chips that turns into a thank-you once sent.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createContactSplit, type ContactWay } from '@uispace/core/blocks/contact-split'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

export interface ContactSplitProps {
  heading: string
  subheading?: string
  ways: ContactWay[]
  topics?: string[]
  city?: string
  onSend?: (event: { topic: string; name: string; email: string; message: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ContactSplit(props: ContactSplitProps) {
  const [controller] = useState(() => createContactSplit({ heading: props.heading, subheading: props.subheading, ways: props.ways, topics: props.topics, city: props.city }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSend: props.onSend })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setWays(props.ways), [controller, props.ways])
  useEffect(() => controller.setTopics(props.topics), [controller, props.topics])
  useEffect(() => controller.setCity(props.city), [controller, props.city])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'contact-split', controller: controller, agent: {'actions':{'topic':'Choose a topic chip: pass its text.','again':'Clear the form to send another message.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="contact-split" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="contact-split-card">
        <div data-slot="contact-split-info">
          <h2>{state.heading}</h2>
          <p>{state.subheading}</p>
          <dl>
            {state.ways.map((w) => (
              <div key={w.id} data-way={w.id} style={{ '--i': w.i } as CSSProperties}><dt>{w.label}</dt><dd>{w.value}</dd></div>
            ))}
          </dl>
          <div data-slot="contact-split-map" aria-hidden="true">
            <i></i>
            {state.city ? (
              <span>{state.city}</span>
            ) : null}
          </div>
        </div>
        <div data-slot="contact-split-side">
          {!state.done ? (
            <form data-slot="contact-split-form" noValidate>
              <RadioGroup data-part="contact-split-topics" data-variant="chips" aria-label="Topic" value={state.topicPick} onValueChange={($value: any) => controller.topic($value)}>
                {state.topics.map((t) => (
                  <Radio key={t.id} value={t.id}>{t.t}</Radio>
                ))}
              </RadioGroup>
              <label><span>Name</span><input name="name" autoComplete="name" /></label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" />
              </label>
              <label><span>Message</span><textarea name="message"></textarea></label>
              <p data-slot="contact-split-error" aria-live="polite">{state.error}</p>
              <button type="submit" data-slot="button" data-variant="solid" disabled={state.busy}>
                {state.busy ? (
                  <span>Sending…</span>
                ) : (
                  <span>Send message</span>
                )}
              </button>
            </form>
          ) : (
            <div data-slot="contact-split-done" role="status">
              <span data-slot="contact-split-plane" aria-hidden="true"></span>
              <h3>{'Thanks, '}{state.name}!</h3>
              <p>We usually reply within a working day.</p>
              <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.again()}>Send another</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
