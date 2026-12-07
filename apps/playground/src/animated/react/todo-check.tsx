/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TodoCheck } from '@registry/react/todo-check'
import { useLog } from '../../components/react/log'
import { todos } from '../items'

export function Example() {
  const log = useLog()
  return (
    <TodoCheck items={todos} onToggle={(e) => log(`${e.item.label}: ${e.done ? 'done' : 'to do'}`)} />
  )
}
