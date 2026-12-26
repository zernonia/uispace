'use client'
// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createKanban, type KanbanColumn, type KanbanCard } from '@uispace/core/kanban'

export interface KanbanProps {
  columns: KanbanColumn[]
  onMove?: (event: { card: KanbanCard; from: string; to: string; index: number }) => void
  renderCard?: (card: KanbanCard) => ReactNode
  renderHeader?: (column: KanbanColumn) => ReactNode
  /** Added to the root element's classes. */
  className?: string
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
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'kanban', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="kanban" data-us="" ref={root} className={props.className}>
      {state.columns.map((col) => (
        <section key={col.id} data-slot="kanban-column" data-id={col.id} aria-label={col.title}>
          <header data-slot="kanban-column-head">
            {props.renderHeader ? props.renderHeader(col) : (
              <>
                <span>{col.title}</span>
                <span data-slot="kanban-count">{col.cards.length}</span>
              </>
            )}
          </header>
          <div data-slot="kanban-cards">
            {col.cards.map((c) => (
              <div key={c.id} data-slot="kanban-card" tabIndex={0} role="button" data-id={c.id} data-dragging={state.dragging === c.id ? '' : undefined} data-lifted={state.lifted === c.id ? '' : undefined} aria-pressed={state.lifted === c.id ? 'true' : 'false'}>
                {props.renderCard ? props.renderCard(c) : (
                  <>
                    {c.image ? (
                      <img data-slot="kanban-card-image" alt="" draggable="false" decoding="async" src={c.image ?? ''} />
                    ) : null}
                    <span data-slot="kanban-card-title">{c.title}</span>
                    {c.tag || c.people ? (
                      <span data-slot="kanban-card-foot">
                        {c.tag ? (
                          <span data-slot="kanban-card-tag" data-hue={c.hue === undefined ? undefined : ''} style={{ '--hue': c.hue ?? 0 } as CSSProperties}>{c.tag ?? ''}</span>
                        ) : null}
                        {c.people ? (
                          <span data-slot="kanban-card-people">
                            {(c.people ?? []).map((who) => (
                              <img key={who.name} draggable="false" decoding="async" src={who.src ?? ''} alt={who.name} />
                            ))}
                          </span>
                        ) : null}
                      </span>
                    ) : null}
                  </>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
