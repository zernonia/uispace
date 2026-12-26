'use client'
// Generated from registry/funnel-chart/funnel-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Stages as bars as wide as their share of the first, growing out from the centre one after another, with the conversion between each pair.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFunnelChart, type ChartDatum } from '@uispace/core/funnel-chart'

export interface FunnelChartProps {
  data: ChartDatum[]
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function FunnelChart(props: FunnelChartProps) {
  const [controller] = useState(() => createFunnelChart({ data: props.data, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'funnel-chart', controller: controller, agent: {'actions':{'highlight':'Light one stage by its index; -1 clears it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="funnel-chart" data-us="" ref={root} className={props.className}>
      <ol data-slot="funnel-chart-stages">
        {state.stages.map((st) => (
          <li key={st.id} data-slot="funnel-chart-stage" style={{ '--i': st.index, '--w': st.width } as CSSProperties}>
            {st.step ? (
              <p data-slot="funnel-chart-step"><b>{st.step}</b>{' continue · '}{st.drop}</p>
            ) : null}
            <div data-slot="funnel-chart-row">
              <span data-slot="funnel-chart-label">{st.label}</span>
              <span data-slot="funnel-chart-track" aria-hidden="true"><span data-slot="funnel-chart-bar"></span></span>
              <span data-slot="funnel-chart-value"><b>{st.value}</b><small>{st.of}</small></span>
            </div>
          </li>
        ))}
      </ol>
      {state.overall ? (
        <figcaption data-slot="funnel-chart-overall">{state.overall + ' of the first stage reach the last'}</figcaption>
      ) : null}
    </figure>
  )
}
