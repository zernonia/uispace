<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AgentRun from '@registry/svelte/agent-run.svelte'
  import { useLog } from '../../components/svelte/log'
  import { agentFrames, agentQueue, agentFailed } from '../items'

  const log = useLog()
  let at = $state(2)
  let queue = $state(agentQueue)
</script>

<AgentRun steps={agentFailed} heading={'Nightly import'} onstop={(e) => log(`Asked to stop`)} onunqueue={(e) => { queue = []; log(`Took ${e.id} out of the queue`) }} />
