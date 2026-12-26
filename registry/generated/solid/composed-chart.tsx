// Generated from registry/composed-chart/composed-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars, lines and areas on one axis: everything grows from the baseline and morphs to new data, hiding a series re-flows the rest, and the column under the pointer lists every value.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createComposedChart, type ComposedSeries, type ChartRow } from '@uispace/core/composed-chart'

export interface ComposedChartProps {
  series: ComposedSeries[]
  data: ChartRow[]
  curve?: 'smooth' | 'linear'
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function ComposedChart(props: ComposedChartProps) {
  const controller = createComposedChart({
    series: props.series,
    data: props.data,
    curve: props.curve,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.series, (value) => controller.setSeries(value))
  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.curve, (value) => controller.setCurve(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'composed-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="composed-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="composed-chart-legend" role="group" aria-label="Series">
        <For each={state().legend} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <button type="button" data-slot="composed-chart-legend-item" data-kind={l$().kind} aria-pressed={l$().on ? 'true' : 'false'} onClick={() => controller.toggle(l$().id)} style={{ '--c': l$().color }}>
              <span data-slot="composed-chart-swatch" aria-hidden="true"></span>
              {l$().label}
            </button>
          )}
        </For>
      </div>
      <div data-slot="composed-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary} style={{ '--bars': state().barCount }}>
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="composed-chart-tick" aria-hidden="true" style={{ '--y': tick$().y + '%' }}>{tick$().label}</span>
          )}
        </For>
        <div data-slot="composed-chart-groups" aria-hidden="true">
          <For each={state().groups} keyed={(g: any) => g.id}>
            {(g$: () => any) => (
              <div data-slot="composed-chart-group" data-active={g$().active ? '' : undefined}>
                <div data-slot="composed-chart-bars">
                  <For each={g$().bars} keyed={(b: any) => b.id}>
                    {(b$: () => any) => (
                      <span data-slot="composed-chart-bar" data-off={b$().on ? undefined : ''} style={{ '--c': b$().color, '--top': b$().top, '--h': b$().h, '--j': b$().index }}></span>
                    )}
                  </For>
                </div>
                <span data-slot="composed-chart-label" data-edge={g$().edge}>{g$().label}</span>
              </div>
            )}
          </For>
        </div>
        <svg data-slot="composed-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <For each={state().lines} keyed={(p: any) => p.id}>
              {(p$: () => any) => (
                <linearGradient x1="0" y1="0" x2="0" y2="1" id={p$().grad} style={{ '--c': p$().color }}>
                  <stop data-slot="composed-chart-stop-top" offset="0"></stop>
                  <stop data-slot="composed-chart-stop-bottom" offset="1"></stop>
                </linearGradient>
              )}
            </For>
          </defs>
          <For each={state().lines} keyed={(p: any) => p.id}>
            {(p$: () => any) => (
              <g data-slot="composed-chart-series" data-off={p$().on ? undefined : ''} data-dashed={p$().dashed ? '' : undefined} style={{ '--c': p$().color }}>
                <Show when={p$().area}>
                  <path data-slot="composed-chart-area" d={p$().area} fill={p$().fill}></path>
                </Show>
                <path data-slot="composed-chart-line" d={p$().line}></path>
              </g>
            )}
          </For>
        </svg>
        <div data-slot="composed-chart-dots" aria-hidden="true">
          <For each={state().lines} keyed={(p: any) => p.id}>
            {(p$: () => any) => (
              <div data-slot="composed-chart-dot-row" data-off={p$().on ? undefined : ''} style={{ '--c': p$().color }}>
                <For each={p$().dots} keyed={(d: any) => d.id}>
                  {(d$: () => any) => (
                    <span data-slot="composed-chart-dot" data-active={d$().active ? '' : undefined} style={{ '--x': d$().x, '--y': d$().y }}></span>
                  )}
                </For>
              </div>
            )}
          </For>
        </div>
        <Show when={state().tip}>
          <div data-slot="composed-chart-tip" aria-hidden="true" data-side={state().tip?.side ?? 'right'} style={{ '--x': (state().tip?.x ?? 0) + '%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <For each={(state().tip?.rows ?? [])} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <p data-slot="composed-chart-tip-row" style={{ '--c': r$().color }}>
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
