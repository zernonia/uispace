// Generated from registry/bar-chart/bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars that grow in one after another on a rounded scale, with the value over the bar you point at.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createBarChart, type ChartDatum } from '@uispace/core/bar-chart'

export interface BarChartProps {
  data: ChartDatum[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function BarChart(props: BarChartProps) {
  const controller = createBarChart({
    data: props.data,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bar-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="bar-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="bar-chart-grid" aria-hidden="true">
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="bar-chart-tick">{tick$().label}</span>
          )}
        </For>
      </div>
      <div data-slot="bar-chart-bars" role="list">
        <For each={state().bars} keyed={(bar: any) => bar.id}>
          {(bar$: () => any) => (
            <div data-slot="bar-chart-col" role="listitem" tabindex="0" aria-label={bar$().aria} style={{ '--pct': bar$().pct, '--i': bar$().index }}>
              <span data-slot="bar-chart-bar" aria-hidden="true"><span data-slot="bar-chart-value">{bar$().value}</span></span>
              <span data-slot="bar-chart-label" aria-hidden="true">{bar$().label}</span>
            </div>
          )}
        </For>
      </div>
    </figure>
  )
}
