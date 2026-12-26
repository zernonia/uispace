'use client'
// Generated from registry/brush-area-chart/brush-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A long series with a brush: an overview underneath holds a window you drag, resize or draw to choose the range above, the y axis rescales to what is in view, and bands shade a forecast’s bounds.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBrushAreaChart, type BrushSeries, type ChartRow } from '@uispace/core/brush-area-chart'

export interface BrushAreaChartProps {
  series: BrushSeries[]
  data: ChartRow[]
  range?: [number, number]
  format?: Intl.NumberFormatOptions
  onRangeChange?: (event: { start: number; end: number; from: string; to: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function BrushAreaChart(props: BrushAreaChartProps) {
  const [controller] = useState(() => createBrushAreaChart({ series: props.series, data: props.data, range: props.range, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRangeChange: props.onRangeChange })
  })
  useEffect(() => controller.setSeries(props.series), [controller, props.series])
  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setRange(props.range), [controller, props.range])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'brush-area-chart', controller: controller, agent: {'actions':{'zoom':'Show only rows from a start index to an end index.','reset':'Show the whole series again.','toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="brush-area-chart" data-us="" ref={root} data-dragging={state.dragging || undefined} className={props.className}>
      <div data-slot="brush-area-chart-legend" role="group" aria-label="Series">
        {state.legend.map((l) => (
          <button key={l.id} type="button" data-slot="brush-area-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onClick={() => controller.toggle(l.id)} style={{ '--c': l.color } as CSSProperties}>
            <span data-slot="brush-area-chart-swatch" aria-hidden="true"></span>
            {l.label}
          </button>
        ))}
      </div>
      <div data-slot="brush-area-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="brush-area-chart-tick" aria-hidden="true" style={{ '--y': tick.y + '%' } as CSSProperties}>{tick.label}</span>
        ))}
        <svg data-slot="brush-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            {state.paths.map((p) => (
              <linearGradient key={p.id} x1="0" y1="0" x2="0" y2="1" id={p.grad} style={{ '--c': p.color } as CSSProperties}>
                <stop data-slot="brush-area-chart-stop-top" offset="0"></stop>
                <stop data-slot="brush-area-chart-stop-bottom" offset="1"></stop>
              </linearGradient>
            ))}
          </defs>
          {state.paths.map((p) => (
            <g key={p.id} data-slot="brush-area-chart-series" data-off={p.on ? undefined : ''} data-dashed={p.dashed ? '' : undefined} style={{ '--c': p.color } as CSSProperties}>
              {p.band ? (
                <path data-slot="brush-area-chart-band" d={p.band}></path>
              ) : null}
              {p.area ? (
                <path data-slot="brush-area-chart-area" d={p.area} fill={p.fill}></path>
              ) : null}
              <path data-slot="brush-area-chart-line" d={p.line}></path>
            </g>
          ))}
        </svg>
        {state.tip ? (
          <div data-slot="brush-area-chart-cursor" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style={{ '--x': (state.tip?.x ?? 0) + '%' } as CSSProperties}>
            {(state.tip?.rows ?? []).map((r) => (
              <span key={r.id} data-slot="brush-area-chart-dot" style={{ '--y': r.y, '--c': r.color } as CSSProperties}></span>
            ))}
            <div data-slot="brush-area-chart-tip">
              <small>{state.tip?.label ?? ''}</small>
              {(state.tip?.rows ?? []).map((r) => (
                <p key={r.id} data-slot="brush-area-chart-tip-row" style={{ '--c': r.color } as CSSProperties}>
                  <i aria-hidden="true"></i>
                  <span>{r.label}</span>
                  <b>{r.value}</b>
                  {r.range ? (
                    <em>{r.range}</em>
                  ) : null}
                </p>
              ))}
            </div>
          </div>
        ) : null}
      </div>
      <div data-slot="brush-area-chart-labels" aria-hidden="true">
        {state.labels.map((l) => (
          <span key={l.id} data-slot="brush-area-chart-label" style={{ '--x': l.x + '%' } as CSSProperties}>{l.label}</span>
        ))}
      </div>
      <div data-slot="brush-area-chart-navigator" role="group" aria-label="Range in view" style={{ '--left': state.window.left, '--width': state.window.width } as CSSProperties}>
        <svg data-slot="brush-area-chart-mini" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {state.mini.map((m) => (
            <path key={m.id} data-slot="brush-area-chart-mini-line" d={m.line} data-off={m.on ? undefined : ''} style={{ '--c': m.color } as CSSProperties}></path>
          ))}
        </svg>
        <div data-slot="brush-area-chart-window" tabIndex={0} role="slider" aria-label="Pan the range" aria-valuemin={0} aria-valuenow={state.window.start} aria-valuemax={state.window.max} aria-valuetext={state.window.from + ' to ' + state.window.to} data-full={state.window.full ? '' : undefined}></div>
        <span data-slot="brush-area-chart-handle" data-edge="start" tabIndex={0} role="slider" aria-label="Start of the range" aria-valuemin={0} aria-valuenow={state.window.start} aria-valuemax={state.window.max} aria-valuetext={state.window.from}></span>
        <span data-slot="brush-area-chart-handle" data-edge="end" tabIndex={0} role="slider" aria-label="End of the range" aria-valuemin={0} aria-valuenow={state.window.end} aria-valuemax={state.window.max} aria-valuetext={state.window.to}></span>
      </div>
      <p data-slot="brush-area-chart-range" aria-live="polite">
        <span>{state.window.from + ' – ' + state.window.to}</span>
        {!state.window.full ? (
          <button type="button" data-slot="brush-area-chart-reset" onClick={() => controller.reset()}>{'Show all'}</button>
        ) : null}
      </p>
    </figure>
  )
}
