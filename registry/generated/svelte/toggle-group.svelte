<script lang="ts">
  // Generated from registry/toggle-group/toggle-group.spec.mjs: edit the spec, then run `pnpm generate`.
  // Options where one (or several) can be on; a pill springs to the chosen one. Arrow keys move between them.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createToggleGroup, type ToggleOption } from '@uiverse/core/toggle-group'

  let { items, value, multiple, onvaluechange }: {
    items: ToggleOption[]
    value?: string[]
    multiple?: boolean
    onvaluechange?: (event: { value: string[] }) => void
  } = $props()

  const controller = createToggleGroup({
    items: untrack(() => items),
    value: untrack(() => value),
    multiple: untrack(() => multiple),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setMultiple(multiple))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div role="group" data-slot="toggle-group" data-uv bind:this={root} data-multiple={state.multiple ? '' : undefined}>
  <span data-slot="toggle-group-pill" aria-hidden="true"></span>
  {#each state.items as item (item.value)}
    <button type="button" data-slot="toggle-group-item" data-value={item.value} aria-pressed={item.on ? 'true' : 'false'} tabindex={item.tabindex} disabled={item.disabled} onclick={() => controller.toggle(item.value)}>{item.label}</button>
  {/each}
</div>
