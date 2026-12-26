'use client'
// Generated from registry/todo-check/todo-check.spec.mjs: edit the spec, then run `pnpm generate`.
// A checklist: ticks draw themselves and a line sweeps through finished items.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createTodoCheck, type Todo } from '@uispace/core/todo-check'

export interface TodoCheckProps {
  items: Todo[]
  onToggle?: (event: { item: Todo; done: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function TodoCheck(props: TodoCheckProps) {
  const [controller] = useState(() => createTodoCheck({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onToggle: props.onToggle })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'todo-check', controller: controller, agent: {'actions':{'toggle':'Tick or untick an item: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="todo-check" data-us="" ref={root} className={props.className}>
      <ul data-slot="todo-check-list">
        {state.items.map((item) => (
          <li key={item.id} data-slot="todo-check-item" data-done={item.done ? '' : undefined}>
            <button type="button" role="checkbox" data-slot="todo-check-box" aria-checked={item.done ? 'true' : 'false'} aria-label={item.label} onClick={() => controller.toggle(item.id)}></button>
            <span data-slot="todo-check-label">{item.label}</span>
          </li>
        ))}
      </ul>
      <p data-slot="todo-check-summary" aria-live="polite">{state.summary}</p>
    </div>
  )
}
