'use client'
// Generated from registry/range-area-chart/range-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A band from low to high with a line through the typical value: the band opens out from its middle, morphs to new data, and the point under the pointer shows its range.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createRangeAreaChart, type RangePoint } from '@uispace/core/range-area-chart'

export interface RangeAreaChartProps {
  data: RangePoint[]
  label?: string
  curve?: 'smooth' | 'linear'
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function RangeAreaChart(props: RangeAreaChartProps) {
  const [controller] = useState(() => createRangeAreaChart({ data: props.data, label: props.label, curve: props.curve, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setCurve(props.curve), [controller, props.curve])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'range-area-chart', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="range-area-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="range-area-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="range-area-chart-tick" aria-hidden="true" style={{ '--y': tick.y + '%' } as CSSProperties}>{tick.label}</span>
        ))}
        <svg data-slot="range-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path data-slot="range-area-chart-band" d={state.band}></path>
          <path data-slot="range-area-chart-edge" d={state.upper}></path>
          <path data-slot="range-area-chart-edge" d={state.lower}></path>
          {state.line ? (
            <path data-slot="range-area-chart-line" d={state.line}></path>
          ) : null}
        </svg>
        {state.tip ? (
          <div data-slot="range-area-chart-cursor" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style={{ '--x': (state.tip?.x ?? 0) + '%' } as CSSProperties}>
            <span data-slot="range-area-chart-span" style={{ '--hi': state.tip?.hi ?? '0%', '--lo': state.tip?.lo ?? '0%' } as CSSProperties}></span>
            {state.tip?.mid ? (
              <span data-slot="range-area-chart-dot" style={{ '--y': state.tip?.mid ?? '0%' } as CSSProperties}></span>
            ) : null}
            <div data-slot="range-area-chart-tip">
              <small>{state.tip?.label ?? ''}</small>
              <b>{state.tip?.range ?? ''}</b>
              {state.tip?.value ? (
                <span>{(state.tip?.name ?? '') + ' ' + (state.tip?.value ?? '')}</span>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
      <div data-slot="range-area-chart-labels" aria-hidden="true">
        {state.labels.map((l) => (
          <span key={l.id} data-slot="range-area-chart-label" data-edge={l.edge} data-minor={l.minor ? '' : undefined} style={{ '--x': l.x + '%' } as CSSProperties}>{l.label}</span>
        ))}
      </div>
    </figure>
  )
}
