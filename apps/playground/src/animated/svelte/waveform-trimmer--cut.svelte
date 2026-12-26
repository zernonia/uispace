<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import WaveformTrimmer from '@registry/svelte/waveform-trimmer.svelte'
  import { useLog } from '../../components/svelte/log'
  import { harbourTune } from '../items'

  const log = useLog()

</script>

<WaveformTrimmer src={harbourTune} name={'Harbour, without the middle'} start={2.2} end={3.9} cut={true} onchange={(e) => log(`${e.cut ? "Cut" : "Keep"} ${e.start.toFixed(1)} to ${e.end.toFixed(1)}`)} onsave={(e) => log(`${e.name}, ${Math.round(e.file.size / 1024)} KB`)} />
