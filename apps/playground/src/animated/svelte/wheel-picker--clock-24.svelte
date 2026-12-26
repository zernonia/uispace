<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import WheelPicker from '@registry/svelte/wheel-picker.svelte'
  import { useLog } from '../../components/svelte/log'
  import { wakeColumns, wakeColumns24 } from '../items'

  const log = useLog()
  let time = $state(['22', '48'])
</script>

<div class="demo-scene scene-wheel">
  <span class="scene-who"><b>Night train</b><small>Leave the platform at</small></span>
  <WheelPicker columns={wakeColumns24} value={time} label={'Departure'} onvaluechange={(e) => { time = e.value; log(`Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`) }} />
</div>
