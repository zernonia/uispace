'use client'
// Generated from registry/route-map/route-map.spec.mjs: edit the spec, then run `pnpm generate`.
// A trip on a street map with its alternatives: choose a route on the map or in the list, then play to send a vehicle along it while the part behind it fades and the time and distance left count down.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createRouteMap, type MapRoute, type MapMarker, type LngLat, type MapInstance } from '@uispace/maps/route-map'

export interface RouteMapProps {
  routes: MapRoute[]
  stops?: MapMarker[]
  selected?: string
  mapStyle?: string
  playback?: number
  onSelect?: (event: { id: string }) => void
  onArrive?: (event: { id: string }) => void
  onViewportChange?: (event: { center: LngLat; zoom: number; bearing: number }) => void
  onMapLoad?: (event: { map: MapInstance }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function RouteMap(props: RouteMapProps) {
  const [controller] = useState(() => createRouteMap({ routes: props.routes, stops: props.stops, selected: props.selected, mapStyle: props.mapStyle, playback: props.playback }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect, onArrive: props.onArrive, onViewportChange: props.onViewportChange, onMapLoad: props.onMapLoad })
  })
  useEffect(() => controller.setRoutes(props.routes), [controller, props.routes])
  useEffect(() => controller.setStops(props.stops), [controller, props.stops])
  useEffect(() => controller.setSelected(props.selected), [controller, props.selected])
  useEffect(() => controller.setMapStyle(props.mapStyle), [controller, props.mapStyle])
  useEffect(() => controller.setPlayback(props.playback), [controller, props.playback])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'route-map', controller: controller, agent: {'actions':{'select':'Open one stop: pass its id.','play':'Play the trip along the route.','pause':'Pause the trip.','toggle':'Play the trip, or pause it.','seek':'Jump along the route: pass 0 (start) to 1 (end).','fit':'Fit the whole route in view.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="route-map" role="group" data-us="" ref={root} aria-label={state.summary} data-ready={state.ready ? '' : undefined} data-playing={state.playing ? '' : undefined} className={props.className}>
      <div data-slot="route-map-canvas"></div>
      <div data-slot="route-map-panel">
        <div data-slot="route-map-trip">
          <button type="button" data-slot="route-map-play" aria-label={state.playing ? 'Pause' : state.done ? 'Play again' : 'Play'} onClick={() => controller.toggle()}>
            {state.playing ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M7 4h3v16H7Z"></path>
                <path d="M14 4h3v16h-3Z"></path>
              </svg>
            ) : null}
            {!state.playing ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M7 4v16l13-8Z"></path></svg>
            ) : null}
          </button>
          <p aria-live="polite">
            <b>{state.eta}</b>
            <small>{state.done ? 'Arrived' : state.left + ' to go'}</small>
          </p>
          <div data-slot="route-map-progress" role="progressbar" aria-label="Trip" aria-valuenow={state.percent} style={{ '--p': state.progress } as CSSProperties}><i></i></div>
        </div>
        <ul data-slot="route-map-routes" aria-label="Routes">
          {state.routes.map((r) => (
            <li key={r.id}>
              <button type="button" data-slot="route-map-route" aria-pressed={r.selected ? 'true' : 'false'} onClick={() => controller.select(r.id)}>
                <span>{r.label}</span>
                <b>{r.time}</b>
                <small>{r.distance + (r.extra ? ' · ' + r.extra : '')}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {state.attribution ? (
        <small data-slot="route-map-attribution">{state.attribution}</small>
      ) : null}
    </div>
  )
}
