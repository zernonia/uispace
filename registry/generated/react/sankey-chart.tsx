'use client'
// Generated from registry/sankey-chart/sankey-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Where an amount comes from and where it goes, as ribbons as wide as their share. Point at a stop and light travels along everything that runs through it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSankeyChart, type SankeyStop, type SankeyFlow } from '@uispace/core/sankey-chart'

export interface SankeyChartProps {
  stops: SankeyStop[]
  flows: SankeyFlow[]
  label?: string
  format?: Intl.NumberFormatOptions
  onPick?: (event: { stop: SankeyStop }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SankeyChart(props: SankeyChartProps) {
  const [controller] = useState(() => createSankeyChart({ stops: props.stops, flows: props.flows, label: props.label, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPick: props.onPick })
  })
  useEffect(() => controller.setStops(props.stops), [controller, props.stops])
  useEffect(() => controller.setFlows(props.flows), [controller, props.flows])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sankey-chart', controller: controller, agent: {'actions':{'highlight':'Light a stop and what runs through it: pass its id, or \'\' to clear.','pick':'Choose a stop: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="sankey-chart" role="group" data-us="" ref={root} aria-label={state.summary} data-shown={state.shown ? '' : undefined} data-busy={state.busy ? '' : undefined} className={props.className} onPointerLeave={() => controller.highlight('')}>
      <svg data-slot="sankey-chart-flows" viewBox="0 0 1000 460" preserveAspectRatio="none" aria-hidden="true">
        {state.links.map((l) => (
          <g key={l.id} data-slot="sankey-chart-flow" data-lit={l.lit ? '' : undefined} data-dim={l.dim ? '' : undefined} onPointerEnter={() => controller.highlight(l.id)} style={{ '--c': l.color, '--late': l.late } as CSSProperties}>
            <path d={l.d} strokeWidth={l.w}></path>
            <path data-beam="" pathLength="100" d={l.d} strokeWidth={l.w}></path>
          </g>
        ))}
      </svg>
      {state.stops.map((s) => (
        <button key={s.id} type="button" data-slot="sankey-chart-stop" aria-label={s.aria} data-end={s.end ? '' : undefined} data-lit={s.lit ? '' : undefined} data-dim={s.dim ? '' : undefined} onPointerEnter={() => controller.highlight(s.id)} onFocus={() => controller.highlight(s.id)} onBlur={() => controller.highlight('')} onClick={() => controller.pick(s.id)} style={{ '--c': s.color, '--x': s.x, '--y': s.y, '--h': s.h } as CSSProperties}>
          <i aria-hidden="true"></i>
          <span>{s.label}</span>
          <b>{s.value}</b>
        </button>
      ))}
      {state.tip ? (
        <div data-slot="sankey-chart-tip" aria-hidden="true" style={{ '--x': state.tip?.x, '--y': state.tip?.y, '--c': state.tip?.color } as CSSProperties}>
          <small>{state.tip?.title}</small>
          <b>{state.tip?.value}</b>
          <small>{state.tip?.share}</small>
        </div>
      ) : null}
    </figure>
  )
}
