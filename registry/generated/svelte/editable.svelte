<script lang="ts">
  // Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
  // Text that becomes a field when clicked: Enter or leaving saves, Escape cancels.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createEditable } from '@uiverse/core/editable'

  let { value, placeholder, onvaluechange }: {
    value: string
    placeholder?: string
    onvaluechange?: (event: { value: string }) => void
  } = $props()

  const controller = createEditable({
    value: untrack(() => value),
    placeholder: untrack(() => placeholder),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setPlaceholder(placeholder))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="editable" bind:this={root} data-editing={state.editing ? '' : undefined}>
  {#if state.editing}
    <input data-slot="editable-input" aria-label={state.placeholder} />
  {:else}
    <button type="button" data-slot="editable-preview" data-placeholder={state.value ? undefined : ''} onclick={() => controller.edit()}>
      {state.value || state.placeholder}
      <span data-slot="editable-icon" aria-hidden="true"></span>
    </button>
  {/if}
</div>
