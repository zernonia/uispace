<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AspectRatio from '@registry/svelte/aspect-ratio.svelte'

  let ratio = $state(3 / 4)
</script>

<AspectRatio ratio={ratio}><div class="ratio-demo"></div></AspectRatio>
