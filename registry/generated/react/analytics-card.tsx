'use client'
// Generated from registry/analytics-card/analytics-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A compact card with one headline number and its change, over a small dot map of where it comes from.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createAnalyticsCard, type MapPoint, type GeoInput } from '@uispace/maps/blocks/analytics-card'
import { DotMap } from './dot-map'

export interface AnalyticsCardProps {
  label?: string
  value: number
  previous?: number
  period?: string
  geo: GeoInput
  points: MapPoint[]

  /** Added to the root element's classes. */
  className?: string
}

export function AnalyticsCard(props: AnalyticsCardProps) {
  const [controller] = useState(() => createAnalyticsCard({ label: props.label, value: props.value, previous: props.previous, period: props.period, geo: props.geo, points: props.points }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['article']>(null)

  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setPrevious(props.previous), [controller, props.previous])
  useEffect(() => controller.setPeriod(props.period), [controller, props.period])
  useEffect(() => controller.setGeo(props.geo), [controller, props.geo])
  useEffect(() => controller.setPoints(props.points), [controller, props.points])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'analytics-card', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <article data-slot="analytics-card" data-us="" ref={root} className={props.className}>
      <header data-slot="analytics-card-head">
        <small>{state.label}</small>
        <p>
          <b>{state.value}</b>
          {state.delta ? (
            <span data-slot="analytics-card-delta" data-dir={state.dir}>
              <span aria-hidden="true">{state.delta}</span>
              <span data-slot="sr-only">{state.deltaText}</span>
            </span>
          ) : null}
        </p>
        {state.period ? (
          <small data-slot="analytics-card-period">{'vs '}{state.period}{' · '}{state.places}</small>
        ) : null}
      </header>
      <div data-slot="analytics-card-map">
        <DotMap geo={state.geo} points={state.points} top={0} spacing={11} />
      </div>
    </article>
  )
}
