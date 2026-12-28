/** @jsxImportSource react */
import { useEffect, useState, type FormEvent } from 'react'
import { Kanban } from '@registry/react/kanban'
import { add, load, move, save } from '../shared/board'

export function Board() {
  const [columns, setColumns] = useState<ReturnType<typeof load>>([])
  // Read after mounting: the server has no localStorage.
  useEffect(() => setColumns(load()), [])

  function addCard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const title = String(new FormData(form).get('title')).trim()
    if (title) setColumns(save(add(columns, title)))
    form.reset()
  }

  return (
    <div className="board">
      <form className="board-add" onSubmit={addCard}>
        <input data-slot="input" name="title" aria-label="New card" placeholder="Add a card" />
        <button type="submit" data-slot="button" data-variant="solid">Add</button>
      </form>
      <Kanban columns={columns} onMove={(e) => setColumns(save(move(columns, e)))} />
    </div>
  )
}
