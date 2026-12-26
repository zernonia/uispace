'use client'
// Generated from registry/heatmap-map/heatmap-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Where points crowd together, as heat on a street map or a globe: far out they melt into density weighted by value; zoom in and the heat gives way to the points themselves, and a click opens a point’s card.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function HeatmapMap(props: HeatmapMapProps) {
  const [controller] = useState(() => createHeatmapMap({ points: props.points, center: props.center, zoom: props.zoom, globe: props.globe, radius: props.radius, label: props.label, format: props.format, mapStyle: props.mapStyle }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect, onViewportChange: props.onViewportChange, onMapLoad: props.onMapLoad })
  })
  useEffect(() => controller.setPoints(props.points), [controller, props.points])
  useEffect(() => controller.setCenter(props.center), [controller, props.center])
  useEffect(() => controller.setZoom(props.zoom), [controller, props.zoom])
  useEffect(() => controller.setGlobe(props.globe), [controller, props.globe])
  useEffect(() => controller.setRadius(props.radius), [controller, props.radius])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => controller.setMapStyle(props.mapStyle), [controller, props.mapStyle])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'heatmap-map', controller: controller, agent: {'actions':{'select':'Open one point: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','showPoints':'Zoom in to where single points show, around the densest spot.','fitAll':'Fit every point in view.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="heatmap-map" role="group" data-us="" ref={root} aria-label={state.summary} data-ready={state.ready ? '' : undefined} data-globe={state.globe ? '' : undefined} className={props.className}>
      <div data-slot="heatmap-map-canvas"></div>
      <div data-slot="heatmap-map-legend">
        <p><b>{state.count}</b><small>{state.label}</small></p>
        <div data-slot="heatmap-map-scale" aria-hidden="true">
          {state.steps.map((s) => (
            <i key={s.id} data-step={s.id}></i>
          ))}
        </div>
        <p data-slot="heatmap-map-ends">
          <small>{state.low}</small>
          <small>{state.mode}</small>
          <small>{state.high}</small>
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
      {state.card ? (
        <div data-slot="heatmap-map-card" role="group" aria-label={state.card?.label ?? ''} data-below={state.card?.below ? '' : undefined} style={{ '--x': state.card?.x ?? '0px', '--y': state.card?.y ?? '0px' } as CSSProperties}>
          <b>{state.card?.label ?? ''}</b>
          <small>{state.card?.where ?? ''}</small>
          <button type="button" data-slot="heatmap-map-close" aria-label="Close" onClick={() => controller.select('')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
      ) : null}
      {state.attribution ? (
        <small data-slot="heatmap-map-attribution">{state.attribution}</small>
      ) : null}
    </div>
  )
}
