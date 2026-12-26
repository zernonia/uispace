<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ToolCall from '@registry/svelte/tool-call.svelte'
  import { useLog } from '../../components/svelte/log'
  import { toolInput, toolOutput, searchInput } from '../items'

  const log = useLog()
  let status = $state('failed')
</script>

<ToolCall name={'search_flights'} status={status} summary={'Looks up flights and prices.'} input={searchInput} output={'The airline did not answer in 30 seconds.'} duration={30} onapprove={(e) => { status = 'running'; log(`Allowed${e.always ? " from now on" : " once"}`) }} ondeny={(e) => { status = 'denied'; log(`Denied`) }} />
