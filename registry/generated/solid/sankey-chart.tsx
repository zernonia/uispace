// Generated from registry/sankey-chart/sankey-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Where an amount comes from and where it goes, as ribbons as wide as their share. Point at a stop and light travels along everything that runs through it.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSankeyChart, type SankeyStop, type SankeyFlow } from '@uispace/core/sankey-chart'

export interface SankeyChartProps {
  stops: SankeyStop[]
  flows: SankeyFlow[]
  label?: string
  format?: Intl.NumberFormatOptions
  onPick?: (event: { stop: SankeyStop }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SankeyChart(props: SankeyChartProps) {
  const controller = createSankeyChart({
    stops: props.stops,
    flows: props.flows,
    label: props.label,
    format: props.format,
    onPick: (event) => props.onPick?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.stops, (value) => controller.setStops(value))
  createEffect(() => props.flows, (value) => controller.setFlows(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sankey-chart', controller: controller, agent: {'actions':{'highlight':'Light a stop and what runs through it: pass its id, or \'\' to clear.','pick':'Choose a stop: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="sankey-chart" role="group" data-us="" ref={root} aria-label={state().summary} data-shown={state().shown ? '' : undefined} data-busy={state().busy ? '' : undefined} class={props.class} onPointerLeave={() => controller.highlight('')}>
      <svg data-slot="sankey-chart-flows" viewBox="0 0 1000 460" preserveAspectRatio="none" aria-hidden="true">
        <For each={state().links} keyed={(l: any) => l.id}>
          {(l$: () => any) => (
            <g data-slot="sankey-chart-flow" data-lit={l$().lit ? '' : undefined} data-dim={l$().dim ? '' : undefined} onPointerEnter={() => controller.highlight(l$().id)} style={{ '--c': l$().color, '--late': l$().late }}>
              <path d={l$().d} stroke-width={l$().w}></path>
              <path data-beam="" pathLength="100" d={l$().d} stroke-width={l$().w}></path>
            </g>
          )}
        </For>
      </svg>
      <For each={state().stops} keyed={(s: any) => s.id}>
        {(s$: () => any) => (
          <button type="button" data-slot="sankey-chart-stop" aria-label={s$().aria} data-end={s$().end ? '' : undefined} data-lit={s$().lit ? '' : undefined} data-dim={s$().dim ? '' : undefined} onPointerEnter={() => controller.highlight(s$().id)} onFocus={() => controller.highlight(s$().id)} onBlur={() => controller.highlight('')} onClick={() => controller.pick(s$().id)} style={{ '--c': s$().color, '--x': s$().x, '--y': s$().y, '--h': s$().h }}>
            <i aria-hidden="true"></i>
            <span>{s$().label}</span>
            <b>{s$().value}</b>
          </button>
        )}
      </For>
      <Show when={state().tip}>
        <div data-slot="sankey-chart-tip" aria-hidden="true" style={{ '--x': state().tip?.x, '--y': state().tip?.y, '--c': state().tip?.color }}>
          <small>{state().tip?.title}</small>
          <b>{state().tip?.value}</b>
          <small>{state().tip?.share}</small>
        </div>
      </Show>
    </figure>
  )
}
