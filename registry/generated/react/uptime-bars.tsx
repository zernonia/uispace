'use client'
// Generated from registry/uptime-bars/uptime-bars.spec.mjs: edit the spec, then run `pnpm generate`.
// A status page’s uptime: a bar per day per service that rises in one after another and tells its day and state on hover or focus.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createUptimeBars, type Service } from '@uispace/core/uptime-bars'

export interface UptimeBarsProps {
  services: Service[]
  label?: string

  /** Added to the root element's classes. */
  className?: string
}

export function UptimeBars(props: UptimeBarsProps) {
  const [controller] = useState(() => createUptimeBars({ services: props.services, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setServices(props.services), [controller, props.services])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'uptime-bars', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="uptime-bars" data-us="" ref={root} data-visible={state.visible ? '' : undefined} data-warm={state.warm ? '' : undefined} className={props.className}>
      <header data-slot="uptime-bars-head" data-ok={state.ok ? '' : undefined}><span aria-hidden="true"></span><b>{state.all}</b></header>
      {state.services.map((s) => (
        <div key={s.id} data-slot="uptime-bars-service">
          <p data-slot="uptime-bars-name">
            <b>{s.name}</b>
            <span data-state={s.state}>{s.stateText}</span>
          </p>
          <ol data-slot="uptime-bars-days" aria-label={s.name + ', ' + s.uptime}>
            {s.days.map((d) => (
              <li key={d.id} data-slot="uptime-bars-day" tabIndex={0} data-day={d.d} aria-label={d.tip} onPointerEnter={() => controller.hover(d.key)} onFocus={() => controller.hover(d.key)} onPointerLeave={() => controller.leave()} onBlur={() => controller.leave()} style={{ '--i': d.i } as CSSProperties}>
                {d.on ? (
                  <span data-slot="uptime-bars-tip" role="tooltip">{d.tip}</span>
                ) : null}
              </li>
            ))}
          </ol>
          <p data-slot="uptime-bars-foot">
            <small>{s.span}</small>
            <small>{s.uptime}</small>
            <small>Today</small>
          </p>
        </div>
      ))}
    </section>
  )
}
