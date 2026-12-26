'use client'
// Generated from registry/area-chart/area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as soft areas, stacked or overlapping: they grow from the baseline, morph to new data, hide from the legend, and a crosshair glides between points.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAreaChart, type ChartSeries, type ChartRow } from '@uispace/core/area-chart'

export interface AreaChartProps {
  series: ChartSeries[]
  data: ChartRow[]
  stacked?: boolean
  curve?: 'smooth' | 'linear'
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function AreaChart(props: AreaChartProps) {
  const [controller] = useState(() => createAreaChart({ series: props.series, data: props.data, stacked: props.stacked, curve: props.curve, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setSeries(props.series), [controller, props.series])
  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setStacked(props.stacked), [controller, props.stacked])
  useEffect(() => controller.setCurve(props.curve), [controller, props.curve])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'area-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="area-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="area-chart-legend" role="group" aria-label="Series">
        {state.legend.map((l) => (
          <button key={l.id} type="button" data-slot="area-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onClick={() => controller.toggle(l.id)} style={{ '--c': l.color } as CSSProperties}>
            <span data-slot="area-chart-swatch" aria-hidden="true"></span>
            {l.label}
          </button>
        ))}
      </div>
      <div data-slot="area-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="area-chart-tick" aria-hidden="true" style={{ '--y': tick.y + '%' } as CSSProperties}>{tick.label}</span>
        ))}
        <svg data-slot="area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            {state.paths.map((p) => (
              <linearGradient key={p.id} x1="0" y1="0" x2="0" y2="1" id={p.grad} style={{ '--c': p.color } as CSSProperties}>
                <stop data-slot="area-chart-stop-top" offset="0"></stop>
                <stop data-slot="area-chart-stop-bottom" offset="1"></stop>
              </linearGradient>
            ))}
          </defs>
          {state.paths.map((p) => (
            <g key={p.id} data-slot="area-chart-series" data-off={p.on ? undefined : ''} style={{ '--c': p.color } as CSSProperties}>
              <path data-slot="area-chart-area" d={p.area} fill={p.fill}></path>
              <path data-slot="area-chart-line" d={p.line}></path>
            </g>
          ))}
        </svg>
        {state.tip ? (
          <div data-slot="area-chart-cursor" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style={{ '--x': (state.tip?.x ?? 0) + '%' } as CSSProperties}>
            {(state.tip?.rows ?? []).map((r) => (
              <span key={r.id} data-slot="area-chart-dot" style={{ '--y': r.y + '%', '--c': r.color } as CSSProperties}></span>
            ))}
            <div data-slot="area-chart-tip">
              <small>{state.tip?.label ?? ''}</small>
              {(state.tip?.rows ?? []).map((r) => (
                <p key={r.id} data-slot="area-chart-tip-row" style={{ '--c': r.color } as CSSProperties}>
                  <i aria-hidden="true"></i>
                  <span>{r.label}</span>
                  <b>{r.value}</b>
                </p>
              ))}
            </div>
          </div>
        ) : null}
      </div>
      <div data-slot="area-chart-labels" aria-hidden="true">
        {state.labels.map((l) => (
          <span key={l.id} data-slot="area-chart-label" data-edge={l.edge} data-minor={l.minor ? '' : undefined} style={{ '--x': l.x + '%' } as CSSProperties}>{l.label}</span>
        ))}
      </div>
    </figure>
  )
}
