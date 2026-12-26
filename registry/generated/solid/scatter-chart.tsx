// Generated from registry/scatter-chart/scatter-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Points on two value axes, sized by a third: they pop in one by one, glide to new positions, fade when their series is hidden, and the nearest one shows its values.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createScatterChart, type ChartSeries, type ScatterPoint } from '@uispace/core/scatter-chart'

export interface ScatterChartProps {
  series: ChartSeries[]
  points: ScatterPoint[]
  xLabel?: string
  yLabel?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function ScatterChart(props: ScatterChartProps) {
  const controller = createScatterChart({
    series: props.series,
    points: props.points,
    xLabel: props.xLabel,
    yLabel: props.yLabel,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.series, (value) => controller.setSeries(value))
  createEffect(() => props.points, (value) => controller.setPoints(value))
  createEffect(() => props.xLabel, (value) => controller.setXLabel(value))
  createEffect(() => props.yLabel, (value) => controller.setYLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scatter-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="scatter-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="scatter-chart-legend" role="group" aria-label="Series">
        <For each={state().legend} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <button type="button" data-slot="scatter-chart-legend-item" aria-pressed={l$().on ? 'true' : 'false'} onClick={() => controller.toggle(l$().id)} style={{ '--c': l$().color }}>
              <span data-slot="scatter-chart-swatch" aria-hidden="true"></span>
              {l$().label}
            </button>
          )}
        </For>
      </div>
      <div data-slot="scatter-chart-frame">
        <Show when={state().yLabel}>
          <span data-slot="scatter-chart-y-label" aria-hidden="true">{state().yLabel}</span>
        </Show>
        <div data-slot="scatter-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
          <For each={state().yTicks} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <span data-slot="scatter-chart-y-tick" aria-hidden="true" style={{ '--at': t$().at + '%' }}>{t$().label}</span>
            )}
          </For>
          <For each={state().xTicks} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <span data-slot="scatter-chart-x-tick" aria-hidden="true" style={{ '--at': t$().at + '%' }}>{t$().label}</span>
            )}
          </For>
          <For each={state().dots} keyed={(d: any) => d.id}>
            {(d$: () => any) => (
              <span data-slot="scatter-chart-dot" aria-hidden="true" data-on={d$().on ? '' : undefined} data-active={d$().active ? '' : undefined} style={{ '--x': d$().x, '--y': d$().y, '--s': d$().s, '--c': d$().color, '--i': d$().index }}></span>
            )}
          </For>
          <Show when={state().tip}>
            <div data-slot="scatter-chart-tip" aria-hidden="true" data-side={state().tip?.side ?? 'right'} style={{ '--x': state().tip?.x ?? '0%', '--y': state().tip?.y ?? '0%' }}>
              <b>{state().tip?.label ?? ''}</b>
              <span>{state().tip?.xText ?? ''}</span>
              <span>{state().tip?.yText ?? ''}</span>
            </div>
          </Show>
        </div>
      </div>
      <Show when={state().xLabel}>
        <p data-slot="scatter-chart-x-label" aria-hidden="true">{state().xLabel}</p>
      </Show>
    </figure>
  )
}
