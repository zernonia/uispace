import { defineKanban, type KanbanElement } from '@registry/web/kanban'
import { add, load, move, save } from '../shared/board'

export function mount(root: HTMLElement) {
  defineKanban()
  root.innerHTML = `
    <div class="board">
      <form class="board-add">
        <input data-slot="input" name="title" aria-label="New card" placeholder="Add a card" />
        <button type="submit" data-slot="button" data-variant="solid">Add</button>
      </form>
      <us-kanban></us-kanban>
    </div>
  `
  const board = root.querySelector<KanbanElement>('us-kanban')!
  board.columns = load()
  board.addEventListener('move', (e) => {
    board.columns = save(move(board.columns, (e as CustomEvent).detail))
  })

  const form = root.querySelector('form')!
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const title = String(new FormData(form).get('title')).trim()
    if (title) board.columns = save(add(board.columns, title))
    form.reset()
  })
}
