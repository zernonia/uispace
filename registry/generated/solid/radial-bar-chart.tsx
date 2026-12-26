// Generated from registry/radial-bar-chart/radial-bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Each value an arc on its own ring: the arcs sweep round as the chart appears and ease to new values; pointing at an entry lifts its ring and shows it in the middle.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createRadialBarChart, type RadialDatum } from '@uispace/core/radial-bar-chart'

export interface RadialBarChartProps {
  data: RadialDatum[]
  max?: number
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function RadialBarChart(props: RadialBarChartProps) {
  const controller = createRadialBarChart({
    data: props.data,
    max: props.max,
    label: props.label,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.max, (value) => controller.setMax(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'radial-bar-chart', controller: controller, agent: {'actions':{'highlight':'Lift one ring and show its value: pass its label, or null to clear.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="radial-bar-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="radial-bar-chart-plot" role="img" aria-label={state().summary}>
        <svg data-slot="radial-bar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
          <For each={state().rings} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <g data-slot="radial-bar-chart-ring" data-active={r$().active ? '' : undefined} data-dim={r$().dim ? '' : undefined} style={{ '--c': r$().color }}>
                <circle data-slot="radial-bar-chart-track" cx="100" cy="100" r={r$().r} stroke-width={r$().width} stroke-dasharray={r$().track}></circle>
                <circle data-slot="radial-bar-chart-arc" cx="100" cy="100" r={r$().r} stroke-width={r$().width} stroke-dasharray={r$().dash}></circle>
              </g>
            )}
          </For>
        </svg>
        <div data-slot="radial-bar-chart-center" aria-hidden="true"><b>{state().center}</b><small>{state().caption}</small></div>
      </div>
      <ul data-slot="radial-bar-chart-legend">
        <For each={state().rings} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <li>
              <button type="button" data-slot="radial-bar-chart-entry" data-active={r$().active ? '' : undefined} onPointerEnter={() => controller.highlight(r$().id)} onPointerLeave={() => controller.highlight(null)} onFocus={() => controller.highlight(r$().id)} onBlur={() => controller.highlight(null)} style={{ '--c': r$().color }}>
                <i aria-hidden="true"></i>
                <span>{r$().label}</span>
                <b>{r$().value}</b>
                <small>{r$().share}</small>
              </button>
            </li>
          )}
        </For>
      </ul>
    </figure>
  )
}
