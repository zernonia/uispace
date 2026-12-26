// Generated from registry/kanban-board/kanban-board.spec.mjs: edit the spec, then run `pnpm generate`.
// A project board: the people on it, a count per column and how much is done, and the kanban itself.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createKanbanBoard, type KanbanColumn, type Avatar } from '@uispace/core/blocks/kanban-board'
import { AvatarStack } from './avatar-stack'
import { Kanban } from './kanban'

export interface KanbanBoardProps {
  heading?: string
  subheading?: string
  columns: KanbanColumn[]
  people?: Avatar[]
  onMove?: (event: { card: string; from: string; to: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function KanbanBoard(props: KanbanBoardProps) {
  const controller = createKanbanBoard({
    heading: props.heading,
    subheading: props.subheading,
    columns: props.columns,
    people: props.people,
    onMove: (event) => props.onMove?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.columns, (value) => controller.setColumns(value))
  createEffect(() => props.people, (value) => controller.setPeople(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'kanban-board', controller: controller, agent: {'actions':{'move':'Move a card: pass the card id, the column it is in and the column it goes to.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="kanban-board" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="kanban-board-bar">
        <AvatarStack items={state().people} max={4} />
        <ul>
          <For each={state().summary} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <li>{c$().title}<b>{c$().count}</b></li>
            )}
          </For>
        </ul>
        <div data-slot="kanban-board-done">
          <span data-slot="block-meter" aria-hidden="true" style={{ '--used': state().done }}><i></i></span>
          <small>{state().doneText}</small>
        </div>
      </div>
      <Kanban columns={state().columns} onMove={($event) => controller.move($event.card.title, $event.from, $event.to)} />
      <p data-slot="block-note" aria-live="polite">{state().last}</p>
    </section>
  )
}
