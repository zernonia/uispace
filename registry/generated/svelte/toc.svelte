<script lang="ts">
  // Generated from registry/toc/toc.spec.mjs: edit the spec, then run `pnpm generate`.
  // A table of contents that follows your scroll: the current section lights up and a pill slides behind it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createToc, type TocEntry } from '@uispace/core/toc'

  let { items, onnavigate, children, class: className }: {
    items: TocEntry[]
    onnavigate?: (event: { id: string }) => void
    children?: Snippet
    class?: string
  } = $props()

  const controller = createToc({
    items: untrack(() => items),
    onNavigate: (event) => onnavigate?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'toc', controller: controller, agent: {'actions':{'go':'Scroll to a section: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="toc" data-us="" bind:this={root} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="toc-content" tabindex="0">{@render children?.()}</div>
  <nav aria-label="On this page" data-slot="toc-nav">
    <p data-slot="toc-heading">On this page</p>
    <div data-slot="toc-rail">
      <span data-slot="toc-marker" aria-hidden="true"></span>
      {#each view.rows as row (row.id)}
        <button type="button" data-slot="toc-link" data-id={row.id} aria-current={row.active ? 'location' : undefined} onclick={() => controller.go(row.id)} style:--depth={row.depth}>{row.label}</button>
      {/each}
    </div>
  </nav>
</div>
