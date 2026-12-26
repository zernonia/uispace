<script lang="ts">
  // Generated from registry/dashboard-goals/dashboard-goals.spec.mjs: edit the spec, then run `pnpm generate`.
  // Goals as rings that fill to how far along each is, and an overall score on a gauge.
  import { onMount, untrack } from 'svelte'
  import { createDashboardGoals, type GoalItem, type GaugeZone } from '@uispace/core/blocks/dashboard-goals'
  import GaugeChart from './gauge-chart.svelte'
  import ProgressRing from './progress-ring.svelte'

  let { heading, subheading, goals, score, scoreLabel, zones, class: className }: {
    heading?: string
    subheading?: string
    goals: GoalItem[]
    score: number
    scoreLabel?: string
    zones?: GaugeZone[]
    class?: string
  } = $props()

  const controller = createDashboardGoals({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    goals: untrack(() => goals),
    score: untrack(() => score),
    scoreLabel: untrack(() => scoreLabel),
    zones: untrack(() => zones),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setGoals(goals))
  $effect(() => controller.setScore(score))
  $effect(() => controller.setScoreLabel(scoreLabel))
  $effect(() => controller.setZones(zones))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-goals', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-goals" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="dashboard-goals-grid">
    <article data-slot="block-panel" data-panel="score">
      <header data-slot="block-panel-head"><h3>{view.scoreLabel}</h3></header>
      <GaugeChart value={view.score} zones={view.zones} label={view.scoreLabel} />
    </article>
    <article data-slot="block-panel" data-panel="goals">
      <header data-slot="block-panel-head">
        <h3>Quarter goals</h3>
        <span data-slot="block-note">{view.met}</span>
      </header>
      <ul data-slot="dashboard-goals-list">
        {#each view.goals as g (g.id)}
          <li data-met={g.met ? '' : undefined}>
            <ProgressRing value={g.percent} />
            <div><b>{g.label}</b><small>{g.text}</small></div>
          </li>
        {/each}
      </ul>
    </article>
  </div>
</section>
