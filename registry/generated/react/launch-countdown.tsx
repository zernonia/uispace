'use client'
// Generated from registry/launch-countdown/launch-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown: a flip clock to the date, the people waiting, and an email form that adds you.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createLaunchCountdown, type Avatar } from '@uispace/core/blocks/launch-countdown'
import { FlipClock } from './flip-clock'
import { AvatarStack } from './avatar-stack'

export interface LaunchCountdownProps {
  heading?: string
  subheading?: string
  to?: number
  days?: number
  people?: Avatar[]
  count?: number
  button?: string
  onJoin?: (event: { email: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function LaunchCountdown(props: LaunchCountdownProps) {
  const [controller] = useState(() => createLaunchCountdown({ heading: props.heading, subheading: props.subheading, to: props.to, days: props.days, people: props.people, count: props.count, button: props.button }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onJoin: props.onJoin })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setTo(props.to), [controller, props.to])
  useEffect(() => controller.setDays(props.days), [controller, props.days])
  useEffect(() => controller.setPeople(props.people), [controller, props.people])
  useEffect(() => controller.setCount(props.count), [controller, props.count])
  useEffect(() => controller.setButton(props.button), [controller, props.button])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'launch-countdown', controller: controller, agent: {'actions':{'join':'Join the waitlist: pass the email address.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="launch-countdown" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <FlipClock to={state.to} />
      {state.joined ? (
        <p data-slot="launch-countdown-thanks" role="status">{state.thanks}</p>
      ) : (
        <form data-slot="launch-countdown-form" noValidate>
          <input data-slot="input" type="email" name="email" placeholder="you@company.com" aria-label="Email" autoComplete="email" />
          <button type="submit" data-slot="button" data-variant="solid">{state.button}</button>
        </form>
      )}
      {state.error ? (
        <p data-slot="launch-countdown-error" role="alert">{state.error}</p>
      ) : null}
      <div data-slot="launch-countdown-people">
        <AvatarStack items={state.people} max={5} />
        <small>{state.countText}</small>
      </div>
    </section>
  )
}
