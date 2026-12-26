// Generated from registry/heatmap-chart/heatmap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Days as a grid of weeks shaded by value, like a contribution graph: columns ripple in, and the day under the pointer or the arrow keys shows its date and value.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeatmapChart, type HeatDatum } from '@uispace/core/heatmap-chart'

export interface HeatmapChartProps {
  data: HeatDatum[]
  unit?: string
  levels?: number
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function HeatmapChart(props: HeatmapChartProps) {
  const controller = createHeatmapChart({
    data: props.data,
    unit: props.unit,
    levels: props.levels,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.unit, (value) => controller.setUnit(value))
  createEffect(() => props.levels, (value) => controller.setLevels(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'heatmap-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="heatmap-chart" data-us="" ref={root} data-shown={state().shown ? '' : undefined} class={props.class} style={{ '--weeks': state().weeks }}>
      <div data-slot="heatmap-chart-scroll">
        <div data-slot="heatmap-chart-months" aria-hidden="true">
          <For each={state().months} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <span style={{ '--col': m$().col }}>{m$().label}</span>
            )}
          </For>
        </div>
        <div data-slot="heatmap-chart-body">
          <div data-slot="heatmap-chart-days" aria-hidden="true">
            <span></span>
            <span>Mon</span>
            <span></span>
            <span>Wed</span>
            <span></span>
            <span>Fri</span>
            <span></span>
          </div>
          <div data-slot="heatmap-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
            <For each={state().cells} keyed={(c: any) => c.id}>
              {(c$: () => any) => (
                <span data-slot="heatmap-chart-cell" aria-hidden="true" data-level={c$().level} data-active={c$().active ? '' : undefined} style={{ '--col': c$().col, '--row': c$().row, '--p': c$().p, '--delay': c$().delay }}></span>
              )}
            </For>
            <Show when={state().tip}>
              <div data-slot="heatmap-chart-tip" aria-hidden="true" data-side={state().tip?.side ?? 'right'} style={{ '--col': state().tip?.col ?? 1, '--row': state().tip?.row ?? 1 }}>
                <b>{state().tip?.text ?? ''}</b>
                <small>{state().tip?.date ?? ''}</small>
              </div>
            </Show>
          </div>
        </div>
      </div>
      <figcaption data-slot="heatmap-chart-footer">
        <span>{state().total}</span>
        <span data-slot="heatmap-chart-key" aria-hidden="true">
          Less
          <For each={state().scale} keyed={(k: any) => k.id}>
            {(k$: () => any) => (
              <i style={{ '--p': k$().p }}></i>
            )}
          </For>
          More
        </span>
      </figcaption>
    </figure>
  )
}
