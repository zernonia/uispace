<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Breadcrumb from '@registry/svelte/breadcrumb.svelte'
  import { crumbs } from '../items'


</script>

<div class="demo-scene scene-page">
  <Breadcrumb items={crumbs.slice(3)} />
  <b class="scene-title">Data table</b><p class="scene-text">Sortable columns, row selection and a sticky header, in six frameworks.</p>
</div>
