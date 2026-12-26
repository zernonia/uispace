<script lang="ts">
  // Generated from registry/route-map/route-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // A trip on a street map with its alternatives: choose a route on the map or in the list, then play to send a vehicle along it while the part behind it fades and the time and distance left count down.
  import { onMount, untrack } from 'svelte'
  import { createRouteMap, type MapRoute, type MapMarker, type LngLat, type MapInstance } from '@uispace/maps/route-map'

  let { routes, stops, selected, mapStyle, playback, onselect, onarrive, onviewportchange, onmapload, class: className }: {
    routes: MapRoute[]
    stops?: MapMarker[]
    selected?: string
    mapStyle?: string
    playback?: number
    onselect?: (event: { id: string }) => void
    onarrive?: (event: { id: string }) => void
    onviewportchange?: (event: { center: LngLat; zoom: number; bearing: number }) => void
    onmapload?: (event: { map: MapInstance }) => void
    class?: string
  } = $props()

  const controller = createRouteMap({
    routes: untrack(() => routes),
    stops: untrack(() => stops),
    selected: untrack(() => selected),
    mapStyle: untrack(() => mapStyle),
    playback: untrack(() => playback),
    onSelect: (event) => onselect?.(event),
    onArrive: (event) => onarrive?.(event),
    onViewportChange: (event) => onviewportchange?.(event),
    onMapLoad: (event) => onmapload?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setRoutes(routes))
  $effect(() => controller.setStops(stops))
  $effect(() => controller.setSelected(selected))
  $effect(() => controller.setMapStyle(mapStyle))
  $effect(() => controller.setPlayback(playback))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'route-map', controller: controller, agent: {'actions':{'select':'Open one stop: pass its id.','play':'Play the trip along the route.','pause':'Pause the trip.','toggle':'Play the trip, or pause it.','seek':'Jump along the route: pass 0 (start) to 1 (end).','fit':'Fit the whole route in view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="route-map" role="group" data-us="" bind:this={root} aria-label={view.summary} data-ready={view.ready ? '' : undefined} data-playing={view.playing ? '' : undefined} class={className}>
  <div data-slot="route-map-canvas"></div>
  <div data-slot="route-map-panel">
    <div data-slot="route-map-trip">
      <button type="button" data-slot="route-map-play" aria-label={view.playing ? 'Pause' : view.done ? 'Play again' : 'Play'} onclick={() => controller.toggle()}>
        {#if view.playing}
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M7 4h3v16H7Z"></path>
            <path d="M14 4h3v16h-3Z"></path>
          </svg>
        {/if}
        {#if !view.playing}
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M7 4v16l13-8Z"></path></svg>
        {/if}
      </button>
      <p aria-live="polite">
        <b>{view.eta}</b>
        <small>{view.done ? 'Arrived' : view.left + ' to go'}</small>
      </p>
      <div data-slot="route-map-progress" role="progressbar" aria-label="Trip" aria-valuenow={view.percent} style:--p={view.progress}><i></i></div>
    </div>
    <ul data-slot="route-map-routes" aria-label="Routes">
      {#each view.routes as r (r.id)}
        <li>
          <button type="button" data-slot="route-map-route" aria-pressed={r.selected ? 'true' : 'false'} onclick={() => controller.select(r.id)}>
            <span>{r.label}</span>
            <b>{r.time}</b>
            <small>{r.distance + (r.extra ? ' · ' + r.extra : '')}</small>
          </button>
        </li>
      {/each}
    </ul>
  </div>
  {#if view.attribution}
    <small data-slot="route-map-attribution">{view.attribution}</small>
  {/if}
</div>
