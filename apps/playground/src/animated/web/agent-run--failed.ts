// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAgentRun, type AgentRunElement } from '@registry/web/agent-run'
import { log } from '../../components/web/log'
import { agentFrames, agentQueue, agentFailed } from '../items'

export function mount(root: HTMLElement) {
  defineAgentRun()
  let at = 2
  let queue = agentQueue
  const el = document.createElement('us-agent-run') as AgentRunElement
  const apply = () => {
    el.steps = agentFailed
    el.heading = 'Nightly import'
  }
  apply()

  el.addEventListener('stop', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Asked to stop`)
  })
  el.addEventListener('unqueue', (event) => {
    const e = (event as CustomEvent).detail
    queue = []
    apply()
    log(root, `Took ${e.id} out of the queue`)
  })
  root.append(el)
}
