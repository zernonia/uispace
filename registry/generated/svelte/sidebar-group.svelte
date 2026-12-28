<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A labelled group of items. `collapsible` lets people fold it away by its label; `closed` starts it folded.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children, ...props }: {
    label?: string
    collapsible?: boolean
    closed?: boolean
    children?: Snippet
  } = $props()

  const context = getSidebarContext('Group')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<div data-slot="sidebar-group" data-closed={(!view.query && (view.closed[props.label ?? ''] ?? !!props.closed)) ? '' : undefined}>
  {#if props.collapsible}
    <button type="button" data-slot="sidebar-label" aria-expanded={(!view.query && (view.closed[props.label ?? ''] ?? !!props.closed)) ? 'false' : 'true'} onclick={() => controller.fold(props.label ?? '', view.closed[props.label ?? ''] ?? !!props.closed)}>
      {(props.label ?? '')}
      <span data-slot="sidebar-caret" aria-hidden="true"></span>
    </button>
  {:else}
    {#if (props.label ?? '')}
      <p data-slot="sidebar-label">{(props.label ?? '')}</p>
    {/if}
  {/if}
  <div data-slot="sidebar-list" inert={(!view.query && (view.closed[props.label ?? ''] ?? !!props.closed))}><ul>{@render children?.()}</ul></div>
</div>
