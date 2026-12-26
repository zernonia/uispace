<script lang="ts">
  // Generated from registry/integrations-grid/integrations-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A searchable grid of integrations filtered by category; each Connect button turns into a ticked "Connected".
  import { onMount, untrack } from 'svelte'
  import { createIntegrationsGrid, type Integration } from '@uispace/core/blocks/integrations-grid'

  let { title, subtitle, items, onconnect, class: className }: {
    title: string
    subtitle?: string
    items: Integration[]
    onconnect?: (event: { id: string; connected: boolean }) => void
    class?: string
  } = $props()

  const controller = createIntegrationsGrid({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
    onConnect: (event) => onconnect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'integrations-grid', controller: controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','toggle':'Connect or disconnect an integration: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="integrations-grid" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  <div data-slot="integrations-grid-toolbar">
    <div data-slot="integrations-grid-field">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7"></circle>
        <path d="m20 20-3.5-3.5"></path>
      </svg>
      <input type="search" data-slot="integrations-grid-search" aria-label="Search integrations" placeholder="Search integrations" autocomplete="off" />
    </div>
    <div data-slot="integrations-grid-chips" role="group" aria-label="Categories">
      {#each view.chips as c (c.id)}
        <button type="button" data-slot="integrations-grid-chip" aria-pressed={c.on ? 'true' : 'false'} onclick={() => controller.filter(c.id)}>{c.label}</button>
      {/each}
    </div>
  </div>
  <ul data-slot="integrations-grid-list">
    {#each view.cards as i (i.id)}
      <li data-slot="integrations-grid-card" style:--i={i.index} style:--hue={i.hue}>
        <span data-slot="integrations-grid-logo" aria-hidden="true">{i.initial}</span>
        <div data-slot="integrations-grid-copy">
          <h3>{i.name}</h3>
          <p data-slot="integrations-grid-category">{i.category}</p>
          <p>{i.text}</p>
        </div>
        <button type="button" data-slot="integrations-grid-connect" aria-pressed={i.connected ? 'true' : 'false'} onclick={() => controller.toggle(i.id)}>
          <span>{i.connected ? 'Connected' : 'Connect'}</span>
          <span data-slot="sr-only">{' ' + i.name}</span>
        </button>
      </li>
    {/each}
  </ul>
  {#if view.empty}
    <p data-slot="integrations-grid-empty">No integrations match “{view.query}”.</p>
  {/if}
</section>
