// Generated from registry/tile-map/tile-map.spec.mjs: edit the spec, then run `pnpm generate`.
// A real street map you can drag, pinch and turn (MapLibre on CARTO basemaps, light or dark with the page) with markers on it: choosing one flies to it and opens its card, and the buttons zoom, point north again and fit every marker in view.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createTileMap, type MapMarker, type LngLat, type MapInstance } from '@uispace/maps/tile-map'

export interface TileMapProps {
  markers?: MapMarker[]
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

export function TileMap(props: TileMapProps) {
  const controller = createTileMap({
    markers: props.markers,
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

  createEffect(() => props.markers, (value) => controller.setMarkers(value))
  createEffect(() => props.center, (value) => controller.setCenter(value))
  createEffect(() => props.zoom, (value) => controller.setZoom(value))
  createEffect(() => props.selected, (value) => controller.setSelected(value))
  createEffect(() => props.mapStyle, (value) => controller.setMapStyle(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tile-map', controller: controller, agent: {'actions':{'select':'Open one place: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','north':'Point the map north again.','fitAll':'Fit every place in view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="tile-map" role="group" data-us="" ref={root} aria-label={state().summary} data-ready={state().ready ? '' : undefined} class={props.class}>
      <div data-slot="tile-map-canvas"></div>
      <div data-slot="tile-map-controls">
        <button type="button" aria-label="Zoom in" disabled={state().zoomedIn} onClick={() => controller.zoomIn()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
        </button>
        <button type="button" aria-label="Zoom out" disabled={state().zoomedOut} onClick={() => controller.zoomOut()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
        </button>
        <button type="button" data-slot="tile-map-compass" aria-label="Point north" data-rotated={state().rotated ? '' : undefined} onClick={() => controller.north()} style={{ '--bearing': state().bearing }}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M12 3 16 12H8Z"></path>
            <path d="M8 12h8l-4 9Z"></path>
          </svg>
        </button>
        <button type="button" aria-label="Show all places" onClick={() => controller.fitAll()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M3 8V3h5"></path>
            <path d="M21 8V3h-5"></path>
            <path d="M3 16v5h5"></path>
            <path d="M21 16v5h-5"></path>
          </svg>
        </button>
      </div>
      <Show when={state().card}>
        <div data-slot="tile-map-card" role="group" aria-label={state().card?.label ?? ''} data-below={state().card?.below ? '' : undefined} style={{ '--x': state().card?.x ?? '0px', '--y': state().card?.y ?? '0px' }}>
          <b>{state().card?.label ?? ''}</b>
          <Show when={state().card?.detail}>
            <small>{state().card?.detail ?? ''}</small>
          </Show>
          <button type="button" data-slot="tile-map-close" aria-label="Close" onClick={() => controller.select('')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
      </Show>
      <Show when={state().attribution}>
        <small data-slot="tile-map-attribution">{state().attribution}</small>
      </Show>
    </div>
  )
}
