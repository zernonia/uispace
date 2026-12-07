// Todo check: a list whose checkboxes draw their tick and whose labels get struck through
// with a line that sweeps across.
import { store } from '../store'

export interface Todo { id: string; label: string; done?: boolean }
export interface TodoCheckState<T extends Todo = Todo> { items: T[]; left: number; summary: string }

export function createTodoCheck<T extends Todo>(options: { items: T[]; onToggle?: (e: { item: T; done: boolean }) => void }) {
  let opts = options
  const summary = (items: T[]) => {
    const left = items.filter((i) => !i.done).length
    return { left, summary: left ? `${left} left` : 'All done' }
  }
  const s = store<TodoCheckState<T>>({ items: options.items ?? [], ...summary(options.items ?? []) })
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setItems(next: T[]) {
      if (next === s.getState().items) return
      s.set({ items: next ?? [], ...summary(next ?? []) })
    },
    setOptions(next: { onToggle?: (e: { item: T; done: boolean }) => void }) {
      opts = { ...opts, ...next }
    },
    toggle(id: string) {
      const items = s.getState().items.map((i) => (i.id === id ? { ...i, done: !i.done } : i))
      const item = items.find((i) => i.id === id)
      if (!item) return
      s.set({ items, ...summary(items) })
      opts.onToggle?.({ item, done: !!item.done })
    },
    destroy() {},
  }
}
