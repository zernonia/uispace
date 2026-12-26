// Generated from registry/logistics-network/logistics-network.spec.mjs: edit the spec, then run `pnpm generate`.
// Freight between a country’s hubs on a flow map, each lane as thick as its volume, with the network’s figures and its busiest lanes in a sidebar.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createLogisticsNetwork, type MapPoint, type MapFlow, type GeoInput, type NetworkFigure } from '@uispace/maps/blocks/logistics-network'
import { FlowMap } from './flow-map'
import { BarList } from './bar-list'

export interface LogisticsNetworkProps {
  heading?: string
  subheading?: string
  geo: GeoInput
  hubs: MapPoint[]
  lanes: MapFlow[]
  figures?: NetworkFigure[]
  unit?: string

  /** Added to the root element's classes. */
  class?: string
}

export function LogisticsNetwork(props: LogisticsNetworkProps) {
  const controller = createLogisticsNetwork({
    heading: props.heading,
    subheading: props.subheading,
    geo: props.geo,
    hubs: props.hubs,
    lanes: props.lanes,
    figures: props.figures,
    unit: props.unit,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.geo, (value) => controller.setGeo(value))
  createEffect(() => props.hubs, (value) => controller.setHubs(value))
  createEffect(() => props.lanes, (value) => controller.setLanes(value))
  createEffect(() => props.figures, (value) => controller.setFigures(value))
  createEffect(() => props.unit, (value) => controller.setUnit(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'logistics-network', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="logistics-network" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="logistics-network-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head"><h3>Lanes this week</h3></header>
          <FlowMap projection="mercator" geo={state().geo} points={state().hubs} flows={state().lanes} label={state().unit} />
        </article>
        <aside data-slot="logistics-network-side" aria-label="Network figures">
          <dl data-slot="block-figures" data-cards="">
            <For each={state().figures} keyed={(f: any) => f.id}>
              {(f$: () => any) => (
                <div>
                  <dt>{f$().label}</dt>
                  <dd>
                    {f$().value}
                    <Show when={f$().note}>
                      <small>{f$().note}</small>
                    </Show>
                  </dd>
                </div>
              )}
            </For>
          </dl>
          <article data-slot="block-panel" data-panel="lanes">
            <header data-slot="block-panel-head"><h3>Busiest lanes</h3></header>
            <BarList data={state().busiest} valueLabel={state().unit} limit={6} />
          </article>
        </aside>
      </div>
    </section>
  )
}
