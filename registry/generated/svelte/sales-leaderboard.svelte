<script lang="ts">
  // Generated from registry/sales-leaderboard/sales-leaderboard.spec.mjs: edit the spec, then run `pnpm generate`.
  // A sales leaderboard: reps ranked, a bar chart and the total; switch the period to re-rank.
  import { onMount, untrack } from 'svelte'
  import { createSalesLeaderboard, type Rep } from '@uispace/core/blocks/sales-leaderboard'
  import NumberTicker from './number-ticker.svelte'
  import PillTabs from './pill-tabs.svelte'
  import BarChart from './bar-chart.svelte'

  let { heading, subheading, reps, periods, period, currency, onperiodchange, class: className }: {
    heading?: string
    subheading?: string
    reps: Rep[]
    periods: { id: string; label: string }[]
    period?: string
    currency?: string
    onperiodchange?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createSalesLeaderboard({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    reps: untrack(() => reps),
    periods: untrack(() => periods),
    period: untrack(() => period),
    currency: untrack(() => currency),
    onPeriodChange: (event) => onperiodchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setReps(reps))
  $effect(() => controller.setPeriods(periods))
  $effect(() => controller.setPeriod(period))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sales-leaderboard', controller: controller, agent: {'actions':{'pick':'Switch the period: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="sales-leaderboard" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="sales-leaderboard-bar">
    <p>
      <small>Closed this period</small>
      <b><NumberTicker value={view.total} format={view.format} /></b>
    </p>
    <PillTabs items={view.tabs} value={view.periodId} onchange={($event) => controller.pick($event.item.id)} />
  </div>
  <div data-slot="sales-leaderboard-grid">
    <ol data-slot="sales-leaderboard-list">
      {#each view.board as r (r.id)}
        <li data-top={r.top ? '' : undefined}>
          <span data-slot="sales-leaderboard-rank">{r.rank}</span>
          <span data-slot="social-post-avatar" aria-hidden="true">
            {#if r.avatar}
              <img alt="" decoding="async" src={r.avatar} />
            {/if}
            {r.initials}
          </span>
          <b>{r.name}</b>
          <span>{r.amount}</span>
        </li>
      {/each}
    </ol>
    <article data-slot="block-panel" data-panel="bars">
      <header data-slot="block-panel-head"><h3>By rep</h3></header>
      <BarChart data={view.bars} />
    </article>
  </div>
</section>
