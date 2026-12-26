<script lang="ts">
  // Generated from registry/browser-tabs/browser-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
  // A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.
  import { onMount, untrack } from 'svelte'
  import { createBrowserTabs, type BrowserTab } from '@uispace/core/browser-tabs'

  let { tabs, onselect, class: className }: {
    tabs: BrowserTab[]
    onselect?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createBrowserTabs({
    tabs: untrack(() => tabs),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTabs(tabs))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'browser-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.','close':'Close a tab: pass its id.','open':'Open a new tab.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="browser-tabs" data-us="" bind:this={root} class={className}>
  <div data-slot="browser-tabs-strip">
    <span data-slot="browser-tabs-lights" aria-hidden="true"><i></i><i></i><i></i></span>
    <div data-slot="browser-tabs-list" role="tablist" aria-label="Tabs">
      {#each view.tabs as t (t.id)}
        <div data-slot="browser-tabs-tab" role="presentation" data-id={t.id} data-active={t.on ? '' : undefined} style:--hue={t.hue} style:--i={t.i}>
          <button type="button" role="tab" aria-keyshortcuts="Delete" aria-selected={t.on ? 'true' : 'false'} tabindex={t.on ? 0 : -1} onclick={() => controller.select(t.id)}>
            <span data-slot="browser-tabs-icon" aria-hidden="true">{t.initial}</span>
            <span data-slot="browser-tabs-title">{t.title}</span>
          </button>
          <button type="button" data-slot="browser-tabs-close" tabindex="-1" aria-hidden="true" onclick={() => controller.close(t.id)}>×</button>
        </div>
      {/each}
    </div>
    <button type="button" data-slot="browser-tabs-new" aria-label="New tab" onclick={() => controller.open()}>+</button>
  </div>
  <div data-slot="browser-tabs-bar"><span data-slot="browser-tabs-url">{view.url}</span></div>
  <div data-slot="browser-tabs-page" role="tabpanel">
    {#if view.empty}
      <p>No tabs open. Press + for one.</p>
    {:else}
      <p><b>{view.title}</b></p>
    {/if}
  </div>
</div>
