<script lang="ts">
  // Generated from registry/choropleth-map/choropleth-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // Regions filled by value in stepped shades of one colour, with a legend of the steps: the region under the pointer shows its value, a click zooms in on it, and the arrows walk the map west to east.
  import { onMount, untrack } from 'svelte'
  import { createChoroplethMap, type MapValue, type GeoInput, type MapProjection } from '@uispace/maps/choropleth-map'

  let { geo, data, object, projection, steps, label, format, tint, class: className }: {
    geo: GeoInput
    data?: MapValue[]
    object?: string
    projection?: MapProjection
    steps?: number
    label?: string
    format?: Intl.NumberFormatOptions
    tint?: string
    class?: string
  } = $props()

  const controller = createChoroplethMap({
    geo: untrack(() => geo),
    data: untrack(() => data),
    object: untrack(() => object),
    projection: untrack(() => projection),
    steps: untrack(() => steps),
    label: untrack(() => label),
    format: untrack(() => format),
    tint: untrack(() => tint),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setGeo(geo))
  $effect(() => controller.setData(data))
  $effect(() => controller.setObject(object))
  $effect(() => controller.setProjection(projection))
  $effect(() => controller.setSteps(steps))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setFormat(format))
  $effect(() => controller.setTint(tint))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'choropleth-map', controller: controller, agent: {'actions':{'zoom':'Zoom in on a region by its index; -1 zooms back out.','reset':'Zoom back out to the whole map.','highlight':'Show one region’s value by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="choropleth-map" data-us="" bind:this={root} data-shown={view.shown ? '' : undefined} data-zoomed={view.zoomed ? '' : undefined} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="choropleth-map-plot" tabindex="0" role="application" aria-roledescription="map" aria-label={view.summary} style:--ratio={view.ratio}>
    <svg data-slot="choropleth-map-svg" aria-hidden="true" viewBox={view.box}>
      <g data-slot="choropleth-map-view" style:--x={view.view.x} style:--y={view.view.y} style:--k={view.view.k}>
        {#each view.areas as a (a.id)}
          <path data-slot="choropleth-map-area" d={a.d} data-index={a.index} data-active={a.active ? '' : undefined} data-dim={a.dim ? '' : undefined} data-empty={a.has ? undefined : ''} style:--c={a.color}></path>
        {/each}
      </g>
    </svg>
    {#if view.zoomed}
      <button type="button" data-slot="choropleth-map-reset" onclick={() => controller.reset()}>{'Zoom out'}</button>
    {/if}
    {#if view.tip}
      <div data-slot="choropleth-map-tip" aria-hidden="true" data-below={view.tip?.below ? '' : undefined} style:--x={view.tip?.x ?? '0%'} style:--y={view.tip?.y ?? '0%'}>
        <small>{view.tip?.label ?? ''}</small>
        <b>{view.tip?.value ?? ''}</b>
      </div>
    {/if}
  </div>
  <figcaption data-slot="choropleth-map-legend">
    <span>{view.label}</span>
    <ol>
      {#each view.legend as l (l.id)}
        <li style:--c={l.color}><i aria-hidden="true"></i><small>{l.label}</small></li>
      {/each}
    </ol>
  </figcaption>
</figure>
