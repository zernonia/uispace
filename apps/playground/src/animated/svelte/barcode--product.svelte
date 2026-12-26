<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Barcode from '@registry/svelte/barcode.svelte'

  let code = $state('400638133393')
</script>

<div class="demo-scene scene-ring">
  <span class="scene-who"><b>Stabilo point 88</b><small>Fineliner, 0.4 mm</small></span>
  <Barcode value={code} format={'ean13'} />
</div>
