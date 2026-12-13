// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineKanban, type KanbanElement } from '@registry/web/kanban'
import { log } from '../../components/web/log'
import { kanbanColumns } from '../items'

export function mount(root: HTMLElement) {
  defineKanban()

  const el = document.createElement('us-kanban') as KanbanElement
  const apply = () => {
    el.columns = kanbanColumns.slice(0, 2)
  }
  apply()
  el.addEventListener('move', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.card.title} → ${e.to}`)
  })
  root.append(el)
}
