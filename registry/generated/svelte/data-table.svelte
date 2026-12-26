<script lang="ts">
  // Generated from registry/data-table/data-table.spec.mjs: edit the spec, then run `pnpm generate`.
  // A table sortable by any column (again to reverse, again to clear); rows glide to their new places.
  import { onMount, untrack } from 'svelte'
  import { createDataTable, type TableColumn, type TableRow } from '@uispace/core/data-table'

  let { columns, rows, onsort, class: className }: {
    columns: TableColumn[]
    rows: TableRow[]
    onsort?: (event: { key: string | null; direction: 'ascending' | 'descending' | null }) => void
    class?: string
  } = $props()

  const controller = createDataTable({
    columns: untrack(() => columns),
    rows: untrack(() => rows),
    onSort: (event) => onsort?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColumns(columns))
  $effect(() => controller.setRows(rows))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'data-table', controller: controller, agent: {'actions':{'sort':'Sort by a column: pass its key. Again reverses, a third time clears.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="data-table" data-us="" bind:this={root} class={className}>
  <table data-slot="table">
    <thead>
      <tr>
        {#each view.heads as head (head.key)}
          <th scope="col" aria-sort={head.sortable ? head.sort : undefined} data-align={head.align}>
            {#if head.sortable}
              <button type="button" data-slot="data-table-sort" data-sort={head.sort} onclick={() => controller.sort(head.key)}>
                {head.label}
                <span data-slot="data-table-sort-icon" aria-hidden="true"></span>
              </button>
            {:else}
              <span>{head.label}</span>
            {/if}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each view.lines as line (line.id)}
        <tr data-id={line.id}>
          {#each line.cells as cell (cell.key)}
            <td data-align={cell.align}>{cell.text}</td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
