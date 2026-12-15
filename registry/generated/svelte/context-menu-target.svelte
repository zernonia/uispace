<script lang="ts">
  // Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
  // The area that opens the menu: right-click, long-press, Shift+F10 or the menu key. Its children are the area.
  import type { Snippet } from 'svelte'
  import { getContextMenuContext } from './context-menu-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getContextMenuContext('Target')
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div data-slot="context-menu-target" tabindex="0" aria-haspopup="menu">{@render children?.()}</div>
