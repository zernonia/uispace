<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A page inside a Sub. Its children are the label.
  import type { Snippet } from 'svelte'
  import { getSidebarContext } from './sidebar-context'

  let { children, ...props }: {
    value: string
    children?: Snippet
  } = $props()

  const context = getSidebarContext('SubItem')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<li>
  <button type="button" data-slot="sidebar-sublink" aria-current={view.value === props.value ? 'page' : undefined} onclick={() => controller.select(props.value)}>{@render children?.()}</button>
</li>
