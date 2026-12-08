'use client'
// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createKanban, type KanbanColumn, type KanbanCard } from '@uiverse/core/kanban'

export interface KanbanProps {
  columns: KanbanColumn[]
  onMove?: (event: { card: KanbanCard; from: string; to: string; index: number }) => void
}

export function Kanban(props: KanbanProps) {
  const [controller] = useState(() => createKanban({ columns: props.columns }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onMove: props.onMove })
  })
  useEffect(() => controller.setColumns(props.columns), [controller, props.columns])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="kanban" ref={root}>
      {state.columns.map((column) => (
        <section key={column.id} data-slot="kanban-column" data-id={column.id} aria-label={column.title}>
          <header data-slot="kanban-column-head">
            <span>{column.title}</span>
            <span data-slot="kanban-count">{column.cards.length}</span>
          </header>
          <div data-slot="kanban-cards">
            {column.cards.map((card) => (
              <div key={card.id} data-slot="kanban-card" tabIndex={0} role="button" data-id={card.id} aria-label={card.title} data-dragging={state.dragging === card.id ? '' : undefined} data-lifted={state.lifted === card.id ? '' : undefined} aria-pressed={state.lifted === card.id ? 'true' : 'false'}>
                <span data-slot="kanban-card-title">{card.title}</span>
                {card.tag ? (
                  <span data-slot="kanban-card-tag">{card.tag ?? ''}</span>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
