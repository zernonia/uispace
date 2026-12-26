// Generated from registry/range-area-chart/range-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A band from low to high with a line through the typical value: the band opens out from its middle, morphs to new data, and the point under the pointer shows its range.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createRangeAreaChart, type RangePoint } from '@uispace/core/range-area-chart'

export interface RangeAreaChartProps {
  data: RangePoint[]
  label?: string
  curve?: 'smooth' | 'linear'
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function RangeAreaChart(props: RangeAreaChartProps) {
  const controller = createRangeAreaChart({
    data: props.data,
    label: props.label,
    curve: props.curve,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.curve, (value) => controller.setCurve(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'range-area-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="range-area-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="range-area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="range-area-chart-tick" aria-hidden="true" style={{ '--y': tick$().y + '%' }}>{tick$().label}</span>
          )}
        </For>
        <svg data-slot="range-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path data-slot="range-area-chart-band" d={state().band}></path>
          <path data-slot="range-area-chart-edge" d={state().upper}></path>
          <path data-slot="range-area-chart-edge" d={state().lower}></path>
          <Show when={state().line}>
            <path data-slot="range-area-chart-line" d={state().line}></path>
          </Show>
        </svg>
        <Show when={state().tip}>
          <div data-slot="range-area-chart-cursor" aria-hidden="true" data-side={state().tip?.side ?? 'right'} style={{ '--x': (state().tip?.x ?? 0) + '%' }}>
            <span data-slot="range-area-chart-span" style={{ '--hi': state().tip?.hi ?? '0%', '--lo': state().tip?.lo ?? '0%' }}></span>
            <Show when={state().tip?.mid}>
              <span data-slot="range-area-chart-dot" style={{ '--y': state().tip?.mid ?? '0%' }}></span>
            </Show>
            <div data-slot="range-area-chart-tip">
              <small>{state().tip?.label ?? ''}</small>
              <b>{state().tip?.range ?? ''}</b>
              <Show when={state().tip?.value}>
                <span>
                  {(state().tip?.name ?? '') + ' ' + (state().tip?.value ?? '')}
                </span>
              </Show>
            </div>
          </div>
        </Show>
      </div>
      <div data-slot="range-area-chart-labels" aria-hidden="true">
        <For each={state().labels} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <span data-slot="range-area-chart-label" data-edge={l$().edge} data-minor={l$().minor ? '' : undefined} style={{ '--x': l$().x + '%' }}>{l$().label}</span>
          )}
        </For>
      </div>
    </figure>
  )
}
