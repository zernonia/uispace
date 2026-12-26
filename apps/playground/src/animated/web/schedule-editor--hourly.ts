// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineScheduleEditor, type ScheduleEditorElement } from '@registry/web/schedule-editor'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineScheduleEditor()
  let rule = '15 * * * *'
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
  root.append(el)
}
