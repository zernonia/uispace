<script lang="ts">
  // Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
  // The editable as parts: holds the value and reports a saved change (`valueChange`). Put a Preview and an Input inside, and buttons if you want them.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createEditable } from '@uispace/core/editable'
  import { setEditableContext } from './editable-context'

  let { value, placeholder, onvaluechange, children, class: className }: {
    value: string
    placeholder?: string
    onvaluechange?: (event: { value: string }) => void
    children?: Snippet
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
  setEditableContext({ controller, get state() { return (view) } })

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

<div data-slot="editable" data-us="" bind:this={root} data-editing={view.editing ? '' : undefined} class={className}>{@render children?.()}</div>
