<script lang="ts">
  // Generated from registry/docs-navigator/docs-navigator.spec.mjs: edit the spec, then run `pnpm generate`.
  // Docs: the sidebar picks a page; the breadcrumb, title, text and last updated follow.
  import { onMount, untrack } from 'svelte'
  import { createDocsNavigator, type DocPage, type SidebarGroup } from '@uispace/core/blocks/docs-navigator'
  import Sidebar from './sidebar.svelte'
  import Breadcrumb from './breadcrumb.svelte'
  import RelativeTime from './relative-time.svelte'

  let { heading, subheading, groups, pages, page, onnavigate, class: className }: {
    heading?: string
    subheading?: string
    groups: SidebarGroup[]
    pages: DocPage[]
    page?: string
    onnavigate?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createDocsNavigator({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    groups: untrack(() => groups),
    pages: untrack(() => pages),
    page: untrack(() => page),
    onNavigate: (event) => onnavigate?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setGroups(groups))
  $effect(() => controller.setPages(pages))
  $effect(() => controller.setPage(page))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'docs-navigator', controller: controller, agent: {'actions':{'go':'Open a docs page: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="docs-navigator" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="docs-navigator-grid">
    <Sidebar collapse="none" groups={view.groups} value={view.value} onvaluechange={($event) => controller.go($event.value)} />
    <article data-slot="docs-navigator-page" aria-live="polite">
      <Breadcrumb items={view.crumbs} />
      <h3>{view.title}</h3>
      {#each view.text as t (t.id)}
        <p>{t.t}</p>
      {/each}
      <small>Updated <RelativeTime date={view.updated} /></small>
    </article>
  </div>
</section>
