<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CtaCountdown from '@registry/svelte/cta-countdown.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<CtaCountdown title={'uiverse Pro 2.0 launches soon'} subtitle={'Forty new WebGL scenes and a block builder. Get a reminder when it’s out.'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} onaction={(e) => log(e.live ? 'Open the launch' : 'Reminder set')} />
