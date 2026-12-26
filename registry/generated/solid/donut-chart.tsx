// Generated from registry/donut-chart/donut-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Segments that sweep in around a ring; point at one, or its legend entry, to lift it and see its share in the middle.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createDonutChart, type DonutDatum } from '@uispace/core/donut-chart'

export interface DonutChartProps {
  data: DonutDatum[]
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function DonutChart(props: DonutChartProps) {
  const controller = createDonutChart({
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'donut-chart', controller: controller, agent: {'actions':{'focus':'Lift one segment and show its share: pass its id, or null to clear.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="donut-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="donut-chart-ring">
        <svg viewBox="0 0 100 100" role="img" aria-label={state().summary}>
          <circle data-slot="donut-chart-track" cx="50" cy="50" r="40"></circle>
          <For each={state().segments} keyed={(seg: any) => seg.id}>
            {(seg$: () => any) => (
              <circle data-slot="donut-chart-segment" role="presentation" cx="50" cy="50" r="40" stroke-dasharray={seg$().dash} stroke-dashoffset={seg$().offset} data-active={seg$().active ? '' : undefined} data-dim={seg$().dim ? '' : undefined} onPointerEnter={() => controller.focus(seg$().id)} onPointerLeave={() => controller.focus(null)} style={{ '--seg-color': seg$().color }}></circle>
            )}
          </For>
        </svg>
        <div data-slot="donut-chart-center" aria-hidden="true"><b>{state().center}</b><small>{state().caption}</small></div>
      </div>
      <ul data-slot="donut-chart-legend">
        <For each={state().segments} keyed={(seg: any) => seg.id}>
          {(seg$: () => any) => (
            <li>
              <button type="button" data-slot="donut-chart-key" data-dim={seg$().dim ? '' : undefined} onPointerEnter={() => controller.focus(seg$().id)} onPointerLeave={() => controller.focus(null)} onFocus={() => controller.focus(seg$().id)} onBlur={() => controller.focus(null)} style={{ '--seg-color': seg$().color }}>
                <i aria-hidden="true"></i>
                <span>{seg$().label}</span>
                <small>{seg$().share}</small>
              </button>
            </li>
          )}
        </For>
      </ul>
    </figure>
  )
}
