<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A page: `value` names it, `href` makes it a link, `icon` shows when collapsed (or fill `mark` with an icon component), `badge` and `hint` sit at the end. Its children are the label.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children, mark, ...props }: {
    value: string
    icon?: string
    badge?: string
    hint?: string
    href?: string
    tint?: string
    status?: string
    action?: string
    children?: Snippet
    mark?: Snippet
  } = $props()

  const context = getSidebarContext('Item')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<li data-slot="sidebar-item" data-value={props.value}>
  {#if props.href}
    <a data-slot="sidebar-link" href={props.href} aria-current={view.value === props.value ? 'page' : undefined} data-active={view.value === props.value ? '' : undefined} onclick={() => controller.select(props.value)}>
      <span data-slot="sidebar-icon" aria-hidden="true" data-tint={(props.tint ?? '') ? '' : undefined} style:--sidebar-tint={(props.tint ?? '') || 'transparent'}>
        {#if mark}
          {@render mark()}
        {:else}
          {#if controller.icon((props.icon ?? '')).path}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((props.icon ?? '')).path}></path></svg>
          {:else}
            {#if controller.icon((props.icon ?? '')).src}
              <img alt="" src={controller.icon((props.icon ?? '')).src} />
            {:else}
              {controller.icon((props.icon ?? '')).text}
            {/if}
          {/if}
        {/if}
        {#if (props.status ?? '')}
          <i data-slot="sidebar-status" data-status={(props.status ?? '')}></i>
        {/if}
      </span>
      <span data-slot="sidebar-text">{@render children?.()}</span>
      {#if (props.hint ?? '')}
        <span data-slot="sidebar-hint">{(props.hint ?? '')}</span>
      {/if}
      {#if (props.badge ?? '')}
        <span data-slot="sidebar-badge">{(props.badge ?? '')}</span>
      {/if}
    </a>
  {:else}
    <button type="button" data-slot="sidebar-link" aria-current={view.value === props.value ? 'page' : undefined} data-active={view.value === props.value ? '' : undefined} onclick={() => controller.select(props.value)}>
      <span data-slot="sidebar-icon" aria-hidden="true" data-tint={(props.tint ?? '') ? '' : undefined} style:--sidebar-tint={(props.tint ?? '') || 'transparent'}>
        {#if mark}
          {@render mark()}
        {:else}
          {#if controller.icon((props.icon ?? '')).path}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((props.icon ?? '')).path}></path></svg>
          {:else}
            {#if controller.icon((props.icon ?? '')).src}
              <img alt="" src={controller.icon((props.icon ?? '')).src} />
            {:else}
              {controller.icon((props.icon ?? '')).text}
            {/if}
          {/if}
        {/if}
        {#if (props.status ?? '')}
          <i data-slot="sidebar-status" data-status={(props.status ?? '')}></i>
        {/if}
      </span>
      <span data-slot="sidebar-text">{@render children?.()}</span>
      {#if (props.hint ?? '')}
        <span data-slot="sidebar-hint">{(props.hint ?? '')}</span>
      {/if}
      {#if (props.badge ?? '')}
        <span data-slot="sidebar-badge">{(props.badge ?? '')}</span>
      {/if}
    </button>
  {/if}
  {#if props.action}
    <button type="button" data-slot="sidebar-action" aria-label={props.action} onclick={() => controller.act(props.value)}></button>
  {/if}
</li>
