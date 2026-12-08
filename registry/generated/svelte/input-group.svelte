<script lang="ts">
  // Generated from registry/input-group/input-group.spec.mjs: edit the spec, then run `pnpm generate`.
  // A text field with addons inside its border: an icon, a prefix like https://, a unit or a button.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createInputGroup } from '@uiverse/core/input-group'

  let { value, placeholder, type, onvaluechange, prefix, suffix }: {
    value?: string
    placeholder?: string
    type?: string
    onvaluechange?: (event: { value: string }) => void
    prefix?: Snippet
    suffix?: Snippet
  } = $props()

  const controller = createInputGroup({
    value: untrack(() => value),
    placeholder: untrack(() => placeholder),
    type: untrack(() => type),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setType(type))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<label data-slot="input-group" bind:this={root}>
  <span data-slot="input-group-addon" data-side="start">{@render prefix?.()}</span>
  <input data-slot="input" type={state.type} placeholder={state.placeholder} />
  <span data-slot="input-group-addon" data-side="end">{@render suffix?.()}</span>
</label>
