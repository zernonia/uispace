<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import UsageMeter from '@registry/svelte/usage-meter.svelte'
  import { useLog } from '../../components/svelte/log'
  import { usage } from '../items'

  const log = useLog()

</script>

<UsageMeter items={usage} plan={'Pro plan'} resets={'Resets in 9 days'} onupgrade={(e) => log('Upgrade clicked')} />
