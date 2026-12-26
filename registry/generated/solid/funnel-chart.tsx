// Generated from registry/funnel-chart/funnel-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Stages as bars as wide as their share of the first, growing out from the centre one after another, with the conversion between each pair.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFunnelChart, type ChartDatum } from '@uispace/core/funnel-chart'

export interface FunnelChartProps {
  data: ChartDatum[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function FunnelChart(props: FunnelChartProps) {
  const controller = createFunnelChart({
    data: props.data,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'funnel-chart', controller: controller, agent: {'actions':{'highlight':'Light one stage by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="funnel-chart" data-us="" ref={root} class={props.class}>
      <ol data-slot="funnel-chart-stages">
        <For each={state().stages} keyed={(st: any) => st.id}>
          {(st$: () => any) => (
            <li data-slot="funnel-chart-stage" style={{ '--i': st$().index, '--w': st$().width }}>
              <Show when={st$().step}>
                <p data-slot="funnel-chart-step"><b>{st$().step}</b>{' continue · '}{st$().drop}</p>
              </Show>
              <div data-slot="funnel-chart-row">
                <span data-slot="funnel-chart-label">{st$().label}</span>
                <span data-slot="funnel-chart-track" aria-hidden="true"><span data-slot="funnel-chart-bar"></span></span>
                <span data-slot="funnel-chart-value"><b>{st$().value}</b><small>{st$().of}</small></span>
              </div>
            </li>
          )}
        </For>
      </ol>
      <Show when={state().overall}>
        <figcaption data-slot="funnel-chart-overall">{state().overall + ' of the first stage reach the last'}</figcaption>
      </Show>
    </figure>
  )
}
