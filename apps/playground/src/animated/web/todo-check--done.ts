// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTodoCheck, type TodoCheckElement } from '@registry/web/todo-check'
import { log } from '../../components/web/log'
import { todos, todosDone } from '../items'

export function mount(root: HTMLElement) {
  defineTodoCheck()

  const el = document.createElement('us-todo-check') as TodoCheckElement
  const apply = () => {
    el.items = todosDone
  }
  apply()

  el.addEventListener('toggle', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.item.label}: ${e.done ? 'done' : 'to do'}`)
  })
  root.append(el)
}
