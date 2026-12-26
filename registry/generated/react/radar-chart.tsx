'use client'
// Generated from registry/radar-chart/radar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as shapes over shared axes: they grow out from the centre, morph to new data, hide from the legend, and the axis under the pointer shows each value.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createRadarChart, type ChartSeries, type ChartRow } from '@uispace/core/radar-chart'

export interface RadarChartProps {
  series: ChartSeries[]
  data: ChartRow[]
  max?: number
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function RadarChart(props: RadarChartProps) {
  const [controller] = useState(() => createRadarChart({ series: props.series, data: props.data, max: props.max, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setSeries(props.series), [controller, props.series])
  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'radar-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="radar-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="radar-chart-legend" role="group" aria-label="Series">
        {state.legend.map((l) => (
          <button key={l.id} type="button" data-slot="radar-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onClick={() => controller.toggle(l.id)} style={{ '--c': l.color } as CSSProperties}>
            <span data-slot="radar-chart-swatch" aria-hidden="true"></span>
            {l.label}
          </button>
        ))}
      </div>
      <div data-slot="radar-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        <svg data-slot="radar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
          {state.rings.map((r) => (
            <polygon key={r.id} data-slot="radar-chart-ring" points={r.points}></polygon>
          ))}
          {state.spokes.map((s) => (
            <line key={s.id} data-slot="radar-chart-spoke" x1="100" y1="100" x2={s.x2} y2={s.y2}></line>
          ))}
          {state.shapes.map((sh) => (
            <g key={sh.id} data-slot="radar-chart-shape" data-off={sh.on ? undefined : ''} style={{ '--c': sh.color } as CSSProperties}>
              <polygon points={sh.points}></polygon>
              {sh.dots.map((d) => (
                <circle key={d.id} data-slot="radar-chart-dot" r="3" cx={d.cx} cy={d.cy} data-active={d.active ? '' : undefined}></circle>
              ))}
            </g>
          ))}
        </svg>
        {state.axes.map((a) => (
          <span key={a.id} data-slot="radar-chart-axis" aria-hidden="true" data-align={a.align} data-active={a.active ? '' : undefined} style={{ '--x': a.x, '--y': a.y } as CSSProperties}>{a.label}</span>
        ))}
        {state.tip ? (
          <div data-slot="radar-chart-tip" aria-hidden="true">
            <small>{state.tip?.label ?? ''}</small>
            {(state.tip?.rows ?? []).map((r) => (
              <p key={r.id} data-slot="radar-chart-tip-row" style={{ '--c': r.color } as CSSProperties}>
                <i aria-hidden="true"></i>
                <span>{r.label}</span>
                <b>{r.value}</b>
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </figure>
  )
}
