/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { AgentRun } from '@registry/react/agent-run'
import { useLog } from '../../components/react/log'
import { agentFrames, agentQueue, agentFailed } from '../items'

export function Example() {
  const log = useLog()
  const [at, setAt] = useState(2)
  const [queue, setQueue] = useState(agentQueue)
  return (
    <AgentRun steps={agentFailed} heading={'Nightly import'} onStop={(e) => log(`Asked to stop`)} onUnqueue={(e) => { setQueue([]); log(`Took ${e.id} out of the queue`) }} />
  )
}
