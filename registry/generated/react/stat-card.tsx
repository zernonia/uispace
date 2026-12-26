'use client'
// Generated from registry/stat-card/stat-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A stat card: a figure, its change against the last period coloured by whether up is good, and a sparkline that draws itself in.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createStatCard } from '@uispace/core/stat-card'

export interface StatCardProps {
  label: string
  value: number
  previous?: number
  format?: 'number' | 'currency' | 'percent'
  currency?: string
  points?: number[]
  better?: 'up' | 'down'
  period?: string

  /** Added to the root element's classes. */
  className?: string
}

export function StatCard(props: StatCardProps) {
  const [controller] = useState(() => createStatCard({ label: props.label, value: props.value, previous: props.previous, format: props.format, currency: props.currency, points: props.points, better: props.better, period: props.period }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['article']>(null)

  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setPrevious(props.previous), [controller, props.previous])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setPoints(props.points), [controller, props.points])
  useEffect(() => controller.setBetter(props.better), [controller, props.better])
  useEffect(() => controller.setPeriod(props.period), [controller, props.period])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'stat-card', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <article data-slot="stat-card" data-us="" ref={root} data-visible={state.visible ? '' : undefined} data-tone={state.tone} className={props.className}>
      <p data-slot="stat-card-label">{state.label}</p>
      <p data-slot="stat-card-value">{state.display}</p>
      <p data-slot="stat-card-delta" data-dir={state.dir}>
        <b aria-hidden="true">{state.delta}</b>
        <span aria-hidden="true">{state.period}</span>
        <span data-slot="sr-only">{state.deltaText}</span>
      </p>
      <svg data-slot="stat-card-spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <path data-slot="stat-card-area" d={state.area}></path>
        <path data-slot="stat-card-line" pathLength="1" d={state.line}></path>
      </svg>
    </article>
  )
}
