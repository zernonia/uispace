<script lang="ts">
  // Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
  // Text that becomes a field when clicked: Enter or leaving saves, Escape cancels.
  import { onMount, untrack } from 'svelte'
  import { createEditable } from '@uispace/core/editable'

  let { value, placeholder, onvaluechange, class: className }: {
    value: string
    placeholder?: string
    onvaluechange?: (event: { value: string }) => void
    class?: string
  } = $props()

  const controller = createEditable({
    value: untrack(() => value),
    placeholder: untrack(() => placeholder),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setPlaceholder(placeholder))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'editable', controller: controller, agent: {'actions':{'edit':'Turn the text into a field.','submit':'Save what is in the field.','cancel':'Put the text back as it was.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="editable" data-us="" bind:this={root} data-editing={view.editing ? '' : undefined} class={className}>
  {#if view.editing}
    <input data-slot="editable-input" aria-label={view.placeholder} />
  {:else}
    <button type="button" data-slot="editable-preview" data-placeholder={view.value ? undefined : ''} onclick={() => controller.edit()}>
      {view.value || view.placeholder}
      <span data-slot="editable-icon" aria-hidden="true"></span>
    </button>
  {/if}
</div>
