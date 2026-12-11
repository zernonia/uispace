<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Alert from '@registry/svelte/alert.svelte'
  import { cycle, alertVariants } from '../items'

  let variant = $state('info')
</script>

<Alert variant={variant}><span>Maintenance is planned for Sunday at 02:00 UTC.</span>{#snippet title()}<span>Heads up</span>{/snippet}</Alert>
