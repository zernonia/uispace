'use client'
// Generated from registry/bar-chart/bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars that grow in one after another on a rounded scale, with the value over the bar you point at.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBarChart, type ChartDatum } from '@uispace/core/bar-chart'

export interface BarChartProps {
  data: ChartDatum[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function BarChart(props: BarChartProps) {
  const [controller] = useState(() => createBarChart({ data: props.data, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'bar-chart', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="bar-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="bar-chart-grid" aria-hidden="true">
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="bar-chart-tick">{tick.label}</span>
        ))}
      </div>
      <div data-slot="bar-chart-bars" role="list">
        {state.bars.map((bar) => (
          <div key={bar.id} data-slot="bar-chart-col" role="listitem" tabIndex={0} aria-label={bar.aria} style={{ '--pct': bar.pct, '--i': bar.index } as CSSProperties}>
            <span data-slot="bar-chart-bar" aria-hidden="true"><span data-slot="bar-chart-value">{bar.value}</span></span>
            <span data-slot="bar-chart-label" aria-hidden="true">{bar.label}</span>
          </div>
        ))}
      </div>
    </figure>
  )
}
