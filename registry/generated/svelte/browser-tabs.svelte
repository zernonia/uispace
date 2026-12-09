<script lang="ts">
  // Generated from registry/browser-tabs/browser-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
  // A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBrowserTabs, type BrowserTab } from '@uiverse/core/browser-tabs'

  let { tabs, onselect }: {
    tabs: BrowserTab[]
    onselect?: (event: { id: string }) => void
  } = $props()

  const controller = createBrowserTabs({
    tabs: untrack(() => tabs),
    onSelect: (event) => onselect?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTabs(tabs))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="browser-tabs" bind:this={root}>
  <div data-slot="browser-tabs-strip" role="tablist" aria-label="Tabs">
    <span data-slot="browser-tabs-lights" aria-hidden="true"><i></i><i></i><i></i></span>
    {#each state.tabs as t (t.id)}
      <div data-slot="browser-tabs-tab" data-active={t.on ? '' : undefined} style:--hue={t.hue} style:--i={t.i}>
        <button type="button" role="tab" aria-selected={t.on ? 'true' : 'false'} onclick={() => controller.select(t.id)}>
          <span data-slot="browser-tabs-icon" aria-hidden="true">{t.initial}</span>
          <span data-slot="browser-tabs-title">{t.title}</span>
        </button>
        <button type="button" data-slot="browser-tabs-close" aria-label={t.closeLabel} onclick={() => controller.close(t.id)}>×</button>
      </div>
    {/each}
    <button type="button" data-slot="browser-tabs-new" aria-label="New tab" onclick={() => controller.open()}>+</button>
  </div>
  <div data-slot="browser-tabs-bar"><span data-slot="browser-tabs-url">{state.url}</span></div>
  <div data-slot="browser-tabs-page" role="tabpanel">
    {#if state.empty}
      <p>No tabs open. Press + for one.</p>
    {:else}
      <p><b>{state.title}</b></p>
    {/if}
  </div>
</div>
