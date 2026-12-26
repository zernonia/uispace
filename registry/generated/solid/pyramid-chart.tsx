// Generated from registry/pyramid-chart/pyramid-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Two sides compared row by row on one scale, like a population pyramid: bars grow out from a centre column of labels, the row under the pointer lights with both values and the gap, and a side heading toggles it.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPyramidChart, type PyramidRow } from '@uispace/core/pyramid-chart'

export interface PyramidChartProps {
  data: PyramidRow[]
  left?: string
  right?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function PyramidChart(props: PyramidChartProps) {
  const controller = createPyramidChart({
    data: props.data,
    left: props.left,
    right: props.right,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.left, (value) => controller.setLeft(value))
  createEffect(() => props.right, (value) => controller.setRight(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pyramid-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one side: pass \'left\' or \'right\'. One always stays.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="pyramid-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="pyramid-chart-sides" role="group" aria-label="Sides">
        <For each={state().sides} keyed={(s: any) => s.id}>
          {(s$: () => any) => (
            <button type="button" data-slot="pyramid-chart-side" data-side={s$().id} aria-pressed={s$().on ? 'true' : 'false'} onClick={() => controller.toggle(s$().id)} style={{ '--c': s$().color }}>
              <i aria-hidden="true"></i>
              <span>{s$().label}</span>
              <b>{s$().total}</b>
            </button>
          )}
        </For>
      </div>
      <div data-slot="pyramid-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <For each={state().rows} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <div data-slot="pyramid-chart-row" data-active={r$().active ? '' : undefined} data-dim={r$().dim ? '' : undefined} style={{ '--i': r$().index }}>
              <div data-slot="pyramid-chart-half" data-side="left">
                <span data-slot="pyramid-chart-bar" style={{ '--w': r$().left }}><b>{r$().leftValue}</b></span>
              </div>
              <span data-slot="pyramid-chart-label">{r$().label}</span>
              <div data-slot="pyramid-chart-half" data-side="right">
                <span data-slot="pyramid-chart-bar" style={{ '--w': r$().right }}><b>{r$().rightValue}</b></span>
              </div>
            </div>
          )}
        </For>
        <Show when={state().tip}>
          <div data-slot="pyramid-chart-tip" aria-hidden="true" style={{ '--y': (state().tip?.y ?? 0) + '%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <For each={(state().tip?.rows ?? [])} keyed={(t: any) => t.id}>
              {(t$: () => any) => (
                <p data-slot="pyramid-chart-tip-row" style={{ '--c': t$().color }}><i></i><span>{t$().label}</span><b>{t$().value}</b></p>
              )}
            </For>
            <em>{state().tip?.diff ?? ''}</em>
          </div>
        </Show>
      </div>
      <div data-slot="pyramid-chart-axis" aria-hidden="true">
        <div data-side="left">
          <For each={state().ticks} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <span style={{ '--at': t$().at }}>{t$().label}</span>
            )}
          </For>
        </div>
        <div data-side="right">
          <For each={state().ticks} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <span style={{ '--at': t$().at }}>{t$().label}</span>
            )}
          </For>
        </div>
      </div>
    </figure>
  )
}
