<script lang="ts">
  // Generated from registry/kanban-board/kanban-board.spec.mjs: edit the spec, then run `pnpm generate`.
  // A project board: the people on it, a count per column and how much is done, and the kanban itself.
  import { onMount, untrack } from 'svelte'
  import { createKanbanBoard, type KanbanColumn, type Avatar } from '@uispace/core/blocks/kanban-board'
  import AvatarStack from './avatar-stack.svelte'
  import Kanban from './kanban.svelte'

  let { heading, subheading, columns, people, onmove, class: className }: {
    heading?: string
    subheading?: string
    columns: KanbanColumn[]
    people?: Avatar[]
    onmove?: (event: { card: string; from: string; to: string }) => void
    class?: string
  } = $props()

  const controller = createKanbanBoard({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    columns: untrack(() => columns),
    people: untrack(() => people),
    onMove: (event) => onmove?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setColumns(columns))
  $effect(() => controller.setPeople(people))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'kanban-board', controller: controller, agent: {'actions':{'move':'Move a card: pass the card id, the column it is in and the column it goes to.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="kanban-board" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="kanban-board-bar">
    <AvatarStack items={view.people} max={4} />
    <ul>
      {#each view.summary as c (c.id)}
        <li>{c.title}<b>{c.count}</b></li>
      {/each}
    </ul>
    <div data-slot="kanban-board-done">
      <span data-slot="block-meter" aria-hidden="true" style:--used={view.done}><i></i></span>
      <small>{view.doneText}</small>
    </div>
  </div>
  <Kanban columns={view.columns} onmove={($event) => controller.move($event.card.title, $event.from, $event.to)} />
  <p data-slot="block-note" aria-live="polite">{view.last}</p>
</section>
