'use client'
// Generated from registry/waterfall-chart/waterfall-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// How a starting figure becomes the final one: each change floats from the running total, rising or falling in turn, connectors carry the level across, and totals stand on the baseline.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createWaterfallChart, type WaterfallStep } from '@uispace/core/waterfall-chart'

export interface WaterfallChartProps {
  data: WaterfallStep[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function WaterfallChart(props: WaterfallChartProps) {
  const [controller] = useState(() => createWaterfallChart({ data: props.data, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'waterfall-chart', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="waterfall-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="waterfall-chart-key" aria-hidden="true">
        <span data-kind="up">{'Increase'}</span>
        <span data-kind="down">{'Decrease'}</span>
        <span data-kind="total">{'Total'}</span>
      </div>
      <div data-slot="waterfall-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary} data-shown={state.shown ? '' : undefined} style={{ '--zero': state.zero } as CSSProperties}>
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="waterfall-chart-tick" aria-hidden="true" style={{ '--y': tick.y + '%' } as CSSProperties}>{tick.label}</span>
        ))}
        <div data-slot="waterfall-chart-steps" aria-hidden="true">
          {state.steps.map((s) => (
            <div key={s.id} data-slot="waterfall-chart-step" data-kind={s.kind} data-active={s.active ? '' : undefined} data-dim={s.dim ? '' : undefined} style={{ '--i': s.index } as CSSProperties}>
              <span data-slot="waterfall-chart-bar" style={{ '--top': s.top, '--h': s.h } as CSSProperties}><b>{s.value}</b></span>
              {s.link ? (
                <i data-slot="waterfall-chart-link" style={{ '--y': s.link } as CSSProperties}></i>
              ) : null}
              <span data-slot="waterfall-chart-label">{s.label}</span>
            </div>
          ))}
        </div>
        {state.tip ? (
          <div data-slot="waterfall-chart-tip" aria-hidden="true" data-side={state.tip?.side ?? 'right'} data-kind={state.tip?.kind ?? ''} style={{ '--x': (state.tip?.x ?? 0) + '%' } as CSSProperties}>
            <small>{state.tip?.label ?? ''}</small>
            <b>{state.tip?.change ?? ''}</b>
            <span>{'Running total ' + (state.tip?.total ?? '')}</span>
          </div>
        ) : null}
      </div>
    </figure>
  )
}
