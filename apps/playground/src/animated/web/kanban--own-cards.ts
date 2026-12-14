// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineKanban, type KanbanElement } from '@registry/web/kanban'
import { log } from '../../components/web/log'
import { kanbanColumns } from '../items'

export function mount(root: HTMLElement) {
  defineKanban()

  const el = document.createElement('us-kanban') as KanbanElement
  const apply = () => {
    el.columns = kanbanColumns
  }
  apply()
  el.renderCard = (item: any) => {
    const node = document.createElement('div')
    node.style.display = 'contents'
    node.innerHTML = `<span data-slot="kanban-card-title">${item.title}</span><span class="kanban-own-meta"><i>${item.tag}</i>#${item.id}</span>`
    return node
  }
  el.renderHeader = (item: any) => {
    const node = document.createElement('div')
    node.style.display = 'contents'
    node.innerHTML = `<b class="kanban-own-head">${item.title}</b><span data-slot="kanban-count">${item.cards.length}</span>`
    return node
  }
  el.addEventListener('move', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.card.title} → ${e.to}`)
  })
  root.append(el)
}
