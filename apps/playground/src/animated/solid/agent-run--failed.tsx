// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { AgentRun } from '@registry/solid/agent-run'
import { useLog } from '../../components/solid/log'
import { agentFrames, agentQueue, agentFailed } from '../items'

export function Example() {
  const log = useLog()
  const [at, setAt] = createSignal(2)
  const [queue, setQueue] = createSignal(agentQueue)
  return (
    <AgentRun steps={agentFailed} heading={'Nightly import'} onStop={(e) => log(`Asked to stop`)} onUnqueue={(e) => { setQueue([]); log(`Took ${e.id} out of the queue`) }} />
  )
}
