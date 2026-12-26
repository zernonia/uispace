<script lang="ts">
  // Generated from registry/flow-map/flow-map.spec.mjs: edit the spec, then run `pnpm generate`.
  // Places on a world map joined by arcs as thick as their flow, each with a light running along it: pointing at a place lights its routes and totals them, pointing at an arc shows its value.
  import { onMount, untrack } from 'svelte'
  import { createFlowMap, type MapPoint, type MapFlow, type GeoInput, type MapProjection } from '@uispace/maps/flow-map'

  let { geo, points, flows, object, projection, label, format, class: className }: {
    geo: GeoInput
    points: MapPoint[]
    flows: MapFlow[]
    object?: string
    projection?: MapProjection
    label?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createFlowMap({
    geo: untrack(() => geo),
    points: untrack(() => points),
    flows: untrack(() => flows),
    object: untrack(() => object),
    projection: untrack(() => projection),
    label: untrack(() => label),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setGeo(geo))
  $effect(() => controller.setPoints(points))
  $effect(() => controller.setFlows(flows))
  $effect(() => controller.setObject(object))
  $effect(() => controller.setProjection(projection))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flow-map', controller: controller, agent: {'actions':{'highlight':'Light one flow by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="flow-map" data-us="" bind:this={root} data-shown={view.shown ? '' : undefined} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="flow-map-plot" tabindex="0" role="application" aria-roledescription="map" aria-label={view.summary} style:--ratio={view.ratio}>
    <svg data-slot="flow-map-svg" aria-hidden="true" viewBox={view.box}>
      <g data-slot="flow-map-land">
        {#each view.land as l (l.id)}
          <path d={l.d}></path>
        {/each}
      </g>
      {#each view.arcs as a (a.id)}
        <g data-slot="flow-map-arc" data-index={a.index} data-lit={a.lit ? '' : undefined} data-dim={a.dim ? '' : undefined} style:--w={a.width} style:--speed={a.speed} style:--delay={a.delay}>
          <path data-slot="flow-map-hit" d={a.d}></path>
          <path data-slot="flow-map-line" pathLength="100" d={a.d}></path>
          <path data-slot="flow-map-light" pathLength="100" d={a.d}></path>
        </g>
      {/each}
      {#each view.places as p (p.id)}
        <g data-slot="flow-map-place" data-index={p.index} data-active={p.active ? '' : undefined} data-dim={p.dim ? '' : undefined}>
          <circle data-slot="flow-map-ring" cx={p.x} cy={p.y} r={p.r}></circle>
          <circle data-slot="flow-map-dot" cx={p.x} cy={p.y} r={p.r}></circle>
          <text data-slot="flow-map-label" x={p.lx} y={p.y} text-anchor={p.anchor}>{p.label}</text>
        </g>
      {/each}
    </svg>
    {#if view.tip}
      <div data-slot="flow-map-tip" aria-hidden="true" data-below={view.tip?.below ? '' : undefined} style:--x={view.tip?.x ?? '0%'} style:--y={view.tip?.y ?? '0%'}>
        <small>{view.tip?.label ?? ''}</small>
        <b>{view.tip?.value ?? ''}</b>
        <span>{view.tip?.note ?? ''}</span>
      </div>
    {/if}
  </div>
</figure>
