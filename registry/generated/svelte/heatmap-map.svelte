<script lang="ts">
  // Generated from registry/heatmap-map/heatmap-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // Where points crowd together, as heat on a street map or a globe: far out they melt into density weighted by value; zoom in and the heat gives way to the points themselves, and a click opens a point’s card.
  import { onMount, untrack } from 'svelte'
  import { createHeatmapMap, type MapPoint, type LngLat, type MapInstance } from '@uispace/maps/heatmap-map'

  let { points, center, zoom, globe, radius, label, format, mapStyle, onselect, onviewportchange, onmapload, class: className }: {
    points: MapPoint[]
    center?: LngLat
    zoom?: number
    globe?: boolean
    radius?: number
    label?: string
    format?: Intl.NumberFormatOptions
    mapStyle?: string
    onselect?: (event: { id: string }) => void
    onviewportchange?: (event: { center: LngLat; zoom: number; bearing: number }) => void
    onmapload?: (event: { map: MapInstance }) => void
    class?: string
  } = $props()

  const controller = createHeatmapMap({
    points: untrack(() => points),
    center: untrack(() => center),
    zoom: untrack(() => zoom),
    globe: untrack(() => globe),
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
  $effect(() => controller.setGlobe(globe))
  $effect(() => controller.setRadius(radius))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setFormat(format))
  $effect(() => controller.setMapStyle(mapStyle))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'heatmap-map', controller: controller, agent: {'actions':{'select':'Open one point: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','showPoints':'Zoom in to where single points show, around the densest spot.','fitAll':'Fit every point in view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="heatmap-map" role="group" data-us="" bind:this={root} aria-label={view.summary} data-ready={view.ready ? '' : undefined} data-globe={view.globe ? '' : undefined} class={className}>
  <div data-slot="heatmap-map-canvas"></div>
  <div data-slot="heatmap-map-legend">
    <p><b>{view.count}</b><small>{view.label}</small></p>
    <div data-slot="heatmap-map-scale" aria-hidden="true">
      {#each view.steps as s (s.id)}
        <i data-step={s.id}></i>
      {/each}
    </div>
    <p data-slot="heatmap-map-ends">
      <small>{view.low}</small>
      <small>{view.mode}</small>
      <small>{view.high}</small>
    </p>
  </div>
  <div data-slot="heatmap-map-controls">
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
    <div data-slot="heatmap-map-card" role="group" aria-label={view.card?.label ?? ''} data-below={view.card?.below ? '' : undefined} style:--x={view.card?.x ?? '0px'} style:--y={view.card?.y ?? '0px'}>
      <b>{view.card?.label ?? ''}</b>
      <small>{view.card?.where ?? ''}</small>
      <button type="button" data-slot="heatmap-map-close" aria-label="Close" onclick={() => controller.select('')}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
      </button>
    </div>
  {/if}
  {#if view.attribution}
    <small data-slot="heatmap-map-attribution">{view.attribution}</small>
  {/if}
</div>
