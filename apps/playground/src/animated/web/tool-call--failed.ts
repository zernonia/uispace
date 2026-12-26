// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineToolCall, type ToolCallElement } from '@registry/web/tool-call'
import { log } from '../../components/web/log'
import { toolInput, toolOutput, searchInput } from '../items'

export function mount(root: HTMLElement) {
  defineToolCall()
  let status = 'failed'
  const el = document.createElement('us-tool-call') as ToolCallElement
  const apply = () => {
    el.name = 'search_flights'
    el.status = status
    el.summary = 'Looks up flights and prices.'
    el.input = searchInput
    el.output = 'The airline did not answer in 30 seconds.'
    el.duration = 30
  }
  apply()

  el.addEventListener('approve', (event) => {
    const e = (event as CustomEvent).detail
    status = 'running'
    apply()
    log(root, `Allowed${e.always ? " from now on" : " once"}`)
  })
  el.addEventListener('deny', (event) => {
    const e = (event as CustomEvent).detail
    status = 'denied'
    apply()
    log(root, `Denied`)
  })
  root.append(el)
}
