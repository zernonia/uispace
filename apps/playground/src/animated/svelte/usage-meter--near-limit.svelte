<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import UsageMeter from '@registry/svelte/usage-meter.svelte'
  import { useLog } from '../../components/svelte/log'
  import { usage, usageHigh } from '../items'

  const log = useLog()

</script>

<UsageMeter items={usageHigh} plan={'Free plan'} resets={'Resets in 2 days'} onupgrade={(e) => log('Upgrade clicked')} />
