<script lang="ts">
  // Generated from registry/dot-map/dot-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // The land as a grid of dots with places glowing on it, each sized by its value and breathing: pointing at one shows its value, the busiest are listed beside the map, and a place that grows flashes.
  import { onMount, untrack } from 'svelte'
  import { createDotMap, type MapPoint, type GeoInput, type MapProjection } from '@uispace/maps/dot-map'

  let { geo, points, object, projection, spacing, top, label, format, class: className }: {
    geo: GeoInput
    points?: MapPoint[]
    object?: string
    projection?: MapProjection
    spacing?: number
    top?: number
    label?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createDotMap({
    geo: untrack(() => geo),
    points: untrack(() => points),
    object: untrack(() => object),
    projection: untrack(() => projection),
    spacing: untrack(() => spacing),
    top: untrack(() => top),
    label: untrack(() => label),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setGeo(geo))
  $effect(() => controller.setPoints(points))
  $effect(() => controller.setObject(object))
  $effect(() => controller.setProjection(projection))
  $effect(() => controller.setSpacing(spacing))
  $effect(() => controller.setTop(top))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dot-map', controller: controller, agent: {'actions':{'highlight':'Show one place’s value by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="dot-map" data-us="" bind:this={root} data-shown={view.shown ? '' : undefined} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="dot-map-plot" tabindex="0" role="application" aria-roledescription="map" aria-label={view.summary} style:--ratio={view.ratio}>
    <svg data-slot="dot-map-svg" aria-hidden="true" viewBox={view.box}>
      <path data-slot="dot-map-dots" d={view.dots}></path>
      {#each view.places as p (p.key)}
        <g data-slot="dot-map-place" data-index={p.index} data-active={p.active ? '' : undefined} data-flash={p.flash ? '' : undefined} style:--delay={p.delay}>
          <circle data-slot="dot-map-hit" r="12" cx={p.x} cy={p.y}></circle>
          <circle data-slot="dot-map-ring" cx={p.x} cy={p.y} r={p.r}></circle>
          <circle data-slot="dot-map-dot" cx={p.x} cy={p.y} r={p.r}></circle>
        </g>
      {/each}
    </svg>
    {#if view.tip}
      <div data-slot="dot-map-tip" aria-hidden="true" data-below={view.tip?.below ? '' : undefined} style:--x={view.tip?.x ?? '0%'} style:--y={view.tip?.y ?? '0%'}>
        <small>{view.tip?.label ?? ''}</small>
        <b>{view.tip?.value ?? ''}</b>
      </div>
    {/if}
  </div>
  {#if view.ranked.length}
    <figcaption data-slot="dot-map-side">
      <p><small>{view.label}</small><b>{view.total}</b></p>
      <ol>
        {#each view.ranked as r (r.id)}
          <li data-active={r.active ? '' : undefined} style:--share={r.share}><span>{r.label}</span><b>{r.value}</b></li>
        {/each}
      </ol>
    </figcaption>
  {/if}
</figure>
