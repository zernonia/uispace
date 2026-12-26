// Generated from registry/quake-watch/quake-watch.spec.mjs: edit the spec, then run `pnpm generate`.
// A heatmap of where earthquakes cluster, on a globe, with a magnitude filter that thins the heat and the strongest of them listed beside it.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function QuakeWatch(props: QuakeWatchProps) {
  const controller = createQuakeWatch({
    heading: props.heading,
    subheading: props.subheading,
    points: props.points,
    label: props.label,
    thresholds: props.thresholds,
    minimum: props.minimum,
    onFilter: (event) => props.onFilter?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.points, (value) => controller.setPoints(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.thresholds, (value) => controller.setThresholds(value))
  createEffect(() => props.minimum, (value) => controller.setMinimum(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'quake-watch', controller: controller, agent: {'actions':{'filter':'Keep earthquakes of at least a magnitude: pass it in a list, like [\'5\'].'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="quake-watch" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="quake-watch-bar">
        <ToggleGroup items={state().filters} value={state().filter} onValueChange={($event) => controller.filter($event.value)} />
        <small>{state().count}</small>
      </div>
      <div data-slot="quake-watch-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head"><h3>Where the ground shook</h3></header>
          <HeatmapMap points={state().points} label={state().label} globe={true} format={state().format} />
        </article>
        <article data-slot="block-panel" data-panel="strongest">
          <header data-slot="block-panel-head"><h3>Strongest</h3></header>
          <Show when={state().strongestTitle}>
            <p data-slot="block-note">{state().strongestTitle}</p>
          </Show>
          <BarList valueLabel="Magnitude" data={state().strongest} limit={6} format={state().format} />
        </article>
      </div>
    </section>
  )
}
