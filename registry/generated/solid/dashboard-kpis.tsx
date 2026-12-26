// Generated from registry/dashboard-kpis/dashboard-kpis.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of metric cards for a dashboard: numbers count up as it appears, each with its change and a sparkline of the trend.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createDashboardKpis, type Kpi } from '@uispace/core/blocks/dashboard-kpis'
import { Sparkline } from './sparkline'

export interface DashboardKpisProps {
  heading?: string
  items: Kpi[]

  /** Added to the root element's classes. */
  class?: string
}

export function DashboardKpis(props: DashboardKpisProps) {
  const controller = createDashboardKpis({
    heading: props.heading,
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-kpis', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-kpis" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <h2 data-slot="dashboard-heading">{state().heading}</h2>
      </Show>
      <ul data-slot="dashboard-kpis-list">
        <For each={state().items} keyed={(k: any) => k.id}>
          {(k$: () => any) => (
            <li data-slot="dashboard-kpis-card" style={{ '--i': k$().index }}>
              <p data-slot="dashboard-kpis-label">{k$().label}</p>
              <p data-slot="dashboard-kpis-value">
                <span data-slot="sr-only">{k$().final}</span>
                <span aria-hidden="true">{k$().text}</span>
              </p>
              <div data-slot="dashboard-kpis-foot">
                <p data-slot="dashboard-delta" data-up={k$().good ? '' : undefined}>
                  <span aria-hidden="true">{k$().delta}</span>
                  <span data-slot="sr-only">{k$().deltaLabel}</span>
                </p>
                <Sparkline data={k$().trend} label={k$().label} tone={k$().tone} />
              </div>
              <Show when={k$().hint}>
                <p data-slot="dashboard-kpis-hint">{k$().hint}</p>
              </Show>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
