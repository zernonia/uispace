<script lang="ts">
  // Generated from registry/todo-check/todo-check.spec.mjs: edit the spec, then run `pnpm generate`.
  // A checklist: ticks draw themselves and a line sweeps through finished items.
  import { onMount, untrack } from 'svelte'
  import { createTodoCheck, type Todo } from '@uispace/core/todo-check'

  let { items, ontoggle, class: className }: {
    items: Todo[]
    ontoggle?: (event: { item: Todo; done: boolean }) => void
    class?: string
  } = $props()

  const controller = createTodoCheck({
    items: untrack(() => items),
    onToggle: (event) => ontoggle?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'todo-check', controller: controller, agent: {'actions':{'toggle':'Tick or untick an item: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="todo-check" data-us="" bind:this={root} class={className}>
  <ul data-slot="todo-check-list">
    {#each view.items as item (item.id)}
      <li data-slot="todo-check-item" data-done={item.done ? '' : undefined}>
        <button type="button" role="checkbox" data-slot="todo-check-box" aria-checked={item.done ? 'true' : 'false'} aria-label={item.label} onclick={() => controller.toggle(item.id)}></button>
        <span data-slot="todo-check-label">{item.label}</span>
      </li>
    {/each}
  </ul>
  <p data-slot="todo-check-summary" aria-live="polite">{view.summary}</p>
</div>
