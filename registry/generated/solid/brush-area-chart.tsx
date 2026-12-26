// Generated from registry/brush-area-chart/brush-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A long series with a brush: an overview underneath holds a window you drag, resize or draw to choose the range above, the y axis rescales to what is in view, and bands shade a forecast’s bounds.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createBrushAreaChart, type BrushSeries, type ChartRow } from '@uispace/core/brush-area-chart'

export interface BrushAreaChartProps {
  series: BrushSeries[]
  data: ChartRow[]
  range?: [number, number]
  format?: Intl.NumberFormatOptions
  onRangeChange?: (event: { start: number; end: number; from: string; to: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function BrushAreaChart(props: BrushAreaChartProps) {
  const controller = createBrushAreaChart({
    series: props.series,
    data: props.data,
    range: props.range,
    format: props.format,
    onRangeChange: (event) => props.onRangeChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.series, (value) => controller.setSeries(value))
  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.range, (value) => controller.setRange(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'brush-area-chart', controller: controller, agent: {'actions':{'zoom':'Show only rows from a start index to an end index.','reset':'Show the whole series again.','toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="brush-area-chart" data-us="" ref={root} data-dragging={state().dragging || undefined} class={props.class}>
      <div data-slot="brush-area-chart-legend" role="group" aria-label="Series">
        <For each={state().legend} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <button type="button" data-slot="brush-area-chart-legend-item" aria-pressed={l$().on ? 'true' : 'false'} onClick={() => controller.toggle(l$().id)} style={{ '--c': l$().color }}>
              <span data-slot="brush-area-chart-swatch" aria-hidden="true"></span>
              {l$().label}
            </button>
          )}
        </For>
      </div>
      <div data-slot="brush-area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="brush-area-chart-tick" aria-hidden="true" style={{ '--y': tick$().y + '%' }}>{tick$().label}</span>
          )}
        </For>
        <svg data-slot="brush-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <For each={state().paths} keyed={(p: any) => p.id}>
              {(p$: () => any) => (
                <linearGradient x1="0" y1="0" x2="0" y2="1" id={p$().grad} style={{ '--c': p$().color }}>
                  <stop data-slot="brush-area-chart-stop-top" offset="0"></stop>
                  <stop data-slot="brush-area-chart-stop-bottom" offset="1"></stop>
                </linearGradient>
              )}
            </For>
          </defs>
          <For each={state().paths} keyed={(p: any) => p.id}>
            {(p$: () => any) => (
              <g data-slot="brush-area-chart-series" data-off={p$().on ? undefined : ''} data-dashed={p$().dashed ? '' : undefined} style={{ '--c': p$().color }}>
                <Show when={p$().band}>
                  <path data-slot="brush-area-chart-band" d={p$().band}></path>
                </Show>
                <Show when={p$().area}>
                  <path data-slot="brush-area-chart-area" d={p$().area} fill={p$().fill}></path>
                </Show>
                <path data-slot="brush-area-chart-line" d={p$().line}></path>
              </g>
            )}
          </For>
        </svg>
        <Show when={state().tip}>
          <div data-slot="brush-area-chart-cursor" aria-hidden="true" data-side={state().tip?.side ?? 'right'} style={{ '--x': (state().tip?.x ?? 0) + '%' }}>
            <For each={(state().tip?.rows ?? [])} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <span data-slot="brush-area-chart-dot" style={{ '--y': r$().y, '--c': r$().color }}></span>
              )}
            </For>
            <div data-slot="brush-area-chart-tip">
              <small>{state().tip?.label ?? ''}</small>
              <For each={(state().tip?.rows ?? [])} keyed={(r: any) => r.id}>
                {(r$: () => any) => (
                  <p data-slot="brush-area-chart-tip-row" style={{ '--c': r$().color }}>
                    <i aria-hidden="true"></i>
                    <span>{r$().label}</span>
                    <b>{r$().value}</b>
                    <Show when={r$().range}>
                      <em>{r$().range}</em>
                    </Show>
                  </p>
                )}
              </For>
            </div>
          </div>
        </Show>
      </div>
      <div data-slot="brush-area-chart-labels" aria-hidden="true">
        <For each={state().labels} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <span data-slot="brush-area-chart-label" style={{ '--x': l$().x + '%' }}>{l$().label}</span>
          )}
        </For>
      </div>
      <div data-slot="brush-area-chart-navigator" role="group" aria-label="Range in view" style={{ '--left': state().window.left, '--width': state().window.width }}>
        <svg data-slot="brush-area-chart-mini" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <For each={state().mini} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <path data-slot="brush-area-chart-mini-line" d={m$().line} data-off={m$().on ? undefined : ''} style={{ '--c': m$().color }}></path>
            )}
          </For>
        </svg>
        <div data-slot="brush-area-chart-window" tabindex="0" role="slider" aria-label="Pan the range" aria-valuemin="0" aria-valuenow={state().window.start} aria-valuemax={state().window.max} aria-valuetext={state().window.from + ' to ' + state().window.to} data-full={state().window.full ? '' : undefined}></div>
        <span data-slot="brush-area-chart-handle" data-edge="start" tabindex="0" role="slider" aria-label="Start of the range" aria-valuemin="0" aria-valuenow={state().window.start} aria-valuemax={state().window.max} aria-valuetext={state().window.from}></span>
        <span data-slot="brush-area-chart-handle" data-edge="end" tabindex="0" role="slider" aria-label="End of the range" aria-valuemin="0" aria-valuenow={state().window.end} aria-valuemax={state().window.max} aria-valuetext={state().window.to}></span>
      </div>
      <p data-slot="brush-area-chart-range" aria-live="polite">
        <span>{state().window.from + ' – ' + state().window.to}</span>
        <Show when={!state().window.full}>
          <button type="button" data-slot="brush-area-chart-reset" onClick={() => controller.reset()}>{'Show all'}</button>
        </Show>
      </p>
    </figure>
  )
}
