// Generated from registry/area-chart/area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as soft areas, stacked or overlapping: they grow from the baseline, morph to new data, hide from the legend, and a crosshair glides between points.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createAreaChart, type ChartSeries, type ChartRow } from '@uispace/core/area-chart'

export interface AreaChartProps {
  series: ChartSeries[]
  data: ChartRow[]
  stacked?: boolean
  curve?: 'smooth' | 'linear'
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function AreaChart(props: AreaChartProps) {
  const controller = createAreaChart({
    series: props.series,
    data: props.data,
    stacked: props.stacked,
    curve: props.curve,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.series, (value) => controller.setSeries(value))
  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.stacked, (value) => controller.setStacked(value))
  createEffect(() => props.curve, (value) => controller.setCurve(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'area-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="area-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="area-chart-legend" role="group" aria-label="Series">
        <For each={state().legend} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <button type="button" data-slot="area-chart-legend-item" aria-pressed={l$().on ? 'true' : 'false'} onClick={() => controller.toggle(l$().id)} style={{ '--c': l$().color }}>
              <span data-slot="area-chart-swatch" aria-hidden="true"></span>
              {l$().label}
            </button>
          )}
        </For>
      </div>
      <div data-slot="area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="area-chart-tick" aria-hidden="true" style={{ '--y': tick$().y + '%' }}>{tick$().label}</span>
          )}
        </For>
        <svg data-slot="area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <For each={state().paths} keyed={(p: any) => p.id}>
              {(p$: () => any) => (
                <linearGradient x1="0" y1="0" x2="0" y2="1" id={p$().grad} style={{ '--c': p$().color }}>
                  <stop data-slot="area-chart-stop-top" offset="0"></stop>
                  <stop data-slot="area-chart-stop-bottom" offset="1"></stop>
                </linearGradient>
              )}
            </For>
          </defs>
          <For each={state().paths} keyed={(p: any) => p.id}>
            {(p$: () => any) => (
              <g data-slot="area-chart-series" data-off={p$().on ? undefined : ''} style={{ '--c': p$().color }}>
                <path data-slot="area-chart-area" d={p$().area} fill={p$().fill}></path>
                <path data-slot="area-chart-line" d={p$().line}></path>
              </g>
            )}
          </For>
        </svg>
        <Show when={state().tip}>
          <div data-slot="area-chart-cursor" aria-hidden="true" data-side={state().tip?.side ?? 'right'} style={{ '--x': (state().tip?.x ?? 0) + '%' }}>
            <For each={(state().tip?.rows ?? [])} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <span data-slot="area-chart-dot" style={{ '--y': r$().y + '%', '--c': r$().color }}></span>
              )}
            </For>
            <div data-slot="area-chart-tip">
              <small>{state().tip?.label ?? ''}</small>
              <For each={(state().tip?.rows ?? [])} keyed={(r: any) => r.id}>
                {(r$: () => any) => (
                  <p data-slot="area-chart-tip-row" style={{ '--c': r$().color }}>
                    <i aria-hidden="true"></i>
                    <span>{r$().label}</span>
                    <b>{r$().value}</b>
                  </p>
                )}
              </For>
            </div>
          </div>
        </Show>
      </div>
      <div data-slot="area-chart-labels" aria-hidden="true">
        <For each={state().labels} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <span data-slot="area-chart-label" data-edge={l$().edge} data-minor={l$().minor ? '' : undefined} style={{ '--x': l$().x + '%' }}>{l$().label}</span>
          )}
        </For>
      </div>
    </figure>
  )
}
