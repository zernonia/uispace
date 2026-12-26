'use client'
// Generated from registry/geojson-map/geojson-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Your own shapes on a street map: areas, lines and points from GeoJSON, coloured by kind, with a legend that shows or hides each kind. Pointing at a shape names it; clicking one fits the map to it and opens its card.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function GeojsonMap(props: GeojsonMapProps) {
  const [controller] = useState(() => createGeojsonMap({ data: props.data, kinds: props.kinds, center: props.center, zoom: props.zoom, selected: props.selected, mapStyle: props.mapStyle }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect, onViewportChange: props.onViewportChange, onMapLoad: props.onMapLoad })
  })
  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setKinds(props.kinds), [controller, props.kinds])
  useEffect(() => controller.setCenter(props.center), [controller, props.center])
  useEffect(() => controller.setZoom(props.zoom), [controller, props.zoom])
  useEffect(() => controller.setSelected(props.selected), [controller, props.selected])
  useEffect(() => controller.setMapStyle(props.mapStyle), [controller, props.mapStyle])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'geojson-map', controller: controller, agent: {'actions':{'select':'Open one feature: pass its id.','toggle':'Hide or show one kind of feature: pass the kind as in the legend.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitAll':'Fit every feature in view.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="geojson-map" role="group" data-us="" ref={root} aria-label={state.summary} data-ready={state.ready ? '' : undefined} className={props.className}>
      <div data-slot="geojson-map-canvas"></div>
      <div data-slot="geojson-map-legend" role="group" aria-label="Show or hide">
        {state.legend.map((k) => (
          <button key={k.id} type="button" aria-pressed={k.shown ? 'true' : 'false'} onClick={() => controller.toggle(k.id)} style={{ '--c': k.color } as CSSProperties}>
            <i aria-hidden="true"></i>
            <span aria-hidden="true">{k.label}</span>
            <small aria-hidden="true">{k.count}</small>
            <span data-slot="sr-only">{k.name}</span>
          </button>
        ))}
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
      {state.tip ? (
        <div data-slot="geojson-map-tip" aria-hidden="true" style={{ '--x': state.tip?.x ?? '0px', '--y': state.tip?.y ?? '0px' } as CSSProperties}>
          <b>{state.tip?.label ?? ''}</b>
          <small>{state.tip?.kind ?? ''}</small>
        </div>
      ) : null}
      {state.card ? (
        <div data-slot="geojson-map-card" role="group" aria-label={state.card?.label ?? ''} data-below={state.card?.below ? '' : undefined} style={{ '--x': state.card?.x ?? '0px', '--y': state.card?.y ?? '0px' } as CSSProperties}>
          <small>{state.card?.kind ?? ''}</small>
          <b>{state.card?.label ?? ''}</b>
          {state.card?.detail ? (
            <p>{state.card?.detail ?? ''}</p>
          ) : null}
          <button type="button" data-slot="geojson-map-close" aria-label="Close" onClick={() => controller.select('')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
      ) : null}
      {state.attribution ? (
        <small data-slot="geojson-map-attribution">{state.attribution}</small>
      ) : null}
    </div>
  )
}
