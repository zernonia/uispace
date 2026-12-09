<script lang="ts">
  // Generated from registry/status-page/status-page.spec.mjs: edit the spec, then run `pnpm generate`.
  // A public status page: the overall state, each component with uptime bars that rise in, and incidents whose earlier updates unfold as a timeline.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createStatusPage, type StatusComponent, type Incident } from '@uiverse/core/blocks/status-page'

  let { brand, components, incidents, onsubscribe }: {
    brand: string
    components: StatusComponent[]
    incidents?: Incident[]
    onsubscribe?: (event: Record<string, never>) => void
  } = $props()

  const controller = createStatusPage({
    brand: untrack(() => brand),
    components: untrack(() => components),
    incidents: untrack(() => incidents),
    onSubscribe: (event) => onsubscribe?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setComponents(components))
  $effect(() => controller.setIncidents(incidents))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="status-page" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <header data-slot="status-page-head">
    <b>{state.brand} status</b>
    <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state.subscribed} onclick={() => controller.follow()}>
      {#if state.subscribed}
        <span>✓ Subscribed</span>
      {:else}
        <span>Subscribe to updates</span>
      {/if}
    </button>
  </header>
  <p data-slot="status-page-banner" role="status" data-state={state.state}><i aria-hidden="true"></i>{state.headline}</p>
  <ul data-slot="status-page-components">
    {#each state.components as c (c.id)}
      <li style:--i={c.i}>
        <p>
          <b>{c.name}</b>
          <span data-slot="status-page-state" data-state={c.state}>{c.word}</span>
        </p>
        <ol data-slot="status-page-days" aria-hidden="true">
          {#each c.days as d (d.id)}
            <li data-day={d.d} style:--j={d.j}></li>
          {/each}
        </ol>
        <small><span>90 days ago</span>{c.uptime}<span>Today</span></small>
      </li>
    {/each}
  </ul>
  <div data-slot="status-page-incidents">
    <h3>Past incidents</h3>
    {#if state.quiet}
      <p data-slot="status-page-quiet">No incidents in the last 90 days.</p>
    {/if}
    {#each state.incidents as x (x.id)}
      <article data-slot="status-page-incident" style:--i={x.i}>
        <p data-slot="status-page-when">{x.date}</p>
        <h4>{x.title}</h4>
        <p>
          <span data-slot="status-page-step" data-step={x.latestState}>{x.latest}</span>

          {x.summary}
        </p>
        {#if x.more}
          <button type="button" data-slot="status-page-more" aria-expanded={x.open ? 'true' : 'false'} onclick={() => controller.toggle(x.id)}>{x.more}</button>
        {/if}
        {#if x.open}
          <ol data-slot="status-page-updates">
            {#each x.earlier as u (u.id)}
              <li style:--j={u.j}>
                <span data-slot="status-page-step" data-step={u.state}>{u.word}</span>
                <small>{u.time}</small>
                <p>{u.text}</p>
              </li>
            {/each}
          </ol>
        {/if}
      </article>
    {/each}
  </div>
</section>
