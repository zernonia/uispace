'use client'
// Generated from registry/candlestick-chart/candlestick-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Open, high, low and close per period with volume underneath: candles grow out of their opening price in turn, and a crosshair tags the close on the axis with all four prices and the change.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createCandlestickChart, type Candle } from '@uispace/core/candlestick-chart'

export interface CandlestickChartProps {
  data: Candle[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function CandlestickChart(props: CandlestickChartProps) {
  const [controller] = useState(() => createCandlestickChart({ data: props.data, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'candlestick-chart', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="candlestick-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="candlestick-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        {state.ticks.map((tick) => (
          <span key={tick.id} data-slot="candlestick-chart-tick" aria-hidden="true" style={{ '--y': tick.y + '%' } as CSSProperties}>{tick.label}</span>
        ))}
        <div data-slot="candlestick-chart-candles" aria-hidden="true">
          {state.candles.map((c) => (
            <div key={c.id} data-slot="candlestick-chart-candle" data-up={c.up ? '' : undefined} data-active={c.active ? '' : undefined} data-dim={c.dim ? '' : undefined} style={{ '--i': c.index } as CSSProperties}>
              {c.vol ? (
                <span data-slot="candlestick-chart-volume" style={{ '--v': c.vol } as CSSProperties}></span>
              ) : null}
              <span data-slot="candlestick-chart-wick" style={{ '--top': c.wickTop, '--h': c.wickH } as CSSProperties}></span>
              <span data-slot="candlestick-chart-body" style={{ '--top': c.top, '--h': c.h } as CSSProperties}></span>
              <span data-slot="candlestick-chart-label" data-minor={c.minor ? '' : undefined}>{c.label}</span>
            </div>
          ))}
        </div>
        {state.tip ? (
          <div data-slot="candlestick-chart-cross" aria-hidden="true" data-side={state.tip?.side ?? 'right'} data-up={state.tip?.up ? '' : undefined} style={{ '--x': (state.tip?.x ?? 0) + '%', '--y': (state.tip?.y ?? 0) + '%' } as CSSProperties}>
            <span data-slot="candlestick-chart-price">{state.tip?.price ?? ''}</span>
            <div data-slot="candlestick-chart-tip">
              <small>{state.tip?.label ?? ''}</small>
              {(state.tip?.rows ?? []).map((r) => (
                <p key={r.id} data-slot="candlestick-chart-tip-row"><span>{r.label}</span><b>{r.value}</b></p>
              ))}
              <em>{state.tip?.change ?? ''}</em>
              {state.tip?.volume ? (
                <span data-slot="candlestick-chart-tip-volume">{'Volume ' + (state.tip?.volume ?? '')}</span>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </figure>
  )
}
