<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A page: `value` names it, `icon` shows when collapsed, `badge` counts. Its children are the label.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children, ...props }: {
    value: string
    icon?: string
    badge?: string
    children?: Snippet
  } = $props()

  const context = getSidebarContext('Item')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<li data-slot="sidebar-item">
  <button type="button" data-slot="sidebar-link" aria-current={view.value === props.value ? 'page' : undefined} data-active={view.value === props.value ? '' : undefined} onclick={() => controller.select(props.value)}>
    <span data-slot="sidebar-icon" aria-hidden="true">{props.icon ?? ''}</span>
    <span data-slot="sidebar-text">{@render children?.()}</span>
    {#if props.badge}
      <span data-slot="sidebar-badge">{props.badge ?? ''}</span>
    {/if}
  </button>
</li>
