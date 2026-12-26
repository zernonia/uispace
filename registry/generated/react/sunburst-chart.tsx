'use client'
// Generated from registry/sunburst-chart/sunburst-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A hierarchy as rings that sweep open: pointing at a segment lights its path to the centre and shows its share, and a segment with children opens to fill the circle while the rest morph away.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSunburstChart, type SunburstNode } from '@uispace/core/sunburst-chart'

export interface SunburstChartProps {
  data: SunburstNode[]
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function SunburstChart(props: SunburstChartProps) {
  const [controller] = useState(() => createSunburstChart({ data: props.data, label: props.label, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sunburst-chart', controller: controller, agent: {'actions':{'highlight':'Light a segment’s path: pass its id, or \'\' to clear.','open':'Open a segment that has children: pass its id.','back':'Go one level back out.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="sunburst-chart" data-us="" ref={root} data-focused={state.focused ? '' : undefined} className={props.className}>
      <div data-slot="sunburst-chart-plot" role="group" aria-label={state.summary}>
        <svg data-slot="sunburst-chart-svg" viewBox="0 0 200 200" aria-hidden="true" onPointerLeave={() => controller.highlight('')}>
          {state.segments.map((g) => (
            <path key={g.id} data-slot="sunburst-chart-segment" aria-hidden="true" d={g.d} data-depth={g.depth} data-open={g.open ? '' : undefined} data-lit={g.lit ? '' : undefined} data-dim={g.dim ? '' : undefined} onPointerEnter={() => controller.highlight(g.id)} onClick={() => controller.open(g.id)} style={{ '--c': g.color } as CSSProperties}></path>
          ))}
        </svg>
        <button type="button" data-slot="sunburst-chart-center" disabled={!state.focused} onClick={() => controller.back()}>
          {state.focused ? (
            <span data-slot="sr-only">{'Back out of '}{state.crumbs}{': '}</span>
          ) : null}
          <small>{state.center.label}</small>
          <b>{state.center.value}</b>
          {state.center.share ? (
            <span>{state.center.share}</span>
          ) : null}
        </button>
      </div>
      <div data-slot="sunburst-chart-side">
        <p data-slot="sunburst-chart-crumbs" aria-live="polite">{state.crumbs}</p>
        <ul data-slot="sunburst-chart-legend">
          {state.legend.map((l) => (
            <li key={l.id}>
              <button type="button" data-slot="sunburst-chart-entry" data-lit={l.lit ? '' : undefined} aria-disabled={l.open ? undefined : 'true'} onPointerEnter={() => controller.highlight(l.id)} onPointerLeave={() => controller.highlight('')} onFocus={() => controller.highlight(l.id)} onBlur={() => controller.highlight('')} onClick={() => controller.open(l.id)} style={{ '--c': l.color } as CSSProperties}>
                <i aria-hidden="true"></i>
                <span>{l.label}</span>
                <b>{l.share}</b>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}
