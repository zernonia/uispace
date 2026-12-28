<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import NumberScrubber from '@registry/svelte/number-scrubber.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let turn = $state(-6)
</script>

<NumberScrubber value={turn} min={-45} max={45} label={'Straighten'} unit={'°'} ruler={true} oncommit={(e) => log(`${e.value}°`)}><div class="straighten" role="img" aria-label="A lighthouse coast, being straightened"><i></i></div></NumberScrubber>
