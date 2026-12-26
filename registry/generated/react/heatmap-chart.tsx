'use client'
// Generated from registry/heatmap-chart/heatmap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Days as a grid of weeks shaded by value, like a contribution graph: columns ripple in, and the day under the pointer or the arrow keys shows its date and value.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeatmapChart, type HeatDatum } from '@uispace/core/heatmap-chart'

export interface HeatmapChartProps {
  data: HeatDatum[]
  unit?: string
  levels?: number
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function HeatmapChart(props: HeatmapChartProps) {
  const [controller] = useState(() => createHeatmapChart({ data: props.data, unit: props.unit, levels: props.levels, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setUnit(props.unit), [controller, props.unit])
  useEffect(() => controller.setLevels(props.levels), [controller, props.levels])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'heatmap-chart', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="heatmap-chart" data-us="" ref={root} data-shown={state.shown ? '' : undefined} className={props.className} style={{ '--weeks': state.weeks } as CSSProperties}>
      <div data-slot="heatmap-chart-scroll">
        <div data-slot="heatmap-chart-months" aria-hidden="true">
          {state.months.map((m) => (
            <span key={m.id} style={{ '--col': m.col } as CSSProperties}>{m.label}</span>
          ))}
        </div>
        <div data-slot="heatmap-chart-body">
          <div data-slot="heatmap-chart-days" aria-hidden="true">
            <span></span>
            <span>Mon</span>
            <span></span>
            <span>Wed</span>
            <span></span>
            <span>Fri</span>
            <span></span>
          </div>
          <div data-slot="heatmap-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
            {state.cells.map((c) => (
              <span key={c.id} data-slot="heatmap-chart-cell" aria-hidden="true" data-level={c.level} data-active={c.active ? '' : undefined} style={{ '--col': c.col, '--row': c.row, '--p': c.p, '--delay': c.delay } as CSSProperties}></span>
            ))}
            {state.tip ? (
              <div data-slot="heatmap-chart-tip" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style={{ '--col': state.tip?.col ?? 1, '--row': state.tip?.row ?? 1 } as CSSProperties}>
                <b>{state.tip?.text ?? ''}</b>
                <small>{state.tip?.date ?? ''}</small>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <figcaption data-slot="heatmap-chart-footer">
        <span>{state.total}</span>
        <span data-slot="heatmap-chart-key" aria-hidden="true">
          Less
          {state.scale.map((k) => (
            <i key={k.id} style={{ '--p': k.p } as CSSProperties}></i>
          ))}
          More
        </span>
      </figcaption>
    </figure>
  )
}
