<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Timer from '@registry/svelte/timer.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<Timer duration={1500} oncomplete={(e) => log(`${e.duration}s are up`)} />
