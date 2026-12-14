<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A labelled group of items.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children, ...props }: {
    label: string
    children?: Snippet
  } = $props()

  const context = getSidebarContext('Group')
</script>

<div data-slot="sidebar-group">
  <p data-slot="sidebar-label">{props.label}</p>
  <ul>{@render children?.()}</ul>
</div>
