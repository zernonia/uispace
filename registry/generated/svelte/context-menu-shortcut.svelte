<script lang="ts">
  // Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
  // A key hint at the end of an item: ⌘C.
  import type { Snippet } from 'svelte'
  import { getContextMenuContext } from './context-menu-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getContextMenuContext('Shortcut')
</script>

<kbd data-slot="context-menu-shortcut">{@render children?.()}</kbd>
