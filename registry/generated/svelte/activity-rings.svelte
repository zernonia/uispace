<script lang="ts">
  // Generated from registry/activity-rings/activity-rings.spec.mjs: edit the spec, then run `pnpm generate`.
  // Activity rings for move, exercise and stand, a sparkline of each over the week, and the day to look at.
  import { onMount, untrack } from 'svelte'
  import { createActivityRings, type RingDay } from '@uispace/core/blocks/activity-rings'
  import PillTabs from './pill-tabs.svelte'
  import RadialBarChart from './radial-bar-chart.svelte'
  import Sparkline from './sparkline.svelte'

  let { heading, subheading, days, day, ondaychange, class: className }: {
    heading?: string
    subheading?: string
    days: RingDay[]
    day?: string
    ondaychange?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createActivityRings({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    days: untrack(() => days),
    day: untrack(() => day),
    onDayChange: (event) => ondaychange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setDays(days))
  $effect(() => controller.setDay(day))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'activity-rings', controller: controller, agent: {'actions':{'pick':'Look at one day: pass its id from view.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="activity-rings" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <PillTabs items={view.tabs} value={view.dayId} onchange={($event) => controller.pick($event.item.id)} />
  <div data-slot="activity-rings-grid">
    <article data-slot="block-panel" data-panel="rings">
      <header data-slot="block-panel-head"><h3>Today</h3></header>
      <RadialBarChart data={view.rings} label={view.closed} />
    </article>
    <ul data-slot="activity-rings-trends">
      {#each view.trends as t (t.id)}
        <li>
          <div><b>{t.label}</b><small>{t.text}</small></div>
          <Sparkline data={t.data} label={t.label} />
        </li>
      {/each}
    </ul>
  </div>
</section>
