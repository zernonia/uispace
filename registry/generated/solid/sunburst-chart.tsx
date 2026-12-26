// Generated from registry/sunburst-chart/sunburst-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A hierarchy as rings that sweep open: pointing at a segment lights its path to the centre and shows its share, and a segment with children opens to fill the circle while the rest morph away.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSunburstChart, type SunburstNode } from '@uispace/core/sunburst-chart'

export interface SunburstChartProps {
  data: SunburstNode[]
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function SunburstChart(props: SunburstChartProps) {
  const controller = createSunburstChart({
    data: props.data,
    label: props.label,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sunburst-chart', controller: controller, agent: {'actions':{'highlight':'Light a segment’s path: pass its id, or \'\' to clear.','open':'Open a segment that has children: pass its id.','back':'Go one level back out.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="sunburst-chart" data-us="" ref={root} data-focused={state().focused ? '' : undefined} class={props.class}>
      <div data-slot="sunburst-chart-plot" role="group" aria-label={state().summary}>
        <svg data-slot="sunburst-chart-svg" viewBox="0 0 200 200" aria-hidden="true" onPointerLeave={() => controller.highlight('')}>
          <For each={state().segments} keyed={(g: any) => g.id}>
            {(g$: () => any) => (
              <path data-slot="sunburst-chart-segment" aria-hidden="true" d={g$().d} data-depth={g$().depth} data-open={g$().open ? '' : undefined} data-lit={g$().lit ? '' : undefined} data-dim={g$().dim ? '' : undefined} onPointerEnter={() => controller.highlight(g$().id)} onClick={() => controller.open(g$().id)} style={{ '--c': g$().color }}></path>
            )}
          </For>
        </svg>
        <button type="button" data-slot="sunburst-chart-center" disabled={!state().focused} onClick={() => controller.back()}>
          <Show when={state().focused}>
            <span data-slot="sr-only">{'Back out of '}{state().crumbs}{': '}</span>
          </Show>
          <small>{state().center.label}</small>
          <b>{state().center.value}</b>
          <Show when={state().center.share}>
            <span>{state().center.share}</span>
          </Show>
        </button>
      </div>
      <div data-slot="sunburst-chart-side">
        <p data-slot="sunburst-chart-crumbs" aria-live="polite">{state().crumbs}</p>
        <ul data-slot="sunburst-chart-legend">
          <For each={state().legend} keyed={(l: any) => l.id}>
            {(l$: () => any) => (
              <li>
                <button type="button" data-slot="sunburst-chart-entry" data-lit={l$().lit ? '' : undefined} aria-disabled={l$().open ? undefined : 'true'} onPointerEnter={() => controller.highlight(l$().id)} onPointerLeave={() => controller.highlight('')} onFocus={() => controller.highlight(l$().id)} onBlur={() => controller.highlight('')} onClick={() => controller.open(l$().id)} style={{ '--c': l$().color }}>
                  <i aria-hidden="true"></i>
                  <span>{l$().label}</span>
                  <b>{l$().share}</b>
                </button>
              </li>
            )}
          </For>
        </ul>
      </div>
    </figure>
  )
}
