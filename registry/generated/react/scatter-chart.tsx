'use client'
// Generated from registry/scatter-chart/scatter-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Points on two value axes, sized by a third: they pop in one by one, glide to new positions, fade when their series is hidden, and the nearest one shows its values.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createScatterChart, type ChartSeries, type ScatterPoint } from '@uispace/core/scatter-chart'

export interface ScatterChartProps {
  series: ChartSeries[]
  points: ScatterPoint[]
  xLabel?: string
  yLabel?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function ScatterChart(props: ScatterChartProps) {
  const [controller] = useState(() => createScatterChart({ series: props.series, points: props.points, xLabel: props.xLabel, yLabel: props.yLabel, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setSeries(props.series), [controller, props.series])
  useEffect(() => controller.setPoints(props.points), [controller, props.points])
  useEffect(() => controller.setXLabel(props.xLabel), [controller, props.xLabel])
  useEffect(() => controller.setYLabel(props.yLabel), [controller, props.yLabel])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'scatter-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="scatter-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="scatter-chart-legend" role="group" aria-label="Series">
        {state.legend.map((l) => (
          <button key={l.id} type="button" data-slot="scatter-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onClick={() => controller.toggle(l.id)} style={{ '--c': l.color } as CSSProperties}>
            <span data-slot="scatter-chart-swatch" aria-hidden="true"></span>
            {l.label}
          </button>
        ))}
      </div>
      <div data-slot="scatter-chart-frame">
        {state.yLabel ? (
          <span data-slot="scatter-chart-y-label" aria-hidden="true">{state.yLabel}</span>
        ) : null}
        <div data-slot="scatter-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
          {state.yTicks.map((t) => (
            <span key={t.id} data-slot="scatter-chart-y-tick" aria-hidden="true" style={{ '--at': t.at + '%' } as CSSProperties}>{t.label}</span>
          ))}
          {state.xTicks.map((t) => (
            <span key={t.id} data-slot="scatter-chart-x-tick" aria-hidden="true" style={{ '--at': t.at + '%' } as CSSProperties}>{t.label}</span>
          ))}
          {state.dots.map((d) => (
            <span key={d.id} data-slot="scatter-chart-dot" aria-hidden="true" data-on={d.on ? '' : undefined} data-active={d.active ? '' : undefined} style={{ '--x': d.x, '--y': d.y, '--s': d.s, '--c': d.color, '--i': d.index } as CSSProperties}></span>
          ))}
          {state.tip ? (
            <div data-slot="scatter-chart-tip" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style={{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' } as CSSProperties}>
              <b>{state.tip?.label ?? ''}</b>
              <span>{state.tip?.xText ?? ''}</span>
              <span>{state.tip?.yText ?? ''}</span>
            </div>
          ) : null}
        </div>
      </div>
      {state.xLabel ? (
        <p data-slot="scatter-chart-x-label" aria-hidden="true">{state.xLabel}</p>
      ) : null}
    </figure>
  )
}
