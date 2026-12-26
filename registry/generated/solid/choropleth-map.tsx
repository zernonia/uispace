// Generated from registry/choropleth-map/choropleth-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Regions filled by value in stepped shades of one colour, with a legend of the steps: the region under the pointer shows its value, a click zooms in on it, and the arrows walk the map west to east.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createChoroplethMap, type MapValue, type GeoInput, type MapProjection } from '@uispace/maps/choropleth-map'

export interface ChoroplethMapProps {
  geo: GeoInput
  data?: MapValue[]
  object?: string
  projection?: MapProjection
  steps?: number
  label?: string
  format?: Intl.NumberFormatOptions
  tint?: string

  /** Added to the root element's classes. */
  class?: string
}

export function ChoroplethMap(props: ChoroplethMapProps) {
  const controller = createChoroplethMap({
    geo: props.geo,
    data: props.data,
    object: props.object,
    projection: props.projection,
    steps: props.steps,
    label: props.label,
    format: props.format,
    tint: props.tint,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.geo, (value) => controller.setGeo(value))
  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.object, (value) => controller.setObject(value))
  createEffect(() => props.projection, (value) => controller.setProjection(value))
  createEffect(() => props.steps, (value) => controller.setSteps(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  createEffect(() => props.tint, (value) => controller.setTint(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'choropleth-map', controller: controller, agent: {'actions':{'zoom':'Zoom in on a region by its index; -1 zooms back out.','reset':'Zoom back out to the whole map.','highlight':'Show one region’s value by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="choropleth-map" data-us="" ref={root} data-shown={state().shown ? '' : undefined} data-zoomed={state().zoomed ? '' : undefined} class={props.class}>
      <div data-slot="choropleth-map-plot" tabindex="0" role="application" aria-roledescription="map" aria-label={state().summary} style={{ '--ratio': state().ratio }}>
        <svg data-slot="choropleth-map-svg" aria-hidden="true" viewBox={state().box}>
          <g data-slot="choropleth-map-view" style={{ '--x': state().view.x, '--y': state().view.y, '--k': state().view.k }}>
            <For each={state().areas} keyed={(a: any) => a.id}>
              {(a$: () => any) => (
                <path data-slot="choropleth-map-area" d={a$().d} data-index={a$().index} data-active={a$().active ? '' : undefined} data-dim={a$().dim ? '' : undefined} data-empty={a$().has ? undefined : ''} style={{ '--c': a$().color }}></path>
              )}
            </For>
          </g>
        </svg>
        <Show when={state().zoomed}>
          <button type="button" data-slot="choropleth-map-reset" onClick={() => controller.reset()}>{'Zoom out'}</button>
        </Show>
        <Show when={state().tip}>
          <div data-slot="choropleth-map-tip" aria-hidden="true" data-below={state().tip?.below ? '' : undefined} style={{ '--x': state().tip?.x ?? '0%', '--y': state().tip?.y ?? '0%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <b>{state().tip?.value ?? ''}</b>
          </div>
        </Show>
      </div>
      <figcaption data-slot="choropleth-map-legend">
        <span>{state().label}</span>
        <ol>
          <For each={state().legend} keyed={(l: any) => l.id}>
            {(l$: () => any) => (
              <li style={{ '--c': l$().color }}><i aria-hidden="true"></i><small>{l$().label}</small></li>
            )}
          </For>
        </ol>
      </figcaption>
    </figure>
  )
}
