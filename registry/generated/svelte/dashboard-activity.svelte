<script lang="ts">
  // Generated from registry/dashboard-activity/dashboard-activity.spec.mjs: edit the spec, then run `pnpm generate`.
  // A live activity feed: while Live is on, new events slide in at the top and the counters tick up; pausing holds it still.
  import { onMount, untrack } from 'svelte'
  import { createDashboardActivity, type Activity } from '@uispace/core/blocks/dashboard-activity'

  let { heading, items, incoming, interval, class: className }: {
    heading?: string
    items: Activity[]
    incoming?: Omit<Activity, 'id' | 'time'>[]
    interval?: number
    class?: string
  } = $props()

  const controller = createDashboardActivity({
    heading: untrack(() => heading),
    items: untrack(() => items),
    incoming: untrack(() => incoming),
    interval: untrack(() => interval),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setIncoming(incoming))
  $effect(() => controller.setInterval(interval))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-activity', controller: controller, agent: {'actions':{'toggle':'Pause the live feed, or start it again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-activity" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} data-live={view.live ? '' : undefined} class={className}>
  <div data-slot="dashboard-activity-card">
    <header data-slot="dashboard-activity-head">
      <h2>{view.heading}</h2>
      <button type="button" data-slot="dashboard-activity-live" aria-pressed={view.live ? 'true' : 'false'} onclick={() => controller.toggle()}><i aria-hidden="true"></i>Live</button>
    </header>
    <dl data-slot="dashboard-activity-stats">
      {#each view.stats as s (s.id)}
        <div data-kind={s.id}><dt>{s.label}</dt><dd>{s.n}</dd></div>
      {/each}
    </dl>
    <ul data-slot="dashboard-activity-feed" aria-live="polite">
      {#each view.items as a (a.id)}
        <li data-slot="dashboard-activity-item" data-kind={a.kind} data-fresh={a.fresh ? '' : undefined} style:--i={a.i}>
          <span data-slot="dashboard-activity-avatar" aria-hidden="true">
            {#if a.avatar}
              <img data-slot="dashboard-activity-image" alt="" draggable="false" decoding="async" src={a.avatar} />
            {/if}
            {a.initials}
          </span>
          <p><b>{a.who}</b> {a.action} <b>{a.target}</b></p>
          <small>{a.time}</small>
        </li>
      {/each}
    </ul>
  </div>
</section>
