<script lang="ts">
  // Generated from registry/quake-watch/quake-watch.spec.mjs: edit the spec, then run `pnpm generate`.
  // A heatmap of where earthquakes cluster, on a globe, with a magnitude filter that thins the heat and the strongest of them listed beside it.
  import { onMount, untrack } from 'svelte'
  import { createQuakeWatch, type MapPoint } from '@uispace/maps/blocks/quake-watch'
  import ToggleGroup from './toggle-group.svelte'
  import HeatmapMap from './heatmap-map.svelte'
  import BarList from './bar-list.svelte'

  let { heading, subheading, points, label, thresholds, minimum, onfilter, class: className }: {
    heading?: string
    subheading?: string
    points: MapPoint[]
    label?: string
    thresholds?: number[]
    minimum?: number
    onfilter?: (event: { minimum: number }) => void
    class?: string
  } = $props()

  const controller = createQuakeWatch({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    points: untrack(() => points),
    label: untrack(() => label),
    thresholds: untrack(() => thresholds),
    minimum: untrack(() => minimum),
    onFilter: (event) => onfilter?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPoints(points))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setThresholds(thresholds))
  $effect(() => controller.setMinimum(minimum))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'quake-watch', controller: controller, agent: {'actions':{'filter':'Keep earthquakes of at least a magnitude: pass it in a list, like [\'5\'].'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="quake-watch" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="quake-watch-bar">
    <ToggleGroup items={view.filters} value={view.filter} onvaluechange={($event) => controller.filter($event.value)} />
    <small>{view.count}</small>
  </div>
  <div data-slot="quake-watch-grid">
    <article data-slot="block-panel" data-panel="map">
      <header data-slot="block-panel-head"><h3>Where the ground shook</h3></header>
      <HeatmapMap points={view.points} label={view.label} globe={true} format={view.format} />
    </article>
    <article data-slot="block-panel" data-panel="strongest">
      <header data-slot="block-panel-head"><h3>Strongest</h3></header>
      {#if view.strongestTitle}
        <p data-slot="block-note">{view.strongestTitle}</p>
      {/if}
      <BarList valueLabel="Magnitude" data={view.strongest} limit={6} format={view.format} />
    </article>
  </div>
</section>
