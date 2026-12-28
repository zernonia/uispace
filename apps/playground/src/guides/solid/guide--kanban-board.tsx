import { createSignal, onSettled } from 'solid-js'
import { Kanban } from '@registry/solid/kanban'
import { add, load, move, save } from '../shared/board'

export function Board() {
  const [columns, setColumns] = createSignal<ReturnType<typeof load>>([])
  // Read after mounting: the server has no localStorage.
  onSettled(() => { setColumns(load()) })

  function addCard(event: SubmitEvent) {
    event.preventDefault()
    const form = event.currentTarget as HTMLFormElement
    const title = String(new FormData(form).get('title')).trim()
    if (title) setColumns(save(add(columns(), title)))
    form.reset()
  }

  return (
    <div class="board">
      <form class="board-add" onSubmit={addCard}>
        <input data-slot="input" name="title" aria-label="New card" placeholder="Add a card" />
        <button type="submit" data-slot="button" data-variant="solid">Add</button>
      </form>
      <Kanban columns={columns()} onMove={(e) => setColumns(save(move(columns(), e)))} />
    </div>
  )
}
