// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAgenda, type AgendaElement } from '@registry/web/agenda'
import { log } from '../../components/web/log'
import { agendaEvents } from '../items'

export function mount(root: HTMLElement) {
  defineAgenda()

  const el = document.createElement('us-agenda') as AgendaElement
  const apply = () => {
    el.events = agendaEvents
    el.day = 'Thursday, 12 March'
    el.from = 8
    el.to = 17
    el.now = '11:20'
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Selected ${e.id}`)
  })
  root.append(el)
}
