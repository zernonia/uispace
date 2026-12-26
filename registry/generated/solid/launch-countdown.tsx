// Generated from registry/launch-countdown/launch-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown: a flip clock to the date, the people waiting, and an email form that adds you.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function LaunchCountdown(props: LaunchCountdownProps) {
  const controller = createLaunchCountdown({
    heading: props.heading,
    subheading: props.subheading,
    to: props.to,
    days: props.days,
    people: props.people,
    count: props.count,
    button: props.button,
    onJoin: (event) => props.onJoin?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.to, (value) => controller.setTo(value))
  createEffect(() => props.days, (value) => controller.setDays(value))
  createEffect(() => props.people, (value) => controller.setPeople(value))
  createEffect(() => props.count, (value) => controller.setCount(value))
  createEffect(() => props.button, (value) => controller.setButton(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'launch-countdown', controller: controller, agent: {'actions':{'join':'Join the waitlist: pass the email address.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="launch-countdown" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <FlipClock to={state().to} />
      <Show when={state().joined} fallback={<form data-slot="launch-countdown-form" novalidate="">
        <input data-slot="input" type="email" name="email" placeholder="you@company.com" aria-label="Email" autocomplete="email" />
        <button type="submit" data-slot="button" data-variant="solid">{state().button}</button>
      </form>}>
        <p data-slot="launch-countdown-thanks" role="status">{state().thanks}</p>
      </Show>
      <Show when={state().error}>
        <p data-slot="launch-countdown-error" role="alert">{state().error}</p>
      </Show>
      <div data-slot="launch-countdown-people">
        <AvatarStack items={state().people} max={5} />
        <small>{state().countText}</small>
      </div>
    </section>
  )
}
