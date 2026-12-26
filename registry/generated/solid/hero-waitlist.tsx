// Generated from registry/hero-waitlist/hero-waitlist.spec.mjs: edit the spec, then run `pnpm generate`.
// A waitlist hero: the email field shakes on a bad address and turns into your place in the queue, counted up, beside the people who joined before you.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function HeroWaitlist(props: HeroWaitlistProps) {
  const controller = createHeroWaitlist({
    heading: props.heading,
    subheading: props.subheading,
    badge: props.badge,
    count: props.count,
    avatars: props.avatars,
    button: props.button,
    onJoin: (event) => props.onJoin?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.badge, (value) => controller.setBadge(value))
  createEffect(() => props.count, (value) => controller.setCount(value))
  createEffect(() => props.avatars, (value) => controller.setAvatars(value))
  createEffect(() => props.button, (value) => controller.setButton(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-waitlist', controller: controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-waitlist" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} data-joined={state().joined ? '' : undefined} class={props.class}>
      <div data-slot="hero-waitlist-inner">
        <Show when={state().badge}>
          <p data-slot="hero-waitlist-badge"><i aria-hidden="true"></i>{state().badge}</p>
        </Show>
        <h1>{state().heading}</h1>
        <p data-slot="hero-waitlist-sub">{state().subheading}</p>
        <Show when={!state().joined} fallback={<div data-slot="hero-waitlist-place" role="status">
          <span>You’re in. Your place in line</span>
          <b>{state().position}</b>
          <small>{'We’ll write to '}{state().email}{' when it’s your turn.'}</small>
          <button type="button" data-slot="hero-waitlist-undo" onClick={() => controller.reset()}>Use another email</button>
        </div>}>
          <form data-slot="hero-waitlist-form" novalidate="">
            <input type="email" name="email" autocomplete="email" placeholder="you@company.com" aria-label="Email address" aria-invalid={state().error ? 'true' : undefined} />
            <button type="submit" data-slot="button" data-variant="solid">{state().button}</button>
          </form>
        </Show>
        <p data-slot="hero-waitlist-error" aria-live="polite">{state().error}</p>
        <div data-slot="hero-waitlist-people">
          <span data-slot="hero-waitlist-avatars" aria-hidden="true">
            <For each={state().avatars} keyed={(a: any) => a.id}>
              {(a$: () => any) => (
                <i style={{ '--i': a$().i, '--hue': a$().hue }}>
                  <Show when={a$().img}>
                    <img data-slot="hero-waitlist-image" alt="" draggable="false" decoding="async" src={a$().img} />
                  </Show>
                  {a$().text}
                </i>
              )}
            </For>
          </span>
          <small>{state().people}</small>
        </div>
      </div>
    </section>
  )
}
