<script lang="ts">
  // Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A field that filters the items as you type; Enter opens the first.
  import { getSidebarContext } from './sidebar-context'

  let { ...props }: {
    placeholder?: string
  } = $props()

  const context = getSidebarContext('Search')
</script>

<label data-slot="sidebar-search" data-tip={(props.placeholder ?? 'Search')}>
  <input type="text" autocomplete="off" placeholder={(props.placeholder ?? 'Search')} aria-label={(props.placeholder ?? 'Search')} />
</label>
