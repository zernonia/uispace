// Generated from registry/candlestick-chart/candlestick-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Open, high, low and close per period with volume underneath: candles grow out of their opening price in turn, and a crosshair tags the close on the axis with all four prices and the change.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCandlestickChart, type Candle } from '@uispace/core/candlestick-chart'

export interface CandlestickChartProps {
  data: Candle[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function CandlestickChart(props: CandlestickChartProps) {
  const controller = createCandlestickChart({
    data: props.data,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'candlestick-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="candlestick-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="candlestick-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="candlestick-chart-tick" aria-hidden="true" style={{ '--y': tick$().y + '%' }}>{tick$().label}</span>
          )}
        </For>
        <div data-slot="candlestick-chart-candles" aria-hidden="true">
          <For each={state().candles} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <div data-slot="candlestick-chart-candle" data-up={c$().up ? '' : undefined} data-active={c$().active ? '' : undefined} data-dim={c$().dim ? '' : undefined} style={{ '--i': c$().index }}>
                <Show when={c$().vol}>
                  <span data-slot="candlestick-chart-volume" style={{ '--v': c$().vol }}></span>
                </Show>
                <span data-slot="candlestick-chart-wick" style={{ '--top': c$().wickTop, '--h': c$().wickH }}></span>
                <span data-slot="candlestick-chart-body" style={{ '--top': c$().top, '--h': c$().h }}></span>
                <span data-slot="candlestick-chart-label" data-minor={c$().minor ? '' : undefined}>{c$().label}</span>
              </div>
            )}
          </For>
        </div>
        <Show when={state().tip}>
          <div data-slot="candlestick-chart-cross" aria-hidden="true" data-side={state().tip?.side ?? 'right'} data-up={state().tip?.up ? '' : undefined} style={{ '--x': (state().tip?.x ?? 0) + '%', '--y': (state().tip?.y ?? 0) + '%' }}>
            <span data-slot="candlestick-chart-price">{state().tip?.price ?? ''}</span>
            <div data-slot="candlestick-chart-tip">
              <small>{state().tip?.label ?? ''}</small>
              <For each={(state().tip?.rows ?? [])} keyed={(r: any) => r.id}>
                {(r$: () => any) => (
                  <p data-slot="candlestick-chart-tip-row"><span>{r$().label}</span><b>{r$().value}</b></p>
                )}
              </For>
              <em>{state().tip?.change ?? ''}</em>
              <Show when={state().tip?.volume}>
                <span data-slot="candlestick-chart-tip-volume">{'Volume ' + (state().tip?.volume ?? '')}</span>
              </Show>
            </div>
          </div>
        </Show>
      </div>
    </figure>
  )
}
