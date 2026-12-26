'use client'
// Generated from registry/box-plot-chart/box-plot-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// The spread of each group: quartile boxes open out from the median, whiskers reach the furthest points within range, outliers sit as dots, and the group under the pointer lists its five numbers.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBoxPlotChart, type BoxGroup } from '@uispace/core/box-plot-chart'

export interface BoxPlotChartProps {
  data: BoxGroup[]
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function BoxPlotChart(props: BoxPlotChartProps) {
  const [controller] = useState(() => createBoxPlotChart({ data: props.data, label: props.label, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'box-plot-chart', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="box-plot-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="box-plot-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="box-plot-chart-tick" aria-hidden="true" style={{ '--y': tick.y + '%' } as CSSProperties}>{tick.label}</span>
        ))}
        <div data-slot="box-plot-chart-groups" aria-hidden="true">
          {state.boxes.map((b) => (
            <div key={b.id} data-slot="box-plot-chart-group" data-active={b.active ? '' : undefined} data-dim={b.dim ? '' : undefined} style={{ '--c': b.color, '--i': b.index, '--max': b.max, '--q3': b.q3, '--median': b.median, '--q1': b.q1, '--min': b.min } as CSSProperties}>
              <span data-slot="box-plot-chart-whisker"></span>
              <span data-slot="box-plot-chart-box"></span>
              <span data-slot="box-plot-chart-median"></span>
              {b.outliers.map((o) => (
                <span key={o.id} data-slot="box-plot-chart-outlier" style={{ '--y': o.y } as CSSProperties}></span>
              ))}
              <span data-slot="box-plot-chart-label">{b.label}</span>
            </div>
          ))}
        </div>
        {state.tip ? (
          <div data-slot="box-plot-chart-tip" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style={{ '--x': (state.tip?.x ?? 0) + '%' } as CSSProperties}>
            <small>{state.tip?.label ?? ''}</small>
            {(state.tip?.rows ?? []).map((r) => (
              <p key={r.id} data-slot="box-plot-chart-tip-row"><span>{r.label}</span><b>{r.value}</b></p>
            ))}
            {state.tip?.extra ? (
              <em>{state.tip?.extra ?? ''}</em>
            ) : null}
          </div>
        ) : null}
      </div>
      {state.label ? (
        <figcaption data-slot="box-plot-chart-caption">{state.label}</figcaption>
      ) : null}
    </figure>
  )
}
