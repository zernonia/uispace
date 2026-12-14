<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // The navigation; the pill glides to the current page inside it.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getSidebarContext('Nav')
</script>

<nav data-slot="sidebar-nav" aria-label="Main">
  <span data-slot="sidebar-pill" aria-hidden="true"></span>
  {@render children?.()}
</nav>
