<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ScheduleEditor from '@registry/svelte/schedule-editor.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let rule = $state('0 9 * * 1-5')
</script>

<div data-slot="stack">
  <ScheduleEditor value={rule} label={'Send the report'} from={'2027-03-09T10:00'} onvaluechange={(e) => { rule = e.value; log(`${e.text}`) }} />
  <div data-slot="controls"><button type="button" onclick={() => (rule = '30 18 * * 5')}>Read “30 18 * * 5”</button></div>
</div>
