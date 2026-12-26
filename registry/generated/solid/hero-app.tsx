// Generated from registry/hero-app/hero-app.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for a phone app: store buttons beside a phone whose screens slide by on their own, pausing under the pointer, with dots to choose one.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroApp, type PhoneScreen } from '@uispace/core/blocks/hero-app'

export interface HeroAppProps {
  heading: string
  subheading?: string
  screens: PhoneScreen[]
  rating?: string
  interval?: number
  onStore?: (event: { store: 'apple' | 'google' }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroApp(props: HeroAppProps) {
  const controller = createHeroApp({
    heading: props.heading,
    subheading: props.subheading,
    screens: props.screens,
    rating: props.rating,
    interval: props.interval,
    onStore: (event) => props.onStore?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.screens, (value) => controller.setScreens(value))
  createEffect(() => props.rating, (value) => controller.setRating(value))
  createEffect(() => props.interval, (value) => controller.setInterval(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-app', controller: controller, agent: {'actions':{'show':'Show one phone screen by its index.','store':'Follow a store button: pass \'apple\' or \'google\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-app" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-app-copy">
        <h1>{state().heading}</h1>
        <p>{state().subheading}</p>
        <div data-slot="hero-app-stores">
          <button type="button" data-slot="hero-app-store" data-store="apple" onClick={() => controller.store('apple')}><small>Download on the</small><b>App Store</b></button>
          <button type="button" data-slot="hero-app-store" data-store="google" onClick={() => controller.store('google')}><small>Get it on</small><b>Google Play</b></button>
        </div>
        <Show when={state().rating}>
          <p data-slot="hero-app-rating"><span aria-hidden="true">★★★★★</span>{state().rating}</p>
        </Show>
      </div>
      <div data-slot="hero-app-stage">
        <div data-slot="hero-app-phone" role="group" aria-roledescription="carousel" aria-label="App screens">
          <div data-slot="hero-app-strip" style={{ '--shift': state().shift }}>
            <For each={state().screens} keyed={(s: any) => s.id}>
              {(s$: () => any) => (
                <div data-slot="hero-app-screen" aria-hidden={s$().on ? undefined : 'true'} style={{ '--hue': s$().hue }}>
                  <small>{s$().title}</small>
                  <b>{s$().stat}</b>
                  <span>{s$().label}</span>
                  <div data-slot="hero-app-bars" aria-hidden="true">
                    <For each={s$().bars} keyed={(b: any) => b.id}>
                      {(b$: () => any) => (
                        <i style={{ '--h': b$().h, '--j': b$().j }}></i>
                      )}
                    </For>
                  </div>
                  <div data-slot="hero-app-rows" aria-hidden="true"><i></i><i></i><i></i></div>
                </div>
              )}
            </For>
          </div>
        </div>
        <div data-slot="hero-app-dots">
          <For each={state().dots} keyed={(d: any) => d.id}>
            {(d$: () => any) => (
              <button type="button" aria-label={d$().label} aria-current={d$().on ? 'true' : undefined} onClick={() => controller.show(d$().i)}></button>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
