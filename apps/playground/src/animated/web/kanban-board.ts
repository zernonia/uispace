// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineKanbanBoard, type KanbanBoardElement } from '@registry/web/kanban-board'
import { log } from '../../components/web/log'
import { kanbanColumns, boardPeople } from '../items'

export function mount(root: HTMLElement) {
  defineKanbanBoard()

  const el = document.createElement('us-kanban-board') as KanbanBoardElement
  const apply = () => {
    el.heading = 'Sprint 14'
    el.subheading = 'Drag cards between columns.'
    el.columns = kanbanColumns
    el.people = boardPeople
  }
  apply()

  el.addEventListener('move', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.card}: ${e.from} → ${e.to}`)
  })
  root.append(el)
}
