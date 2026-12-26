'use client'
// Generated from registry/line-chart/line-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A line that draws itself in over a soft area, with a crosshair and value that follow the pointer or the arrow keys.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createLineChart, type ChartDatum } from '@uispace/core/line-chart'

export interface LineChartProps {
  data: ChartDatum[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function LineChart(props: LineChartProps) {
  const [controller] = useState(() => createLineChart({ data: props.data, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'line-chart', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="line-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="line-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="line-chart-tick" aria-hidden="true" style={{ '--y': tick.y + '%' } as CSSProperties}>{tick.label}</span>
        ))}
        <svg data-slot="line-chart-svg" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient x1="0" y1="0" x2="0" y2="1" id={state.grad}>
              <stop data-slot="line-chart-stop-top" offset="0"></stop>
              <stop data-slot="line-chart-stop-bottom" offset="1"></stop>
            </linearGradient>
          </defs>
          <path data-slot="line-chart-area" d={state.area} fill={state.fill}></path>
          <path data-slot="line-chart-line" d={state.line}></path>
        </svg>
        {state.tip ? (
          <div data-slot="line-chart-cursor" aria-hidden="true" style={{ '--x': (state.tip?.x ?? 0) + '%', '--y': (state.tip?.y ?? 0) + '%' } as CSSProperties}>
            <span data-slot="line-chart-dot"></span>
            <span data-slot="line-chart-tip">
              <small>{state.tip?.label ?? ''}</small>
              <b>{state.tip?.value ?? ''}</b>
            </span>
          </div>
        ) : null}
      </div>
      <div data-slot="line-chart-labels" aria-hidden="true">
        {state.labels.map((l) => (
          <span key={l.id} data-slot="line-chart-label" style={{ '--x': l.x + '%' } as CSSProperties}>{l.label}</span>
        ))}
      </div>
    </figure>
  )
}
