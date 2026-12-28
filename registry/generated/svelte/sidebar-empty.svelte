<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // Shown when the search finds nothing. Goes in the Nav.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getSidebarContext('Empty')
</script>

<p data-slot="sidebar-empty" role="status">
  {#if children}
    {@render children()}
  {:else}
    Nothing found
  {/if}
</p>
