'use client'
// Generated from registry/logos-marquee/logos-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Customer names in a strip that scrolls on its own, fading at both edges and pausing under the pointer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createLogosMarquee, type Logo } from '@uispace/core/blocks/logos-marquee'

export interface LogosMarqueeProps {
  heading?: string
  logos: Logo[]
  duration?: number

  /** Added to the root element's classes. */
  className?: string
}

export function LogosMarquee(props: LogosMarqueeProps) {
  const [controller] = useState(() => createLogosMarquee({ heading: props.heading, logos: props.logos, duration: props.duration }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setLogos(props.logos), [controller, props.logos])
  useEffect(() => controller.setDuration(props.duration), [controller, props.duration])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'logos-marquee', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="logos-marquee" data-block="" data-us="" ref={root} className={props.className} style={{ '--duration': state.duration } as CSSProperties}>
      {state.heading ? (
        <p data-slot="logos-marquee-heading">{state.heading}</p>
      ) : null}
      <div data-slot="logos-marquee-viewport">
        <ul data-slot="logos-marquee-track">
          {state.cells.map((c) => (
            <li key={c.id} data-slot="logos-marquee-logo" aria-hidden={c.copy ? 'true' : undefined}>
              {c.src ? (
                <img data-slot="logo-image" draggable="false" decoding="async" src={c.src} alt={c.name} />
              ) : (
                <span data-slot="logo-mark">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d={c.mark}></path></svg>
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
