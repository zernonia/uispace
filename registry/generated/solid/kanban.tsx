// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createKanban, type KanbanColumn, type KanbanCard } from '@uiverse/core/kanban'

export interface KanbanProps {
  columns: KanbanColumn[]
  onMove?: (event: { card: KanbanCard; from: string; to: string; index: number }) => void
}

export function Kanban(props: KanbanProps) {
  const controller = createKanban({
    columns: props.columns,
    onMove: (event) => props.onMove?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.columns, (value) => controller.setColumns(value))
  onSettled(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="kanban" ref={root}>
      <For each={state().columns} keyed={(column: any) => column.id}>
        {(column$: () => any) => (
          <section data-slot="kanban-column" data-id={column$().id} aria-label={column$().title}>
            <header data-slot="kanban-column-head">
              <span>{column$().title}</span>
              <span data-slot="kanban-count">{column$().cards.length}</span>
            </header>
            <div data-slot="kanban-cards">
              <For each={column$().cards} keyed={(card: any) => card.id}>
                {(card$: () => any) => (
                  <div data-slot="kanban-card" tabindex="0" role="button" data-id={card$().id} aria-label={card$().title} data-dragging={state().dragging === card$().id ? '' : undefined} data-lifted={state().lifted === card$().id ? '' : undefined} aria-pressed={state().lifted === card$().id ? 'true' : 'false'}>
                    <span data-slot="kanban-card-title">{card$().title}</span>
                    <Show when={card$().tag}>
                      <span data-slot="kanban-card-tag">{card$().tag ?? ''}</span>
                    </Show>
                  </div>
                )}
              </For>
            </div>
          </section>
        )}
      </For>
    </div>
  )
}
