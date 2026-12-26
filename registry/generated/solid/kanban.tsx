// Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createKanban, type KanbanColumn, type KanbanCard } from '@uispace/core/kanban'

export interface KanbanProps {
  columns: KanbanColumn[]
  onMove?: (event: { card: KanbanCard; from: string; to: string; index: number }) => void
  renderCard?: (card: KanbanCard) => JSX.Element
  renderHeader?: (column: KanbanColumn) => JSX.Element
  /** Added to the root element's classes. */
  class?: string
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'kanban', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="kanban" data-us="" ref={root} class={props.class}>
      <For each={state().columns} keyed={(col: any) => col.id}>
        {(col$: () => any) => (
          <section data-slot="kanban-column" data-id={col$().id} aria-label={col$().title}>
            <header data-slot="kanban-column-head">
              {props.renderHeader ? props.renderHeader(col$()) : (
                <>
                  <span>{col$().title}</span>
                  <span data-slot="kanban-count">{col$().cards.length}</span>
                </>
              )}
            </header>
            <div data-slot="kanban-cards">
              <For each={col$().cards} keyed={(c: any) => c.id}>
                {(c$: () => any) => (
                  <div data-slot="kanban-card" tabindex="0" role="button" data-id={c$().id} data-dragging={state().dragging === c$().id ? '' : undefined} data-lifted={state().lifted === c$().id ? '' : undefined} aria-pressed={state().lifted === c$().id ? 'true' : 'false'}>
                    {props.renderCard ? props.renderCard(c$()) : (
                      <>
                        <Show when={c$().image}>
                          <img data-slot="kanban-card-image" alt="" draggable="false" decoding="async" src={c$().image ?? ''} />
                        </Show>
                        <span data-slot="kanban-card-title">{c$().title}</span>
                        <Show when={c$().tag || c$().people}>
                          <span data-slot="kanban-card-foot">
                            <Show when={c$().tag}>
                              <span data-slot="kanban-card-tag" data-hue={c$().hue === undefined ? undefined : ''} style={{ '--hue': c$().hue ?? 0 }}>{c$().tag ?? ''}</span>
                            </Show>
                            <Show when={c$().people}>
                              <span data-slot="kanban-card-people">
                                <For each={(c$().people ?? [])} keyed={(who: any) => who.name}>
                                  {(who$: () => any) => (
                                    <img draggable="false" decoding="async" src={who$().src ?? ''} alt={who$().name} />
                                  )}
                                </For>
                              </span>
                            </Show>
                          </span>
                        </Show>
                      </>
                    )}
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
