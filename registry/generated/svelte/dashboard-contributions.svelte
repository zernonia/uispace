<script lang="ts">
  // Generated from registry/dashboard-contributions/dashboard-contributions.spec.mjs: edit the spec, then run `pnpm generate`.
  // A year of activity: a heatmap, the total counting up, streaks, the best day and a breakdown by language.
  import { onMount, untrack } from 'svelte'
  import { createDashboardContributions, type HeatDatum, type BarListItem } from '@uispace/core/blocks/dashboard-contributions'
  import NumberTicker from './number-ticker.svelte'
  import HeatmapChart from './heatmap-chart.svelte'
  import BarList from './bar-list.svelte'

  let { heading, subheading, days, languages, unit, class: className }: {
    heading?: string
    subheading?: string
    days: HeatDatum[]
    languages: BarListItem[]
    unit?: string
    class?: string
  } = $props()

  const controller = createDashboardContributions({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    days: untrack(() => days),
    languages: untrack(() => languages),
    unit: untrack(() => unit),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setDays(days))
  $effect(() => controller.setLanguages(languages))
  $effect(() => controller.setUnit(unit))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-contributions', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-contributions" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="dashboard-contributions-top">
    <p data-slot="dashboard-contributions-total">
      <NumberTicker value={view.total} />
      <span>{view.unit} this half-year</span>
    </p>
    <dl data-slot="block-figures">
      {#each view.figures as f (f.id)}
        <div><dt>{f.label}</dt><dd>{f.value}</dd></div>
      {/each}
    </dl>
  </div>
  <div data-slot="dashboard-contributions-grid">
    <article data-slot="block-panel" data-panel="heatmap">
      <header data-slot="block-panel-head"><h3>Activity</h3></header>
      <HeatmapChart data={view.days} unit={view.unit} />
    </article>
    <article data-slot="block-panel" data-panel="languages">
      <header data-slot="block-panel-head"><h3>Languages</h3></header>
      <BarList valueLabel="Commits" data={view.languages} />
    </article>
  </div>
</section>
