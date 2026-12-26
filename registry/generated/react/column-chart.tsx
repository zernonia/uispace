'use client'
// Generated from registry/column-chart/column-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns for several series, grouped or stacked: they grow in turn, spring to new values, re-flow when a series is hidden, and show every value for the group under the pointer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createColumnChart, type ChartSeries, type ChartRow } from '@uispace/core/column-chart'

export interface ColumnChartProps {
  series: ChartSeries[]
  data: ChartRow[]
  stacked?: boolean
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function ColumnChart(props: ColumnChartProps) {
  const [controller] = useState(() => createColumnChart({ series: props.series, data: props.data, stacked: props.stacked, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setSeries(props.series), [controller, props.series])
  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setStacked(props.stacked), [controller, props.stacked])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'column-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="column-chart" data-us="" ref={root} data-stacked={state.stacked ? '' : undefined} className={props.className}>
      <div data-slot="column-chart-legend" role="group" aria-label="Series">
        {state.legend.map((l) => (
          <button key={l.id} type="button" data-slot="column-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onClick={() => controller.toggle(l.id)} style={{ '--c': l.color } as CSSProperties}>
            <span data-slot="column-chart-swatch" aria-hidden="true"></span>
            {l.label}
          </button>
        ))}
      </div>
      <div data-slot="column-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="column-chart-tick" aria-hidden="true" style={{ '--y': tick.y + '%' } as CSSProperties}>{tick.label}</span>
        ))}
        <div data-slot="column-chart-groups" aria-hidden="true">
          {state.groups.map((g) => (
            <div key={g.id} data-slot="column-chart-group" data-active={g.active ? '' : undefined} data-dim={g.dim ? '' : undefined} style={{ '--i': g.index } as CSSProperties}>
              <div data-slot="column-chart-bars">
                {g.bars.map((b) => (
                  <span key={b.id} data-slot="column-chart-bar" data-off={b.on ? undefined : ''} style={{ '--c': b.color, '--h': b.h, '--b': b.b, '--j': b.index } as CSSProperties}></span>
                ))}
              </div>
              <span data-slot="column-chart-label">{g.label}</span>
            </div>
          ))}
        </div>
        {state.tip ? (
          <div data-slot="column-chart-tip" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style={{ '--x': (state.tip?.x ?? 0) + '%' } as CSSProperties}>
            <small>{state.tip?.label ?? ''}</small>
            {(state.tip?.rows ?? []).map((r) => (
              <p key={r.id} data-slot="column-chart-tip-row" style={{ '--c': r.color } as CSSProperties}>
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
