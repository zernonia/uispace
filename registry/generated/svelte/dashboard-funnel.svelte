<script lang="ts">
  // Generated from registry/dashboard-funnel/dashboard-funnel.spec.mjs: edit the spec, then run `pnpm generate`.
  // A conversion funnel beside where sign-ups came from, with the conversion rate and the biggest drop worked out.
  import { onMount, untrack } from 'svelte'
  import { createDashboardFunnel, type ChartDatum, type DonutDatum } from '@uispace/core/blocks/dashboard-funnel'
  import FunnelChart from './funnel-chart.svelte'
  import DonutChart from './donut-chart.svelte'

  let { heading, subheading, steps, sources, sourcesLabel, class: className }: {
    heading?: string
    subheading?: string
    steps: ChartDatum[]
    sources: DonutDatum[]
    sourcesLabel?: string
    class?: string
  } = $props()

  const controller = createDashboardFunnel({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    steps: untrack(() => steps),
    sources: untrack(() => sources),
    sourcesLabel: untrack(() => sourcesLabel),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setSteps(steps))
  $effect(() => controller.setSources(sources))
  $effect(() => controller.setSourcesLabel(sourcesLabel))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-funnel', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-funnel" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <dl data-slot="block-figures" data-cards="">
    {#each view.figures as f (f.id)}
      <div><dt>{f.label}</dt><dd>{f.value}<small>{f.note}</small></dd></div>
    {/each}
  </dl>
  <div data-slot="dashboard-funnel-grid">
    <article data-slot="block-panel" data-panel="funnel">
      <header data-slot="block-panel-head"><h3>Funnel</h3></header>
      <FunnelChart data={view.steps} />
    </article>
    <article data-slot="block-panel" data-panel="sources">
      <header data-slot="block-panel-head"><h3>Where they came from</h3></header>
      <DonutChart data={view.sources} label={view.sourcesLabel} />
    </article>
  </div>
</section>
