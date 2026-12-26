// Generated from registry/flow-map/flow-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Places on a world map joined by arcs as thick as their flow, each with a light running along it: pointing at a place lights its routes and totals them, pointing at an arc shows its value.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFlowMap, type MapPoint, type MapFlow, type GeoInput, type MapProjection } from '@uispace/maps/flow-map'

export interface FlowMapProps {
  geo: GeoInput
  points: MapPoint[]
  flows: MapFlow[]
  object?: string
  projection?: MapProjection
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function FlowMap(props: FlowMapProps) {
  const controller = createFlowMap({
    geo: props.geo,
    points: props.points,
    flows: props.flows,
    object: props.object,
    projection: props.projection,
    label: props.label,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.geo, (value) => controller.setGeo(value))
  createEffect(() => props.points, (value) => controller.setPoints(value))
  createEffect(() => props.flows, (value) => controller.setFlows(value))
  createEffect(() => props.object, (value) => controller.setObject(value))
  createEffect(() => props.projection, (value) => controller.setProjection(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flow-map', controller: controller, agent: {'actions':{'highlight':'Light one flow by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="flow-map" data-us="" ref={root} data-shown={state().shown ? '' : undefined} class={props.class}>
      <div data-slot="flow-map-plot" tabindex="0" role="application" aria-roledescription="map" aria-label={state().summary} style={{ '--ratio': state().ratio }}>
        <svg data-slot="flow-map-svg" aria-hidden="true" viewBox={state().box}>
          <g data-slot="flow-map-land">
            <For each={state().land} keyed={(l: any) => l.id}>
              {(l$: () => any) => (
                <path d={l$().d}></path>
              )}
            </For>
          </g>
          <For each={state().arcs} keyed={(a: any) => a.id}>
            {(a$: () => any) => (
              <g data-slot="flow-map-arc" data-index={a$().index} data-lit={a$().lit ? '' : undefined} data-dim={a$().dim ? '' : undefined} style={{ '--w': a$().width, '--speed': a$().speed, '--delay': a$().delay }}>
                <path data-slot="flow-map-hit" d={a$().d}></path>
                <path data-slot="flow-map-line" pathLength="100" d={a$().d}></path>
                <path data-slot="flow-map-light" pathLength="100" d={a$().d}></path>
              </g>
            )}
          </For>
          <For each={state().places} keyed={(p: any) => p.id}>
            {(p$: () => any) => (
              <g data-slot="flow-map-place" data-index={p$().index} data-active={p$().active ? '' : undefined} data-dim={p$().dim ? '' : undefined}>
                <circle data-slot="flow-map-ring" cx={p$().x} cy={p$().y} r={p$().r}></circle>
                <circle data-slot="flow-map-dot" cx={p$().x} cy={p$().y} r={p$().r}></circle>
                <text data-slot="flow-map-label" x={p$().lx} y={p$().y} text-anchor={p$().anchor}>{p$().label}</text>
              </g>
            )}
          </For>
        </svg>
        <Show when={state().tip}>
          <div data-slot="flow-map-tip" aria-hidden="true" data-below={state().tip?.below ? '' : undefined} style={{ '--x': state().tip?.x ?? '0%', '--y': state().tip?.y ?? '0%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <b>{state().tip?.value ?? ''}</b>
            <span>{state().tip?.note ?? ''}</span>
          </div>
        </Show>
      </div>
    </figure>
  )
}
