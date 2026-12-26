// Generated from registry/dashboard-uptime/dashboard-uptime.spec.mjs: edit the spec, then run `pnpm generate`.
// Uptime at a glance: the overall status and figures, bars per service and a response-time chart.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DashboardUptime(props: DashboardUptimeProps) {
  const controller = createDashboardUptime({
    heading: props.heading,
    subheading: props.subheading,
    services: props.services,
    latency: props.latency,
    status: props.status,
    label: props.label,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.services, (value) => controller.setServices(value))
  createEffect(() => props.latency, (value) => controller.setLatency(value))
  createEffect(() => props.status, (value) => controller.setStatus(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-uptime', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-uptime" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="dashboard-uptime-top">
        <Status status={state().status} label={state().label} />
        <dl data-slot="block-figures">
          <For each={state().figures} keyed={(f: any) => f.id}>
            {(f$: () => any) => (
              <div><dt>{f$().label}</dt><dd>{f$().value}</dd></div>
            )}
          </For>
        </dl>
      </div>
      <div data-slot="dashboard-uptime-grid">
        <UptimeBars services={state().services} />
        <article data-slot="block-panel" data-panel="latency">
          <header data-slot="block-panel-head"><h3>Response time (ms)</h3></header>
          <LineChart data={state().latency} />
        </article>
      </div>
    </section>
  )
}
