<script lang="ts">
  // Generated from registry/analytics-card/analytics-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A compact card with one headline number and its change, over a small dot map of where it comes from.
  import { onMount, untrack } from 'svelte'
  import { createAnalyticsCard, type MapPoint, type GeoInput } from '@uispace/maps/blocks/analytics-card'
  import DotMap from './dot-map.svelte'

  let { label, value, previous, period, geo, points, class: className }: {
    label?: string
    value: number
    previous?: number
    period?: string
    geo: GeoInput
    points: MapPoint[]
    class?: string
  } = $props()

  const controller = createAnalyticsCard({
    label: untrack(() => label),
    value: untrack(() => value),
    previous: untrack(() => previous),
    period: untrack(() => period),
    geo: untrack(() => geo),
    points: untrack(() => points),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLabel(label))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setPrevious(previous))
  $effect(() => controller.setPeriod(period))
  $effect(() => controller.setGeo(geo))
  $effect(() => controller.setPoints(points))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'analytics-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<article data-slot="analytics-card" data-us="" bind:this={root} class={className}>
  <header data-slot="analytics-card-head">
    <small>{view.label}</small>
    <p>
      <b>{view.value}</b>
      {#if view.delta}
        <span data-slot="analytics-card-delta" data-dir={view.dir}>
          <span aria-hidden="true">{view.delta}</span>
          <span data-slot="sr-only">{view.deltaText}</span>
        </span>
      {/if}
    </p>
    {#if view.period}
      <small data-slot="analytics-card-period">vs {view.period} · {view.places}</small>
    {/if}
  </header>
  <div data-slot="analytics-card-map">
    <DotMap geo={view.geo} points={view.points} top={0} spacing={11} />
  </div>
</article>
