<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // An item with pages under it, which unfold or slide in: `value` names it, `label` and `icon` show on its row.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children, ...props }: {
    value: string
    label: string
    icon?: string
    tint?: string
    children?: Snippet
  } = $props()

  const context = getSidebarContext('Sub')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<li data-slot="sidebar-item" data-value={props.value} data-open={view.openIds.includes(props.value) ? '' : undefined}>
  <button type="button" data-slot="sidebar-link" aria-expanded={view.openIds.includes(props.value) ? 'true' : 'false'} onclick={() => controller.expand(props.value)}>
    <span data-slot="sidebar-icon" aria-hidden="true" data-tint={(props.tint ?? '') ? '' : undefined} style:--sidebar-tint={(props.tint ?? '') || 'transparent'}>
      {#if controller.icon((props.icon ?? '')).path}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((props.icon ?? '')).path}></path></svg>
      {:else}
        {#if controller.icon((props.icon ?? '')).src}
          <img alt="" src={controller.icon((props.icon ?? '')).src} />
        {:else}
          {controller.icon((props.icon ?? '')).text}
        {/if}
      {/if}
    </span>
    <span data-slot="sidebar-text">{props.label}</span>
    <span data-slot="sidebar-caret" aria-hidden="true"></span>
  </button>
  <div data-slot="sidebar-sub" inert={!(view.openIds.includes(props.value))}>
    <button type="button" data-slot="sidebar-back" onclick={() => controller.expand(props.value)}>{props.label}</button>
    <ul>{@render children?.()}</ul>
  </div>
</li>
