'use client'
// Generated from registry/gauge-chart/gauge-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A half dial with coloured zones: the needle springs to the value, overshooting a touch like a real one, and the number counts to match.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createGaugeChart, type GaugeZone } from '@uispace/core/gauge-chart'

export interface GaugeChartProps {
  value: number
  min?: number
  max?: number
  label?: string
  zones?: GaugeZone[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function GaugeChart(props: GaugeChartProps) {
  const [controller] = useState(() => createGaugeChart({ value: props.value, min: props.min, max: props.max, label: props.label, zones: props.zones, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setMin(props.min), [controller, props.min])
  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setZones(props.zones), [controller, props.zones])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'gauge-chart', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="gauge-chart" role="meter" data-us="" ref={root} aria-label={state.label || 'Gauge'} aria-valuenow={state.valueNow} aria-valuemin={state.valueMin} aria-valuemax={state.valueMax} aria-valuetext={state.valueText} data-tone={state.tone} className={props.className}>
      <svg data-slot="gauge-chart-svg" viewBox="0 0 200 112" aria-hidden="true">
        <path data-slot="gauge-chart-track" d="M20,100 A80,80 0 0 1 180,100"></path>
        {state.arcs.map((z) => (
          <path key={z.id} data-slot="gauge-chart-zone" d="M6,100 A94,94 0 0 1 194,100" pathLength="100" data-tone={z.tone} strokeDasharray={z.dash} strokeDashoffset={z.offset}></path>
        ))}
        <path data-slot="gauge-chart-fill" d="M20,100 A80,80 0 0 1 180,100" pathLength="100" strokeDasharray={state.fill}></path>
        <g data-slot="gauge-chart-needle" style={{ '--a': state.angle } as CSSProperties}>
          <line x1="100" y1="100" x2="100" y2="34"></line>
          <circle cx="100" cy="100" r="7"></circle>
        </g>
      </svg>
      <div data-slot="gauge-chart-readout" aria-hidden="true">
        <b>{state.text}</b>
        {state.label ? (
          <small>{state.label}</small>
        ) : null}
      </div>
      <div data-slot="gauge-chart-range" aria-hidden="true"><span>{state.min}</span><span>{state.max}</span></div>
    </figure>
  )
}
