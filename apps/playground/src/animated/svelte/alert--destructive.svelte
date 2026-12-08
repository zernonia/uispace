<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Alert from '@registry/svelte/alert.svelte'
  import { cycle, alertVariants } from '../items'

  let variant = $state('destructive')
</script>

<Alert variant={variant}><span>Your card was declined. Update it to keep Pro.</span>{#snippet title()}<span>Payment failed</span>{/snippet}</Alert>
