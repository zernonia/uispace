// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLogViewer, type LogViewerElement } from '@registry/web/log-viewer'
import { logLines, moreLog } from '../items'

export function mount(root: HTMLElement) {
  defineLogViewer()
  let lines = logLines.slice(0, 2)
  const el = document.createElement('us-log-viewer') as LogViewerElement
  const apply = () => {
    el.lines = lines
    el.heading = 'deploy · api'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Stream a line"
  b0.addEventListener('click', () => {
    lines = moreLog(lines)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
