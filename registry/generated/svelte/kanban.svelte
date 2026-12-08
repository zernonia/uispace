<script lang="ts">
  // Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
  // Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createKanban, type KanbanColumn, type KanbanCard } from '@uiverse/core/kanban'

  let { columns, onmove }: {
    columns: KanbanColumn[]
    onmove?: (event: { card: KanbanCard; from: string; to: string; index: number }) => void
  } = $props()

  const controller = createKanban({
    columns: untrack(() => columns),
    onMove: (event) => onmove?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColumns(columns))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="kanban" bind:this={root}>
  {#each state.columns as column (column.id)}
    <section data-slot="kanban-column" data-id={column.id} aria-label={column.title}>
      <header data-slot="kanban-column-head">
        <span>{column.title}</span>
        <span data-slot="kanban-count">{column.cards.length}</span>
      </header>
      <div data-slot="kanban-cards">
        {#each column.cards as card (card.id)}
          <div data-slot="kanban-card" tabindex="0" role="button" data-id={card.id} aria-label={card.title} data-dragging={state.dragging === card.id ? '' : undefined} data-lifted={state.lifted === card.id ? '' : undefined} aria-pressed={state.lifted === card.id ? 'true' : 'false'}>
            <span data-slot="kanban-card-title">{card.title}</span>
            {#if card.tag}
              <span data-slot="kanban-card-tag">{card.tag ?? ''}</span>
            {/if}
          </div>
        {/each}
      </div>
    </section>
  {/each}
</div>
