<script lang="ts">
  // Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
  // The menu, drawn at the pointer while open. Holds items and separators; arrows move between them.
  import type { Snippet } from 'svelte'
  import { getContextMenuContext } from './context-menu-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getContextMenuContext('Content')
  let view = $derived(context.state)
</script>

{#if view.open}
  <div role="menu" tabindex="-1" data-slot="context-menu-content" style:--menu-x={view.x + 'px'} style:--menu-y={view.y + 'px'}>{@render children?.()}</div>
{/if}
