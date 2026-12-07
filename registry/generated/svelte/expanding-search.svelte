<script lang="ts">
  // Generated from registry/expanding-search/expanding-search.spec.mjs: edit the spec, then run `pnpm generate`.
  // A search button that springs open into a field; Escape or leaving it empty closes it, Enter searches.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createExpandingSearch } from '@uiverse/core/expanding-search'

  let { onquery }: {
    onquery?: (event: { query: string }) => void
  } = $props()

  const controller = createExpandingSearch({

    onSearch: (event) => onquery?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="expanding-search" role="search" bind:this={root} data-open={state.open ? '' : undefined}>
  <button type="button" data-slot="expanding-search-button" aria-label={state.open ? 'Close search' : 'Search'} aria-expanded={state.open ? 'true' : 'false'} onclick={() => controller.toggle()}></button>
  <input type="search" data-slot="expanding-search-input" placeholder="Search…" aria-label="Search" tabindex={state.open ? 0 : -1} />
</div>
