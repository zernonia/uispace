'use client'
// Generated from registry/dashboard-uptime/dashboard-uptime.spec.mjs: edit the spec, then run `pnpm generate`.
// Uptime at a glance: the overall status and figures, bars per service and a response-time chart.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDashboardUptime, type Service, type ChartDatum, type StatusKind } from '@uispace/core/blocks/dashboard-uptime'
import { Status } from './status'
import { UptimeBars } from './uptime-bars'
import { LineChart } from './line-chart'

export interface DashboardUptimeProps {
  heading?: string
  subheading?: string
  services: Service[]
  latency: ChartDatum[]
  status?: StatusKind
  label?: string

  /** Added to the root element's classes. */
  className?: string
}

export function DashboardUptime(props: DashboardUptimeProps) {
  const [controller] = useState(() => createDashboardUptime({ heading: props.heading, subheading: props.subheading, services: props.services, latency: props.latency, status: props.status, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setServices(props.services), [controller, props.services])
  useEffect(() => controller.setLatency(props.latency), [controller, props.latency])
  useEffect(() => controller.setStatus(props.status), [controller, props.status])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-uptime', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-uptime" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="dashboard-uptime-top">
        <Status status={state.status} label={state.label} />
        <dl data-slot="block-figures">
          {state.figures.map((f) => (
            <div key={f.id}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </div>
      <div data-slot="dashboard-uptime-grid">
        <UptimeBars services={state.services} />
        <article data-slot="block-panel" data-panel="latency">
          <header data-slot="block-panel-head"><h3>Response time (ms)</h3></header>
          <LineChart data={state.latency} />
        </article>
      </div>
    </section>
  )
}
