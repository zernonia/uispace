<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import WheelPicker from '@registry/svelte/wheel-picker.svelte'
  import { useLog } from '../../components/svelte/log'
  import { wakeColumns, tripColumns } from '../items'

  const log = useLog()
  let time = $state(['saturday', 'dinner'])
</script>

<div class="demo-scene scene-wheel">
  <span class="scene-who"><b>Book a table</b><small>We hold it for fifteen minutes</small></span>
  <WheelPicker columns={tripColumns} value={time} label={'Booking'} onvaluechange={(e) => { time = e.value; log(`${e.value[0]}, ${e.value[1]}`) }} />
</div>
