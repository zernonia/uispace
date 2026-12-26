<script lang="ts">
  // Generated from registry/data-grid/data-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A spreadsheet for your rows: edit in place, copy and paste with Excel, sort, resize and pin columns, undo. Ten thousand rows scroll like ten.
  import { onMount, untrack } from 'svelte'
  import { createDataGrid, type GridColumn, type GridRow, type GridChange } from '@uispace/core/data-grid'

  let { columns, rows, rowKey, label, height, onrowschange, onsort, class: className }: {
    columns: GridColumn[]
    rows: GridRow[]
    rowKey?: string
    label?: string
    height?: number
    onrowschange?: (event: { rows: GridRow[]; changes: GridChange[] }) => void
    onsort?: (event: { column: string | null; direction: 'ascending' | 'descending' | null }) => void
    class?: string
  } = $props()

  const controller = createDataGrid({
    columns: untrack(() => columns),
    rows: untrack(() => rows),
    rowKey: untrack(() => rowKey),
    label: untrack(() => label),
    height: untrack(() => height),
    onRowsChange: (event) => onrowschange?.(event),
    onSort: (event) => onsort?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColumns(columns))
  $effect(() => controller.setRows(rows))
  $effect(() => controller.setRowKey(rowKey))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setHeight(height))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'data-grid', controller: controller, agent: {'actions':{'sortBy':'Sort by a column: pass its id. Again reverses, a third time clears.','pin':'Pin or unpin a column at the left: pass its id.','setCell':'Set one cell: pass the row’s key, the column’s id and the value as text.','undo':'Take back the last change.','redo':'Do it again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="data-grid" data-us="" bind:this={root} class={className} style:--height={view.height}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="data-grid-view" role="grid" tabindex="0" aria-multiselectable="true" aria-label={view.label} aria-rowcount={view.rowCount} aria-colcount={view.colCount} aria-activedescendant={view.active}>
    <div data-slot="data-grid-heads" role="row" aria-rowindex={1} style:--wide={view.wide}>
      <span data-slot="data-grid-side" aria-hidden="true"></span>
      {#each view.heads as h (h.id)}
        <div data-slot="data-grid-head" role="columnheader" aria-colindex={h.col} aria-sort={h.sort} data-pinned={h.pin ? '' : undefined} data-last={h.last ? '' : undefined} data-type={h.type} data-lit={h.lit ? '' : undefined} style:--x={h.x} style:--w={h.w}>
          <button type="button" data-slot="data-grid-sort" tabindex="-1" onclick={() => controller.sortBy(h.id)}>
            <span>{h.label}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 3v10"></path>
              <path d="m4.5 9.5 3.5 3.5 3.5-3.5"></path>
            </svg>
          </button>
          <button type="button" data-slot="data-grid-pin" tabindex="-1" aria-label={h.pinLabel} aria-pressed={h.pin ? 'true' : 'false'} onclick={() => controller.pin(h.id)}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5.5 2.5h5l-.7 4 2 2.2H4.200l2-2.200z"></path>
              <path d="M8 8.700V13.500"></path>
            </svg>
          </button>
          <span data-slot="data-grid-resize" aria-hidden="true" data-id={h.id} data-on={h.resizing ? '' : undefined}></span>
        </div>
      {/each}
    </div>
    <div data-slot="data-grid-rows" role="rowgroup" style:--wide={view.wide} style:--tall={view.tall}>
      {#each view.rows as r (r.id)}
        <div data-slot="data-grid-row" role="row" aria-rowindex={r.aria} data-r={r.r} data-lit={r.lit ? '' : undefined} style:--y={r.y}>
          <span data-slot="data-grid-side" aria-hidden="true">{r.n}</span>
          {#each r.cells as c (c.id)}
            <div data-slot="data-grid-cell" role="gridcell" id={c.dom} aria-colindex={c.col} aria-label={c.aria} aria-readonly={c.locked ? 'true' : undefined} aria-selected={c.active || c.inside ? 'true' : 'false'} data-type={c.type} data-pinned={c.pin ? '' : undefined} data-last={c.last ? '' : undefined} data-active={c.active ? '' : undefined} data-inside={c.inside ? '' : undefined} data-flash={c.flash} data-tint={c.tint ? '' : undefined} style:--c={c.tint} style:--x={c.x} style:--w={c.w}>
              {#if c.type === 'check'}
                <span data-slot="data-grid-check" aria-hidden="true" data-on={c.on ? '' : undefined}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-6.500"></path></svg>
                </span>
              {:else}
                <span data-slot="data-grid-text">{c.text}</span>
              {/if}
            </div>
          {/each}
        </div>
      {/each}
      {#if view.editor?.kind === 'input'}
        <input data-slot="data-grid-editor" autocomplete="off" type={view.editor?.type} aria-label={view.editor?.label} data-pinned={view.editor?.pin ? '' : undefined} style:--x={view.editor?.x} style:--y={view.editor?.y} style:--w={view.editor?.w} />
      {/if}
      {#if view.editor?.kind === 'choice'}
        <select data-slot="data-grid-editor" aria-label={view.editor?.label} style:--x={view.editor?.x} style:--y={view.editor?.y} style:--w={view.editor?.w}>
          {#each view.choices as o (o.value)}
            <option value={o.value}>{o.label}</option>
          {/each}
        </select>
      {/if}
    </div>
  </div>
  <footer data-slot="data-grid-foot">
    <span>{view.count}</span>
    <p data-slot="data-grid-said" aria-live="polite">{view.said}</p>
    <dl data-slot="data-grid-stats">
      {#each view.stats as s (s.id)}
        <div><dt>{s.label}</dt><dd>{s.value}</dd></div>
      {/each}
    </dl>
  </footer>
</section>
