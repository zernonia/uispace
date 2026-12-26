'use client'
// Generated from registry/kanban-board/kanban-board.spec.mjs: edit the spec, then run `pnpm generate`.
// A project board: the people on it, a count per column and how much is done, and the kanban itself.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function KanbanBoard(props: KanbanBoardProps) {
  const [controller] = useState(() => createKanbanBoard({ heading: props.heading, subheading: props.subheading, columns: props.columns, people: props.people }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onMove: props.onMove })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setColumns(props.columns), [controller, props.columns])
  useEffect(() => controller.setPeople(props.people), [controller, props.people])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'kanban-board', controller: controller, agent: {'actions':{'move':'Move a card: pass the card id, the column it is in and the column it goes to.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="kanban-board" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="kanban-board-bar">
        <AvatarStack items={state.people} max={4} />
        <ul>
          {state.summary.map((c) => (
            <li key={c.id}>{c.title}<b>{c.count}</b></li>
          ))}
        </ul>
        <div data-slot="kanban-board-done">
          <span data-slot="block-meter" aria-hidden="true" style={{ '--used': state.done } as CSSProperties}><i></i></span>
          <small>{state.doneText}</small>
        </div>
      </div>
      <Kanban columns={state.columns} onMove={($event) => controller.move($event.card.title, $event.from, $event.to)} />
      <p data-slot="block-note" aria-live="polite">{state.last}</p>
    </section>
  )
}
