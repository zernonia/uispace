<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // Collapses the sidebar, and brings it back.
  import { getSidebarContext } from './sidebar-context'

  const context = getSidebarContext('Trigger')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<button type="button" data-slot="sidebar-toggle" aria-label={view.toggleLabel} data-tip={view.toggleLabel} aria-expanded={view.expanded ? 'true' : 'false'} onclick={() => controller.toggle()}></button>
