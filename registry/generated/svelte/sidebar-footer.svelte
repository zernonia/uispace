<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // The bottom of the sidebar, which stays put while the items scroll.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getSidebarContext('Footer')
</script>

<div data-slot="sidebar-foot">{@render children?.()}</div>
