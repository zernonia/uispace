<script lang="ts">
  // Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
  // One choice. `value` is what `select` reports; `disabled` skips it, `danger` colours it.
  import type { Snippet } from 'svelte'
  import { getContextMenuContext } from './context-menu-context'

  let { children, ...props }: {
    value: string
    disabled?: boolean
    danger?: boolean
    children?: Snippet
  } = $props()

  const context = getContextMenuContext('Item')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<button type="button" role="menuitem" tabindex="-1" data-slot="context-menu-item" data-value={props.value} data-highlighted={view.highlight === props.value ? '' : undefined} data-danger={props.danger ? '' : undefined} disabled={props.disabled} onclick={() => controller.select(props.value)} onpointerenter={() => controller.hover(props.value)}>{@render children?.()}</button>
