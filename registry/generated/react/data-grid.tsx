'use client'
// Generated from registry/data-grid/data-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A spreadsheet for your rows: edit in place, copy and paste with Excel, sort, resize and pin columns, undo. Ten thousand rows scroll like ten.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createDataGrid, type GridColumn, type GridRow, type GridChange } from '@uispace/core/data-grid'

export interface DataGridProps {
  columns: GridColumn[]
  rows: GridRow[]
  rowKey?: string
  label?: string
  height?: number
  onRowsChange?: (event: { rows: GridRow[]; changes: GridChange[] }) => void
  onSort?: (event: { column: string | null; direction: 'ascending' | 'descending' | null }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DataGrid(props: DataGridProps) {
  const [controller] = useState(() => createDataGrid({ columns: props.columns, rows: props.rows, rowKey: props.rowKey, label: props.label, height: props.height }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRowsChange: props.onRowsChange, onSort: props.onSort })
  })
  useEffect(() => controller.setColumns(props.columns), [controller, props.columns])
  useEffect(() => controller.setRows(props.rows), [controller, props.rows])
  useEffect(() => controller.setRowKey(props.rowKey), [controller, props.rowKey])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setHeight(props.height), [controller, props.height])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'data-grid', controller: controller, agent: {'actions':{'sortBy':'Sort by a column: pass its id. Again reverses, a third time clears.','pin':'Pin or unpin a column at the left: pass its id.','setCell':'Set one cell: pass the row’s key, the column’s id and the value as text.','undo':'Take back the last change.','redo':'Do it again.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="data-grid" data-us="" ref={root} className={props.className} style={{ '--height': state.height } as CSSProperties}>
      <div data-slot="data-grid-view" role="grid" tabIndex={0} aria-multiselectable="true" aria-label={state.label} aria-rowcount={state.rowCount} aria-colcount={state.colCount} aria-activedescendant={state.active}>
        <div data-slot="data-grid-heads" role="row" aria-rowindex={1} style={{ '--wide': state.wide } as CSSProperties}>
          <span data-slot="data-grid-side" aria-hidden="true"></span>
          {state.heads.map((h) => (
            <div key={h.id} data-slot="data-grid-head" role="columnheader" aria-colindex={h.col} aria-sort={h.sort} data-pinned={h.pin ? '' : undefined} data-last={h.last ? '' : undefined} data-type={h.type} data-lit={h.lit ? '' : undefined} style={{ '--x': h.x, '--w': h.w } as CSSProperties}>
              <button type="button" data-slot="data-grid-sort" tabIndex={-1} onClick={() => controller.sortBy(h.id)}>
                <span>{h.label}</span>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 3v10"></path>
                  <path d="m4.5 9.5 3.5 3.5 3.5-3.5"></path>
                </svg>
              </button>
              <button type="button" data-slot="data-grid-pin" tabIndex={-1} aria-label={h.pinLabel} aria-pressed={h.pin ? 'true' : 'false'} onClick={() => controller.pin(h.id)}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M5.5 2.5h5l-.7 4 2 2.2H4.200l2-2.200z"></path>
                  <path d="M8 8.700V13.500"></path>
                </svg>
              </button>
              <span data-slot="data-grid-resize" aria-hidden="true" data-id={h.id} data-on={h.resizing ? '' : undefined}></span>
            </div>
          ))}
        </div>
        <div data-slot="data-grid-rows" role="rowgroup" style={{ '--wide': state.wide, '--tall': state.tall } as CSSProperties}>
          {state.rows.map((r) => (
            <div key={r.id} data-slot="data-grid-row" role="row" aria-rowindex={r.aria} data-r={r.r} data-lit={r.lit ? '' : undefined} style={{ '--y': r.y } as CSSProperties}>
              <span data-slot="data-grid-side" aria-hidden="true">{r.n}</span>
              {r.cells.map((c) => (
                <div key={c.id} data-slot="data-grid-cell" role="gridcell" id={c.dom} aria-colindex={c.col} aria-label={c.aria} aria-readonly={c.locked ? 'true' : undefined} aria-selected={c.active || c.inside ? 'true' : 'false'} data-type={c.type} data-pinned={c.pin ? '' : undefined} data-last={c.last ? '' : undefined} data-active={c.active ? '' : undefined} data-inside={c.inside ? '' : undefined} data-flash={c.flash} data-tint={c.tint ? '' : undefined} style={{ '--c': c.tint, '--x': c.x, '--w': c.w } as CSSProperties}>
                  {c.type === 'check' ? (
                    <span data-slot="data-grid-check" aria-hidden="true" data-on={c.on ? '' : undefined}>
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-6.500"></path></svg>
                    </span>
                  ) : (
                    <span data-slot="data-grid-text">{c.text}</span>
                  )}
                </div>
              ))}
            </div>
          ))}
          {state.editor?.kind === 'input' ? (
            <input data-slot="data-grid-editor" autoComplete="off" type={state.editor?.type} aria-label={state.editor?.label} data-pinned={state.editor?.pin ? '' : undefined} style={{ '--x': state.editor?.x, '--y': state.editor?.y, '--w': state.editor?.w } as CSSProperties} />
          ) : null}
          {state.editor?.kind === 'choice' ? (
            <select data-slot="data-grid-editor" aria-label={state.editor?.label} style={{ '--x': state.editor?.x, '--y': state.editor?.y, '--w': state.editor?.w } as CSSProperties}>
              {state.choices.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          ) : null}
        </div>
      </div>
      <footer data-slot="data-grid-foot">
        <span>{state.count}</span>
        <p data-slot="data-grid-said" aria-live="polite">{state.said}</p>
        <dl data-slot="data-grid-stats">
          {state.stats.map((s) => (
            <div key={s.id}><dt>{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>
      </footer>
    </section>
  )
}
