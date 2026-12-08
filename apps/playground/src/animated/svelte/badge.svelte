<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Badge from '@registry/svelte/badge.svelte'
  import { cycle, badgeVariants } from '../items'

  let variant = $state('solid')
</script>

<div data-slot="stack">
  <Badge variant={variant}><span>New</span></Badge>
  <div data-slot="controls"><button type="button" onclick={() => (variant = cycle(badgeVariants, variant))}>Next variant</button></div>
</div>
