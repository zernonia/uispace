// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { AgentRun } from '@registry/solid/agent-run'
import { useLog } from '../../components/solid/log'
import { agentFrames, agentQueue } from '../items'

export function Example() {
  const log = useLog()
  const [at, setAt] = createSignal(2)
  const [queue, setQueue] = createSignal(agentQueue)
  return (
    <div data-slot="stack">
      <AgentRun steps={agentFrames[at()]} heading={'Ship the pricing page'} queue={queue()} onStop={(e) => log(`Asked to stop`)} onUnqueue={(e) => { setQueue([]); log(`Took ${e.id} out of the queue`) }} />
      <div data-slot="controls"><button type="button" onClick={() => setAt(at() === 5 ? 0 : at() + 1)}>Next step</button></div>
    </div>
  )
}
