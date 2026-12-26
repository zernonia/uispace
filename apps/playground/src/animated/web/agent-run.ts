// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAgentRun, type AgentRunElement } from '@registry/web/agent-run'
import { log } from '../../components/web/log'
import { agentFrames, agentQueue } from '../items'

export function mount(root: HTMLElement) {
  defineAgentRun()
  let at = 2
  let queue = agentQueue
  const el = document.createElement('us-agent-run') as AgentRunElement
  const apply = () => {
    el.steps = agentFrames[at]
    el.heading = 'Ship the pricing page'
    el.queue = queue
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
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Next step"
  b0.addEventListener('click', () => {
    at = at === 5 ? 0 : at + 1
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
