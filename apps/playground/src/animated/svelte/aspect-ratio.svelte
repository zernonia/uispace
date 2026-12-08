<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AspectRatio from '@registry/svelte/aspect-ratio.svelte'

  let ratio = $state(16 / 9)
</script>

<div data-slot="stack">
  <AspectRatio ratio={ratio}><div class="ratio-demo">16 : 9</div></AspectRatio>
  <div data-slot="controls"><button type="button" onclick={() => (ratio = 1)}>Square</button><button type="button" onclick={() => (ratio = 16 / 9)}>Wide</button></div>
</div>
