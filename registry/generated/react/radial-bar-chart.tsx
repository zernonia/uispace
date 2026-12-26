'use client'
// Generated from registry/radial-bar-chart/radial-bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Each value an arc on its own ring: the arcs sweep round as the chart appears and ease to new values; pointing at an entry lifts its ring and shows it in the middle.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createRadialBarChart, type RadialDatum } from '@uispace/core/radial-bar-chart'

export interface RadialBarChartProps {
  data: RadialDatum[]
  max?: number
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function RadialBarChart(props: RadialBarChartProps) {
  const [controller] = useState(() => createRadialBarChart({ data: props.data, max: props.max, label: props.label, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'radial-bar-chart', controller: controller, agent: {'actions':{'highlight':'Lift one ring and show its value: pass its label, or null to clear.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="radial-bar-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="radial-bar-chart-plot" role="img" aria-label={state.summary}>
        <svg data-slot="radial-bar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
          {state.rings.map((r) => (
            <g key={r.id} data-slot="radial-bar-chart-ring" data-active={r.active ? '' : undefined} data-dim={r.dim ? '' : undefined} style={{ '--c': r.color } as CSSProperties}>
              <circle data-slot="radial-bar-chart-track" cx="100" cy="100" r={r.r} strokeWidth={r.width} strokeDasharray={r.track}></circle>
              <circle data-slot="radial-bar-chart-arc" cx="100" cy="100" r={r.r} strokeWidth={r.width} strokeDasharray={r.dash}></circle>
            </g>
          ))}
        </svg>
        <div data-slot="radial-bar-chart-center" aria-hidden="true"><b>{state.center}</b><small>{state.caption}</small></div>
      </div>
      <ul data-slot="radial-bar-chart-legend">
        {state.rings.map((r) => (
          <li key={r.id}>
            <button type="button" data-slot="radial-bar-chart-entry" data-active={r.active ? '' : undefined} onPointerEnter={() => controller.highlight(r.id)} onPointerLeave={() => controller.highlight(null)} onFocus={() => controller.highlight(r.id)} onBlur={() => controller.highlight(null)} style={{ '--c': r.color } as CSSProperties}>
              <i aria-hidden="true"></i>
              <span>{r.label}</span>
              <b>{r.value}</b>
              <small>{r.share}</small>
            </button>
          </li>
        ))}
      </ul>
    </figure>
  )
}
