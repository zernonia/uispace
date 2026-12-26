<script lang="ts">
  // Generated from registry/native-select/native-select.spec.mjs: edit the spec, then run `pnpm generate`.
  // The platform's own select, styled to match: best for forms and phones.
  import { onMount, untrack } from 'svelte'
  import { createNativeSelect, type SelectOption } from '@uispace/core/native-select'

  let { options, value, placeholder, onvaluechange, class: className }: {
    options: SelectOption[]
    value?: string
    placeholder?: string
    onvaluechange?: (event: { value: string }) => void
    class?: string
  } = $props()

  const controller = createNativeSelect({
    options: untrack(() => options),
    value: untrack(() => value),
    placeholder: untrack(() => placeholder),
    onChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(options))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setPlaceholder(placeholder))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'native-select', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="native-select" data-us="" bind:this={root} class={className}>
  <select data-slot="native-select-field" aria-label={view.placeholder ?? 'Choose'}>
    {#if view.placeholder}
      <option value="" disabled>{view.placeholder}</option>
    {/if}
    {#each view.options as option (option.value)}
      <option value={option.value} disabled={option.disabled}>{option.label}</option>
    {/each}
  </select>
</div>
