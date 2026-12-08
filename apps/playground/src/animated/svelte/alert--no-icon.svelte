<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Alert from '@registry/svelte/alert.svelte'
  import { cycle, alertVariants } from '../items'

  let variant = $state('success')
</script>

<Alert variant={variant}><span>Your changes are live.</span>{#snippet title()}<span>Saved</span>{/snippet}</Alert>
