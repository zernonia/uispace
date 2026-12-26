'use client'
// Generated from registry/data-table/data-table.spec.mjs: edit the spec, then run `pnpm generate`.
// A table sortable by any column (again to reverse, again to clear); rows glide to their new places.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDataTable, type TableColumn, type TableRow } from '@uispace/core/data-table'

export interface DataTableProps {
  columns: TableColumn[]
  rows: TableRow[]
  onSort?: (event: { key: string | null; direction: 'ascending' | 'descending' | null }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DataTable(props: DataTableProps) {
  const [controller] = useState(() => createDataTable({ columns: props.columns, rows: props.rows }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSort: props.onSort })
  })
  useEffect(() => controller.setColumns(props.columns), [controller, props.columns])
  useEffect(() => controller.setRows(props.rows), [controller, props.rows])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'data-table', controller: controller, agent: {'actions':{'sort':'Sort by a column: pass its key. Again reverses, a third time clears.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="data-table" data-us="" ref={root} className={props.className}>
      <table data-slot="table">
        <thead>
          <tr>
            {state.heads.map((head) => (
              <th key={head.key} scope="col" aria-sort={head.sortable ? head.sort : undefined} data-align={head.align}>
                {head.sortable ? (
                  <button type="button" data-slot="data-table-sort" data-sort={head.sort} onClick={() => controller.sort(head.key)}>
                    {head.label}
                    <span data-slot="data-table-sort-icon" aria-hidden="true"></span>
                  </button>
                ) : (
                  <span>{head.label}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {state.lines.map((line) => (
            <tr key={line.id} data-id={line.id}>
              {line.cells.map((cell) => (
                <td key={cell.key} data-align={cell.align}>{cell.text}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
