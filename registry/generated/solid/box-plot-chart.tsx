// Generated from registry/box-plot-chart/box-plot-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// The spread of each group: quartile boxes open out from the median, whiskers reach the furthest points within range, outliers sit as dots, and the group under the pointer lists its five numbers.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createBoxPlotChart, type BoxGroup } from '@uispace/core/box-plot-chart'

export interface BoxPlotChartProps {
  data: BoxGroup[]
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function BoxPlotChart(props: BoxPlotChartProps) {
  const controller = createBoxPlotChart({
    data: props.data,
    label: props.label,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'box-plot-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="box-plot-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="box-plot-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="box-plot-chart-tick" aria-hidden="true" style={{ '--y': tick$().y + '%' }}>{tick$().label}</span>
          )}
        </For>
        <div data-slot="box-plot-chart-groups" aria-hidden="true">
          <For each={state().boxes} keyed={(b: any) => b.id}>
            {(b$: () => any) => (
              <div data-slot="box-plot-chart-group" data-active={b$().active ? '' : undefined} data-dim={b$().dim ? '' : undefined} style={{ '--c': b$().color, '--i': b$().index, '--max': b$().max, '--q3': b$().q3, '--median': b$().median, '--q1': b$().q1, '--min': b$().min }}>
                <span data-slot="box-plot-chart-whisker"></span>
                <span data-slot="box-plot-chart-box"></span>
                <span data-slot="box-plot-chart-median"></span>
                <For each={b$().outliers} keyed={(o: any) => o.id}>
                  {(o$: () => any) => (
                    <span data-slot="box-plot-chart-outlier" style={{ '--y': o$().y }}></span>
                  )}
                </For>
                <span data-slot="box-plot-chart-label">{b$().label}</span>
              </div>
            )}
          </For>
        </div>
        <Show when={state().tip}>
          <div data-slot="box-plot-chart-tip" aria-hidden="true" data-side={state().tip?.side ?? 'right'} style={{ '--x': (state().tip?.x ?? 0) + '%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <For each={(state().tip?.rows ?? [])} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <p data-slot="box-plot-chart-tip-row"><span>{r$().label}</span><b>{r$().value}</b></p>
              )}
            </For>
            <Show when={state().tip?.extra}>
              <em>{state().tip?.extra ?? ''}</em>
            </Show>
          </div>
        </Show>
      </div>
      <Show when={state().label}>
        <figcaption data-slot="box-plot-chart-caption">{state().label}</figcaption>
      </Show>
    </figure>
  )
}
