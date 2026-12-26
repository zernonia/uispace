'use client'
// Generated from registry/revenue-mix/revenue-mix.spec.mjs: edit the spec, then run `pnpm generate`.
// Revenue mix: switch the view and the pie, the monthly columns and the total all redraw.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRevenueMix, type MixView } from '@uispace/core/blocks/revenue-mix'
import { NumberTicker } from './number-ticker'
import { PillTabs } from './pill-tabs'
import { PieChart } from './pie-chart'
import { ColumnChart } from './column-chart'

export interface RevenueMixProps {
  heading?: string
  subheading?: string
  views: MixView[]
  current?: string
  onViewChange?: (event: { view: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function RevenueMix(props: RevenueMixProps) {
  const [controller] = useState(() => createRevenueMix({ heading: props.heading, subheading: props.subheading, views: props.views, current: props.current }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onViewChange: props.onViewChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setViews(props.views), [controller, props.views])
  useEffect(() => controller.setCurrent(props.current), [controller, props.current])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'revenue-mix', controller: controller, agent: {'actions':{'pick':'Switch the view: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="revenue-mix" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="revenue-mix-bar">
        <p>
          <small>Revenue this year</small>
          <b><NumberTicker value={state.total} format={state.format} /></b>
          <span data-slot="block-note">{state.lead}</span>
        </p>
        <PillTabs items={state.tabs} value={state.viewId} onChange={($event) => controller.pick($event.item.id)} />
      </div>
      <div data-slot="revenue-mix-grid">
        <article data-slot="block-panel" data-panel="share">
          <header data-slot="block-panel-head"><h3>Share</h3></header>
          <PieChart data={state.slices} />
        </article>
        <article data-slot="block-panel" data-panel="monthly">
          <header data-slot="block-panel-head"><h3>By month</h3></header>
          <ColumnChart series={state.series} data={state.rows} stacked={true} />
        </article>
      </div>
    </section>
  )
}
