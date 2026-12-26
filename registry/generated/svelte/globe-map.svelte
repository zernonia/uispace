<script lang="ts">
  // Generated from registry/globe-map/globe-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // An orthographic Earth that turns slowly by itself: drag to spin it and fling to let it coast, places breathe on its face, arcs follow great circles with a light running along them, and choosing a place turns the globe to face it.
  import { onMount, untrack } from 'svelte'
  import { createGlobeMap, type MapPoint, type GlobeArc, type GeoInput } from '@uispace/maps/globe-map'

  let { geo, markers, arcs, object, still, speed, format, selected, list, onselect, class: className }: {
    geo: GeoInput
    markers?: MapPoint[]
    arcs?: GlobeArc[]
    object?: string
    still?: boolean
    speed?: number
    format?: Intl.NumberFormatOptions
    selected?: string
    list?: boolean
    onselect?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createGlobeMap({
    geo: untrack(() => geo),
    markers: untrack(() => markers),
    arcs: untrack(() => arcs),
    object: untrack(() => object),
    still: untrack(() => still),
    speed: untrack(() => speed),
    format: untrack(() => format),
    selected: untrack(() => selected),
    list: untrack(() => list),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setGeo(geo))
  $effect(() => controller.setMarkers(markers))
  $effect(() => controller.setArcs(arcs))
  $effect(() => controller.setObject(object))
  $effect(() => controller.setStill(still))
  $effect(() => controller.setSpeed(speed))
  $effect(() => controller.setFormat(format))
  $effect(() => controller.setSelected(selected))
  $effect(() => controller.setList(list))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'globe-map', controller: controller, agent: {'actions':{'focus':'Turn the globe to face a place and select it: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="globe-map" data-us="" bind:this={root} data-dragging={view.dragging ? '' : undefined} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="globe-map-plot" tabindex="0" role="application" aria-roledescription="map" aria-label={view.summary}>
    <canvas data-slot="globe-map-canvas" aria-hidden="true"></canvas>
    {#if view.tip}
      <div data-slot="globe-map-tip" aria-hidden="true" data-below={view.tip?.below ? '' : undefined} style:--x={view.tip?.x ?? '0%'} style:--y={view.tip?.y ?? '0%'}>
        <small>{view.tip?.label ?? ''}</small>
        {#if view.tip?.value}
          <b>{view.tip?.value ?? ''}</b>
        {/if}
      </div>
    {/if}
  </div>
  {#if view.list}
    <ul data-slot="globe-map-places" aria-label="Places">
      {#each view.markers as m (m.id)}
        <li>
          <button type="button" data-slot="globe-map-place" aria-pressed={m.selected ? 'true' : 'false'} data-active={m.active ? '' : undefined} onclick={() => controller.focus(m.id)}>
            <i aria-hidden="true"></i>
            <span>{m.label}</span>
            {#if m.value}
              <b>{m.value}</b>
            {/if}
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</figure>
