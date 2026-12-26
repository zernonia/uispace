// Generated from registry/column-chart/column-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns for several series, grouped or stacked: they grow in turn, spring to new values, re-flow when a series is hidden, and show every value for the group under the pointer.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createColumnChart, type ChartSeries, type ChartRow } from '@uispace/core/column-chart'

export interface ColumnChartProps {
  series: ChartSeries[]
  data: ChartRow[]
  stacked?: boolean
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function ColumnChart(props: ColumnChartProps) {
  const controller = createColumnChart({
    series: props.series,
    data: props.data,
    stacked: props.stacked,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.series, (value) => controller.setSeries(value))
  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.stacked, (value) => controller.setStacked(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'column-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="column-chart" data-us="" ref={root} data-stacked={state().stacked ? '' : undefined} class={props.class}>
      <div data-slot="column-chart-legend" role="group" aria-label="Series">
        <For each={state().legend} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <button type="button" data-slot="column-chart-legend-item" aria-pressed={l$().on ? 'true' : 'false'} onClick={() => controller.toggle(l$().id)} style={{ '--c': l$().color }}>
              <span data-slot="column-chart-swatch" aria-hidden="true"></span>
              {l$().label}
            </button>
          )}
        </For>
      </div>
      <div data-slot="column-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="column-chart-tick" aria-hidden="true" style={{ '--y': tick$().y + '%' }}>{tick$().label}</span>
          )}
        </For>
        <div data-slot="column-chart-groups" aria-hidden="true">
          <For each={state().groups} keyed={(g: any) => g.id}>
            {(g$: () => any) => (
              <div data-slot="column-chart-group" data-active={g$().active ? '' : undefined} data-dim={g$().dim ? '' : undefined} style={{ '--i': g$().index }}>
                <div data-slot="column-chart-bars">
                  <For each={g$().bars} keyed={(b: any) => b.id}>
                    {(b$: () => any) => (
                      <span data-slot="column-chart-bar" data-off={b$().on ? undefined : ''} style={{ '--c': b$().color, '--h': b$().h, '--b': b$().b, '--j': b$().index }}></span>
                    )}
                  </For>
                </div>
                <span data-slot="column-chart-label">{g$().label}</span>
              </div>
            )}
          </For>
        </div>
        <Show when={state().tip}>
          <div data-slot="column-chart-tip" aria-hidden="true" data-side={state().tip?.side ?? 'right'} style={{ '--x': (state().tip?.x ?? 0) + '%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <For each={(state().tip?.rows ?? [])} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <p data-slot="column-chart-tip-row" style={{ '--c': r$().color }}>
                  <i aria-hidden="true"></i>
                  <span>{r$().label}</span>
                  <b>{r$().value}</b>
                </p>
              )}
            </For>
          </div>
        </Show>
      </div>
    </figure>
  )
}
