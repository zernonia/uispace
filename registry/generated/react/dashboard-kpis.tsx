'use client'
// Generated from registry/dashboard-kpis/dashboard-kpis.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of metric cards for a dashboard: numbers count up as it appears, each with its change and a sparkline of the trend.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createDashboardKpis, type Kpi } from '@uispace/core/blocks/dashboard-kpis'
import { Sparkline } from './sparkline'

export interface DashboardKpisProps {
  heading?: string
  items: Kpi[]

  /** Added to the root element's classes. */
  className?: string
}

export function DashboardKpis(props: DashboardKpisProps) {
  const [controller] = useState(() => createDashboardKpis({ heading: props.heading, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-kpis', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-kpis" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <h2 data-slot="dashboard-heading">{state.heading}</h2>
      ) : null}
      <ul data-slot="dashboard-kpis-list">
        {state.items.map((k) => (
          <li key={k.id} data-slot="dashboard-kpis-card" style={{ '--i': k.index } as CSSProperties}>
            <p data-slot="dashboard-kpis-label">{k.label}</p>
            <p data-slot="dashboard-kpis-value">
              <span data-slot="sr-only">{k.final}</span>
              <span aria-hidden="true">{k.text}</span>
            </p>
            <div data-slot="dashboard-kpis-foot">
              <p data-slot="dashboard-delta" data-up={k.good ? '' : undefined}>
                <span aria-hidden="true">{k.delta}</span>
                <span data-slot="sr-only">{k.deltaLabel}</span>
              </p>
              <Sparkline data={k.trend} label={k.label} tone={k.tone} />
            </div>
            {k.hint ? (
              <p data-slot="dashboard-kpis-hint">{k.hint}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}
