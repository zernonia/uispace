<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // An item that unfolds to SubItems: `value` names it, `label` and `icon` show on its row.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children, ...props }: {
    value: string
    label: string
    icon?: string
    children?: Snippet
  } = $props()

  const context = getSidebarContext('Sub')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<li data-slot="sidebar-item" data-open={view.openIds.includes(props.value) ? '' : undefined}>
  <button type="button" data-slot="sidebar-link" title={props.label} aria-expanded={view.openIds.includes(props.value) ? 'true' : 'false'} onclick={() => controller.expand(props.value)}>
    <span data-slot="sidebar-icon" aria-hidden="true">{props.icon ?? ''}</span>
    <span data-slot="sidebar-text">{props.label}</span>
    <span data-slot="sidebar-caret" aria-hidden="true"></span>
  </button>
  <div data-slot="sidebar-sub" inert={!view.openIds.includes(props.value)}><ul>{@render children?.()}</ul></div>
</li>
