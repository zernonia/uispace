'use client'
// Generated from registry/donut-chart/donut-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Segments that sweep in around a ring; point at one, or its legend entry, to lift it and see its share in the middle.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createDonutChart, type DonutDatum } from '@uispace/core/donut-chart'

export interface DonutChartProps {
  data: DonutDatum[]
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function DonutChart(props: DonutChartProps) {
  const [controller] = useState(() => createDonutChart({ data: props.data, label: props.label, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'donut-chart', controller: controller, agent: {'actions':{'focus':'Lift one segment and show its share: pass its id, or null to clear.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="donut-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="donut-chart-ring">
        <svg viewBox="0 0 100 100" role="img" aria-label={state.summary}>
          <circle data-slot="donut-chart-track" cx="50" cy="50" r="40"></circle>
          {state.segments.map((seg) => (
            <circle key={seg.id} data-slot="donut-chart-segment" role="presentation" cx="50" cy="50" r="40" strokeDasharray={seg.dash} strokeDashoffset={seg.offset} data-active={seg.active ? '' : undefined} data-dim={seg.dim ? '' : undefined} onPointerEnter={() => controller.focus(seg.id)} onPointerLeave={() => controller.focus(null)} style={{ '--seg-color': seg.color } as CSSProperties}></circle>
          ))}
        </svg>
        <div data-slot="donut-chart-center" aria-hidden="true"><b>{state.center}</b><small>{state.caption}</small></div>
      </div>
      <ul data-slot="donut-chart-legend">
        {state.segments.map((seg) => (
          <li key={seg.id}>
            <button type="button" data-slot="donut-chart-key" data-dim={seg.dim ? '' : undefined} onPointerEnter={() => controller.focus(seg.id)} onPointerLeave={() => controller.focus(null)} onFocus={() => controller.focus(seg.id)} onBlur={() => controller.focus(null)} style={{ '--seg-color': seg.color } as CSSProperties}>
              <i aria-hidden="true"></i>
              <span>{seg.label}</span>
              <small>{seg.share}</small>
            </button>
          </li>
        ))}
      </ul>
    </figure>
  )
}
