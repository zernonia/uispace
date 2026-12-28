import type { KanbanCard, KanbanColumn } from '@uispace/core/kanban'

const KEY = 'board'
const start: KanbanColumn[] = [
  { id: 'todo', title: 'To do', cards: [
    { id: '1', title: 'Pick the launch date', tag: 'Plan', hue: 290 },
    { id: '2', title: 'Write the changelog', tag: 'Docs', hue: 230 },
  ] },
  { id: 'doing', title: 'In progress', cards: [{ id: '3', title: 'New pricing page', tag: 'Design', hue: 340 }] },
  { id: 'done', title: 'Done', cards: [{ id: '4', title: 'Set up the repo', tag: 'Dev', hue: 150 }] },
]

/** The board as it was left, or the one above. */
export function load(): KanbanColumn[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null') ?? start
  } catch {
    return start
  }
}

export function save(columns: KanbanColumn[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(columns))
  } catch {}
  return columns
}

/** What the kanban's move event says, applied to your data. */
export function move(columns: KanbanColumn[], { card, to, index }: { card: KanbanCard; to: string; index: number }) {
  return columns.map((column) => {
    const cards = column.cards.filter((c) => c.id !== card.id)
    if (column.id === to) cards.splice(index, 0, card)
    return { ...column, cards }
  })
}

/** A new card at the end of the first column. */
export function add(columns: KanbanColumn[], title: string) {
  const card = { id: String(Date.now()), title }
  return columns.map((column, i) => (i === 0 ? { ...column, cards: [...column.cards, card] } : column))
}
