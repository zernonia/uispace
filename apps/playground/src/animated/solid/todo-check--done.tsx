// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TodoCheck } from '@registry/solid/todo-check'
import { useLog } from '../../components/solid/log'
import { todos, todosDone } from '../items'

export function Example() {
  const log = useLog()
  return (
    <TodoCheck items={todosDone} onToggle={(e) => log(`${e.item.label}: ${e.done ? 'done' : 'to do'}`)} />
  )
}
