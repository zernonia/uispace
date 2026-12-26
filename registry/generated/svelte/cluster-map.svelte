<script lang="ts">
  // Generated from registry/cluster-map/cluster-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // Thousands of points on a street map, gathered into counted bubbles that split apart as you zoom: click a bubble to zoom to where it splits, click a point for its card; points are coloured by value in three steps.
  import { onMount, untrack } from 'svelte'
  import { createClusterMap, type MapPoint, type LngLat, type MapInstance } from '@uispace/maps/cluster-map'

  let { points, center, zoom, radius, label, format, mapStyle, onselect, onviewportchange, onmapload, class: className }: {
    points: MapPoint[]
    center?: LngLat
    zoom?: number
    radius?: number
    label?: string
    format?: Intl.NumberFormatOptions
    mapStyle?: string
    onselect?: (event: { id: string }) => void
    onviewportchange?: (event: { center: LngLat; zoom: number; bearing: number }) => void
    onmapload?: (event: { map: MapInstance }) => void
    class?: string
  } = $props()

  const controller = createClusterMap({
    points: untrack(() => points),
    center: untrack(() => center),
    zoom: untrack(() => zoom),
    radius: untrack(() => radius),
    label: untrack(() => label),
    format: untrack(() => format),
    mapStyle: untrack(() => mapStyle),
    onSelect: (event) => onselect?.(event),
    onViewportChange: (event) => onviewportchange?.(event),
    onMapLoad: (event) => onmapload?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPoints(points))
  $effect(() => controller.setCenter(center))
  $effect(() => controller.setZoom(zoom))
  $effect(() => controller.setRadius(radius))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setFormat(format))
  $effect(() => controller.setMapStyle(mapStyle))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cluster-map', controller: controller, agent: {'actions':{'select':'Open one place: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitAll':'Fit every place in view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="cluster-map" role="group" data-us="" bind:this={root} aria-label={view.summary} data-ready={view.ready ? '' : undefined} class={className}>
  <div data-slot="cluster-map-canvas"></div>
  <div data-slot="cluster-map-legend">
    <p><b>{view.count}</b><small>{view.label}</small></p>
    <ol>
      {#each view.legend as l (l.id)}
        <li data-step={l.id}><i aria-hidden="true"></i><small>{l.label}</small></li>
      {/each}
    </ol>
  </div>
  <div data-slot="cluster-map-controls">
    <button type="button" aria-label="Zoom in" onclick={() => controller.zoomIn()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
    </button>
    <button type="button" aria-label="Zoom out" onclick={() => controller.zoomOut()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
    </button>
    <button type="button" aria-label="Show all" onclick={() => controller.fitAll()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
        <path d="M3 8V3h5"></path>
        <path d="M21 8V3h-5"></path>
        <path d="M3 16v5h5"></path>
        <path d="M21 16v5h-5"></path>
      </svg>
    </button>
  </div>
  {#if view.card}
    <div data-slot="cluster-map-card" role="group" aria-label={view.card?.label ?? ''} data-below={view.card?.below ? '' : undefined} style:--x={view.card?.x ?? '0px'} style:--y={view.card?.y ?? '0px'}>
      <b>{view.card?.label ?? ''}</b>
      <small>{view.card?.where ?? ''}</small>
      <button type="button" data-slot="cluster-map-close" aria-label="Close" onclick={() => controller.select('')}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
      </button>
    </div>
  {/if}
  {#if view.attribution}
    <small data-slot="cluster-map-attribution">{view.attribution}</small>
  {/if}
</div>
