// Generated from registry/waterfall-chart/waterfall-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// How a starting figure becomes the final one: each change floats from the running total, rising or falling in turn, connectors carry the level across, and totals stand on the baseline.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createWaterfallChart, type WaterfallStep } from '@uispace/core/waterfall-chart'

export interface WaterfallChartProps {
  data: WaterfallStep[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function WaterfallChart(props: WaterfallChartProps) {
  const controller = createWaterfallChart({
    data: props.data,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'waterfall-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="waterfall-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="waterfall-chart-key" aria-hidden="true">
        <span data-kind="up">{'Increase'}</span>
        <span data-kind="down">{'Decrease'}</span>
        <span data-kind="total">{'Total'}</span>
      </div>
      <div data-slot="waterfall-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary} data-shown={state().shown ? '' : undefined} style={{ '--zero': state().zero }}>
        <For each={state().ticks} keyed={(tick: any) => tick.id}>
          {(tick$: () => any) => (
            <span data-slot="waterfall-chart-tick" aria-hidden="true" style={{ '--y': tick$().y + '%' }}>{tick$().label}</span>
          )}
        </For>
        <div data-slot="waterfall-chart-steps" aria-hidden="true">
          <For each={state().steps} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <div data-slot="waterfall-chart-step" data-kind={s$().kind} data-active={s$().active ? '' : undefined} data-dim={s$().dim ? '' : undefined} style={{ '--i': s$().index }}>
                <span data-slot="waterfall-chart-bar" style={{ '--top': s$().top, '--h': s$().h }}><b>{s$().value}</b></span>
                <Show when={s$().link}>
                  <i data-slot="waterfall-chart-link" style={{ '--y': s$().link }}></i>
                </Show>
                <span data-slot="waterfall-chart-label">{s$().label}</span>
              </div>
            )}
          </For>
        </div>
        <Show when={state().tip}>
          <div data-slot="waterfall-chart-tip" aria-hidden="true" data-side={state().tip?.side ?? 'right'} data-kind={state().tip?.kind ?? ''} style={{ '--x': (state().tip?.x ?? 0) + '%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <b>{state().tip?.change ?? ''}</b>
            <span>{'Running total ' + (state().tip?.total ?? '')}</span>
          </div>
        </Show>
      </div>
    </figure>
  )
}
