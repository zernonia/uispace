<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AgentRun from '@registry/svelte/agent-run.svelte'
  import { useLog } from '../../components/svelte/log'
  import { agentFrames, agentQueue } from '../items'

  const log = useLog()
  let at = $state(2)
  let queue = $state(agentQueue)
</script>

<div data-slot="stack">
  <AgentRun steps={agentFrames[at]} heading={'Ship the pricing page'} queue={queue} onstop={(e) => log(`Asked to stop`)} onunqueue={(e) => { queue = []; log(`Took ${e.id} out of the queue`) }} />
  <div data-slot="controls"><button type="button" onclick={() => (at = at === 5 ? 0 : at + 1)}>Next step</button></div>
</div>
