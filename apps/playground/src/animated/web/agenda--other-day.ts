// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAgenda, type AgendaElement } from '@registry/web/agenda'
import { log } from '../../components/web/log'
import { agendaEvents, agendaFriday } from '../items'

export function mount(root: HTMLElement) {
  defineAgenda()

  const el = document.createElement('us-agenda') as AgendaElement
  const apply = () => {
    el.events = agendaFriday
    el.day = 'Friday, 13 March'
    el.from = 8
    el.to = 17
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Selected ${e.id}`)
  })
  root.append(el)
}
