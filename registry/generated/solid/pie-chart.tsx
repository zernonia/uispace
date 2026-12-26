// Generated from registry/pie-chart/pie-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Slices open like a fan as the chart appears and re-divide smoothly on new data; pointing at a slice or its entry pulls it out and shows its share.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPieChart, type PieDatum } from '@uispace/core/pie-chart'

export interface PieChartProps {
  data: PieDatum[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function PieChart(props: PieChartProps) {
  const controller = createPieChart({
    data: props.data,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pie-chart', controller: controller, agent: {'actions':{'highlight':'Pull out one slice and show its share by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="pie-chart" data-us="" ref={root} class={props.class}>
      <div data-slot="pie-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={state().summary}>
        <svg data-slot="pie-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
          <For each={state().slices} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <path data-slot="pie-chart-slice" d={s$().path} data-active={s$().active ? '' : undefined} data-dim={s$().dim ? '' : undefined} style={{ '--c': s$().color, '--dx': s$().dx, '--dy': s$().dy }}></path>
            )}
          </For>
        </svg>
        <Show when={state().tip}>
          <div data-slot="pie-chart-tip" aria-hidden="true">
            <small>{state().tip?.label ?? ''}</small>
            <b>{state().tip?.share ?? ''}</b>
            <span>{state().tip?.value ?? ''}</span>
          </div>
        </Show>
      </div>
      <ul data-slot="pie-chart-legend">
        <For each={state().slices} keyed={(s: any) => s.id}>
          {(s$: () => any) => (
            <li>
              <button type="button" data-slot="pie-chart-entry" data-active={s$().active ? '' : undefined} onPointerEnter={() => controller.highlight(s$().index)} onPointerLeave={() => controller.highlight(-1)} onFocus={() => controller.highlight(s$().index)} onBlur={() => controller.highlight(-1)} style={{ '--c': s$().color }}>
                <i aria-hidden="true"></i>
                <span>{s$().label}</span>
                <b>{s$().share}</b>
              </button>
            </li>
          )}
        </For>
      </ul>
    </figure>
  )
}
