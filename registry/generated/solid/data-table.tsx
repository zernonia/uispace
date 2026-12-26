// Generated from registry/data-table/data-table.spec.mjs: edit the spec, then run `pnpm generate`.
// A table sortable by any column (again to reverse, again to clear); rows glide to their new places.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createDataTable, type TableColumn, type TableRow } from '@uispace/core/data-table'

export interface DataTableProps {
  columns: TableColumn[]
  rows: TableRow[]
  onSort?: (event: { key: string | null; direction: 'ascending' | 'descending' | null }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function DataTable(props: DataTableProps) {
  const controller = createDataTable({
    columns: props.columns,
    rows: props.rows,
    onSort: (event) => props.onSort?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.columns, (value) => controller.setColumns(value))
  createEffect(() => props.rows, (value) => controller.setRows(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'data-table', controller: controller, agent: {'actions':{'sort':'Sort by a column: pass its key. Again reverses, a third time clears.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="data-table" data-us="" ref={root} class={props.class}>
      <table data-slot="table">
        <thead>
          <tr>
            <For each={state().heads} keyed={(head: any) => head.key}>
              {(head$: () => any) => (
                <th scope="col" aria-sort={head$().sortable ? head$().sort : undefined} data-align={head$().align}>
                  <Show when={head$().sortable} fallback={<span>{head$().label}</span>}>
                    <button type="button" data-slot="data-table-sort" data-sort={head$().sort} onClick={() => controller.sort(head$().key)}>
                      {head$().label}
                      <span data-slot="data-table-sort-icon" aria-hidden="true"></span>
                    </button>
                  </Show>
                </th>
              )}
            </For>
          </tr>
        </thead>
        <tbody>
          <For each={state().lines} keyed={(line: any) => line.id}>
            {(line$: () => any) => (
              <tr data-id={line$().id}>
                <For each={line$().cells} keyed={(cell: any) => cell.key}>
                  {(cell$: () => any) => (
                    <td data-align={cell$().align}>{cell$().text}</td>
                  )}
                </For>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  )
}
