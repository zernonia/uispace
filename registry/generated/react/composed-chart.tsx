'use client'
// Generated from registry/composed-chart/composed-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars, lines and areas on one axis: everything grows from the baseline and morphs to new data, hiding a series re-flows the rest, and the column under the pointer lists every value.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createComposedChart, type ComposedSeries, type ChartRow } from '@uispace/core/composed-chart'

export interface ComposedChartProps {
  series: ComposedSeries[]
  data: ChartRow[]
  curve?: 'smooth' | 'linear'
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function ComposedChart(props: ComposedChartProps) {
  const [controller] = useState(() => createComposedChart({ series: props.series, data: props.data, curve: props.curve, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setSeries(props.series), [controller, props.series])
  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setCurve(props.curve), [controller, props.curve])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'composed-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="composed-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="composed-chart-legend" role="group" aria-label="Series">
        {state.legend.map((l) => (
          <button key={l.id} type="button" data-slot="composed-chart-legend-item" data-kind={l.kind} aria-pressed={l.on ? 'true' : 'false'} onClick={() => controller.toggle(l.id)} style={{ '--c': l.color } as CSSProperties}>
            <span data-slot="composed-chart-swatch" aria-hidden="true"></span>
            {l.label}
          </button>
        ))}
      </div>
      <div data-slot="composed-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary} style={{ '--bars': state.barCount } as CSSProperties}>
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="composed-chart-tick" aria-hidden="true" style={{ '--y': tick.y + '%' } as CSSProperties}>{tick.label}</span>
        ))}
        <div data-slot="composed-chart-groups" aria-hidden="true">
          {state.groups.map((g) => (
            <div key={g.id} data-slot="composed-chart-group" data-active={g.active ? '' : undefined}>
              <div data-slot="composed-chart-bars">
                {g.bars.map((b) => (
                  <span key={b.id} data-slot="composed-chart-bar" data-off={b.on ? undefined : ''} style={{ '--c': b.color, '--top': b.top, '--h': b.h, '--j': b.index } as CSSProperties}></span>
                ))}
              </div>
              <span data-slot="composed-chart-label" data-edge={g.edge}>{g.label}</span>
            </div>
          ))}
        </div>
        <svg data-slot="composed-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            {state.lines.map((p) => (
              <linearGradient key={p.id} x1="0" y1="0" x2="0" y2="1" id={p.grad} style={{ '--c': p.color } as CSSProperties}>
                <stop data-slot="composed-chart-stop-top" offset="0"></stop>
                <stop data-slot="composed-chart-stop-bottom" offset="1"></stop>
              </linearGradient>
            ))}
          </defs>
          {state.lines.map((p) => (
            <g key={p.id} data-slot="composed-chart-series" data-off={p.on ? undefined : ''} data-dashed={p.dashed ? '' : undefined} style={{ '--c': p.color } as CSSProperties}>
              {p.area ? (
                <path data-slot="composed-chart-area" d={p.area} fill={p.fill}></path>
              ) : null}
              <path data-slot="composed-chart-line" d={p.line}></path>
            </g>
          ))}
        </svg>
        <div data-slot="composed-chart-dots" aria-hidden="true">
          {state.lines.map((p) => (
            <div key={p.id} data-slot="composed-chart-dot-row" data-off={p.on ? undefined : ''} style={{ '--c': p.color } as CSSProperties}>
              {p.dots.map((d) => (
                <span key={d.id} data-slot="composed-chart-dot" data-active={d.active ? '' : undefined} style={{ '--x': d.x, '--y': d.y } as CSSProperties}></span>
              ))}
            </div>
          ))}
        </div>
        {state.tip ? (
          <div data-slot="composed-chart-tip" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style={{ '--x': (state.tip?.x ?? 0) + '%' } as CSSProperties}>
            <small>{state.tip?.label ?? ''}</small>
            {(state.tip?.rows ?? []).map((r) => (
              <p key={r.id} data-slot="composed-chart-tip-row" style={{ '--c': r.color } as CSSProperties}>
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
