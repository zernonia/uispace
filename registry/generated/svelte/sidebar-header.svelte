<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // The top row: your brand or the Switcher, and usually the Trigger.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getSidebarContext('Header')
</script>

<div data-slot="sidebar-head">{@render children?.()}</div>
