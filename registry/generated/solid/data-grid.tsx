// Generated from registry/data-grid/data-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A spreadsheet for your rows: edit in place, copy and paste with Excel, sort, resize and pin columns, undo. Ten thousand rows scroll like ten.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DataGrid(props: DataGridProps) {
  const controller = createDataGrid({
    columns: props.columns,
    rows: props.rows,
    rowKey: props.rowKey,
    label: props.label,
    height: props.height,
    onRowsChange: (event) => props.onRowsChange?.(event),
    onSort: (event) => props.onSort?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.columns, (value) => controller.setColumns(value))
  createEffect(() => props.rows, (value) => controller.setRows(value))
  createEffect(() => props.rowKey, (value) => controller.setRowKey(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.height, (value) => controller.setHeight(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'data-grid', controller: controller, agent: {'actions':{'sortBy':'Sort by a column: pass its id. Again reverses, a third time clears.','pin':'Pin or unpin a column at the left: pass its id.','setCell':'Set one cell: pass the row’s key, the column’s id and the value as text.','undo':'Take back the last change.','redo':'Do it again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="data-grid" data-us="" ref={root} class={props.class} style={{ '--height': state().height }}>
      <div data-slot="data-grid-view" role="grid" tabindex="0" aria-multiselectable="true" aria-label={state().label} aria-rowcount={state().rowCount} aria-colcount={state().colCount} aria-activedescendant={state().active}>
        <div data-slot="data-grid-heads" role="row" aria-rowindex={1} style={{ '--wide': state().wide }}>
          <span data-slot="data-grid-side" aria-hidden="true"></span>
          <For each={state().heads} keyed={(h: any) => h.id}>
            {(h$: () => any) => (
              <div data-slot="data-grid-head" role="columnheader" aria-colindex={h$().col} aria-sort={h$().sort} data-pinned={h$().pin ? '' : undefined} data-last={h$().last ? '' : undefined} data-type={h$().type} data-lit={h$().lit ? '' : undefined} style={{ '--x': h$().x, '--w': h$().w }}>
                <button type="button" data-slot="data-grid-sort" tabindex="-1" onClick={() => controller.sortBy(h$().id)}>
                  <span>{h$().label}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 3v10"></path>
                    <path d="m4.5 9.5 3.5 3.5 3.5-3.5"></path>
                  </svg>
                </button>
                <button type="button" data-slot="data-grid-pin" tabindex="-1" aria-label={h$().pinLabel} aria-pressed={h$().pin ? 'true' : 'false'} onClick={() => controller.pin(h$().id)}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M5.5 2.5h5l-.7 4 2 2.2H4.200l2-2.200z"></path>
                    <path d="M8 8.700V13.500"></path>
                  </svg>
                </button>
                <span data-slot="data-grid-resize" aria-hidden="true" data-id={h$().id} data-on={h$().resizing ? '' : undefined}></span>
              </div>
            )}
          </For>
        </div>
        <div data-slot="data-grid-rows" role="rowgroup" style={{ '--wide': state().wide, '--tall': state().tall }}>
          <For each={state().rows} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <div data-slot="data-grid-row" role="row" aria-rowindex={r$().aria} data-r={r$().r} data-lit={r$().lit ? '' : undefined} style={{ '--y': r$().y }}>
                <span data-slot="data-grid-side" aria-hidden="true">{r$().n}</span>
                <For each={r$().cells} keyed={(c: any) => c.id}>
                  {(c$: () => any) => (
                    <div data-slot="data-grid-cell" role="gridcell" id={c$().dom} aria-colindex={c$().col} aria-label={c$().aria} aria-readonly={c$().locked ? 'true' : undefined} aria-selected={c$().active || c$().inside ? 'true' : 'false'} data-type={c$().type} data-pinned={c$().pin ? '' : undefined} data-last={c$().last ? '' : undefined} data-active={c$().active ? '' : undefined} data-inside={c$().inside ? '' : undefined} data-flash={c$().flash} data-tint={c$().tint ? '' : undefined} style={{ '--c': c$().tint, '--x': c$().x, '--w': c$().w }}>
                      <Show when={c$().type === 'check'} fallback={<span data-slot="data-grid-text">{c$().text}</span>}>
                        <span data-slot="data-grid-check" aria-hidden="true" data-on={c$().on ? '' : undefined}>
                          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-6.500"></path></svg>
                        </span>
                      </Show>
                    </div>
                  )}
                </For>
              </div>
            )}
          </For>
          <Show when={state().editor?.kind === 'input'}>
            <input data-slot="data-grid-editor" autocomplete="off" type={state().editor?.type} aria-label={state().editor?.label} data-pinned={state().editor?.pin ? '' : undefined} style={{ '--x': state().editor?.x, '--y': state().editor?.y, '--w': state().editor?.w }} />
          </Show>
          <Show when={state().editor?.kind === 'choice'}>
            <select data-slot="data-grid-editor" aria-label={state().editor?.label} style={{ '--x': state().editor?.x, '--y': state().editor?.y, '--w': state().editor?.w }}>
              <For each={state().choices} keyed={(o: any) => o.value}>
                {(o$: () => any) => (
                  <option value={o$().value}>{o$().label}</option>
                )}
              </For>
            </select>
          </Show>
        </div>
      </div>
      <footer data-slot="data-grid-foot">
        <span>{state().count}</span>
        <p data-slot="data-grid-said" aria-live="polite">{state().said}</p>
        <dl data-slot="data-grid-stats">
          <For each={state().stats} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <div><dt>{s$().label}</dt><dd>{s$().value}</dd></div>
            )}
          </For>
        </dl>
      </footer>
    </section>
  )
}
