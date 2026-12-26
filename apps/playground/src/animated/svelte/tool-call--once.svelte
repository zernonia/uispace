<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ToolCall from '@registry/svelte/tool-call.svelte'
  import { useLog } from '../../components/svelte/log'
  import { toolInput, toolOutput } from '../items'

  const log = useLog()
  let status = $state('approval')
</script>

<div data-slot="stack">
  <ToolCall name={'delete_branch'} status={status} summary={'Deletes a branch on GitHub. This can’t be undone.'} input={({ branch: 'feature/old-login', commits: 3 })} output={toolOutput} duration={1.8} allowAlways={false} onapprove={(e) => { status = 'running'; log(`Allowed${e.always ? " from now on" : " once"}`) }} ondeny={(e) => { status = 'denied'; log(`Denied`) }} />
  <div data-slot="controls"><button type="button" onclick={() => (status = 'done')}>Finish the run</button><button type="button" onclick={() => (status = 'approval')}>Ask again</button></div>
</div>
