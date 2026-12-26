<script lang="ts">
  // Generated from registry/expanding-search/expanding-search.spec.mjs: edit the spec, then run `pnpm generate`.
  // A search button that springs open into a field; Escape or leaving it empty closes it, Enter searches.
  import { onMount } from 'svelte'
  import { createExpandingSearch } from '@uispace/core/expanding-search'

  let { onquery, class: className }: {
    onquery?: (event: { query: string }) => void
    class?: string
  } = $props()

  const controller = createExpandingSearch({

    onSearch: (event) => onquery?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'expanding-search', controller: controller, agent: {'actions':{'open':'Open the search field.','close':'Close the search field.','toggle':'Open the search field, or close it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="expanding-search" role="search" data-us="" bind:this={root} data-open={view.open ? '' : undefined} class={className}>
  <button type="button" data-slot="expanding-search-button" aria-label={view.open ? 'Close search' : 'Search'} aria-expanded={view.open ? 'true' : 'false'} onclick={() => controller.toggle()}></button>
  <input type="search" data-slot="expanding-search-input" placeholder="Search…" aria-label="Search" tabindex={view.open ? 0 : -1} />
</div>
