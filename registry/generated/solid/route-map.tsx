// Generated from registry/route-map/route-map.spec.mjs: edit the spec, then run `pnpm generate`.
// A trip on a street map with its alternatives: choose a route on the map or in the list, then play to send a vehicle along it while the part behind it fades and the time and distance left count down.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function RouteMap(props: RouteMapProps) {
  const controller = createRouteMap({
    routes: props.routes,
    stops: props.stops,
    selected: props.selected,
    mapStyle: props.mapStyle,
    playback: props.playback,
    onSelect: (event) => props.onSelect?.(event),
    onArrive: (event) => props.onArrive?.(event),
    onViewportChange: (event) => props.onViewportChange?.(event),
    onMapLoad: (event) => props.onMapLoad?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.routes, (value) => controller.setRoutes(value))
  createEffect(() => props.stops, (value) => controller.setStops(value))
  createEffect(() => props.selected, (value) => controller.setSelected(value))
  createEffect(() => props.mapStyle, (value) => controller.setMapStyle(value))
  createEffect(() => props.playback, (value) => controller.setPlayback(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'route-map', controller: controller, agent: {'actions':{'select':'Open one stop: pass its id.','play':'Play the trip along the route.','pause':'Pause the trip.','toggle':'Play the trip, or pause it.','seek':'Jump along the route: pass 0 (start) to 1 (end).','fit':'Fit the whole route in view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="route-map" role="group" data-us="" ref={root} aria-label={state().summary} data-ready={state().ready ? '' : undefined} data-playing={state().playing ? '' : undefined} class={props.class}>
      <div data-slot="route-map-canvas"></div>
      <div data-slot="route-map-panel">
        <div data-slot="route-map-trip">
          <button type="button" data-slot="route-map-play" aria-label={state().playing ? 'Pause' : state().done ? 'Play again' : 'Play'} onClick={() => controller.toggle()}>
            <Show when={state().playing}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M7 4h3v16H7Z"></path>
                <path d="M14 4h3v16h-3Z"></path>
              </svg>
            </Show>
            <Show when={!state().playing}>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M7 4v16l13-8Z"></path></svg>
            </Show>
          </button>
          <p aria-live="polite">
            <b>{state().eta}</b>
            <small>{state().done ? 'Arrived' : state().left + ' to go'}</small>
          </p>
          <div data-slot="route-map-progress" role="progressbar" aria-label="Trip" aria-valuenow={state().percent} style={{ '--p': state().progress }}><i></i></div>
        </div>
        <ul data-slot="route-map-routes" aria-label="Routes">
          <For each={state().routes} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <li>
                <button type="button" data-slot="route-map-route" aria-pressed={r$().selected ? 'true' : 'false'} onClick={() => controller.select(r$().id)}>
                  <span>{r$().label}</span>
                  <b>{r$().time}</b>
                  <small>{r$().distance + (r$().extra ? ' · ' + r$().extra : '')}</small>
                </button>
              </li>
            )}
          </For>
        </ul>
      </div>
      <Show when={state().attribution}>
        <small data-slot="route-map-attribution">{state().attribution}</small>
      </Show>
    </div>
  )
}
