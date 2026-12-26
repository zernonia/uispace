'use client'
// Generated from registry/pie-chart/pie-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Slices open like a fan as the chart appears and re-divide smoothly on new data; pointing at a slice or its entry pulls it out and shows its share.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createPieChart, type PieDatum } from '@uispace/core/pie-chart'

export interface PieChartProps {
  data: PieDatum[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function PieChart(props: PieChartProps) {
  const [controller] = useState(() => createPieChart({ data: props.data, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pie-chart', controller: controller, agent: {'actions':{'highlight':'Pull out one slice and show its share by its index; -1 clears it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="pie-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="pie-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        <svg data-slot="pie-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
          {state.slices.map((s) => (
            <path key={s.id} data-slot="pie-chart-slice" d={s.path} data-active={s.active ? '' : undefined} data-dim={s.dim ? '' : undefined} style={{ '--c': s.color, '--dx': s.dx, '--dy': s.dy } as CSSProperties}></path>
          ))}
        </svg>
        {state.tip ? (
          <div data-slot="pie-chart-tip" aria-hidden="true">
            <small>{state.tip?.label ?? ''}</small>
            <b>{state.tip?.share ?? ''}</b>
            <span>{state.tip?.value ?? ''}</span>
          </div>
        ) : null}
      </div>
      <ul data-slot="pie-chart-legend">
        {state.slices.map((s) => (
          <li key={s.id}>
            <button type="button" data-slot="pie-chart-entry" data-active={s.active ? '' : undefined} onPointerEnter={() => controller.highlight(s.index)} onPointerLeave={() => controller.highlight(-1)} onFocus={() => controller.highlight(s.index)} onBlur={() => controller.highlight(-1)} style={{ '--c': s.color } as CSSProperties}>
              <i aria-hidden="true"></i>
              <span>{s.label}</span>
              <b>{s.share}</b>
            </button>
          </li>
        ))}
      </ul>
    </figure>
  )
}
