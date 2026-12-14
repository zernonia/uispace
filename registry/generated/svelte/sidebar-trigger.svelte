<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // Collapses the sidebar to icons, and back.
  import { getSidebarContext } from './sidebar-context'

  const context = getSidebarContext('Trigger')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<button type="button" data-slot="sidebar-toggle" aria-label={view.toggleLabel} aria-expanded={view.collapsed ? 'false' : 'true'} onclick={() => controller.toggle()}></button>
