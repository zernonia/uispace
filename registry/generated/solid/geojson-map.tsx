// Generated from registry/geojson-map/geojson-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Your own shapes on a street map: areas, lines and points from GeoJSON, coloured by kind, with a legend that shows or hides each kind. Pointing at a shape names it; clicking one fits the map to it and opens its card.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createGeojsonMap, type MapFeatureCollection, type MapKind, type LngLat, type MapInstance } from '@uispace/maps/geojson-map'

export interface GeojsonMapProps {
  data: MapFeatureCollection
  kinds?: MapKind[]
  center?: LngLat
  zoom?: number
  selected?: string
  mapStyle?: string
  onSelect?: (event: { id: string }) => void
  onViewportChange?: (event: { center: LngLat; zoom: number; bearing: number }) => void
  onMapLoad?: (event: { map: MapInstance }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function GeojsonMap(props: GeojsonMapProps) {
  const controller = createGeojsonMap({
    data: props.data,
    kinds: props.kinds,
    center: props.center,
    zoom: props.zoom,
    selected: props.selected,
    mapStyle: props.mapStyle,
    onSelect: (event) => props.onSelect?.(event),
    onViewportChange: (event) => props.onViewportChange?.(event),
    onMapLoad: (event) => props.onMapLoad?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.kinds, (value) => controller.setKinds(value))
  createEffect(() => props.center, (value) => controller.setCenter(value))
  createEffect(() => props.zoom, (value) => controller.setZoom(value))
  createEffect(() => props.selected, (value) => controller.setSelected(value))
  createEffect(() => props.mapStyle, (value) => controller.setMapStyle(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'geojson-map', controller: controller, agent: {'actions':{'select':'Open one feature: pass its id.','toggle':'Hide or show one kind of feature: pass the kind as in the legend.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitAll':'Fit every feature in view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="geojson-map" role="group" data-us="" ref={root} aria-label={state().summary} data-ready={state().ready ? '' : undefined} class={props.class}>
      <div data-slot="geojson-map-canvas"></div>
      <div data-slot="geojson-map-legend" role="group" aria-label="Show or hide">
        <For each={state().legend} keyed={(k: any) => k.id}>
          {(k$: () => any) => (
            <button type="button" aria-pressed={k$().shown ? 'true' : 'false'} onClick={() => controller.toggle(k$().id)} style={{ '--c': k$().color }}>
              <i aria-hidden="true"></i>
              <span aria-hidden="true">{k$().label}</span>
              <small aria-hidden="true">{k$().count}</small>
              <span data-slot="sr-only">{k$().name}</span>
            </button>
          )}
        </For>
      </div>
      <div data-slot="geojson-map-controls">
        <button type="button" aria-label="Zoom in" onClick={() => controller.zoomIn()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
        </button>
        <button type="button" aria-label="Zoom out" onClick={() => controller.zoomOut()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
        </button>
        <button type="button" aria-label="Show all" onClick={() => controller.fitAll()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M3 8V3h5"></path>
            <path d="M21 8V3h-5"></path>
            <path d="M3 16v5h5"></path>
            <path d="M21 16v5h-5"></path>
          </svg>
        </button>
      </div>
      <Show when={state().tip}>
        <div data-slot="geojson-map-tip" aria-hidden="true" style={{ '--x': state().tip?.x ?? '0px', '--y': state().tip?.y ?? '0px' }}>
          <b>{state().tip?.label ?? ''}</b>
          <small>{state().tip?.kind ?? ''}</small>
        </div>
      </Show>
      <Show when={state().card}>
        <div data-slot="geojson-map-card" role="group" aria-label={state().card?.label ?? ''} data-below={state().card?.below ? '' : undefined} style={{ '--x': state().card?.x ?? '0px', '--y': state().card?.y ?? '0px' }}>
          <small>{state().card?.kind ?? ''}</small>
          <b>{state().card?.label ?? ''}</b>
          <Show when={state().card?.detail}>
            <p>{state().card?.detail ?? ''}</p>
          </Show>
          <button type="button" data-slot="geojson-map-close" aria-label="Close" onClick={() => controller.select('')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
      </Show>
      <Show when={state().attribution}>
        <small data-slot="geojson-map-attribution">{state().attribution}</small>
      </Show>
    </div>
  )
}
