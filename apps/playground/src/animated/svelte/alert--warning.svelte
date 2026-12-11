<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Alert from '@registry/svelte/alert.svelte'
  import { cycle, alertVariants } from '../items'

  let variant = $state('warning')
</script>

<Alert variant={variant}><span>Update it before 1 January to keep Pro.</span>{#snippet title()}<span>Card expires soon</span>{/snippet}</Alert>
