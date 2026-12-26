// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineScheduleEditor, type ScheduleEditorElement } from '@registry/web/schedule-editor'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineScheduleEditor()
  let rule = '0 9 * * 1-5'
  const el = document.createElement('us-schedule-editor') as ScheduleEditorElement
  const apply = () => {
    el.value = rule
    el.label = 'Send the report'
    el.from = '2027-03-09T10:00'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    rule = e.value
    apply()
    log(root, `${e.text}`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Read “30 18 * * 5”"
  b0.addEventListener('click', () => {
    rule = '30 18 * * 5'
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
