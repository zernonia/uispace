<script lang="ts">
  // Generated from registry/input-group/input-group.spec.mjs: edit the spec, then run `pnpm generate`.
  // A text field with addons inside its border: an icon, a prefix like https://, a unit or a button.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createInputGroup } from '@uispace/core/input-group'

  let { value, placeholder, type, onvaluechange, prefix, suffix, class: className }: {
    value?: string
    placeholder?: string
    type?: string
    onvaluechange?: (event: { value: string }) => void
    prefix?: Snippet
    suffix?: Snippet
    class?: string
  } = $props()

  const controller = createInputGroup({
    value: untrack(() => value),
    placeholder: untrack(() => placeholder),
    type: untrack(() => type),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setType(type))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'input-group', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<label data-slot="input-group" data-us="" bind:this={root} class={className}>
  <span data-slot="input-group-addon" data-side="start">{@render prefix?.()}</span>
  <input data-slot="input" type={view.type} placeholder={view.placeholder} />
  <span data-slot="input-group-addon" data-side="end">{@render suffix?.()}</span>
</label>
