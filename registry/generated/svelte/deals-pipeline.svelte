<script lang="ts">
  // Generated from registry/deals-pipeline/deals-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
  // Deals by size and days open on a scatter, the biggest in a table, and an owner filter that narrows both.
  import { onMount, untrack } from 'svelte'
  import { createDealsPipeline, type Deal } from '@uispace/core/blocks/deals-pipeline'
  import NativeSelect from './native-select.svelte'
  import ScatterChart from './scatter-chart.svelte'
  import DataTable from './data-table.svelte'

  let { heading, subheading, deals, currency, onfilter, class: className }: {
    heading?: string
    subheading?: string
    deals: Deal[]
    currency?: string
    onfilter?: (event: { owner: string }) => void
    class?: string
  } = $props()

  const controller = createDealsPipeline({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    deals: untrack(() => deals),
    currency: untrack(() => currency),
    onFilter: (event) => onfilter?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setDeals(deals))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'deals-pipeline', controller: controller, agent: {'actions':{'filter':'Show one owner’s deals: pass the owner as on the filter.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="deals-pipeline" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="deals-pipeline-bar">
    <dl data-slot="block-figures">
      {#each view.figures as f (f.id)}
        <div><dt>{f.label}</dt><dd>{f.value}</dd></div>
      {/each}
    </dl>
    <NativeSelect options={view.options} value={view.owner} onvaluechange={($event) => controller.filter($event.value)} />
  </div>
  <div data-slot="deals-pipeline-grid">
    <article data-slot="block-panel" data-panel="scatter">
      <header data-slot="block-panel-head"><h3>Value by days open</h3></header>
      <ScatterChart xLabel="Days open" yLabel="Value" series={view.series} points={view.points} />
    </article>
    <article data-slot="block-panel" data-panel="top">
      <header data-slot="block-panel-head"><h3>Biggest deals</h3></header>
      <DataTable columns={view.columns} rows={view.rows} />
    </article>
  </div>
</section>
