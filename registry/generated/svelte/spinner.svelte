<script lang="ts">
  // Generated from registry/spinner/spinner.spec.mjs: edit the spec, then run `pnpm generate`.
  // A loading indicator, announced to screen readers by its label.
  import { onMount, untrack } from 'svelte'
  import { createSpinner } from '@uispace/core/spinner'

  let { size, label, class: className }: {
    size?: 'sm' | 'md' | 'lg'
    label?: string
    class?: string
  } = $props()

  const controller = createSpinner({
    size: untrack(() => size),
    label: untrack(() => label),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSize(size))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'spinner', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span role="status" data-slot="spinner" data-us="" bind:this={root} data-size={view.size ?? 'md'} class={className}>
  <span data-slot="spinner-ring" aria-hidden="true"></span>
  <span data-slot="spinner-label">{view.label ?? 'Loading…'}</span>
</span>
