<script lang="ts">
  // Generated from registry/status-page/status-page.spec.mjs: edit the spec, then run `pnpm generate`.
  // A public status page: the overall state, each component with uptime bars that rise in, and incidents whose earlier updates unfold as a timeline.
  import { onMount, untrack } from 'svelte'
  import { createStatusPage, type StatusComponent, type Incident } from '@uispace/core/blocks/status-page'

  let { brand, components, incidents, onsubscribe, class: className }: {
    brand: string
    components: StatusComponent[]
    incidents?: Incident[]
    onsubscribe?: (event: Record<string, never>) => void
    class?: string
  } = $props()

  const controller = createStatusPage({
    brand: untrack(() => brand),
    components: untrack(() => components),
    incidents: untrack(() => incidents),
    onSubscribe: (event) => onsubscribe?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setComponents(components))
  $effect(() => controller.setIncidents(incidents))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'status-page', controller: controller, agent: {'actions':{'toggle':'Unfold or fold an incident’s earlier updates: pass its id.','follow':'Subscribe to status updates.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="status-page" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="status-page-head">
    <b>{view.brand} status</b>
    <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={view.subscribed} onclick={() => controller.follow()}>
      {#if view.subscribed}
        <span>✓ Subscribed</span>
      {:else}
        <span>Subscribe to updates</span>
      {/if}
    </button>
  </header>
  <p data-slot="status-page-banner" role="status" data-state={view.state}><i aria-hidden="true"></i>{view.headline}</p>
  <ul data-slot="status-page-components">
    {#each view.components as c (c.id)}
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
    {#if view.quiet}
      <p data-slot="status-page-quiet">No incidents in the last 90 days.</p>
    {/if}
    {#each view.incidents as x (x.id)}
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
