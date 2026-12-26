// Generated from registry/line-chart/line-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A line that draws itself in over a soft area, with a crosshair and value that follow the pointer or the arrow keys.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createLineChart, type ChartDatum } from '@uispace/core/line-chart'

export interface LineChartProps {
  data: ChartDatum[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function LineChart(props: LineChartProps) {
  const controller = createLineChart({
    data: props.data,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'line-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="line-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="line-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="line-chart-tick" aria-hidden="true" style={{ '--y': tick$().y + '%' }}>{tick$().label}</span>
          )}
        </For>
        <svg data-slot="line-chart-svg" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient x1="0" y1="0" x2="0" y2="1" id={state().grad}>
              <stop data-slot="line-chart-stop-top" offset="0"></stop>
              <stop data-slot="line-chart-stop-bottom" offset="1"></stop>
            </linearGradient>
          </defs>
          <path data-slot="line-chart-area" d={state().area} fill={state().fill}></path>
          <path data-slot="line-chart-line" d={state().line}></path>
        </svg>
        <Show when={state().tip}>
          <div data-slot="line-chart-cursor" aria-hidden="true" style={{ '--x': (state().tip?.x ?? 0) + '%', '--y': (state().tip?.y ?? 0) + '%' }}>
            <span data-slot="line-chart-dot"></span>
            <span data-slot="line-chart-tip">
              <small>{state().tip?.label ?? ''}</small>
              <b>{state().tip?.value ?? ''}</b>
            </span>
          </div>
        </Show>
      </div>
      <div data-slot="line-chart-labels" aria-hidden="true">
        <For each={state().labels} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <span data-slot="line-chart-label" style={{ '--x': l$().x + '%' }}>{l$().label}</span>
          )}
        </For>
      </div>
    </figure>
  )
}
