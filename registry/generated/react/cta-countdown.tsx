'use client'
// Generated from registry/cta-countdown/cta-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown whose digits roll as they change, with a button; when the time comes it turns into a "we’re live" line.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCtaCountdown } from '@uispace/core/blocks/cta-countdown'

export interface CtaCountdownProps {
  title: string
  subtitle?: string
  until: number | string
  button?: string
  live?: string
  onAction?: (event: { live: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CtaCountdown(props: CtaCountdownProps) {
  const [controller] = useState(() => createCtaCountdown({ title: props.title, subtitle: props.subtitle, until: props.until, button: props.button, live: props.live }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setUntil(props.until), [controller, props.until])
  useEffect(() => controller.setButton(props.button), [controller, props.button])
  useEffect(() => controller.setLive(props.live), [controller, props.live])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'cta-countdown', controller: controller, agent: {'actions':{'act':'Follow the button.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="cta-countdown" data-block="" data-us="" ref={root} data-done={state.done ? '' : undefined} className={props.className}>
      <div data-slot="cta-countdown-panel">
        <h2>{state.title}</h2>
        <p>{state.subtitle}</p>
        {!state.done ? (
          <div data-slot="cta-countdown-clock">
            <p data-slot="sr-only">{'Starts in ' + state.spoken}</p>
            {state.units.map((u) => (
              <div key={u.id} data-slot="cta-countdown-unit" aria-hidden="true">
                <span data-slot="cta-countdown-digits">
                  {u.digits.map((d) => (
                    <span key={d.id} data-slot="cta-countdown-digit">{d.d}</span>
                  ))}
                </span>
                <span data-slot="cta-countdown-label">{u.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <p data-slot="cta-countdown-live" role="status">{state.live}</p>
        )}
        <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.act()}>{state.button}</button>
      </div>
    </section>
  )
}
