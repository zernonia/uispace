// Generated from registry/stat-card/stat-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A stat card: a figure, its change against the last period coloured by whether up is good, and a sparkline that draws itself in.
import { createEffect, createSignal, onSettled } from 'solid-js'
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
  class?: string
}

export function StatCard(props: StatCardProps) {
  const controller = createStatCard({
    label: props.label,
    value: props.value,
    previous: props.previous,
    format: props.format,
    currency: props.currency,
    points: props.points,
    better: props.better,
    period: props.period,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['article']

  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.previous, (value) => controller.setPrevious(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.points, (value) => controller.setPoints(value))
  createEffect(() => props.better, (value) => controller.setBetter(value))
  createEffect(() => props.period, (value) => controller.setPeriod(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'stat-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <article data-slot="stat-card" data-us="" ref={root} data-visible={state().visible ? '' : undefined} data-tone={state().tone} class={props.class}>
      <p data-slot="stat-card-label">{state().label}</p>
      <p data-slot="stat-card-value">{state().display}</p>
      <p data-slot="stat-card-delta" data-dir={state().dir}>
        <b aria-hidden="true">{state().delta}</b>
        <span aria-hidden="true">{state().period}</span>
        <span data-slot="sr-only">{state().deltaText}</span>
      </p>
      <svg data-slot="stat-card-spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <path data-slot="stat-card-area" d={state().area}></path>
        <path data-slot="stat-card-line" pathLength="1" d={state().line}></path>
      </svg>
    </article>
  )
}
