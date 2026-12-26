'use client'
// Generated from registry/hero-waitlist/hero-waitlist.spec.mjs: edit the spec, then run `pnpm generate`.
// A waitlist hero: the email field shakes on a bad address and turns into your place in the queue, counted up, beside the people who joined before you.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeroWaitlist } from '@uispace/core/blocks/hero-waitlist'

export interface HeroWaitlistProps {
  heading: string
  subheading?: string
  badge?: string
  count?: number
  avatars?: string[]
  button?: string
  onJoin?: (event: { email: string; position: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroWaitlist(props: HeroWaitlistProps) {
  const [controller] = useState(() => createHeroWaitlist({ heading: props.heading, subheading: props.subheading, badge: props.badge, count: props.count, avatars: props.avatars, button: props.button }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onJoin: props.onJoin })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setBadge(props.badge), [controller, props.badge])
  useEffect(() => controller.setCount(props.count), [controller, props.count])
  useEffect(() => controller.setAvatars(props.avatars), [controller, props.avatars])
  useEffect(() => controller.setButton(props.button), [controller, props.button])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-waitlist', controller: controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-waitlist" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} data-joined={state.joined ? '' : undefined} className={props.className}>
      <div data-slot="hero-waitlist-inner">
        {state.badge ? (
          <p data-slot="hero-waitlist-badge"><i aria-hidden="true"></i>{state.badge}</p>
        ) : null}
        <h1>{state.heading}</h1>
        <p data-slot="hero-waitlist-sub">{state.subheading}</p>
        {!state.joined ? (
          <form data-slot="hero-waitlist-form" noValidate>
            <input type="email" name="email" autoComplete="email" placeholder="you@company.com" aria-label="Email address" aria-invalid={state.error ? 'true' : undefined} />
            <button type="submit" data-slot="button" data-variant="solid">{state.button}</button>
          </form>
        ) : (
          <div data-slot="hero-waitlist-place" role="status">
            <span>You’re in. Your place in line</span>
            <b>{state.position}</b>
            <small>{'We’ll write to '}{state.email}{' when it’s your turn.'}</small>
            <button type="button" data-slot="hero-waitlist-undo" onClick={() => controller.reset()}>Use another email</button>
          </div>
        )}
        <p data-slot="hero-waitlist-error" aria-live="polite">{state.error}</p>
        <div data-slot="hero-waitlist-people">
          <span data-slot="hero-waitlist-avatars" aria-hidden="true">
            {state.avatars.map((a) => (
              <i key={a.id} style={{ '--i': a.i, '--hue': a.hue } as CSSProperties}>
                {a.img ? (
                  <img data-slot="hero-waitlist-image" alt="" draggable="false" decoding="async" src={a.img} />
                ) : null}
                {a.text}
              </i>
            ))}
          </span>
          <small>{state.people}</small>
        </div>
      </div>
    </section>
  )
}
