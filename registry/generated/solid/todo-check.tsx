// Generated from registry/todo-check/todo-check.spec.mjs: edit the spec, then run `pnpm generate`.
// A checklist: ticks draw themselves and a line sweeps through finished items.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createTodoCheck, type Todo } from '@uispace/core/todo-check'

export interface TodoCheckProps {
  items: Todo[]
  onToggle?: (event: { item: Todo; done: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function TodoCheck(props: TodoCheckProps) {
  const controller = createTodoCheck({
    items: props.items,
    onToggle: (event) => props.onToggle?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'todo-check', controller: controller, agent: {'actions':{'toggle':'Tick or untick an item: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="todo-check" data-us="" ref={root} class={props.class}>
      <ul data-slot="todo-check-list">
        <For each={state().items} keyed={(item: any) => item.id}>
          {(item$: () => any) => (
            <li data-slot="todo-check-item" data-done={item$().done ? '' : undefined}>
              <button type="button" role="checkbox" data-slot="todo-check-box" aria-checked={item$().done ? 'true' : 'false'} aria-label={item$().label} onClick={() => controller.toggle(item$().id)}></button>
              <span data-slot="todo-check-label">{item$().label}</span>
            </li>
          )}
        </For>
      </ul>
      <p data-slot="todo-check-summary" aria-live="polite">{state().summary}</p>
    </div>
  )
}
