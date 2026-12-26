<script lang="ts">
  // Generated from registry/site-preview/site-preview.spec.mjs: edit the spec, then run `pnpm generate`.
  // A site preview: browser tabs over a page; picking a tab shows that page.
  import { onMount, untrack } from 'svelte'
  import { createSitePreview, type PreviewPage } from '@uispace/core/blocks/site-preview'
  import BrowserTabs from './browser-tabs.svelte'

  let { heading, subheading, pages, onopen, class: className }: {
    heading?: string
    subheading?: string
    pages: PreviewPage[]
    onopen?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createSitePreview({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    pages: untrack(() => pages),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPages(pages))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'site-preview', controller: controller, agent: {'actions':{'open':'Show a page: pass the tab id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="site-preview" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="site-preview-window">
    <BrowserTabs tabs={view.tabs} onselect={($event) => controller.open($event.id)} />
    <div data-slot="site-preview-page" aria-live="polite" style:--hue={view.hue}>
      {#if view.image}
        <img alt="" decoding="async" src={view.image} />
      {/if}
      <div><h3>{view.title}</h3><p>{view.text}</p></div>
    </div>
  </div>
</section>
