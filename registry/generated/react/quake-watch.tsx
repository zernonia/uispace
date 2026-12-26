'use client'
// Generated from registry/quake-watch/quake-watch.spec.mjs: edit the spec, then run `pnpm generate`.
// A heatmap of where earthquakes cluster, on a globe, with a magnitude filter that thins the heat and the strongest of them listed beside it.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createQuakeWatch, type MapPoint } from '@uispace/maps/blocks/quake-watch'
import { ToggleGroup } from './toggle-group'
import { HeatmapMap } from './heatmap-map'
import { BarList } from './bar-list'

export interface QuakeWatchProps {
  heading?: string
  subheading?: string
  points: MapPoint[]
  label?: string
  thresholds?: number[]
  minimum?: number
  onFilter?: (event: { minimum: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function QuakeWatch(props: QuakeWatchProps) {
  const [controller] = useState(() => createQuakeWatch({ heading: props.heading, subheading: props.subheading, points: props.points, label: props.label, thresholds: props.thresholds, minimum: props.minimum }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFilter: props.onFilter })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPoints(props.points), [controller, props.points])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setThresholds(props.thresholds), [controller, props.thresholds])
  useEffect(() => controller.setMinimum(props.minimum), [controller, props.minimum])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'quake-watch', controller: controller, agent: {'actions':{'filter':'Keep earthquakes of at least a magnitude: pass it in a list, like [\'5\'].'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="quake-watch" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="quake-watch-bar">
        <ToggleGroup items={state.filters} value={state.filter} onValueChange={($event) => controller.filter($event.value)} />
        <small>{state.count}</small>
      </div>
      <div data-slot="quake-watch-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head"><h3>Where the ground shook</h3></header>
          <HeatmapMap points={state.points} label={state.label} globe={true} format={state.format} />
        </article>
        <article data-slot="block-panel" data-panel="strongest">
          <header data-slot="block-panel-head"><h3>Strongest</h3></header>
          {state.strongestTitle ? (
            <p data-slot="block-note">{state.strongestTitle}</p>
          ) : null}
          <BarList valueLabel="Magnitude" data={state.strongest} limit={6} format={state.format} />
        </article>
      </div>
    </section>
  )
}
