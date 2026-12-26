'use client'
// Generated from registry/pyramid-chart/pyramid-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Two sides compared row by row on one scale, like a population pyramid: bars grow out from a centre column of labels, the row under the pointer lights with both values and the gap, and a side heading toggles it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createPyramidChart, type PyramidRow } from '@uispace/core/pyramid-chart'

export interface PyramidChartProps {
  data: PyramidRow[]
  left?: string
  right?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function PyramidChart(props: PyramidChartProps) {
  const [controller] = useState(() => createPyramidChart({ data: props.data, left: props.left, right: props.right, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setLeft(props.left), [controller, props.left])
  useEffect(() => controller.setRight(props.right), [controller, props.right])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pyramid-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one side: pass \'left\' or \'right\'. One always stays.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="pyramid-chart" data-us="" ref={root} className={props.className}>
      <div data-slot="pyramid-chart-sides" role="group" aria-label="Sides">
        {state.sides.map((s) => (
          <button key={s.id} type="button" data-slot="pyramid-chart-side" data-side={s.id} aria-pressed={s.on ? 'true' : 'false'} onClick={() => controller.toggle(s.id)} style={{ '--c': s.color } as CSSProperties}>
            <i aria-hidden="true"></i>
            <span>{s.label}</span>
            <b>{s.total}</b>
          </button>
        ))}
      </div>
      <div data-slot="pyramid-chart-plot" tabIndex={0} role="application" aria-roledescription="chart" aria-label={state.summary}>
        {state.rows.map((r) => (
          <div key={r.id} data-slot="pyramid-chart-row" data-active={r.active ? '' : undefined} data-dim={r.dim ? '' : undefined} style={{ '--i': r.index } as CSSProperties}>
            <div data-slot="pyramid-chart-half" data-side="left">
              <span data-slot="pyramid-chart-bar" style={{ '--w': r.left } as CSSProperties}><b>{r.leftValue}</b></span>
            </div>
            <span data-slot="pyramid-chart-label">{r.label}</span>
            <div data-slot="pyramid-chart-half" data-side="right">
              <span data-slot="pyramid-chart-bar" style={{ '--w': r.right } as CSSProperties}><b>{r.rightValue}</b></span>
            </div>
          </div>
        ))}
        {state.tip ? (
          <div data-slot="pyramid-chart-tip" aria-hidden="true" style={{ '--y': (state.tip?.y ?? 0) + '%' } as CSSProperties}>
            <small>{state.tip?.label ?? ''}</small>
            {(state.tip?.rows ?? []).map((t) => (
              <p key={t.id} data-slot="pyramid-chart-tip-row" style={{ '--c': t.color } as CSSProperties}><i></i><span>{t.label}</span><b>{t.value}</b></p>
            ))}
            <em>{state.tip?.diff ?? ''}</em>
          </div>
        ) : null}
      </div>
      <div data-slot="pyramid-chart-axis" aria-hidden="true">
        <div data-side="left">
          {state.ticks.map((t) => (
            <span key={t.id} style={{ '--at': t.at } as CSSProperties}>{t.label}</span>
          ))}
        </div>
        <div data-side="right">
          {state.ticks.map((t) => (
            <span key={t.id} style={{ '--at': t.at } as CSSProperties}>{t.label}</span>
          ))}
        </div>
      </div>
    </figure>
  )
}
