<script lang="ts">
  // Generated from registry/revenue-mix/revenue-mix.spec.mjs: edit the spec, then run `pnpm generate`.
  // Revenue mix: switch the view and the pie, the monthly columns and the total all redraw.
  import { onMount, untrack } from 'svelte'
  import { createRevenueMix, type MixView } from '@uispace/core/blocks/revenue-mix'
  import NumberTicker from './number-ticker.svelte'
  import PillTabs from './pill-tabs.svelte'
  import PieChart from './pie-chart.svelte'
  import ColumnChart from './column-chart.svelte'

  let { heading, subheading, views, current, onviewchange, class: className }: {
    heading?: string
    subheading?: string
    views: MixView[]
    current?: string
    onviewchange?: (event: { view: string }) => void
    class?: string
  } = $props()

  const controller = createRevenueMix({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    views: untrack(() => views),
    current: untrack(() => current),
    onViewChange: (event) => onviewchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setViews(views))
  $effect(() => controller.setCurrent(current))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'revenue-mix', controller: controller, agent: {'actions':{'pick':'Switch the view: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="revenue-mix" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="revenue-mix-bar">
    <p>
      <small>Revenue this year</small>
      <b><NumberTicker value={view.total} format={view.format} /></b>
      <span data-slot="block-note">{view.lead}</span>
    </p>
    <PillTabs items={view.tabs} value={view.viewId} onchange={($event) => controller.pick($event.item.id)} />
  </div>
  <div data-slot="revenue-mix-grid">
    <article data-slot="block-panel" data-panel="share">
      <header data-slot="block-panel-head"><h3>Share</h3></header>
      <PieChart data={view.slices} />
    </article>
    <article data-slot="block-panel" data-panel="monthly">
      <header data-slot="block-panel-head"><h3>By month</h3></header>
      <ColumnChart series={view.series} data={view.rows} stacked={true} />
    </article>
  </div>
</section>
