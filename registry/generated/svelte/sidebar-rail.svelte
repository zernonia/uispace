<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // The edge: drag it (or use the arrow keys) to resize, past the smallest width to collapse, double-click for the first width.
  import { getSidebarContext } from './sidebar-context'

  const context = getSidebarContext('Rail')
  let view = $derived(context.state)
</script>

<div data-slot="sidebar-rail" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Sidebar width" aria-valuenow={view.width} aria-valuemin={view.minWidth} aria-valuemax={view.maxWidth}></div>
