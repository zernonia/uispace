// Generated from registry/gauge-chart/gauge-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A half dial with coloured zones: the needle springs to the value, overshooting a touch like a real one, and the number counts to match.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createGaugeChart, type GaugeZone } from '@uispace/core/gauge-chart'

export interface GaugeChartProps {
  value: number
  min?: number
  max?: number
  label?: string
  zones?: GaugeZone[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function GaugeChart(props: GaugeChartProps) {
  const controller = createGaugeChart({
    value: props.value,
    min: props.min,
    max: props.max,
    label: props.label,
    zones: props.zones,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.min, (value) => controller.setMin(value))
  createEffect(() => props.max, (value) => controller.setMax(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.zones, (value) => controller.setZones(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gauge-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="gauge-chart" role="meter" data-us="" ref={root} aria-label={state().label || 'Gauge'} aria-valuenow={state().valueNow} aria-valuemin={state().valueMin} aria-valuemax={state().valueMax} aria-valuetext={state().valueText} data-tone={state().tone} class={props.class}>
      <svg data-slot="gauge-chart-svg" viewBox="0 0 200 112" aria-hidden="true">
        <path data-slot="gauge-chart-track" d="M20,100 A80,80 0 0 1 180,100"></path>
        <For each={state().arcs} keyed={(z: any) => z.id}>
          {(z$: () => any) => (
            <path data-slot="gauge-chart-zone" d="M6,100 A94,94 0 0 1 194,100" pathLength="100" data-tone={z$().tone} stroke-dasharray={z$().dash} stroke-dashoffset={z$().offset}></path>
          )}
        </For>
        <path data-slot="gauge-chart-fill" d="M20,100 A80,80 0 0 1 180,100" pathLength="100" stroke-dasharray={state().fill}></path>
        <g data-slot="gauge-chart-needle" style={{ '--a': state().angle }}>
          <line x1="100" y1="100" x2="100" y2="34"></line>
          <circle cx="100" cy="100" r="7"></circle>
        </g>
      </svg>
      <div data-slot="gauge-chart-readout" aria-hidden="true">
        <b>{state().text}</b>
        <Show when={state().label}>
          <small>{state().label}</small>
        </Show>
      </div>
      <div data-slot="gauge-chart-range" aria-hidden="true"><span>{state().min}</span><span>{state().max}</span></div>
    </figure>
  )
}
