// Generated from registry/radar-chart/radar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as shapes over shared axes: they grow out from the centre, morph to new data, hide from the legend, and the axis under the pointer shows each value.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createRadarChart, type ChartSeries, type ChartRow } from '@uispace/core/radar-chart'

export interface RadarChartProps {
  series: ChartSeries[]
  data: ChartRow[]
  max?: number
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function RadarChart(props: RadarChartProps) {
  const controller = createRadarChart({
    series: props.series,
    data: props.data,
    max: props.max,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.series, (value) => controller.setSeries(value))
  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.max, (value) => controller.setMax(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'radar-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="radar-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="radar-chart-legend" role="group" aria-label="Series">
        <For each={state().legend} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <button type="button" data-slot="radar-chart-legend-item" aria-pressed={l$().on ? 'true' : 'false'} onClick={() => controller.toggle(l$().id)} style={{ '--c': l$().color }}>
              <span data-slot="radar-chart-swatch" aria-hidden="true"></span>
              {l$().label}
            </button>
          )}
        </For>
      </div>
      <div data-slot="radar-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <svg data-slot="radar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
          <For each={state().rings} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <polygon data-slot="radar-chart-ring" points={r$().points}></polygon>
            )}
          </For>
          <For each={state().spokes} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <line data-slot="radar-chart-spoke" x1="100" y1="100" x2={s$().x2} y2={s$().y2}></line>
            )}
          </For>
          <For each={state().shapes} keyed={(sh: any) => sh.id}>
            {(sh$: () => any) => (
              <g data-slot="radar-chart-shape" data-off={sh$().on ? undefined : ''} style={{ '--c': sh$().color }}>
                <polygon points={sh$().points}></polygon>
                <For each={sh$().dots} keyed={(d: any) => d.id}>
                  {(d$: () => any) => (
                    <circle data-slot="radar-chart-dot" r="3" cx={d$().cx} cy={d$().cy} data-active={d$().active ? '' : undefined}></circle>
                  )}
                </For>
              </g>
            )}
          </For>
        </svg>
        <For each={state().axes} keyed={(a: any) => a.id}>
          {(a$: () => any) => (
            <span data-slot="radar-chart-axis" aria-hidden="true" data-align={a$().align} data-active={a$().active ? '' : undefined} style={{ '--x': a$().x, '--y': a$().y }}>{a$().label}</span>
          )}
        </For>
        <Show when={state().tip}>
          <div data-slot="radar-chart-tip" aria-hidden="true">
            <small>{state().tip?.label ?? ''}</small>
            <For each={(state().tip?.rows ?? [])} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <p data-slot="radar-chart-tip-row" style={{ '--c': r$().color }}>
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
