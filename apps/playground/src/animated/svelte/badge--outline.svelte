<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Badge from '@registry/svelte/badge.svelte'
  import { cycle, badgeVariants } from '../items'

  let variant = $state('outline')
</script>

<Badge variant={variant}><span>Beta</span></Badge>
