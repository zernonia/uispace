<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ToolCall from '@registry/svelte/tool-call.svelte'
  import { useLog } from '../../components/svelte/log'
  import { toolInput, toolOutput } from '../items'

  const log = useLog()
  let status = $state('approval')
</script>

<div data-slot="stack">
  <ToolCall name={'send_invoice'} status={status} summary={'Emails an invoice to a customer and records it as sent.'} input={toolInput} output={toolOutput} duration={1.8} onapprove={(e) => { status = 'running'; log(`Allowed${e.always ? " from now on" : " once"}`) }} ondeny={(e) => { status = 'denied'; log(`Denied`) }} />
  <div data-slot="controls"><button type="button" onclick={() => (status = 'done')}>Finish the run</button><button type="button" onclick={() => (status = 'approval')}>Ask again</button></div>
</div>
