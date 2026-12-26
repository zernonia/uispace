// Generated from registry/analytics-card/analytics-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A compact card with one headline number and its change, over a small dot map of where it comes from.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function AnalyticsCard(props: AnalyticsCardProps) {
  const controller = createAnalyticsCard({
    label: props.label,
    value: props.value,
    previous: props.previous,
    period: props.period,
    geo: props.geo,
    points: props.points,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['article']

  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.previous, (value) => controller.setPrevious(value))
  createEffect(() => props.period, (value) => controller.setPeriod(value))
  createEffect(() => props.geo, (value) => controller.setGeo(value))
  createEffect(() => props.points, (value) => controller.setPoints(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'analytics-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <article data-slot="analytics-card" data-us="" ref={root} class={props.class}>
      <header data-slot="analytics-card-head">
        <small>{state().label}</small>
        <p>
          <b>{state().value}</b>
          <Show when={state().delta}>
            <span data-slot="analytics-card-delta" data-dir={state().dir}>
              <span aria-hidden="true">{state().delta}</span>
              <span data-slot="sr-only">{state().deltaText}</span>
            </span>
          </Show>
        </p>
        <Show when={state().period}>
          <small data-slot="analytics-card-period">{'vs '}{state().period}{' · '}{state().places}</small>
        </Show>
      </header>
      <div data-slot="analytics-card-map">
        <DotMap geo={state().geo} points={state().points} top={0} spacing={11} />
      </div>
    </article>
  )
}
