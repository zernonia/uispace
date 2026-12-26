// Generated from registry/heatmap-map/heatmap-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Where points crowd together, as heat on a street map or a globe: far out they melt into density weighted by value; zoom in and the heat gives way to the points themselves, and a click opens a point’s card.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeatmapMap, type MapPoint, type LngLat, type MapInstance } from '@uispace/maps/heatmap-map'

export interface HeatmapMapProps {
  points: MapPoint[]
  center?: LngLat
  zoom?: number
  globe?: boolean
  radius?: number
  label?: string
  format?: Intl.NumberFormatOptions
  mapStyle?: string
  onSelect?: (event: { id: string }) => void
  onViewportChange?: (event: { center: LngLat; zoom: number; bearing: number }) => void
  onMapLoad?: (event: { map: MapInstance }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeatmapMap(props: HeatmapMapProps) {
  const controller = createHeatmapMap({
    points: props.points,
    center: props.center,
    zoom: props.zoom,
    globe: props.globe,
    radius: props.radius,
    label: props.label,
    format: props.format,
    mapStyle: props.mapStyle,
    onSelect: (event) => props.onSelect?.(event),
    onViewportChange: (event) => props.onViewportChange?.(event),
    onMapLoad: (event) => props.onMapLoad?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.points, (value) => controller.setPoints(value))
  createEffect(() => props.center, (value) => controller.setCenter(value))
  createEffect(() => props.zoom, (value) => controller.setZoom(value))
  createEffect(() => props.globe, (value) => controller.setGlobe(value))
  createEffect(() => props.radius, (value) => controller.setRadius(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  createEffect(() => props.mapStyle, (value) => controller.setMapStyle(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'heatmap-map', controller: controller, agent: {'actions':{'select':'Open one point: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','showPoints':'Zoom in to where single points show, around the densest spot.','fitAll':'Fit every point in view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="heatmap-map" role="group" data-us="" ref={root} aria-label={state().summary} data-ready={state().ready ? '' : undefined} data-globe={state().globe ? '' : undefined} class={props.class}>
      <div data-slot="heatmap-map-canvas"></div>
      <div data-slot="heatmap-map-legend">
        <p><b>{state().count}</b><small>{state().label}</small></p>
        <div data-slot="heatmap-map-scale" aria-hidden="true">
          <For each={state().steps} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <i data-step={s$().id}></i>
            )}
          </For>
        </div>
        <p data-slot="heatmap-map-ends">
          <small>{state().low}</small>
          <small>{state().mode}</small>
          <small>{state().high}</small>
        </p>
      </div>
      <div data-slot="heatmap-map-controls">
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
      <Show when={state().card}>
        <div data-slot="heatmap-map-card" role="group" aria-label={state().card?.label ?? ''} data-below={state().card?.below ? '' : undefined} style={{ '--x': state().card?.x ?? '0px', '--y': state().card?.y ?? '0px' }}>
          <b>{state().card?.label ?? ''}</b>
          <small>{state().card?.where ?? ''}</small>
          <button type="button" data-slot="heatmap-map-close" aria-label="Close" onClick={() => controller.select('')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
      </Show>
      <Show when={state().attribution}>
        <small data-slot="heatmap-map-attribution">{state().attribution}</small>
      </Show>
    </div>
  )
}
