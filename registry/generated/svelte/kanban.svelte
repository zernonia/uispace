<script lang="ts">
  // Generated from registry/kanban/kanban.spec.mjs: edit the spec, then run `pnpm generate`.
  // Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createKanban, type KanbanColumn, type KanbanCard } from '@uispace/core/kanban'

  let { columns, onmove, card, header, class: className }: {
    columns: KanbanColumn[]
    onmove?: (event: { card: KanbanCard; from: string; to: string; index: number }) => void
    card?: Snippet<[KanbanCard]>
    header?: Snippet<[KanbanColumn]>
    class?: string
  } = $props()

  const controller = createKanban({
    columns: untrack(() => columns),
    onMove: (event) => onmove?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColumns(columns))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'kanban', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="kanban" data-us="" bind:this={root} class={className}>
  {#each view.columns as col (col.id)}
    <section data-slot="kanban-column" data-id={col.id} aria-label={col.title}>
      <header data-slot="kanban-column-head">
        {#if header}
          {@render header(col)}
        {:else}
          <span>{col.title}</span>
          <span data-slot="kanban-count">{col.cards.length}</span>
        {/if}
      </header>
      <div data-slot="kanban-cards">
        {#each col.cards as c (c.id)}
          <div data-slot="kanban-card" tabindex="0" role="button" data-id={c.id} data-dragging={view.dragging === c.id ? '' : undefined} data-lifted={view.lifted === c.id ? '' : undefined} aria-pressed={view.lifted === c.id ? 'true' : 'false'}>
            {#if card}
              {@render card(c)}
            {:else}
              {#if c.image}
                <img data-slot="kanban-card-image" alt="" draggable="false" decoding="async" src={c.image ?? ''} />
              {/if}
              <span data-slot="kanban-card-title">{c.title}</span>
              {#if c.tag || c.people}
                <span data-slot="kanban-card-foot">
                  {#if c.tag}
                    <span data-slot="kanban-card-tag" data-hue={c.hue === undefined ? undefined : ''} style:--hue={c.hue ?? 0}>{c.tag ?? ''}</span>
                  {/if}
                  {#if c.people}
                    <span data-slot="kanban-card-people">
                      {#each (c.people ?? []) as who (who.name)}
                        <img draggable="false" decoding="async" src={who.src ?? ''} alt={who.name} />
                      {/each}
                    </span>
                  {/if}
                </span>
              {/if}
            {/if}
          </div>
        {/each}
      </div>
    </section>
  {/each}
</div>
