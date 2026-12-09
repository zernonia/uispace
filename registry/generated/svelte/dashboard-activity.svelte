<script lang="ts">
  // Generated from registry/dashboard-activity/dashboard-activity.spec.mjs: edit the spec, then run `pnpm generate`.
  // A live activity feed: while Live is on, new events slide in at the top and the counters tick up; pausing holds it still.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDashboardActivity, type Activity } from '@uiverse/core/blocks/dashboard-activity'

  let { heading, items, incoming, interval }: {
    heading?: string
    items: Activity[]
    incoming?: Omit<Activity, 'id' | 'time'>[]
    interval?: number
  } = $props()

  const controller = createDashboardActivity({
    heading: untrack(() => heading),
    items: untrack(() => items),
    incoming: untrack(() => incoming),
    interval: untrack(() => interval),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setIncoming(incoming))
  $effect(() => controller.setInterval(interval))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-activity" data-block bind:this={root} data-visible={state.visible ? '' : undefined} data-live={state.live ? '' : undefined}>
  <div data-slot="dashboard-activity-card">
    <header data-slot="dashboard-activity-head">
      <h2>{state.heading}</h2>
      <button type="button" data-slot="dashboard-activity-live" aria-pressed={state.live ? 'true' : 'false'} onclick={() => controller.toggle()}><i aria-hidden="true"></i>Live</button>
    </header>
    <dl data-slot="dashboard-activity-stats">
      {#each state.stats as s (s.id)}
        <div data-kind={s.id}><dt>{s.label}</dt><dd>{s.n}</dd></div>
      {/each}
    </dl>
    <ul data-slot="dashboard-activity-feed" aria-live="polite">
      {#each state.items as a (a.id)}
        <li data-slot="dashboard-activity-item" data-kind={a.kind} data-fresh={a.fresh ? '' : undefined} style:--i={a.i}>
          <span data-slot="dashboard-activity-avatar" aria-hidden="true">{a.initials}</span>
          <p><b>{a.who}</b> {a.action} <b>{a.target}</b></p>
          <small>{a.time}</small>
        </li>
      {/each}
    </ul>
  </div>
</section>
