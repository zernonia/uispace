// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineToolCall, type ToolCallElement } from '@registry/web/tool-call'
import { log } from '../../components/web/log'
import { toolInput, toolOutput } from '../items'

export function mount(root: HTMLElement) {
  defineToolCall()
  let status = 'approval'
  const el = document.createElement('us-tool-call') as ToolCallElement
  const apply = () => {
    el.name = 'delete_branch'
    el.status = status
    el.summary = 'Deletes a branch on GitHub. This can’t be undone.'
    el.input = ({ branch: 'feature/old-login', commits: 3 })
    el.output = toolOutput
    el.duration = 1.8
    el.allowAlways = false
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
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Finish the run"
  b0.addEventListener('click', () => {
    status = 'done'
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Ask again"
  b1.addEventListener('click', () => {
    status = 'approval'
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  root.append(stack)
}
