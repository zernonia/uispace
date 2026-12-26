<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Barcode from '@registry/svelte/barcode.svelte'

  let code = $state('STAFF 2071')
</script>

<div class="demo-scene scene-ring">
  <span class="scene-who"><b>Kenji Mori</b><small>Workshop, building C</small></span>
  <Barcode value={code} format={'code39'} />
</div>
