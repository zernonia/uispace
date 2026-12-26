'use client'
// Generated from registry/hero-app/hero-app.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for a phone app: store buttons beside a phone whose screens slide by on their own, pausing under the pointer, with dots to choose one.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeroApp, type PhoneScreen } from '@uispace/core/blocks/hero-app'

export interface HeroAppProps {
  heading: string
  subheading?: string
  screens: PhoneScreen[]
  rating?: string
  interval?: number
  onStore?: (event: { store: 'apple' | 'google' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroApp(props: HeroAppProps) {
  const [controller] = useState(() => createHeroApp({ heading: props.heading, subheading: props.subheading, screens: props.screens, rating: props.rating, interval: props.interval }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onStore: props.onStore })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setScreens(props.screens), [controller, props.screens])
  useEffect(() => controller.setRating(props.rating), [controller, props.rating])
  useEffect(() => controller.setInterval(props.interval), [controller, props.interval])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-app', controller: controller, agent: {'actions':{'show':'Show one phone screen by its index.','store':'Follow a store button: pass \'apple\' or \'google\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-app" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-app-copy">
        <h1>{state.heading}</h1>
        <p>{state.subheading}</p>
        <div data-slot="hero-app-stores">
          <button type="button" data-slot="hero-app-store" data-store="apple" onClick={() => controller.store('apple')}><small>Download on the</small><b>App Store</b></button>
          <button type="button" data-slot="hero-app-store" data-store="google" onClick={() => controller.store('google')}><small>Get it on</small><b>Google Play</b></button>
        </div>
        {state.rating ? (
          <p data-slot="hero-app-rating"><span aria-hidden="true">★★★★★</span>{state.rating}</p>
        ) : null}
      </div>
      <div data-slot="hero-app-stage">
        <div data-slot="hero-app-phone" role="group" aria-roledescription="carousel" aria-label="App screens">
          <div data-slot="hero-app-strip" style={{ '--shift': state.shift } as CSSProperties}>
            {state.screens.map((s) => (
              <div key={s.id} data-slot="hero-app-screen" aria-hidden={s.on ? undefined : 'true'} style={{ '--hue': s.hue } as CSSProperties}>
                <small>{s.title}</small>
                <b>{s.stat}</b>
                <span>{s.label}</span>
                <div data-slot="hero-app-bars" aria-hidden="true">
                  {s.bars.map((b) => (
                    <i key={b.id} style={{ '--h': b.h, '--j': b.j } as CSSProperties}></i>
                  ))}
                </div>
                <div data-slot="hero-app-rows" aria-hidden="true"><i></i><i></i><i></i></div>
              </div>
            ))}
          </div>
        </div>
        <div data-slot="hero-app-dots">
          {state.dots.map((d) => (
            <button key={d.id} type="button" aria-label={d.label} aria-current={d.on ? 'true' : undefined} onClick={() => controller.show(d.i)}></button>
          ))}
        </div>
      </div>
    </section>
  )
}
