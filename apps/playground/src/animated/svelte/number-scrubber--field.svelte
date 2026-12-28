<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import NumberScrubber from '@registry/svelte/number-scrubber.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let turn = $state(18)
</script>

<NumberScrubber value={turn} min={0} max={42} label={'Corners'} unit={'px'} oncommit={(e) => log(`${e.value}px`)}><div class="glow-box"><i></i></div></NumberScrubber>
